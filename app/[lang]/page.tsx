'use client'

import { useEffect, useCallback, useState, useRef } from 'react'
import dynamic from 'next/dynamic'
import { DropZone } from '@/components/compressor/DropZone'
import { useCompressionStore } from '@/lib/store/compression-store'
import { getLimits } from '@/lib/compression/types'
import { QuotaBanner } from '@/components/compressor/QuotaBanner'
import { formatFileSize } from '@/lib/compression/utils'
import { getExtensionFromType } from '@/lib/utils'
import Link from 'next/link'
import { Shield, Zap, Image, Crown, Camera, ArrowRight, Cpu, Lock, Sparkles, BookOpen } from 'lucide-react'
import { useT } from '@/lib/i18n/context'
import { useIsCn } from '@/lib/use-is-cn'
import { useToast } from '@/components/ui/Toast'
import { useKeyboardShortcuts } from '@/lib/use-keyboard-shortcuts'
import { AdSlot } from '@/components/layout/AdSlot'
import { PopularTools } from '@/components/layout/PopularTools'
import { AnimatedBackground } from '@/components/layout/AnimatedBackground'
import { HeroBento } from '@/components/layout/HeroBento'
import { trackPro } from '@/lib/pro-funnel'
import { ProductWindow } from '@/components/compressor/ProductWindow'
import { TOOLS } from '@/lib/tool-pages'
import { TOOL_SHORT } from '@/lib/tool-icons'
import { toolGlyph } from '@/lib/tool-glyphs'
import { GUIDES, GUIDE_SLUGS } from '@/lib/guide-pages'

// Dynamic imports for heavy components — split from critical rendering path
const CompressionControls = dynamic(
  () => import('@/components/compressor/CompressionControls').then(m => m.CompressionControls),
  { ssr: false }
)
const WatermarkSettings = dynamic(
  () => import('@/components/compressor/WatermarkSettings').then(m => m.WatermarkSettings),
  { ssr: false }
)
const ImageList = dynamic(
  () => import('@/components/compressor/ImageList').then(m => m.ImageList),
  { ssr: false }
)
const AffiliateTeaser = dynamic(
  () => import('@/components/compressor/AffiliateTeaser').then(m => m.AffiliateTeaser),
  { ssr: false }
)

