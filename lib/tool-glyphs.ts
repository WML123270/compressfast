import {
  Minimize2, Repeat, FileText, Sparkles, Scissors, Maximize2, Crop,
  Layers, Code2, Eraser, SlidersHorizontal, Image as ImageIcon, Camera, Files,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/**
 * 工具的线性图标映射 —— 取代 emoji。
 *
 * 全站工具宫格、菜单、详情页角落都用同一套图标，避免「每个卡片一张表情」的杂糅感。
 * 按 slug 关键词归类，新增工具会自动落到默认图标，不需要同步维护清单。
 */
export function toolGlyph(slug: string): LucideIcon {
  const s = slug.toLowerCase()

  if (s.includes('remove') || s.includes('blur')) return Eraser
  if (s.includes('upscale')) return Maximize2
  if (s.includes('id-photo')) return Camera
  if (s.includes('pdf')) return FileText
  if (s.includes('merge') || s.includes('stitch') || s.includes('combine')) return Files
  if (s.includes('ico')) return Layers
  if (s.includes('base64')) return Code2
  if (s.includes('crop') || s.includes('split') || s.includes('resize')) return Crop
  if (s.includes('compress') || s.includes('100kb')) return Minimize2
  if (s.includes('metadata')) return Eraser
  if (s.includes('convert') || s.startsWith('to-') || s.includes('-to-')) return Repeat
  if (s.includes('analyz') || s.includes('adjust')) return SlidersHorizontal
  if (s.includes('image')) return ImageIcon
  return Sparkles
}

/** 工具有没有「招牌」属性 —— Pro 卡片的图标单独给 */
export const AI_GLYPHS = { removeBg: Scissors, upscale: Maximize2 }