/**
 * POST /api/admin/track
 * 记录网站事件（公开 API，前端调用）
 * Body: { event: 'pageview' | 'compression' | 'ai' | 'pdf', ... }
 */

import { NextRequest, NextResponse } from 'next/server'
import { incrementPageView, incrementCompression, trackUniqueVisitor, recordFileSizes, checkCompressionRateLimit, markVisitorActive, isVisitorActive, incrementAiEvent, recordAiDuration, recordAiError, incrementPageContext, incrementBotVisit, AI_TOOLS, AI_EVENTS, type AiTool, type AiEventName, incrementPdfEvent, recordPdfOutput, PDF_EVENTS, type PdfEventName, incrementProEvent, PRO_STAGES, type ProStage, incrementToolEvent, TOOL_EVENTS, TRACKED_TOOLS, type ToolEventName } from '@/lib/stats'
import { AI_ERROR_CODES, type AiErrorCode } from '@/lib/ai/ai-error'
import { isLikelyBot, classifyBot } from '@/lib/bot-detection'
import {
  PDF_TOOL_SLUGS,
  PDF_COMPRESS_MODES,
  type PdfTool,
  type PdfCompressMode,
} from '@/lib/pdf/constants'

function getIP(request: NextRequest): string {
  // Vercel 走 Cloudflare：cf-connecting-ip 才是真实客户端 IP
  const cf = request.headers.get('cf-connecting-ip')
  if (cf) return cf.trim()
  const realIp = request.headers.get('x-real-ip')
  if (realIp) return realIp.trim()
  const xff = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  if (xff) return xff
  return '0.0.0.0'
}

/**
 * 访客国家（ISO 3166-1 alpha-2）。
 * Vercel 原生提供 x-vercel-ip-country；走 Cloudflare 时用 cf-ipcountry。
 * 两者都没有（本地/自建）时返回空，统计里不记这一维。
 */
function getCountry(request: NextRequest): string {
  const v = request.headers.get('x-vercel-ip-country') || request.headers.get('cf-ipcountry')
  if (!v) return ''
  const cc = v.trim().toUpperCase()
  if (!/^[A-Z]{2}$/.test(cc)) return ''
  if (cc === 'XX' || cc === 'T1') return '' // Cloudflare 的未知/Tor 标记
  return cc
}

/**
 * 开发 / 测试 / 预览环境的主机名。
 * 本地 `.env.local` 与生产共用同一个 Upstash Redis，Playwright E2E 的
 * Pro 漏斗点击、AI 事件、压缩量都会写进生产后台。这些事件直接丢弃。
 */
