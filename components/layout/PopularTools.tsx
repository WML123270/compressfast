'use client'

import Link from 'next/link'
import { useIsCn } from '@/lib/use-is-cn'
import { useT } from '@/lib/i18n/context'
import { TOOLS } from '@/lib/tool-pages'
import { ArrowRight, Scissors, Maximize2, LayoutGrid } from 'lucide-react'
import { toolGlyph } from '@/lib/tool-glyphs'

const FEATURED = ['id-photo', 'split-image', 'compress-png', 'compress-jpeg', 'convert-to-webp', 'webp-to-jpg', 'heic-to-jpg', 'compress-images', 'stitch-images', 'crop-image', 'image-to-pdf', 'merge-pdf', 'compress-pdf', 'pdf-to-jpg']

const AI_CARDS = [
  {
    href: 'tools/remove-bg',
    Icon: Scissors,
    zh: 'AI 抠图',
    en: 'AI Background Remover',
    descZh: '一键去背景，换成纯色或图片背景',
    descEn: 'Remove background, swap to solid or image',
    tint: 'from-brand-500 to-sky-500',
  },
  {
    href: 'tools/upscale',
    Icon: Maximize2,
    zh: 'AI 放大',
    en: 'AI Upscale',
    descZh: '模糊小图放大 4 倍，细节补回来',
    descEn: 'Upscale blurry images 4x with AI detail',
    tint: 'from-sky-500 to-cyan-500',
  },
]

export function PopularTools() {
  const isCn = useIsCn()
  const { locale } = useT()
  const isZh = locale === 'zh'

  // ─── CN: full tool grid ──────────────────
  if (isCn) {
    const allTools = Object.values(TOOLS)
    // 按类型分组，避免 47 张卡片糊成一片
    const groupOf = (slug: string): string => {
      const s = slug.toLowerCase()
      if (s.includes('pdf')) return 'pdf'
      if (s.includes('compress') || s.includes('100kb')) return 'compress'
      if (s.includes('convert') || s.includes('to-') || s.includes('-to-')) return 'convert'
      return 'adjust'
    }
    const GROUPS = [
      { key: 'compress', zh: '压缩', en: 'Compress' },
      { key: 'convert', zh: '格式转换', en: 'Convert' },
      { key: 'pdf', zh: 'PDF', en: 'PDF' },
      { key: 'adjust', zh: '调整与导出', en: 'Adjust & export' },
    ]
    const grouped = GROUPS.map(g => ({
      ...g,
      tools: allTools.filter(tool => groupOf(tool.slug) === g.key),
    })).filter(g => g.tools.length > 0)

    return (
      <section className="mx-auto w-full max-w-[1180px] px-4 py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow mb-1.5">
              <LayoutGrid className="h-3 w-3" />
              {isZh ? '全部工具' : 'All tools'}
            </p>
            <h2 className="section-title">{isZh ? '热门图片工具' : 'Popular Image Tools'}</h2>
            <p className="mt-1.5 text-[13.5px] text-neutral-500">
              {allTools.length + 2} 款工具，全部浏览器本地处理，不上传服务器
            </p>
          </div>
          <Link href={`/${locale}/tool`} className="btn-soft text-[13px]">
            {isZh ? '查看全部' : 'View all'}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* AI 工具 —— 招牌 Pro 功能 */}
        <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {AI_CARDS.map(card => (
            <Link
              key={card.href}
              href={`/${locale}/${card.href}`}
              className="group relative overflow-hidden rounded-2xl border border-white/60 p-5 text-white shadow-[0_16px_40px_-24px_rgba(20,22,42,0.5)] transition-all hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-24px_rgba(124,92,255,0.6)]"
            >
              <span className={`absolute inset-0 bg-gradient-to-br ${card.tint}`} />
              <span className="absolute -right-10 -top-12 h-32 w-32 rounded-full bg-white/15 blur-2xl" />
              <span className="relative flex items-center gap-3.5">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-white/20 backdrop-blur">
                  <card.Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-[15.5px] font-bold">
                    {isZh ? card.zh : card.en}
                    <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide">Pro</span>
                  </span>
                  <span className="mt-0.5 block text-[12.5px] text-white/85">
                    {isZh ? card.descZh : card.descEn}
                  </span>
                </span>
                <ArrowRight className="h-4 w-4 flex-none transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <div className="space-y-8">
          {grouped.map(group => (
            <div key={group.key}>
              <div className="mb-3 flex items-center gap-2.5">
                <h3 className="text-[13.5px] font-extrabold tracking-tight text-neutral-900">
                  {isZh ? group.zh : group.en}
                </h3>
                <span className="rounded-full bg-neutral-100 px-1.5 py-0.5 text-[10.5px] font-bold text-neutral-400">
                  {group.tools.length}
                </span>
                <span className="h-px flex-1 bg-neutral-200/70" />
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                {group.tools.map(tool => {
                  const Glyph = toolGlyph(tool.slug)
                  return (
                    <Link
                      key={tool.slug}
                      href={`/${locale}/tools/${tool.slug}`}
                      className="group flex items-start gap-2.5 rounded-xl border border-neutral-200/70 bg-white p-3 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
                    >
                      <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-lg border border-neutral-100 bg-neutral-50 transition-colors group-hover:border-brand-200 group-hover:bg-brand-50">
                        <Glyph className="h-4 w-4 text-neutral-400 transition-colors group-hover:text-brand-600" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[13.5px] font-semibold text-neutral-800 transition-colors group-hover:text-brand-700">
                          {isZh ? tool.heroTitleZh : tool.heroTitleEn}
                        </span>
                        <span className="mt-0.5 block line-clamp-2 text-[11.5px] leading-relaxed text-neutral-500">
                          {isZh ? tool.heroSubZh : tool.heroSubEn}
                        </span>
                      </span>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    )
  }

  // ─── Overseas: compact row below DropZone ─────
  const featured = FEATURED.map(s => TOOLS[s]).filter(Boolean)

  return (
    <div className="mx-auto max-w-[900px]">
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <span className="shrink-0 whitespace-nowrap text-[11.5px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
          Quick tools
        </span>
        <Link
          href={`/${locale}/tools/remove-bg`}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-600 to-sky-500 px-2.5 py-1 text-[11.5px] font-semibold text-white transition-opacity hover:opacity-90"
        >
          <Scissors className="h-3 w-3" /> AI Remove BG
        </Link>
        <Link
          href={`/${locale}/tools/upscale`}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 px-2.5 py-1 text-[11.5px] font-semibold text-white transition-opacity hover:opacity-90"
        >
          <Maximize2 className="h-3 w-3" /> AI Upscale
        </Link>
        {featured.map((tool: any) => {
          const Glyph = toolGlyph(tool.slug)
          return (
            <Link
              key={tool.slug}
              href={`/${locale}/tools/${tool.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11.5px] font-medium text-neutral-600 transition-colors hover:border-brand-300 hover:text-brand-600"
            >
              <Glyph className="h-3 w-3 text-neutral-400" />
              {tool.heroTitleEn}
            </Link>
          )
        })}
        <Link
          href={`/${locale}/tool`}
          className="inline-flex items-center gap-0.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold text-brand-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
        >
          More <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  )
}