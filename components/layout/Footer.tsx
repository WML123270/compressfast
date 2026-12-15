'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useT } from '@/lib/i18n/context'
import { isCnDeploy } from '@/lib/utils'
import { BrandLogo } from './BrandLogo'

const LINK_COLUMNS = [
  {
    key: 'product',
    zh: '产品',
    en: 'Product',
    links: [
      { href: 'tool', zh: '功能总览', en: 'Features' },
      { href: 'pro', zh: 'Pro 会员', en: 'Pro' },
      { href: 'guides', zh: '压缩指南', en: 'Guides' },
    ],
  },
  {
    key: 'support',
    zh: '支持',
    en: 'Support',
    links: [
      { href: 'help', zh: '帮助中心', en: 'Help Center' },
      { href: 'about', zh: '关于我们', en: 'About' },
      { href: 'contact', zh: '联系我们', en: 'Contact' },
    ],
  },
  {
    key: 'legal',
    zh: '法律',
    en: 'Legal',
    links: [
      { href: 'privacy', zh: '隐私政策', en: 'Privacy' },
      { href: 'terms', zh: '服务条款', en: 'Terms' },
    ],
  },
]

export function Footer() {
  const { t, locale } = useT()
  const year = new Date().getFullYear()
  const isZh = locale === 'zh'
  const [mounted, setMounted] = useState(false)
  const [isCn, setIsCn] = useState(isCnDeploy())

  useEffect(() => {
    setMounted(true)
    const hostname = window.location.hostname
    const isIp = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(hostname)
    const isVercel = hostname.includes('vercel.app')
    const cn = (isCnDeploy() || isIp) && !isVercel
    if (cn !== isCn) setIsCn(cn)
  }, [isCn])

  const icpNumber = process.env.NEXT_PUBLIC_ICP_NUMBER || ''
  const psbNumber = process.env.NEXT_PUBLIC_PSB_NUMBER || ''
  // 公安备案 recordcode：提取数字部分（去掉"湘公网安备"和"号"）
  const psbRecordCode = psbNumber.replace(/[^\d]/g, '')

  return (
    <footer className="relative mt-20 border-t border-neutral-200/70 bg-white/60">
      <div className="mx-auto max-w-[1180px] px-4 pb-8 pt-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          {/* 品牌区 */}
          <div>
            <div className="flex items-center gap-2.5">
              <BrandLogo size={30} className="flex-none" />
              <span className="text-[16px] font-extrabold tracking-tight text-neutral-900">
                {t('app.name')}
              </span>
            </div>
            <p className="mt-3 max-w-[280px] text-[13.5px] leading-relaxed text-neutral-500">
              {t('footer.tagline')}
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200/70 bg-emerald-50 px-2.5 py-1 text-[11.5px] font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {isZh ? '纯浏览器本地处理' : 'Processed in your browser'}
            </p>
            <p className="mt-3 text-[12px] text-neutral-400">{t('footer.tech')}</p>
          </div>

          {/* 链接列 */}
          {LINK_COLUMNS.map(col => (
            <div key={col.key}>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-neutral-400">
                {isZh ? col.zh : col.en}
              </p>
              <div className="mt-3 flex flex-col gap-2.5">
                {col.links.map(l => (
                  <Link
                    key={l.href}
                    href={`/${locale}/${l.href}`}
                    className="text-[13.5px] text-neutral-600 transition-colors hover:text-brand-600"
                  >
                    {isZh ? l.zh : l.en}
                  </Link>
                ))}
                {col.key === 'legal' && !isCn && (
                  <Link
                    href={`/${locale}/affiliates`}
                    className="text-[13.5px] font-semibold text-emerald-600 transition-colors hover:text-emerald-700"
                  >
                    {isZh ? '联盟分销 · 赚 50%' : 'Affiliates · Earn 50%'}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 社交 / 支持 —— 海外站才显示 */}
        {mounted && !isCn && (
          <div className="mt-9 flex flex-wrap items-center gap-2">
            <a
              href="https://x.com/CompressFastApp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[12px] font-medium text-neutral-600 transition-colors hover:border-neutral-300 hover:text-neutral-900"
            >
              <span>𝕏</span> @CompressFastApp
            </a>
            <a
              href="https://jisuyatu.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[12px] font-medium text-neutral-600 transition-colors hover:border-neutral-300 hover:text-neutral-900"
            >
              🇨🇳 极速压图 · jisuyatu.com
            </a>
            <a
              href={process.env.NEXT_PUBLIC_CREEM_TIP_URL || 'https://www.creem.io/payment/prod_PxY4p0dRqz6lyrngUmBjU'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-[12px] font-semibold text-amber-700 transition-colors hover:bg-amber-100"
            >
              ☕ Buy Me a Coffee · $5
            </a>
          </div>
        )}

        {/* 备案 + 版权 */}
        <div className="mt-9 flex flex-col gap-4 border-t border-neutral-200/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12.5px] text-neutral-400">{t('footer.copyright', { year })}</p>

          {isCn && (icpNumber || psbNumber) && (
            <div className="flex flex-wrap items-center gap-2">
              {psbNumber && (
                <a
                  href={`http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=${psbRecordCode}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[11.5px] font-medium text-neutral-500 transition-colors hover:border-neutral-300 hover:text-neutral-800"
                >
                  <img
                    src="https://www.beian.gov.cn/img/ghs.png"
                    alt="公安备案"
                    className="h-3.5 w-3.5"
                    loading="lazy"
                  />
                  {psbNumber}
                </a>
              )}
              {icpNumber && (
                <a
                  href="https://beian.miit.gov.cn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-[11.5px] font-medium text-neutral-500 transition-colors hover:border-neutral-300 hover:text-neutral-800"
                >
                  <span className="text-neutral-400">ICP</span>
                  {icpNumber}
                </a>
              )}
            </div>
          )}
        </div>

        {/* Directory badges */}
        {mounted && !isCn && (
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a href="https://turbo0.com" target="_blank" rel="noopener noreferrer" className="text-[11.5px] text-neutral-400 transition-colors hover:text-neutral-700">{t('footer.turbo0')}</a>
            <a target="_blank" href="https://tooljourney.com/tool/compressfast" rel="noopener noreferrer">
              <img src="https://tooljourney.com/assets/images/badge.png" alt="Tool Journey" height="48" loading="lazy" />
            </a>
            <a href="https://fazier.com/launches/compressfast.site" target="_blank" rel="noopener noreferrer">
              <img src="https://fazier.com/api/v1/public/badges/launch_badges.svg?badge_type=launched&theme=light" width="112" alt="Fazier badge" loading="lazy" />
            </a>
          </div>
        )}
      </div>
    </footer>
  )
}