'use client'

import Link from 'next/link'
import { Crown, Gauge } from 'lucide-react'
import { useCompressionStore } from '@/lib/store/compression-store'
import { useT } from '@/lib/i18n/context'
import { isCnDeploy } from '@/lib/utils'
import { trackPro } from '@/lib/pro-funnel'

const IS_CN = isCnDeploy()

export function QuotaBanner() {
  const { t, locale } = useT()
  const { isPro, monthlyUsed, monthlyQuota, serverQuotaExceeded } = useCompressionStore()

  if (isPro) return null

  if (monthlyUsed >= monthlyQuota || serverQuotaExceeded) {
    return (
      <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-b from-amber-50 to-white p-5">
        <p className="flex items-center gap-2 text-[13.5px] font-bold text-amber-800">
          <Crown className="h-4 w-4" />
          {t('pro.quotaExceeded')}
        </p>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-amber-700/90">
          {IS_CN ? '本月 100 张免费额度已用完，升级 Pro 即可无限使用。' : t('pro.quotaExceededDesc')}
        </p>
        <Link
          href={`/${locale}/pro`}
          onClick={() => trackPro('click', 'quota_banner')}
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-[13px] font-bold text-white shadow-[0_10px_24px_-12px_rgba(245,122,53,0.9)] transition-all hover:brightness-105"
        >
          {IS_CN ? '升级 Pro · ¥9.9 永久' : locale === 'zh' ? '升级 Pro · $24.99 永久' : 'Upgrade · $24.99 Lifetime'}
        </Link>
      </div>
    )
  }

  const pct = Math.max(0, Math.min((monthlyUsed / monthlyQuota) * 100, 100))

  return (
    <div className="rounded-2xl border border-neutral-200/70 bg-white p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[12px] font-bold text-neutral-600">
          <Gauge className="h-3.5 w-3.5 text-brand-500" />
          {locale === 'zh' ? '本月免费额度' : 'Free this month'}
        </span>
        <span className="tabular whitespace-nowrap text-[12px] font-bold text-neutral-900">
          {Math.max(0, monthlyUsed)}
          <span className="font-medium text-neutral-400"> / {monthlyQuota}</span>
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-sky-500 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <Link
        href={`/${locale}/pro`}
        onClick={() => trackPro('click', 'quota_banner')}
        className="mt-3 flex items-center justify-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-2 text-[12px] font-bold text-neutral-700 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
      >
        <Crown className="h-3.5 w-3.5" />
        {locale === 'zh' ? '升级 Pro 解锁无限' : 'Go Pro — unlimited'}
      </Link>
    </div>
  )
}