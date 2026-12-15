'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Shield, Zap, Image, MousePointerClick, Download, Crown, ArrowRight, ArrowLeft, Sparkles, Home, GraduationCap, Lightbulb, Mail } from 'lucide-react'
import { formatFileSize } from '@/lib/compression/utils'
import { useT } from '@/lib/i18n/context'
import { useIsCn } from '@/lib/use-is-cn'
import { useCompressionStore } from '@/lib/store/compression-store'

export default function FeaturesPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  const { t, locale } = useT()
  const isCn = useIsCn()
  const { isPro, checkProStatus } = useCompressionStore()

  useEffect(() => { checkProStatus() }, [checkProStatus])

  const steps = [
    { icon: MousePointerClick, title: t('steps.drop.title'), desc: t('steps.drop.desc') },
    { icon: Zap, title: t('steps.compress.title'), desc: t('steps.compress.desc') },
    { icon: Download, title: t('steps.download.title'), desc: t('steps.download.desc') },
  ]

  const trustBadges = [
    { icon: Shield, label: t('trust.local') },
    { icon: Image, label: t('trust.formats') },
    { icon: Zap, label: t('trust.batch') },
  ]

  const features = [
    { icon: Shield, title: t('landing.feature1Title'), desc: t('landing.feature1Desc') },
    { icon: Image, title: t('landing.feature2Title'), desc: t('landing.feature2Desc') },
    { icon: Zap, title: t('landing.feature3Title'), desc: t('landing.feature3Desc') },
    { icon: Download, title: t('landing.feature4Title'), desc: t('landing.feature4Desc') },
  ]

  const faqs = [
    { q: t('seo.q1'), a: t('seo.a1') },
    { q: t('seo.q4'), a: t('seo.a4') },
    { q: t('seo.q5'), a: t('seo.a5') },
    { q: t('seo.q6'), a: t('seo.a6') },
  ]

  const [compressCount, setCompressCount] = useState(0)
  const [totalBytesSaved, setTotalBytesSaved] = useState(0)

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

  const isZh = locale === 'zh'

  if (!mounted) {
    return (
      <div className="mx-auto max-w-[1000px] px-4 py-6 sm:py-10">
        <Link href={`/${locale}`} className="mb-6 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-neutral-500 transition-colors hover:text-brand-600">
          <ArrowLeft className="h-3.5 w-3.5" /> {isZh ? '返回工具' : 'Back to Tool'}
        </Link>
        <section className="mb-8">
          <h1 className="text-[26px] font-extrabold tracking-tight text-neutral-900 sm:text-[38px]">{t('landing.featuresTitle')}</h1>
          <p className="mt-2.5 text-[14px] text-neutral-600">{t('hero.subtitle')}</p>
        </section>
        <LandingContent compressCount={compressCount} totalBytesSaved={totalBytesSaved} trustBadges={trustBadges} features={features} steps={steps} faqs={faqs} locale={locale} t={t} />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1000px] px-4 py-6 sm:py-10">
      {/* Back to tool */}
      <Link href={`/${locale}`} className="mb-6 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-neutral-500 transition-colors hover:text-brand-600">
        <ArrowLeft className="h-3.5 w-3.5" /> {isZh ? '返回工具' : 'Back to Tool'}
      </Link>

      {/* Hero */}
      <section className="mb-10">
        <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-[11.5px] font-bold text-brand-700">
          <Shield className="h-3.5 w-3.5" /> {t('hero.badge')}
        </span>
        <h1 className="max-w-2xl text-[28px] font-extrabold leading-[1.12] tracking-tight text-neutral-900 sm:text-[46px]">
          <span>{t('hero.title')}</span>{' '}
          <span className="text-gradient">{t('hero.highlight')}</span>
        </h1>
        <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-neutral-600 sm:text-[16px]">
          {t('hero.subtitle')}
        </p>

        {/* CTA to tool */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href={`/${locale}`} className="btn-primary px-6 py-3 text-[14px]">
            {t('cta.start')} <ArrowRight className="h-4 w-4" />
          </Link>
          {!isCn && (
            <Link
              href={`/${locale}/pro`}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-4 py-2.5 text-[13.5px] font-bold text-amber-700 transition-colors hover:border-amber-300 hover:bg-amber-100"
            >
              <Crown className="h-4 w-4" /> {t('cta.pro')}
            </Link>
          )}
        </div>
        <p className="mt-3 text-[12px] text-neutral-400">{t('cta.subtitle')}</p>
      </section>

      <LandingContent compressCount={compressCount} totalBytesSaved={totalBytesSaved} trustBadges={trustBadges} features={features} steps={steps} faqs={faqs} locale={locale} t={t} />
    </div>
  )
}