/* ---------- 侧栏卡片：Pro 升级 ---------- */
function ProCard({ locale, isCn, isPro }: { locale: string; isCn: boolean; isPro: boolean }) {
  const { t } = useT()
  return (
    <div className="relative overflow-hidden rounded-2xl border border-neutral-200/70 bg-white p-5 shadow-[0_1px_2px_rgba(20,22,42,0.04),0_18px_40px_-24px_rgba(20,22,42,0.18)]">
      <span className="pointer-events-none absolute -right-14 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-amber-200/50 to-brand-200/40 blur-2xl" />
      <div className="relative">
        <p className="eyebrow mb-2">
          <Crown className="h-3 w-3 text-amber-500" />
          Pro
        </p>
        <p className="text-[17px] font-extrabold tracking-tight text-neutral-900">
          {isPro
            ? (locale === 'zh' ? '已是 Pro 会员' : 'You are Pro')
            : (locale === 'zh' ? '解除全部限制' : 'Unlock everything')}
        </p>
        <ul className="mt-3 space-y-1.5 text-[12.5px] text-neutral-600">
          <li className="flex items-start gap-2"><Sparkles className="mt-[3px] h-3.5 w-3.5 flex-none text-brand-500" />{locale === 'zh' ? '500 张批量 / 单张 50MB' : '500 per batch / 50MB each'}</li>
          <li className="flex items-start gap-2"><Sparkles className="mt-[3px] h-3.5 w-3.5 flex-none text-brand-500" />{locale === 'zh' ? 'AVIF 导出 + AI 抠图放大' : 'AVIF export + AI tools'}</li>
          <li className="flex items-start gap-2"><Sparkles className="mt-[3px] h-3.5 w-3.5 flex-none text-brand-500" />{locale === 'zh' ? '无水印、无月度配额' : 'No watermark, no monthly quota'}</li>
        </ul>
        <Link
          href={`/${locale}/pro`}
          onClick={() => trackPro('click', 'home_cta')}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13.5px] font-bold transition-all ${
            isPro
              ? 'bg-brand-50 text-brand-700 hover:bg-brand-100'
              : 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-[0_10px_24px_-12px_rgba(245,122,53,0.9)] hover:brightness-105'
          }`}
        >
          <Crown className="h-4 w-4" />
          {isPro ? t('pro.active') : (isCn ? '¥9.9 解锁 Pro' : t('pro.badgePrice'))}
        </Link>
      </div>
    </div>
  )
}

/* ---------- 侧栏卡片：本地处理说明 ---------- */
function LocalCard({ locale }: { locale: string }) {
  const rows = [
    { icon: Cpu, zh: '处理位置', en: 'Runs on', valZh: '你的浏览器', valEn: 'Your browser' },
    { icon: Lock, zh: '上传服务器', en: 'Uploaded', valZh: '0 B', valEn: '0 B' },
    { icon: Shield, zh: '断网可用', en: 'Offline', valZh: '支持', valEn: 'Yes' },
  ]
  return (
    <div className="rounded-2xl border border-emerald-200/70 bg-gradient-to-b from-emerald-50/80 to-white p-5">
      <p className="mb-3 flex items-center gap-1.5 text-[12px] font-bold text-emerald-700">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        {locale === 'zh' ? '隐私优先' : 'Privacy first'}
      </p>
      <div className="space-y-2.5">
        {rows.map(r => (
          <div key={r.zh} className="flex items-center justify-between gap-2 text-[12.5px]">
            <span className="flex items-center gap-2 text-neutral-500">
              <r.icon className="h-3.5 w-3.5 text-emerald-600/80" />
              {locale === 'zh' ? r.zh : r.en}
            </span>
            <span className="font-bold text-neutral-800">{locale === 'zh' ? r.valZh : r.valEn}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 border-t border-emerald-100 pt-3 text-[11.5px] leading-relaxed text-neutral-500">
        {locale === 'zh' ? '图片只在本机内存里处理，关掉页面即消失。' : 'Images are processed in local memory only.'}
      </p>
    </div>
  )
}

export default function HomePage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  const { t, locale } = useT()
  const isCn = useIsCn()
  const { toast } = useToast()
  const { files, addFiles, isPro, checkProStatus, syncServerQuota } = useCompressionStore()

  // Activate keyboard shortcuts
  useKeyboardShortcuts()

  const hasFiles = files.length > 0

  useEffect(() => {
    checkProStatus().then(() => {
      // After Pro status resolved, check server quota
      const { isPro } = useCompressionStore.getState()
      if (!isPro) useCompressionStore.getState().syncServerQuota()
    })
  }, [checkProStatus])

  const handlePaste = useCallback((e: ClipboardEvent) => {
    const items = e.clipboardData?.items
    if (!items) return
    const imageFiles: File[] = []
    for (let i = 0; i < items.length; i++) {
      const item = items[i]
      if (item.type.startsWith('image/')) {
        const blob = item.getAsFile()
        if (blob) {
          const ext = getExtensionFromType(item.type)
          imageFiles.push(new File([blob], `clipboard_${Date.now()}_${i}${ext}`, { type: item.type }))
        }
      }
    }
    if (imageFiles.length > 0) {
      e.preventDefault()
      const limits = getLimits(isPro)
      if (files.length >= limits.maxFiles) {
        const msg = t('dropzone.error.tooMany', { maxFiles: limits.maxFiles })
        toast(msg, 'error')
        return
      }
      addFiles(imageFiles)
    }
  }, [addFiles, files.length, t, isPro])

  useEffect(() => {
    document.addEventListener('paste', handlePaste)
    return () => document.removeEventListener('paste', handlePaste)
  }, [handlePaste])

  // Stats
  const [compressCount, setCompressCount] = useState(0)
  const [totalBytesSaved, setTotalBytesSaved] = useState(0)
  const prevDoneRef = useRef(0)
  const doneCount = files.filter(f => f.status === 'done').length

  useEffect(() => {
    try {
      const raw = localStorage.getItem('png-compressor-stats')
      if (raw) {
        const { total, bytesSaved } = JSON.parse(raw)
        setCompressCount(total || 0)
        setTotalBytesSaved(bytesSaved || 0)
      }
    } catch {}
  }, [])

  useEffect(() => {
    const increment = doneCount - prevDoneRef.current
    if (increment > 0) {
      prevDoneRef.current = doneCount
      const doneFiles = files.filter(f => f.status === 'done')
      const savedThisRound = doneFiles.slice(-increment).reduce((sum, f) =>
        sum + (f.originalSize - (f.compressedSize || 0)), 0
      )
      try {
        const raw = localStorage.getItem('png-compressor-stats')
        const data = raw ? JSON.parse(raw) : { total: 0, bytesSaved: 0 }
        data.total = (data.total || 0) + increment
        data.bytesSaved = (data.bytesSaved || 0) + savedThisRound
        setCompressCount(data.total)
        setTotalBytesSaved(data.bytesSaved)
        localStorage.setItem('png-compressor-stats', JSON.stringify(data))
      } catch {}
    } else if (doneCount === 0) {
      prevDoneRef.current = 0
    }
  }, [doneCount])

  const trustBadges = [
    { icon: Shield, label: t('trust.local') },
    { icon: Image, label: t('trust.formats') },
    { icon: Zap, label: t('trust.batch') },
  ]

  // SSR placeholder for crawlers — 视觉与水合后保持一致，否则用户会看到界面闪变
  if (!mounted) {
    return (
      <>
      <HeroBento />
      <div className="mx-auto max-w-[1180px] px-4 pb-10 pt-1" aria-busy="true">
        <AnimatedBackground />

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
          <ProductWindow locale={locale}>
            <div className="rounded-2xl border border-dashed border-brand-200/90 bg-gradient-to-b from-brand-50/40 via-white to-sky-50/40 px-5 py-9 text-center">
              <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-100 bg-white shadow-sm">
                <Camera className="h-5 w-5 text-brand-400" />
              </span>
              <p className="mb-1 text-[15px] font-bold text-neutral-800">{t('dropzone.drag')}</p>
              <p className="text-[13px] text-neutral-500">
                {t('dropzone.hint', { maxFiles: getLimits(false).maxFiles, maxSize: formatFileSize(getLimits(false).maxSizePerFile) })}
              </p>
              <div className="mt-4 flex items-center justify-center gap-3">
                <span className="btn-primary px-5 py-2.5 text-sm">
                  <Camera className="h-4 w-4" />
                  <span>{t('dropzone.camera')}</span>
                </span>
              </div>
            </div>
          </ProductWindow>

          <aside className="space-y-3">
            <ProCard locale={locale} isCn={isCn} isPro={false} />
            <LocalCard locale={locale} />
          </aside>
        </div>

        {/* All tools — server-rendered so crawlers see the full internal link list */}
        <section className="pt-10">
          <p className="eyebrow mb-1.5">{locale === 'zh' ? '全部工具' : 'All tools'}</p>
          <h2 className="section-title mb-4">{locale === 'zh' ? '热门图片工具' : 'Popular Image Tools'}</h2>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {Object.values(TOOLS).filter(tool => !tool.hidden).map(tool => {
              const Glyph = toolGlyph(tool.slug)
              return (
                <Link
                  key={tool.slug}
                  href={`/${locale}/tools/${tool.slug}`}
                  className="flex items-start gap-2.5 rounded-xl border border-neutral-200/70 bg-white p-3 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
                >
                  <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-lg border border-neutral-100 bg-neutral-50">
                    <Glyph className="h-4 w-4 text-neutral-400" />
                  </span>
                  <span className="truncate text-[13.5px] font-semibold text-neutral-800">
                    {locale === 'zh' ? (TOOL_SHORT[tool.slug]?.zh || tool.heroTitleZh) : (TOOL_SHORT[tool.slug]?.en || tool.heroTitleEn)}
                  </span>
                </Link>
              )
            })}
          </div>
        </section>

        {/* Guides — informational pages, server-rendered for crawler internal linking */}
        <section className="pt-10">
          <p className="eyebrow mb-1.5 flex items-center gap-1.5"><BookOpen className="h-3 w-3" />{locale === 'zh' ? '指南' : 'Guides'}</p>
          <h2 className="section-title mb-4">{locale === 'zh' ? '图片压缩指南' : 'Image Compression Guides'}</h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {GUIDE_SLUGS.map(slug => (
              <Link
                key={slug}
                href={`/${locale}/guides/${slug}`}
                className="flex items-center justify-between gap-2 rounded-xl border border-neutral-200/70 bg-white p-3.5 text-[13.5px] font-semibold text-neutral-800 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
              >
                {locale === 'zh' ? GUIDES[slug].heroTitleZh : GUIDES[slug].heroTitleEn}
                <ArrowRight className="h-3.5 w-3.5 flex-none text-brand-400" />
              </Link>
            ))}
          </div>
        </section>

        <AdSlot />
      </div>
      </>
    )
  }

  return (
    <>
    {!hasFiles && <HeroBento />}
    <div className="mx-auto max-w-[1180px] px-4 pb-10 pt-1">
      {/* 科技感动画背景（无文件时） */}
      {!hasFiles && <AnimatedBackground />}

      {/* 工具台 —— 左：压缩区，右：Pro / 隐私 / 配额 */}
      <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-3">
          <DropZone />

          {hasFiles && (
            <>
              <CompressionControls />
              <WatermarkSettings />
            </>
          )}

          <ImageList />
        </div>

        <aside className="space-y-3">
          <ProCard locale={locale} isCn={isCn} isPro={isPro} />
          <LocalCard locale={locale} />
          <QuotaBanner />
        </aside>
      </section>

      <PopularTools />

      <AffiliateTeaser />
      <AdSlot />

      {/* 统计 + 信任 + 入口 */}
      <section className="mt-4 space-y-6">
        {compressCount > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:max-w-md">
            <div className="rounded-2xl border border-neutral-200/70 bg-white px-4 py-3.5">
              <div className="tabular text-xl font-extrabold text-neutral-900">{compressCount.toLocaleString()}</div>
              <div className="mt-0.5 text-[11.5px] text-neutral-500">{locale === 'zh' ? '已压缩张数' : 'Compressed'}</div>
            </div>
            {totalBytesSaved > 0 && (
              <div className="rounded-2xl border border-neutral-200/70 bg-white px-4 py-3.5">
                <div className="tabular text-xl font-extrabold text-brand-600">{formatFileSize(totalBytesSaved)}</div>
                <div className="mt-0.5 text-[11.5px] text-neutral-500">{locale === 'zh' ? '已节省体积' : 'Saved'}</div>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {trustBadges.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3 rounded-2xl border border-neutral-200/70 bg-white px-4 py-3.5">
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-[12.5px] font-semibold text-neutral-700">{label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { href: 'tool', zh: '了解更多功能', en: 'Learn More', icon: BookOpen },
            { href: 'help', zh: '帮助中心', en: 'Help', icon: Sparkles },
            { href: 'about', zh: '关于我们', en: 'About', icon: Shield },
            { href: 'contact', zh: '联系我们', en: 'Contact', icon: ArrowRight },
          ].map(item => (
            <Link
              key={item.href}
              href={`/${locale}/${item.href}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-[13px] font-semibold text-neutral-700 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700 hover:shadow-sm"
            >
              <item.icon className="h-3.5 w-3.5 text-neutral-400" />
              {locale === 'zh' ? item.zh : item.en}
            </Link>
          ))}
        </div>
      </section>
    </div>
    </>
  )
}