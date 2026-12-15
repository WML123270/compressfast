import { notFound } from 'next/navigation'
import { TOOLS, TOOL_SLUGS } from '@/lib/tool-pages'
import type { Metadata } from 'next'
import type { ComponentType } from 'react'
import dynamic from 'next/dynamic'
import { ChevronDown, ArrowLeft, ArrowRight, Lock, Zap } from 'lucide-react'
import Link from 'next/link'
import { ToolJsonLd } from '@/components/seo/ToolJsonLd'
import { toolGlyph } from '@/lib/tool-glyphs'

// Client components for the interactive tool area
const ToolClient = dynamic(() => import('./ToolClient'), { ssr: false })
const ImageToPdfClient = dynamic(() => import('./ImageToPdfClient'), { ssr: false })
const MergePdfClient = dynamic(() => import('./MergePdfClient'), { ssr: false })
const SplitPdfClient = dynamic(() => import('./SplitPdfClient'), { ssr: false })
const CompressPdfClient = dynamic(() => import('./CompressPdfClient'), { ssr: false })
const PdfToImageClient = dynamic(() => import('./PdfToImageClient'), { ssr: false })
const CropImageClient = dynamic(() => import('./CropImageClient'), { ssr: false })
const StitchImagesClient = dynamic(() => import('./StitchImagesClient'), { ssr: false })
const BlurImageClient = dynamic(() => import('./BlurImageClient'), { ssr: false })
const PngToIcoClient = dynamic(() => import('./PngToIcoClient'), { ssr: false })
const ImageToBase64Client = dynamic(() => import('./ImageToBase64Client'), { ssr: false })
const IdPhotoClient = dynamic(() => import('./IdPhotoClient'), { ssr: false })
const SplitImageClient = dynamic(() => import('./SplitImageClient'), { ssr: false })

const PDF_CLIENTS: Record<string, ComponentType> = {
  'image-to-pdf': ImageToPdfClient,
  'merge-pdf': MergePdfClient,
  'split-pdf': SplitPdfClient,
  'compress-pdf': CompressPdfClient,
  'pdf-to-jpg': PdfToImageClient,
}

// Tools with a bespoke UI that is not the shared compression client
const SPECIAL_CLIENTS: Record<string, ComponentType> = {
  ...PDF_CLIENTS,
  'crop-image': CropImageClient,
  'stitch-images': StitchImagesClient,
  'blur-image': BlurImageClient,
  'png-to-ico': PngToIcoClient,
  'image-to-base64': ImageToBase64Client,
  'id-photo': IdPhotoClient,
  'split-image': SplitImageClient,
}

interface Props { params: { tool: string; lang: string } }

export function generateStaticParams() {
  const params: { lang: string; tool: string }[] = []
  for (const lang of ['en', 'zh']) {
    for (const tool of TOOL_SLUGS) {
      params.push({ lang, tool })
    }
  }
  return params
}

export function generateMetadata({ params }: Props): Metadata {
  const tool = TOOLS[params.tool]
  if (!tool) return {}

  const isZh = params.lang === 'zh'
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://compressfast.site'

  return {
    title: isZh ? tool.titleZh : tool.titleEn,
    description: isZh ? tool.descriptionZh : tool.descriptionEn,
    keywords: tool.keywords,
    alternates: {
      languages: {
        'en': `/en/tools/${params.tool}`,
        'zh': `/zh/tools/${params.tool}`,
        'x-default': `/en/tools/${params.tool}`,
      },
      canonical: `${siteUrl}/${params.lang}/tools/${params.tool}`,
    },
    openGraph: {
      title: isZh ? tool.titleZh : tool.titleEn,
      description: isZh ? tool.descriptionZh : tool.descriptionEn,
      type: 'website',
      siteName: 'CompressFast',
      images: [{ url: '/icon-512.png', width: 512, height: 512 }],
    },
    other: {
      'baidu_union_verify': 'e54d348ba3c0ecd5bd0cb95aa9e8d480',
    },
  }
}

