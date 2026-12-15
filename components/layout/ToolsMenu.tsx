'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import {
  LayoutGrid, ChevronDown, ArrowRight,
  Sparkles, FileText, Minimize2, Repeat, Layers, Shuffle, SlidersHorizontal,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { TOOL_SHORT } from '@/lib/tool-icons'
import { useT } from '@/lib/i18n/context'

const GROUPS: {
  key: string
  label: { en: string; zh: string }
  icon: LucideIcon
  slugs: string[]
}[] = [
  {
    key: 'ai',
    label: { en: 'AI Tools', zh: 'AI 工具' },
    icon: Sparkles,
    slugs: ['remove-bg', 'upscale', 'id-photo'],
  },
  {
    key: 'pdf',
    label: { en: 'PDF', zh: 'PDF 工具' },
    icon: FileText,
    slugs: ['merge-pdf', 'split-pdf', 'compress-pdf', 'pdf-to-jpg', 'image-to-pdf'],
  },
  {
    key: 'compress',
    label: { en: 'Compress', zh: '压缩' },
    icon: Minimize2,
    slugs: ['compress-png', 'compress-jpeg', 'compress-gif', 'compress-svg', 'compress-images', 'compress-to-100kb'],
  },
  {
    key: 'to-webp',
    label: { en: 'To WebP', zh: '转 WebP' },
    icon: Repeat,
    slugs: ['convert-to-webp', 'jpg-to-webp', 'png-to-webp', 'gif-to-webp', 'heic-to-webp', 'avif-to-webp'],
  },
  {
    key: 'to-avif',
    label: { en: 'To AVIF (Pro)', zh: '转 AVIF（Pro）' },
    icon: Layers,
    slugs: ['jpg-to-avif', 'png-to-avif'],
  },
  {
    key: 'to-jpg-png',
    label: { en: 'To JPG / PNG', zh: '转 JPG / PNG' },
    icon: Shuffle,
    slugs: [
      'convert-jpg-to-png', 'png-to-jpg', 'webp-to-png', 'webp-to-jpg', 'svg-to-png',
      'heic-to-jpg', 'heic-to-png', 'avif-to-jpg', 'avif-to-png', 'tiff-to-jpg',
    ],
  },
  {
    key: 'adjust',
    label: { en: 'Adjust & Export', zh: '调整与导出' },
    icon: SlidersHorizontal,
    slugs: ['stitch-images', 'split-image', 'blur-image', 'crop-image', 'resize-image', 'png-to-ico', 'image-to-base64', 'remove-metadata', 'tinypng-alternative'],
  },
]

export function ToolsMenu() {
  const { locale } = useT()
  const isZh = locale === 'zh'
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('touchstart', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('touchstart', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex items-center gap-1.5 rounded-full border px-3 py-2 text-[13.5px] font-semibold transition-all ${
          open
            ? 'border-brand-300 bg-brand-50 text-brand-700 shadow-[0_0_0_4px_rgba(124,92,255,0.10)]'
            : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:text-neutral-900'
        }`}
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">{isZh ? '全部工具' : 'All Tools'}</span>
        <ChevronDown className={`hidden h-3 w-3 transition-transform sm:inline ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <>
          {/* Mobile click-away backdrop */}
          <div className="fixed inset-0 z-40 sm:hidden" onClick={() => setOpen(false)} />

          <div
            className="absolute left-1/2 top-full z-50 mt-2 w-[calc(100vw-1.5rem)] max-w-[820px] -translate-x-1/2
                       max-h-[72vh] overflow-y-auto rounded-3xl border border-neutral-200/80 bg-white/95 p-3
                       shadow-[0_30px_70px_-30px_rgba(20,22,42,0.35)] backdrop-blur-xl
                       sm:left-0 sm:w-[820px] sm:translate-x-0"
          >
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
              {GROUPS.map(group => {
                const Icon = group.icon
                return (
                  <div key={group.key} className="rounded-2xl p-2 transition-colors hover:bg-neutral-50/70">
                    <p className="mb-1.5 flex items-center gap-1.5 px-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-neutral-400">
                      <Icon className="h-3 w-3 text-brand-400" />
                      {isZh ? group.label.zh : group.label.en}
                    </p>
                    <div className="flex flex-col">
                      {group.slugs.map(slug => {
                        const short = TOOL_SHORT[slug]
                        if (!short) return null
                        return (
                          <Link
                            key={slug}
                            href={`/${locale}/tools/${slug}`}
                            onClick={() => setOpen(false)}
                            className="group flex items-center justify-between gap-2 rounded-lg px-2 py-[7px] text-[13px] text-neutral-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
                          >
                            <span className="leading-tight">{isZh ? short.zh : short.en}</span>
                            <ArrowRight className="h-3 w-3 -translate-x-1 text-brand-400 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </>
      )}
    </div>
  )
}