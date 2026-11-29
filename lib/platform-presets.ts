/**
 * 电商平台主图规格预设
 *
 * 卖家真正需要的不是「压到多小」，而是「符合平台要求」：
 * 正方形画布 + 纯白背景 + 商品占画面固定比例 + 指定像素边长。
 * 这里把各平台官方图片规范固化成一份可复用配置，供 UI 与落地页共用。
 *
 * 说明：各平台规则会调整，数值取「官方文档 + 社区实践」的保守值，
 * 面板上展示给用户时统一标注为「建议」，不作为合规承诺。
 */

import type { CompressionOptions } from './compression/types'

export interface PlatformPreset {
  id: string
  name: string
  nameZh: string
  /** 输出画布边长（正方形，px） */
  size: number
  /** 商品占画布的比例，0.85 = 85% */
  fillRatio: number
  /** 建议 JPEG 质量 */
  quality: number
  outputFormat: 'jpeg' | 'png'
  /** 平台对单图体积的上限（KB），仅用于提示 */
  maxKB: number
  /** 一句话规格说明（面板上展示，也是 AEO 可引用的事实段） */
  requirementEn: string
  requirementZh: string
  /** 卖家最容易踩的坑 */
  tipEn: string
  tipZh: string
}

export const PLATFORM_PRESETS: PlatformPreset[] = [
  {
    id: 'amazon',
    name: 'Amazon',
    nameZh: '亚马逊',
    size: 2000,
    fillRatio: 0.85,
    quality: 85,
    outputFormat: 'jpeg',
    maxKB: 10240,
    requirementEn:
      'Main image: pure white background (RGB 255,255,255), product filling about 85% of the frame, square 1:1, longest side at least 1600px, JPEG, under 10MB.',
    requirementZh:
      '主图要求：纯白背景（RGB 255,255,255）、商品占画面约 85%、正方形 1:1、最长边不低于 1600px、JPEG 格式、小于 10MB。',
    tipEn: 'Images under 1600px lose the zoom function — buyers cannot inspect details.',
    tipZh: '小于 1600px 会失去放大镜功能，买家无法看细节，转化会掉。',
  },
  {
    id: 'shopify',
    name: 'Shopify',
    nameZh: 'Shopify',
    size: 2048,
    fillRatio: 0.88,
    quality: 82,
    outputFormat: 'jpeg',
    maxKB: 200,
    requirementEn:
      'Product images: square works best, 2048×2048 recommended. Keep each file under 200KB so collection pages stay fast.',
    requirementZh:
      '商品图建议正方形，推荐 2048×2048。单张控制在 200KB 以内，否则集合页加载会明显变慢。',
    tipEn: 'Oversized images are the most common cause of a slow product page.',
    tipZh: '图片过大是商品页变慢最常见的原因，直接拉低转化率。',
  },
  {
    id: 'etsy',
    name: 'Etsy',
    nameZh: 'Etsy',
    size: 2000,
    fillRatio: 0.9,
    quality: 85,
    outputFormat: 'jpeg',
    maxKB: 1024,
    requirementEn:
      'Listing photos: 2000px on the shortest side, 4:3 or square, JPEG or PNG, first photo under 1MB.',
    requirementZh:
      '商品图：短边 2000px，比例 4:3 或正方形，JPEG / PNG，首图小于 1MB。',
    tipEn: 'Etsy crops the thumbnail to 4:3 — keep the product centered.',
    tipZh: 'Etsy 缩略图会按 4:3 裁切，商品居中才不会切掉主体。',
  },
  {
    id: 'ebay',
    name: 'eBay',
    nameZh: 'eBay',
    size: 1600,
    fillRatio: 0.9,
    quality: 85,
    outputFormat: 'jpeg',
    maxKB: 1024,
    requirementEn:
      'Photos: minimum 500px on the longest side, 1600px recommended for zoom, square, JPEG or PNG.',
    requirementZh:
      '商品图：最长边至少 500px，推荐 1600px 才支持放大，正方形，JPEG / PNG。',
    tipEn: 'Listings with 1600px images get the zoom feature and more buyers.',
    tipZh: '1600px 以上才有放大镜，买家停留时间更长。',
  },
  {
    id: 'tiktok-shop',
    name: 'TikTok Shop',
    nameZh: 'TikTok Shop',
    size: 1080,
    fillRatio: 0.85,
    quality: 85,
    outputFormat: 'jpeg',
    maxKB: 5120,
    requirementEn:
      'Product images: square 1:1, 1080×1080 recommended, JPEG or PNG, under 5MB.',
    requirementZh:
      '商品图：1:1 正方形，推荐 1080×1080，JPEG / PNG，小于 5MB。',
    tipEn: 'Square only — 3:4 photos get cropped from the sides in the feed.',
    tipZh: '只接受正方形，竖图在信息流里会被左右裁掉。',
  },
]

export const PLATFORM_STORAGE_KEY = 'png-compressor-platform'

/** 把平台规格翻译成压缩参数 */
export function platformOptions(p: PlatformPreset): Partial<CompressionOptions> {
  return {
    quality: p.quality,
    speed: 3,
    lossless: false,
    outputFormat: p.outputFormat,
    resizeWidth: p.size,
    resizeHeight: p.size,
    fitMode: 'pad',
    padColor: '#ffffff',
    productFill: p.fillRatio,
    stripMetadata: true,
    targetKB: 0,
  }
}

/** 当前参数是否正好等于某个平台预设（用于高亮） */
export function matchPlatform(options: CompressionOptions): string | null {
  const hit = PLATFORM_PRESETS.find(
    p =>
      options.resizeWidth === p.size &&
      options.resizeHeight === p.size &&
      options.fitMode === 'pad' &&
      options.outputFormat === p.outputFormat &&
      options.quality === p.quality,
  )
  return hit ? hit.id : null
}
