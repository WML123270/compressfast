'use client'

import Image from 'next/image'
import { useCallback, useRef, useState } from 'react'
import { ArrowRight, Images, Zap, Share2, ShieldCheck, Camera } from 'lucide-react'
import { useCompressionStore } from '@/lib/store/compression-store'
import { getLimits } from '@/lib/compression/types'
import { formatFileSize } from '@/lib/compression/utils'
import { useT } from '@/lib/i18n/context'

/**
 * 首页首屏（新版视觉：彩色 bento + 玻璃球主视觉）
 * 只在没有文件时展示，上传逻辑与 DropZone 共用 addFiles。
 */
export function HeroBento() {
  const { locale } = useT()
  const isZh = locale === 'zh'
  const { addFiles, isPro } = useCompressionStore()
  const limits = getLimits(isPro)
  const inputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)

  const accept = useCallback((list: FileList | null) => {
    if (!list || list.length === 0) return
    const images = Array.from(list).filter(f => f.type.startsWith('image/'))
    if (images.length > 0) addFiles(images)
  }, [addFiles])

  const tools = [
    { icon: Images, zh: '拖拽上传', en: 'Drag & drop' },
    { icon: Zap, zh: '批量压缩', en: 'Batch' },
    { icon: Share2, zh: '极速处理', en: 'Blazing fast' },
  ]

  const features = [
    { icon: Images, zh: '批量压缩', zhSub: '多张图片，一键搞定', en: 'Batch compress', enSub: 'Many images, one click' },
    { icon: Zap, zh: '极速处理', zhSub: '更快，更轻，更高效', en: 'Blazing fast', enSub: 'Faster, lighter, sharper' },
    { icon: Share2, zh: '轻松分享', zhSub: '适配多种场景与设备', en: 'Share anywhere', enSub: 'Fits every scene and device' },
  ]

  return (
    <section className="relative overflow-hidden">
      {/* 背景彩色光晕（底部用蒙版淡出，避免与下方内容出现硬边） */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          maskImage: 'linear-gradient(to bottom, #000 0%, #000 74%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 74%, transparent 100%)',
        }}
      >
        <div className="absolute -left-40 -top-52 h-[560px] w-[760px] rounded-full bg-[#96C4FF]/50 blur-[90px]" />
        <div className="absolute -right-32 -top-44 h-[520px] w-[680px] rounded-full bg-[#BA9EFF]/50 blur-[90px]" />
        <div className="absolute right-20 -top-16 h-[400px] w-[440px] rounded-full bg-[#FFB0D6]/40 blur-[90px]" />
        <div className="absolute -left-28 bottom-[-160px] h-[400px] w-[560px] rounded-full bg-[#96E2F5]/40 blur-[90px]" />
      </div>

      <div className="relative mx-auto max-w-[1180px] px-4 pb-1 pt-6 sm:pt-9">
        <div className="grid gap-3.5 lg:grid-cols-[minmax(0,1fr)_348px]">

          {/* 左：主卡片 + 功能卡 */}
          <div className="flex flex-col gap-3.5">

            <div
              onDragOver={e => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={e => { e.preventDefault(); setDragOver(false); accept(e.dataTransfer.files) }}
              className={[
                'relative overflow-hidden rounded-[26px] border bg-white/80 p-5 backdrop-blur-sm transition-colors sm:p-8',
                'shadow-[0_24px_60px_-30px_rgba(96,112,180,0.55)]',
                dragOver ? 'border-[#6C7CFF] bg-white' : 'border-white/90',
              ].join(' ')}
              data-region="hero"
            >
              <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,1fr)_auto]">

                {/* 文案 */}
                <div className="relative z-10">
                  <h1 className="text-[38px] font-black leading-[1.06] tracking-tight text-neutral-900 sm:text-[52px] lg:text-[62px]">
                    <span className="block">{isZh ? '图片' : 'Images,'}</span>
                    <span className="relative inline-block">
                      {isZh ? '压得更小' : 'Smaller.'}
                      <svg
                        className="absolute -bottom-1 left-0 h-2.5 w-full"
                        viewBox="0 0 220 12" preserveAspectRatio="none" fill="none" aria-hidden="true"
                      >
                        <path d="M2 8C44 2.5 108 1.6 218 5" stroke="#FF8A3D" strokeWidth="5" strokeLinecap="round" />
                        <path d="M8 11.4C54 8 120 7 204 9.6" stroke="#FF8A3D" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
                      </svg>
                    </span>
                  </h1>

                  <p className="mt-5 max-w-[400px] text-[14px] leading-relaxed text-neutral-600 sm:text-[15.5px]">
                    {isZh
                      ? '在保持画质的前提下，让图片更轻，分享更快'
                      : 'Keep the quality, cut the weight — lighter images, faster sharing.'}
                  </p>

                  <div className="mt-5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => inputRef.current?.click()}
                      className="group flex h-14 min-w-0 flex-1 items-center justify-between gap-2 rounded-full bg-gradient-to-r from-[#4E8DFF] via-[#6C7CF8] to-[#9B5CF6] pl-5 pr-1.5 text-white shadow-[0_16px_34px_-14px_rgba(96,112,246,0.95)] transition-transform active:scale-[0.99] sm:h-16"
                    >
                      <span className="truncate text-[14px] font-semibold sm:text-[15px]">
                        {isZh ? '点击或拖拽图片' : 'Click or drop'}
                      </span>
                      <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-white/25 sm:h-12 sm:w-12">
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => cameraInputRef.current?.click()}
                      title={isZh ? '拍照压缩' : 'Use camera'}
                      aria-label={isZh ? '拍照压缩' : 'Use camera'}
                      className="flex h-14 flex-none items-center gap-1.5 rounded-full border border-[#C9D4FF] bg-white/85 px-4 text-[13.5px] font-semibold text-[#4E63E8] shadow-[0_12px_26px_-18px_rgba(96,112,246,0.9)] backdrop-blur-sm transition-colors hover:border-[#A99BF6] hover:text-[#6B4FE4] sm:h-16 lg:w-16 lg:justify-center lg:px-0"
                    >
                      <Camera className="h-5 w-5" strokeWidth={1.9} />
                      <span className="whitespace-nowrap lg:hidden">{isZh ? '拍照' : 'Camera'}</span>
                    </button>

                    <input
                      ref={inputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={e => { accept(e.target.files); e.target.value = '' }}
                    />
                    <input
                      ref={cameraInputRef}
                      type="file"
                      accept="image/*"
                      capture="environment"
                      multiple
                      className="hidden"
                      onChange={e => { accept(e.target.files); e.target.value = '' }}
                    />
                  </div>

                  <p className="mt-3.5 text-[12px] leading-relaxed text-neutral-500">
                    {isZh
                      ? `支持 JPG / PNG / WEBP / HEIC ｜ 最多 ${limits.maxFiles} 张 ｜ 单张 ${formatFileSize(limits.maxSizePerFile)}`
                      : `JPG / PNG / WEBP / HEIC ｜ up to ${limits.maxFiles} files ｜ ${formatFileSize(limits.maxSizePerFile)} each`}
                  </p>
                </div>

                {/* 视觉：玻璃球 + 竖排功能点 */}
                <div className="relative flex items-center justify-center gap-1 sm:gap-3">
                  <div className="relative h-[190px] w-[190px] sm:h-[250px] sm:w-[250px] lg:h-[266px] lg:w-[266px]">
                    <div
                      className="absolute inset-[-10%] rounded-full ring-1 ring-[#A8BCFF]/25"
                      style={{ background: 'radial-gradient(circle, rgba(168,188,255,0.22) 0%, rgba(168,188,255,0.06) 55%, rgba(255,255,255,0) 72%)' }}
                      aria-hidden="true"
                    />
                    <Image
                      src="/images/hero-sphere.webp"
                      alt=""
                      width={760}
                      height={760}
                      priority
                      className="relative h-full w-full object-contain"
                    />
                  </div>

                  <div className="mr-1 hidden flex-col gap-6 rounded-[22px] border-l border-[#A0B2DC]/20 bg-white/50 px-3.5 py-5 sm:flex">
                    {tools.map(({ icon: Icon, zh, en }) => (
                      <div key={zh} className="flex flex-col items-center gap-2">
                        <Icon className="h-6 w-6 text-[#5B6CFF]" strokeWidth={1.7} />
                        <span className="whitespace-nowrap text-[13px] font-medium text-neutral-600">{isZh ? zh : en}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 三个功能卡 */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {features.map(({ icon: Icon, zh, zhSub, en, enSub }) => (
                <div
                  key={zh}
                  className="flex items-center gap-3.5 rounded-[22px] border border-white/90 bg-white/80 p-4 shadow-[0_16px_40px_-28px_rgba(96,112,180,0.6)] backdrop-blur-sm sm:p-5"
                >
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-[#EDF2FF]">
                    <Icon className="h-5 w-5 text-[#4E8DFF]" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[15px] font-bold text-neutral-900">{isZh ? zh : en}</p>
                    <p className="mt-0.5 text-[12.5px] leading-snug text-neutral-500">{isZh ? zhSub : enSub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 右：本地处理数据卡 */}
          <div
            className="flex flex-col justify-between rounded-[26px] border border-white/90 bg-white/80 p-6 shadow-[0_24px_60px_-30px_rgba(96,112,180,0.55)] backdrop-blur-sm"
            data-region="hero-stats"
          >
            <div>
              <div className="flex items-center gap-1.5 text-[14px] font-medium text-neutral-500">
                <ShieldCheck className="h-4 w-4 text-[#6C7CF8]" strokeWidth={2} />
                {isZh ? '本地处理' : 'Local processing'}
              </div>
              <p className="mt-1.5 bg-gradient-to-r from-[#4E8DFF] via-[#7A6BF6] to-[#A75CF6] bg-clip-text text-[62px] font-extrabold leading-none tracking-tight text-transparent sm:text-[72px]">
                100%
              </p>
              <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-neutral-200/70">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-[#4E8DFF] to-[#8B5CF6]" />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div>
                <p className="text-[11.5px] text-neutral-500">{isZh ? '上传服务器' : 'Uploaded'}</p>
                <p className="mt-1 text-[22px] font-bold leading-none text-neutral-900">0 B</p>
              </div>
              <div>
                <p className="text-[11.5px] text-neutral-500">{isZh ? '处理位置' : 'Runs on'}</p>
                <p className="mt-1 text-[15px] font-bold leading-none text-neutral-900">
                  {isZh ? '你的浏览器' : 'Your browser'}
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-neutral-200/80 pt-4">
              <p className="text-[13.5px] font-medium text-neutral-700">
                {isZh ? '文件不出本机，断网也能用' : 'Files never leave your device'}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {['JPG', 'PNG', 'WEBP', 'AVIF'].map((f, i) => (
                  <span
                    key={f}
                    className={
                      i === 0
                        ? 'rounded-full bg-gradient-to-r from-[#4E8DFF] to-[#8B5CF6] px-3.5 py-1.5 text-[11.5px] font-semibold text-white'
                        : 'rounded-full bg-neutral-100 px-3.5 py-1.5 text-[11.5px] font-semibold text-neutral-600'
                    }
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-neutral-100/80 p-3">
              <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-white">
                <Images className="h-4 w-4 text-[#6C7CF8]" strokeWidth={1.8} />
              </span>
              <div>
                <p className="text-[13.5px] font-bold text-neutral-900">{isZh ? '高清画质' : 'Full quality'}</p>
                <p className="text-[11.5px] text-neutral-500">{isZh ? '更小体积' : 'Smaller size'}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}