function LandingContent({ compressCount, totalBytesSaved, trustBadges, features, steps, faqs, locale, t }: {
  compressCount: number; totalBytesSaved: number;
  trustBadges: { icon: any; label: string }[];
  features: { icon: any; title: string; desc: string }[];
  steps: { icon: any; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  locale: string; t: any;
}) {
  const isZh = locale === 'zh'

  return (
    <div className="space-y-12">
      {/* Trust Badges + Stats */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {trustBadges.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3 rounded-2xl border border-neutral-200/70 bg-white p-4">
            <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Icon className="h-4.5 w-4.5" />
            </span>
            <span className="text-[12.5px] font-semibold text-neutral-700">{label}</span>
          </div>
        ))}
      </div>

      {compressCount > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:max-w-md">
          <div className="rounded-2xl border border-neutral-200/70 bg-white px-4 py-3.5">
            <div className="tabular text-xl font-extrabold text-neutral-900">{compressCount.toLocaleString()}</div>
            <div className="mt-0.5 text-[11.5px] text-neutral-500">{isZh ? '已压缩' : 'Compressed'}</div>
          </div>
          {totalBytesSaved > 0 && (
            <div className="rounded-2xl border border-neutral-200/70 bg-white px-4 py-3.5">
              <div className="tabular text-xl font-extrabold text-brand-600">{formatFileSize(totalBytesSaved)}</div>
              <div className="mt-0.5 text-[11.5px] text-neutral-500">{isZh ? '已节省' : 'Saved'}</div>
            </div>
          )}
        </div>
      )}

      {/* Feature Highlights — 4 cards */}
      <section>
        <p className="eyebrow mb-2 flex items-center gap-1.5"><Sparkles className="h-3 w-3" />{isZh ? '功能' : 'Features'}</p>
        <h2 className="section-title mb-5">{t('landing.featuresTitle')}</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group flex gap-4 rounded-2xl border border-neutral-200/70 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-100">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h3 className="mb-1 text-[13.5px] font-bold text-neutral-900">{title}</h3>
                <p className="text-[12.5px] leading-relaxed text-neutral-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works — 3 steps */}
      <section>
        <p className="eyebrow mb-2">{isZh ? '流程' : 'How it works'}</p>
        <h2 className="section-title mb-5">{t('steps.heading')}</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {steps.map(({ icon: Icon, title, desc }, idx) => (
            <div key={idx} className="relative rounded-2xl border border-neutral-200/70 bg-white p-5">
              <span className="absolute right-4 top-4 text-[28px] font-extrabold leading-none text-neutral-100">0{idx + 1}</span>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-sky-500 text-white shadow-[0_8px_18px_-10px_rgba(124,92,255,0.9)]">
                <Icon className="h-5 w-5" />
              </span>
              <div className="mt-3 text-[13.5px] font-bold text-neutral-900">{title}</div>
              <p className="mt-1 text-[12.5px] leading-relaxed text-neutral-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ — 2×2 grid */}
      <section>
        <p className="eyebrow mb-2">{isZh ? '答疑' : 'FAQ'}</p>
        <h2 className="section-title mb-5">{t('seo.faq')}</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {faqs.map(({ q, a }, idx) => (
            <div key={idx} className="rounded-2xl border border-neutral-200/70 bg-white p-5">
              <div className="mb-2 text-[13.5px] font-bold text-neutral-900">{q}</div>
              <p className="text-[12.5px] leading-relaxed text-neutral-500">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="rounded-3xl border border-neutral-200/70 bg-gradient-to-br from-brand-50 via-white to-sky-50 p-8 text-center">
        <h2 className="text-[20px] font-extrabold tracking-tight text-neutral-900 sm:text-[24px]">
          {isZh ? '现在就把图片压小' : 'Shrink your images now'}
        </h2>
        <p className="mt-1.5 text-[13px] text-neutral-500">
          {isZh ? '不用注册、不用上传，拖进去就行。' : 'No signup, no upload — just drop it in.'}
        </p>
        <Link href={`/${locale}`} className="btn-primary mt-5 px-6 py-3 text-[14px]">
          {t('cta.start')} <ArrowRight className="h-4 w-4" />
        </Link>
        <p className="mt-3 text-[12px] text-neutral-400">{t('cta.subtitle')}</p>
      </section>

      {/* Bottom links */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {[
          { href: '', zh: '返回首页', en: 'Home', icon: Home },
          { href: 'help', zh: '帮助中心', en: 'Help', icon: GraduationCap },
          { href: 'about', zh: '关于我们', en: 'About', icon: Lightbulb },
          { href: 'contact', zh: '联系我们', en: 'Contact', icon: Mail },
        ].map(item => (
          <Link
            key={item.href || 'home'}
            href={`/${locale}${item.href ? '/' + item.href : ''}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-[12.5px] font-semibold text-neutral-600 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700"
          >
            <item.icon className="h-3.5 w-3.5 text-neutral-400" />
            {isZh ? item.zh : item.en}
          </Link>
        ))}
      </div>
    </div>
  )
}