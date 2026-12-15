'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Globe, Crown, Sparkles } from 'lucide-react'
import { useT } from '@/lib/i18n/context'
import { useIsCn } from '@/lib/use-is-cn'
import { ToolsMenu } from './ToolsMenu'
import { BrandLogo } from './BrandLogo'
import { trackPro } from '@/lib/pro-funnel'

export function Header() {
  const { t, locale } = useT()
  const pathname = usePathname()
  const router = useRouter()
  const isCn = useIsCn()

  const switchLang = () => {
    const newLocale = locale === 'zh' ? 'en' : 'zh'
    // pathname might be '/' (middleware rewrites root to /{locale})
    // or '/zh/...' or '/en/...' (explicit locale prefix)
    const newPath = pathname.startsWith(`/${locale}`)
      ? pathname.replace(`/${locale}`, `/${newLocale}`)
      : `/${newLocale}${pathname === '/' ? '' : pathname}`
    router.push(newPath)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/72 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-3 px-4">
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <Link
            href={`/${locale}`}
            className="group flex items-center gap-2.5 rounded-full pr-1 transition-opacity hover:opacity-80"
          >
            <BrandLogo size={30} className="flex-none drop-shadow-[0_4px_10px_rgba(124,92,255,0.35)] transition-transform duration-300 group-hover:scale-105" />
            <span className="text-[16.5px] font-extrabold tracking-tight text-neutral-900">
              {t('app.name')}
            </span>
          </Link>
          <span className="hidden h-5 w-px bg-neutral-200 sm:block" />
          <ToolsMenu />
        </div>

        <nav className="flex items-center gap-1 sm:gap-1.5">
          <Link
            href={`/${locale}/tool`}
            className="hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-[13.5px] font-semibold text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 sm:flex"
            title={locale === 'zh' ? '了解更多' : 'Features'}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{locale === 'zh' ? '了解更多' : 'Features'}</span>
          </Link>

          <Link
            href={`/${locale}/pro`}
            onClick={() => trackPro('click', 'header')}
            className="flex items-center gap-1.5 rounded-full border border-amber-200/70 bg-amber-50 px-3 py-1.5 text-[13px] font-bold text-amber-700 transition-all hover:border-amber-300 hover:bg-amber-100"
          >
            <Crown className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Pro</span>
          </Link>

          {!isCn && (
            <Link
              href={`/${locale}/affiliates`}
              className="hidden items-center gap-1.5 rounded-full border border-emerald-200/70 bg-emerald-50 px-3 py-1.5 text-[13px] font-bold text-emerald-700 transition-all hover:border-emerald-300 hover:bg-emerald-100 sm:flex"
            >
              <span className="hidden sm:inline">{locale === 'zh' ? '赚 $12.50' : 'Earn $12.50'}</span>
            </Link>
          )}

          <button
            onClick={switchLang}
            className="flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[13px] font-semibold text-neutral-600 transition-colors hover:border-neutral-300 hover:text-neutral-900"
            title={t('lang.switch')}
          >
            <Globe className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t('lang.switch')}</span>
          </button>
        </nav>
      </div>
    </header>
  )
}