function isDevHost(raw: unknown): boolean {
  if (typeof raw !== 'string') return false
  let host = raw.trim().toLowerCase()
  if (!host) return false
  if (host.startsWith('[')) {
    const end = host.indexOf(']')
    if (end > 0) host = host.slice(1, end)
  } else {
    host = host.replace(/:\d+$/, '')
  }
  if (host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' || host === '::1') return true
  if (host.endsWith('.local')) return true
  if (host.endsWith('.vercel.app')) return true // 预览部署不算生产流量
  if (/^10\.\d+\.\d+\.\d+$/.test(host)) return true
  if (/^192\.168\.\d+\.\d+$/.test(host)) return true
  if (/^172\.(1[6-9]|2\d|3[01])\.\d+\.\d+$/.test(host)) return true
  return false
}

export async function POST(request: NextRequest) {
  try {
    // 爬虫/探测请求常带空 body：解析失败直接放行，不返回 500
    let body: Record<string, any>
    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ success: true, skipped: 'empty_body' })
    }
    const { event, count, visitorId, host, path, referrer, sizes, aiEvent, tool, durationMs, errorCode, pdfEvent, mode, pages, bytes, proStage, source, toolEvent } = body

    // 过滤本地开发 / E2E / 预览部署：它们与生产共用 Redis，会污染后台统计
    if (isDevHost(host) || isDevHost(request.headers.get('host'))) {
      return NextResponse.json({ success: true, skipped: 'dev_host' })
    }

    // 按域名区分：jisuyatu.com=国内 / 其他=海外
    const site = (host === 'jisuyatu.com' || host === 'www.jisuyatu.com') ? 'cn' : 'os'

    // 爬虫：不计入 PV/UV，但单独记一笔「谁在爬」，用于观察 AI 检索抓取情况
    const ua = request.headers.get('user-agent')
    if (isLikelyBot(ua)) {
      if (event === 'pageview') {
        await incrementBotVisit(site, classifyBot(ua))
      }
      return NextResponse.json({ success: true, skipped: 'bot' })
    }

    switch (event) {
      case 'pageview':
        await Promise.all([
          incrementPageView(site),
          trackUniqueVisitor(visitorId || '', site),
          markVisitorActive(visitorId || ''),
          incrementPageContext(site, {
            path: typeof path === 'string' ? path : undefined,
            referrer: typeof referrer === 'string' ? referrer : undefined,
            country: getCountry(request),
          }),
        ])
        break
      case 'compression': {
        const n = Math.max(1, Math.min(Number(count) || 1, 500))
        // 校验：压缩事件必须带 visitorId，且该 visitorId 先有 pageview 前置
        // （防脚本直连 POST /api/admin/track 伪造压缩量，8/25 第 3 次爬虫暴增）
        if (!(await isVisitorActive(visitorId || ''))) {
          return NextResponse.json({ success: true, skipped: 'no_session' })
        }
        // 单 IP 每日限流：爬虫暴增时不污染统计（不阻断实际压缩）
        const allowed = await checkCompressionRateLimit(getIP(request), n)
        if (allowed <= 0) {
          return NextResponse.json({ success: true, skipped: 'rate_limit' })
        }
        await incrementCompression(allowed, site)
        // Track file size distribution
        if (sizes && Array.isArray(sizes)) {
          await recordFileSizes(sizes, site)
        }
        break
      }
      case 'ai': {
        const aiTool = String(tool || '')
        const aiEv = String(aiEvent || '')
        if (!AI_TOOLS.includes(aiTool as AiTool) || !AI_EVENTS.includes(aiEv as AiEventName)) {
          return NextResponse.json({ error: '未知 AI 事件' }, { status: 400 })
        }
        // 运行/结果类事件要求先有 pageview 会话（防脚本直连刷量）；曝光类放行
        if (
          ['start', 'success', 'error', 'download'].includes(aiEv) &&
          !(await isVisitorActive(visitorId || ''))
        ) {
          return NextResponse.json({ success: true, skipped: 'no_session' })
        }
        await incrementAiEvent(aiTool as AiTool, aiEv as AiEventName)
        if (aiEv === 'success') {
          const ms = Number(durationMs)
          if (Number.isFinite(ms) && ms > 0) await recordAiDuration(aiTool as AiTool, ms)
        }
        if (aiEv === 'error' && AI_ERROR_CODES.includes(errorCode as AiErrorCode)) {
          await recordAiError(aiTool as AiTool, errorCode as AiErrorCode)
        }
        break
      }
      case 'pdf': {
        const pdfEv = String(pdfEvent || '')
        if (!PDF_EVENTS.includes(pdfEv as PdfEventName)) {
          return NextResponse.json({ error: '未知 PDF 事件' }, { status: 400 })
        }
        // tool 白名单；旧客户端没传时默认图片转 PDF
        const pdfTool = String(tool || 'image-to-pdf')
        if (!PDF_TOOL_SLUGS.includes(pdfTool as PdfTool)) {
          return NextResponse.json({ error: '未知 PDF 工具' }, { status: 400 })
        }
        const pdfMode = PDF_COMPRESS_MODES.includes(String(mode) as PdfCompressMode)
          ? (String(mode) as PdfCompressMode)
          : undefined
        // 生成/失败/下载都要求先有 pageview 会话，防脚本直连刷量
        if (!(await isVisitorActive(visitorId || ''))) {
          return NextResponse.json({ success: true, skipped: 'no_session' })
        }
        await incrementPdfEvent(pdfEv as PdfEventName, pdfTool as PdfTool)
        if (pdfEv === 'generate') {
          const p = Number(pages)
          const b = Number(bytes)
          if (Number.isFinite(p) && p > 0 && Number.isFinite(b) && b >= 0) {
            await recordPdfOutput(p, b, pdfTool as PdfTool)
          }
        }
        break
      }
      case 'pro': {
        const stage = String(proStage || '')
        if (!PRO_STAGES.includes(stage as ProStage)) {
          return NextResponse.json({ error: '未知 Pro 事件' }, { status: 400 })
        }
        // 点击/创建订单/失败要求先有 pageview 会话（防脚本直连刷量）；曝光放行
        if (
          stage !== 'view' &&
          !(await isVisitorActive(visitorId || ''))
        ) {
          return NextResponse.json({ success: true, skipped: 'no_session' })
        }
        await incrementProEvent(stage as ProStage, typeof source === 'string' ? source : undefined)
        break
      }
      case 'tool': {
        // 普通工具埋点（图片拼接 / 证件照）
        const toolSlug = String(tool || '')
        const toolEv = String(toolEvent || '')
        if (!(TRACKED_TOOLS as readonly string[]).includes(toolSlug) || !TOOL_EVENTS.includes(toolEv as ToolEventName)) {
          return NextResponse.json({ error: '未知工具事件' }, { status: 400 })
        }
        // 要求先有 pageview 会话，防脚本直连刷量
        if (!(await isVisitorActive(visitorId || ''))) {
          return NextResponse.json({ success: true, skipped: 'no_session' })
        }
        await incrementToolEvent(toolSlug, toolEv as ToolEventName)
        break
      }
      default:
        return NextResponse.json({ error: '未知事件' }, { status: 400 })
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
