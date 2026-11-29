/**
 * TIFF decoding helpers.
 *
 * Browsers (Chrome/Edge) cannot decode TIFF via createImageBitmap, so we use
 * UTIF.js — a small MIT-licensed decoder (~60KB, lazy-loaded) that supports
 * uncompressed, LZW, Deflate/ZIP, PackBits and JPEG-in-TIFF.
 *
 * `decodeTIFFToImageData` is DOM-free and safe to call from the compression
 * Web Worker. `createTIFFPreview` additionally needs OffscreenCanvas to turn
 * the decoded pixels into a PNG blob URL for the file card thumbnail.
 */

export function isTIFF(file: { type?: string | null; name?: string | null }): boolean {
  const type = (file.type || '').toLowerCase()
  if (type === 'image/tiff' || type === 'image/tif') return true
  const name = (file.name || '').toLowerCase()
  return /\.tiff?$/.test(name)
}

async function loadUTIF(): Promise<any> {
  const mod: any = await import('utif')
  return mod?.default || mod
}

/** Decode the first page of a TIFF file into RGBA pixels. */
export async function decodeTIFFToImageData(buffer: ArrayBuffer): Promise<ImageData> {
  const UTIF = await loadUTIF()

  let ifds: any[]
  try {
    ifds = UTIF.decode(buffer)
  } catch {
    throw new Error('TIFF 解码失败：文件格式不受支持')
  }
  if (!ifds || ifds.length === 0) throw new Error('TIFF 解码失败：没有图像数据')

  const ifd = ifds[0]
  UTIF.decodeImage(buffer, ifd)

  const width = ifd.width || ifd.t256?.[0] || 0
  const height = ifd.height || ifd.t257?.[0] || 0
  if (!width || !height) throw new Error('TIFF 解码失败：图片尺寸无效')

  const rgba = UTIF.toRGBA8(ifd)
  if (!rgba || rgba.length < width * height * 4) {
    throw new Error('TIFF 解码失败：像素数据不完整')
  }

  // Copy into a clamped view — UTIF may return a subarray sharing its buffer.
  const data = new Uint8ClampedArray(rgba.buffer, rgba.byteOffset, width * height * 4)
  return new ImageData(data, width, height)
}

/** Decode a TIFF File and return a PNG blob URL + dimensions for previews. */
export async function createTIFFPreview(file: File): Promise<{ url: string; width: number; height: number }> {
  const buffer = await file.arrayBuffer()
  const image = await decodeTIFFToImageData(buffer)

  const canvas = new OffscreenCanvas(image.width, image.height)
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 创建失败')
  ctx.putImageData(image, 0, 0)
  const blob = await canvas.convertToBlob({ type: 'image/png' })

  return { url: URL.createObjectURL(blob), width: image.width, height: image.height }
}