export default function ToolPage({ params }: Props) {
  const tool = TOOLS[params.tool]
  if (!tool) notFound()

  const isZh = params.lang === 'zh'
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://compressfast.site'
  const SpecialClient = SPECIAL_CLIENTS[params.tool]
  const isPdfTool = Boolean(PDF_CLIENTS[params.tool])
  const isStitchTool = params.tool === 'stitch-images'
  const targetKB = tool.defaultSettings?.targetKB
  const isTargetSizeTool = Boolean(targetKB && params.tool.startsWith('compress-to-'))
  const isBlurTool = params.tool === 'blur-image'
  const isIcoTool = params.tool === 'png-to-ico'
  const isBase64Tool = params.tool === 'image-to-base64'
  const isIdPhotoTool = params.tool === 'id-photo'
  const isSplitTool = params.tool === 'split-image'
  const isUtilityTool = isBlurTool || isIcoTool || isBase64Tool || isIdPhotoTool || isSplitTool
  const Glyph = toolGlyph(params.tool)

  return (
    <div className="mx-auto max-w-[1000px] px-4 py-6 sm:py-9">
      {/* JSON-LD Structured Data */}
      <ToolJsonLd tool={tool} lang={params.lang} siteUrl={siteUrl} />

      {/* 面包屑 */}
      <div className="mb-5 flex items-center gap-2 text-[12.5px] text-neutral-400">
        <Link href={`/${params.lang}`} className="transition-colors hover:text-brand-600">
          {isZh ? '首页' : 'Home'}
        </Link>
        <span className="text-neutral-300">/</span>
        <Link href={`/${params.lang}/tool`} className="transition-colors hover:text-brand-600">
          {isZh ? '全部工具' : 'Tools'}
        </Link>
        <span className="text-neutral-300">/</span>
        <span className="truncate text-neutral-600">{isZh ? tool.heroTitleZh : tool.heroTitleEn}</span>
      </div>

      {/* Hero */}
      <section className="mb-6">
        <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-[11.5px] font-bold text-brand-700">
          <Glyph className="h-3.5 w-3.5" />
          {isZh ? '浏览器本地处理' : 'Runs in your browser'}
        </span>
        <h1 className="text-[26px] font-extrabold leading-tight tracking-tight text-neutral-900 sm:text-[38px]">
          {isZh ? tool.heroTitleZh : tool.heroTitleEn}
        </h1>
        <p className="mt-2.5 max-w-2xl text-[14px] leading-relaxed text-neutral-600 sm:text-[15.5px]">
          {isZh ? tool.heroSubZh : tool.heroSubEn}
        </p>
      </section>

      {/* Page-level notice (e.g. AVIF is Pro-only, TIFF multi-page limit) */}
      {tool.callout && (
        <section className="mb-5 rounded-2xl border border-amber-200/80 bg-gradient-to-b from-amber-50 to-white p-4 text-[13px] leading-relaxed text-amber-900">
          <p>{isZh ? tool.callout.zh : tool.callout.en}</p>
          {tool.callout.pro && (
            <Link
              href={`/${params.lang}/pro`}
              className="mt-2 inline-flex items-center gap-1 font-bold text-amber-700 underline underline-offset-2 hover:text-amber-900"
            >
              {isZh ? '查看 Pro 权益' : 'See Pro benefits'}
              <ArrowRight className="h-3 w-3" />
            </Link>
          )}
        </section>
      )}

      {/* Interactive Tool Area */}
      <div className="mb-8">
        {SpecialClient
          ? <SpecialClient />
          : <ToolClient key={params.tool} defaultSettings={tool.defaultSettings} />}
      </div>

      {/* Content Intro — explains what this tool does with SEO-rich text */}
      <section className="prose-page rounded-2xl border border-neutral-200/70 bg-white p-5 sm:p-6">
        <p>
          {isZh ? tool.descriptionZh : tool.descriptionEn}
        </p>
        <p>
          {isUtilityTool
            ? (isZh
                ? isBlurTool
                  ? '图片模糊/马赛克完全在浏览器本地运行：解码、像素处理、导出都在你的设备上完成，不上传、无水印。整图处理适合隐藏背景或敏感文字；只遮挡局部区域时，先用「裁剪图片」截出区域再打码。'
                  : isIcoTool
                    ? 'PNG 转 ICO 在浏览器本地完成：图片被缩放到多个尺寸并打包成真正的多尺寸 .ico，全程不上传。建议上传正方形图片（≥256×256），非正方形会按中心裁切。'
                    : isIdPhotoTool
                      ? '证件照制作同样在浏览器本地完成：约 1.3MB 的人脸模型自动构图，约 4.4MB 的人像分割模型抠出人物，再按所选底色合成，并按 300/600DPI 的精确像素尺寸输出（支持自定义尺寸）。照片不上传、无水印。注意各地受理机构对尺寸、底色和头部比例的要求不同，提交前请核对官方规定。'
                      : isSplitTool
                        ? '图片切割完全在浏览器本地完成：图片解码后按所选行列逐块绘制、编码并打包成 ZIP，全程不上传。九宫格发朋友圈/小红书时建议选 3×3 + 正方形裁剪，按文件名 1-1 到 3-3 的顺序上传。'
                        : '图片转 Base64 在浏览器本地编码：文件不会上传，直接生成 Data URI、HTML 或 CSS 片段，可一键复制。Base64 体积通常比原文件大 33%，更适合小图标而不是大图。'
                : isBlurTool
                  ? 'The blur and mosaic tool runs entirely in your browser: decoding, pixel processing and export all happen on your device — no upload, no watermark. Whole-image treatment works well for hiding backgrounds and text; to mask only a small area, crop it first and then blur it.'
                  : isIcoTool
                    ? 'PNG to ICO runs locally in your browser: the image is resized to several sizes and packed into a real multi-size .ico — nothing is uploaded. A square image (≥256×256) works best; non-square images are center-cropped.'
                    : isIdPhotoTool
                      ? 'The ID photo maker runs locally: a 1.3MB face model frames the crop, a 4.4MB segmentation model cuts out the portrait, and the result is composited onto the background you choose and rendered at the exact 300 or 600 DPI pixel size, including custom sizes. Your photo is never uploaded, and there is no watermark. Check the official requirements of the office receiving the photo — size, background color and head ratio rules vary.'
                      : isSplitTool
                        ? 'The splitter runs entirely in your browser: the image is decoded, sliced into the grid you choose, encoded and packed into a ZIP locally — nothing is uploaded. For a nine-grid post on WeChat Moments or Instagram, use 3×3 with square crop and upload the tiles in filename order 1-1 … 3-3.'
                        : 'Image to Base64 encodes locally in your browser: the file is never uploaded, and you get a Data URI, HTML or CSS snippet ready to copy. Base64 is about 33% larger than the original, so it suits small icons rather than large photos.')
            : isTargetSizeTool
            ? (isZh
                ? `这个页面已经把 ${targetKB}KB 预设为目标大小，其余复用极速压图的本地压缩器：文件在浏览器内解码，按目标反复搜索画质与缩放，再编码导出，全程不上传。能否达标通常取决于尺寸——如果压缩后仍超过 ${targetKB}KB，用「调整尺寸」降低宽高，或把输出格式改为 WebP/JPEG，是最有效的办法。`
                : `This page presets ${targetKB}KB as the target and reuses the CompressFast local compressor: the file is decoded in your browser, quality and scale are searched against the target, and the result is encoded locally — no upload at any point. Dimensions usually decide success: if the result still exceeds ${targetKB}KB, lower the width/height in Resize or switch the output to WebP/JPEG.`)
            : isPdfTool
            ? (isZh
                ? '极速压图的 PDF 工具（合并、拆分、压缩、PDF 转图片、图片转 PDF）全部在浏览器本地运行——文件不会上传到任何服务器，敏感文档更安全，也省去上传下载的等待。'
                : 'Every CompressFast PDF tool — merge, split, compress, PDF-to-image and image-to-PDF — runs in your browser. Files are never uploaded to a server, so sensitive documents stay safe and there is no upload/download wait.')
            : isStitchTool
              ? (isZh
                  ? '极速压图的图片拼接工具完全在浏览器本地运行：逐张读取、绘制到画布、合成导出，全程没有上传请求。聊天截图、票据和私人照片拼成长图后，可以再用压缩工具或转 WebP 进一步缩小体积。'
                  : 'The CompressFast image stitcher runs entirely in your browser: each file is read, drawn to a canvas and exported locally, with no upload request. After stitching screenshots or photos into a long image, run the result through the compressor or convert it to WebP to shrink it further.')
              : (isZh
                  ? '极速压图是一款纯浏览器端图片处理工具——压缩过程不需要上传文件到任何服务器。你的文件始终留在自己的设备上，处理速度快，隐私绝对安全。'
                  : 'CompressFast is a pure browser-side image processing tool — no files are ever uploaded to any server during compression. Your files stay on your device, processing is fast, and privacy is absolute.')}
        </p>
      </section>

      {/* Size-chart guide link (ID photo) */}
      {isIdPhotoTool && (
        <section className="mt-4 rounded-2xl border border-cyan-200/70 bg-cyan-50/60 p-4 text-[13px] leading-relaxed text-neutral-700">
          {isZh ? '不确定该选哪个尺寸？看' : 'Not sure which size to choose? Read the'}{' '}
          <Link
            href={`/${params.lang}/guides/id-photo-sizes`}
            className="font-bold text-brand-600 underline underline-offset-2 hover:text-brand-700"
          >
            {isZh ? '证件照尺寸大全' : 'ID photo size chart'}
          </Link>
          {isZh
            ? '（一寸/二寸/护照/签证对照表，含毫米、像素、底色和头部比例）。'
            : ' — 1-inch, 2-inch, passport and visa sizes in mm and pixels, with background and head-ratio rules.'}
        </section>
      )}

      {/* Detailed Usage Guide */}
      {((isZh && tool.detailedGuideZh) || (!isZh && tool.detailedGuideEn)) && (
        <section className="mt-10">
          <p className="eyebrow mb-2">{isZh ? '使用指南' : 'Guide'}</p>
          <h2 className="section-title mb-4">
            {isZh ? '详细使用指南' : 'Detailed Usage Guide'}
          </h2>
          <div className="prose-page rounded-2xl border border-neutral-200/70 bg-white p-5 sm:p-6">
            {(isZh ? tool.detailedGuideZh! : tool.detailedGuideEn!).split('\n\n').filter(Boolean).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>
      )}

      {/* Benefits */}
      <section className="mt-10">
        <p className="eyebrow mb-2">{isZh ? '优势' : 'Benefits'}</p>
        <h2 className="section-title mb-4">
          {isZh ? '为什么选择我们？' : 'Why Choose CompressFast?'}
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {tool.benefits.map((b, i) => (
            <div
              key={i}
              className="group rounded-2xl border border-neutral-200/70 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-100 bg-neutral-50 text-[16px] transition-colors group-hover:border-brand-100 group-hover:bg-brand-50">
                {b.icon}
              </span>
              <h3 className="mt-3 text-[13.5px] font-bold text-neutral-900">{isZh ? b.titleZh : b.titleEn}</h3>
              <p className="mt-1 text-[12.5px] leading-relaxed text-neutral-500">{isZh ? b.descZh : b.descEn}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How To */}
      <section className="mt-10">
        <p className="eyebrow mb-2">{isZh ? '流程' : 'How it works'}</p>
        <h2 className="section-title mb-4">
          {isZh ? '三步完成' : 'How It Works'}
        </h2>
        <div className="space-y-2.5">
          {tool.howTo.map((step, i) => (
            <div key={i} className="flex items-start gap-4 rounded-2xl border border-neutral-200/70 bg-white p-4">
              <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-sky-500 text-[13px] font-extrabold text-white shadow-[0_6px_14px_-6px_rgba(124,92,255,0.8)]">
                {step.step}
              </div>
              <div className="min-w-0">
                <h3 className="text-[13.5px] font-bold text-neutral-900">{isZh ? step.titleZh : step.titleEn}</h3>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-neutral-500">{isZh ? step.descZh : step.descEn}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-10">
        <p className="eyebrow mb-2">{isZh ? '答疑' : 'FAQ'}</p>
        <h2 className="section-title mb-4">
          {isZh ? '常见问题' : 'FAQ'}
        </h2>
        <div className="space-y-2">
          {tool.faqs.map((faq, i) => (
            <details key={i} className="group overflow-hidden rounded-xl border border-neutral-200/70 bg-white transition-colors open:border-brand-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-neutral-50/70 sm:px-5">
                <span className="text-[13.5px] font-semibold text-neutral-900">{isZh ? faq.qZh : faq.qEn}</span>
                <ChevronDown className="h-4 w-4 flex-none text-neutral-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-4 pb-4 text-[12.5px] leading-relaxed text-neutral-600 sm:px-5">{isZh ? faq.aZh : faq.aEn}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Related Tools */}
      <section className="mt-10">
        <p className="eyebrow mb-2">{isZh ? '相关' : 'Related'}</p>
        <h2 className="section-title mb-4">
          {isZh ? '相关工具' : 'Related Tools'}
        </h2>
        <div className="flex flex-wrap gap-2">
          {tool.relatedTools.map(slug => {
            const related = TOOLS[slug]
            if (!related) return null
            const RelatedGlyph = toolGlyph(slug)
            return (
              <Link
                key={slug}
                href={`/${params.lang}/tools/${slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-[12.5px] font-semibold text-neutral-600 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700 hover:shadow-sm"
              >
                <RelatedGlyph className="h-3.5 w-3.5 text-neutral-400" />
                {isZh ? related.heroTitleZh : related.heroTitleEn}
              </Link>
            )
          })}
        </div>
      </section>

      {/* Breadcrumb-like link back */}
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2 border-t border-neutral-200/70 pt-6">
        <Link
          href={`/${params.lang}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-[12.5px] font-semibold text-neutral-600 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {isPdfTool
            ? (isZh ? '返回首页，浏览更多工具' : 'Back home')
            : isStitchTool
              ? (isZh ? '返回首页，浏览更多工具' : 'Back home')
              : isTargetSizeTool
                ? (isZh ? '返回首页，浏览更多工具' : 'Back home')
                : isUtilityTool
                  ? (isZh ? '返回首页，浏览更多工具' : 'Back home')
                  : (isZh ? '返回首页，压缩更多图片' : 'Back home')}
        </Link>
        <Link
          href={`/${params.lang}/tool`}
          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-[12.5px] font-semibold text-neutral-600 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700"
        >
          <Lock className="h-3.5 w-3.5" />
          {isZh ? '全部工具' : 'All tools'}
        </Link>
        <Link
          href={`/${params.lang}/pro`}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-600 to-sky-500 px-4 py-2 text-[12.5px] font-bold text-white transition-all hover:brightness-105"
        >
          <Zap className="h-3.5 w-3.5" />
          {isZh ? '升级 Pro' : 'Go Pro'}
        </Link>
      </div>
    </div>
  )
}