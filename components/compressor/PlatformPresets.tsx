'use client'

import { useCompressionStore } from '@/lib/store/compression-store'
import { PLATFORM_PRESETS, platformOptions, matchPlatform } from '@/lib/platform-presets'
import { Store, Lock, Info } from 'lucide-react'
import { useT } from '@/lib/i18n/context'
import { trackPro } from '@/lib/pro-funnel'

/**
 * 平台规格预设 —— 电商卖家最需要的那一步：
 * 选平台 → 自动套用画布尺寸 / 白底 / 商品占比 / 格式 / 质量。
 */
export function PlatformPresets() {
  const { locale } = useT()
  const { options, setOptions, isPro } = useCompressionStore()
  const hasFiles = useCompressionStore.getState().files.length > 0
  if (!hasFiles) return null

  const isZh = locale === 'zh'
  const activeId = matchPlatform(options)
  const active = PLATFORM_PRESETS.find(p => p.id === activeId) || null

  if (!isPro) {
    return (
      <div className="pt-3 border-t border-gray-200/50">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-xs font-semibold text-neutral-700 uppercase tracking-widest">
            {isZh ? '平台规格' : 'Marketplace Presets'}
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 normal-case tracking-normal">
              <Lock className="w-3 h-3" /> Pro
            </span>
          </span>
          <a
            href={`/${locale}/pro`}
            onClick={() => trackPro('click', 'platform_presets')}
            className="flex-shrink-0 text-sm font-semibold text-blue-600 hover:underline"
          >
            {isZh ? '升级解锁 →' : 'Upgrade →'}
          </a>
        </div>
        <p className="mt-1 text-xs text-neutral-600">
          {isZh
            ? 'Amazon / Shopify / Etsy / eBay / TikTok Shop —— 一键套用官方主图规格：正方形画布、纯白背景、商品占 85%。'
            : 'Amazon, Shopify, Etsy, eBay, TikTok Shop — one click applies the official listing spec: square canvas, pure white background, product at 85%.'}
        </p>
      </div>
    )
  }

  return (
    <div className="pt-3 border-t border-gray-200/50">
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-xs font-semibold text-neutral-700 uppercase tracking-widest">
          <Store className="w-3.5 h-3.5" />
          {isZh ? '平台规格' : 'Marketplace Presets'}
        </label>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {PLATFORM_PRESETS.map(p => {
            const isActive = activeId === p.id
            return (
              <button
                key={p.id}
                onClick={() => setOptions({ ...platformOptions(p), targetKB: 0 })}
                title={isZh ? p.requirementZh : p.requirementEn}
                className={[
                  'flex flex-col items-start gap-0.5 px-3 py-2 rounded-xl border-2 transition-all duration-200 text-left',
                  isActive
                    ? 'border-blue-500 bg-blue-50 shadow-lg shadow-blue-500/10'
                    : 'border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-gray-100',
                ].join(' ')}
              >
                <span className={isActive ? 'text-sm font-semibold text-blue-600' : 'text-sm font-semibold text-neutral-800'}>
                  {isZh ? p.nameZh : p.name}
                </span>
                <span className="text-[11px] text-neutral-600 leading-tight">
                  {p.size}px · {isZh ? '白底' : 'white bg'}
                </span>
              </button>
            )
          })}
        </div>

        {active && (
          <div className="flex gap-2 rounded-xl bg-blue-50/60 border border-blue-100 px-3 py-2">
            <Info className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-xs text-neutral-700 leading-relaxed">
                {isZh ? active.requirementZh : active.requirementEn}
              </p>
              <p className="text-[11px] text-amber-700 leading-relaxed">
                {isZh ? active.tipZh : active.tipEn}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
