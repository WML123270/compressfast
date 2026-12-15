'use client'

import { useState, useEffect, useRef } from 'react'
import { Download, Loader2, X, RotateCcw, RotateCw, ChevronDown, ChevronUp, GripVertical, ShieldCheck, FlipHorizontal, FlipVertical, Undo2, CheckSquare, Square, Crop, SlidersHorizontal } from 'lucide-react'
import type { ImageFile, QualityTier } from '@/lib/compression/types'
import { getQualityTier, QUALITY_TIER_COLORS } from '@/lib/compression/types'
import { useCompressionStore } from '@/lib/store/compression-store'
import { formatFileSize, getCompressionRatio } from '@/lib/compression/utils'
import { getExtensionFromType } from '@/lib/utils'
import { generateFilename } from '@/lib/compression/utils'
import { saveAs } from 'file-saver'
import { useT } from '@/lib/i18n/context'
import { ImageCompare } from './ImageCompare'
import { ImageCropModal } from './ImageCropModal'
import { ImageAdjustModal } from './ImageAdjustModal'

interface ImageCardProps { image: ImageFile; index?: number; showDragHandle?: boolean; selected?: boolean; onSelect?: (id: string) => void }

const iconBtn = 'flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900'

export function ImageCard({ image, showDragHandle, selected, onSelect }: ImageCardProps) {
  const { t } = useT()
  const { removeFile, compressOne, rotateImage, flipImage, resetTransform, cropImage, adjustImage, naming } = useCompressionStore()
  const [showPreview, setShowPreview] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [showCrop, setShowCrop] = useState(false)
  const [showAdjust, setShowAdjust] = useState(false)
  const previewBlobUrlRef = useRef<string | null>(null)

  const ratio = image.compressedSize
    ? getCompressionRatio(image.originalSize, image.compressedSize)
    : 0

  useEffect(() => {
    if (showPreview && image.compressedBlob) {
      previewBlobUrlRef.current = URL.createObjectURL(image.compressedBlob)
    }
    return () => {
      if (previewBlobUrlRef.current) {
        URL.revokeObjectURL(previewBlobUrlRef.current)
        previewBlobUrlRef.current = null
      }
    }
  }, [showPreview, image.compressedBlob])

  const handleDownload = async () => {
    if (image.compressedBlob && !downloading) {
      setDownloading(true)
      try {
        let blob: Blob = image.compressedBlob
        // Apply rotation/flip at download time using Canvas API
        if (image.rotation !== 0 || image.flipH || image.flipV) {
          try {
            const bitmap = await createImageBitmap(blob)
            const bw = bitmap.width, bh = bitmap.height
            const swapped = image.rotation === 90 || image.rotation === 270
            const cw = swapped ? bh : bw
            const ch = swapped ? bw : bh
            const canvas = document.createElement('canvas')
            canvas.width = cw; canvas.height = ch
            const ctx = canvas.getContext('2d')!
            ctx.translate(cw / 2, ch / 2)
            ctx.scale(image.flipH ? -1 : 1, image.flipV ? -1 : 1)
            ctx.rotate((image.rotation * Math.PI) / 180)
            ctx.drawImage(bitmap, -bw / 2, -bh / 2, bw, bh)
            bitmap.close()
            blob = await new Promise(resolve => canvas.toBlob(b => resolve(b!), image.compressedBlob!.type, 1.0))
          } catch { /* use original blob */ }
        }

        const name = generateFilename({ ...image, compressedBlob: blob }, naming, 1)
        saveAs(blob, name)
      } finally {
        setDownloading(false)
      }
    }
  }

  return (
    <div className="rounded-2xl border border-neutral-200/70 bg-white p-3 transition-shadow hover:shadow-[0_1px_2px_rgba(20,22,42,0.04),0_18px_40px_-24px_rgba(20,22,42,0.18)] sm:p-3.5">
      <div className="flex items-center gap-3">
        {/* Selection checkbox — only for done images */}
        {image.status === 'done' && onSelect && (
          <button
            onClick={(e) => { e.stopPropagation(); onSelect(image.id) }}
            className={`-ml-1 flex min-h-[28px] min-w-[28px] flex-shrink-0 items-center justify-center p-0.5 transition-colors ${selected ? 'text-brand-600' : 'text-neutral-400 hover:text-neutral-700'}`}
            title={t(selected ? 'card.deselect' : 'card.select')}
          >
            {selected
              ? <CheckSquare className="h-5 w-5" />
              : <Square className="h-5 w-5" />
            }
          </button>
        )}
        {showDragHandle && (
          <div className="-ml-1 flex-shrink-0 cursor-grab text-neutral-400 hover:text-neutral-700 active:cursor-grabbing">
            <GripVertical className="h-4 w-4" />
          </div>
        )}
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 sm:h-14 sm:w-14">
          <img
            src={image.previewUrl}
            alt={image.file.name}
            loading="lazy"
            className="max-h-full max-w-full object-contain"
            style={{
              transform: `rotate(${image.rotation}deg) scaleX(${image.flipH ? -1 : 1}) scaleY(${image.flipV ? -1 : 1})`,
            }}
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-[13.5px] font-semibold text-neutral-900 sm:text-sm">{image.file.name}</p>
          <p className="mt-0.5 text-[11.5px] text-neutral-500">
            {formatFileSize(image.originalSize)}
            {image.width > 0 && image.height > 0 && (
              <span className="hidden sm:inline"> · {image.width}×{image.height}</span>
            )}
          </p>
        </div>

        <div className="flex flex-shrink-0 items-center gap-1.5">
          {image.status === 'pending' && (
            <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[11.5px] font-medium text-neutral-500">{t('card.pending')}</span>
          )}

          {image.status === 'compressing' && (
            <div className="flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-brand-600">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              {image.targetProgress ? (
                <span className="text-[11.5px] font-medium">{t('card.compressingQuality', { quality: image.targetProgress.quality, currentKB: image.targetProgress.currentKB })}</span>
              ) : (
                <span className="text-[11.5px] font-medium">{t('card.compressing')}</span>
              )}
            </div>
          )}

          {image.status === 'done' && (
            <div className="flex items-center gap-2">
              {/* Mobile: compact info + download */}
              <div className="flex items-center gap-1.5 sm:hidden">
                {image.qualityTier && (
                  <span className={`rounded px-1 py-0.5 text-[10px] font-medium ${QUALITY_TIER_COLORS[image.qualityTier as QualityTier]}`}>
                    {t(`quality.${image.qualityTier}`)}
                  </span>
                )}
                <span className="text-[11.5px] font-bold text-brand-600">{ratio.toFixed(0)}%</span>
              </div>
              {/* Desktop: full info */}
              <div className="hidden text-right sm:block">
                <div className="flex items-center gap-1.5">
                  {image.qualityTier && (
                    <span className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${QUALITY_TIER_COLORS[image.qualityTier as QualityTier]}`}>
                      {t(`quality.${image.qualityTier}`)}
                    </span>
                  )}
                  <p className="text-[13px] font-bold text-brand-600">{t('card.reduced', { ratio: ratio.toFixed(0) })}</p>
                </div>
                <div className="flex items-center justify-end gap-1.5">
                  <p className="text-[12px] text-neutral-500">{formatFileSize(image.compressedSize!)}</p>
                  {image.metadataStripped && (
                    <span className="inline-flex items-center gap-0.5 text-emerald-600" title={t('quality.privacy')}>
                      <ShieldCheck className="h-3 w-3" />
                    </span>
                  )}
                </div>
              </div>
              <button
                onClick={handleDownload}
                disabled={downloading}
                title={downloading ? t('card.exporting') : t('card.download')}
                aria-label={downloading ? t('card.exporting') : t('card.download')}
                className="flex items-center gap-1 rounded-full bg-gradient-to-r from-brand-600 to-sky-500 px-2.5 py-1.5 text-[11.5px] font-semibold text-white transition-all hover:brightness-105 disabled:opacity-60 sm:px-3"
              >
                {downloading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Download className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">{downloading ? t('card.exporting') : t('card.download')}</span>
              </button>
            </div>
          )}

          {image.status === 'error' && (
            <div className="flex items-center gap-1">
              <span className="max-w-[80px] truncate text-[11.5px] text-red-500 sm:max-w-none">{image.error || t('card.failed')}</span>
              <button onClick={() => compressOne(image.id)} className="flex-shrink-0 rounded-lg p-1 text-neutral-500 hover:bg-neutral-100 hover:text-brand-600" title={t('card.retry')}>
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          )}

          {image.status === 'done' && (
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="rounded-lg p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
              title={t('card.preview')}
            >
              {showPreview ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          )}

          <button onClick={() => removeFile(image.id)} className="rounded-lg p-1 text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-500" title={t('card.remove')}>
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Transform toolbar — only for non-compressing images */}
      {image.status !== 'compressing' && (
        <div className="mt-2.5 flex items-center gap-0.5 border-t border-neutral-100 pt-2 sm:gap-1">
          <span className="mr-1 hidden text-[11.5px] font-medium text-neutral-400 sm:inline">{t('card.edit')}</span>
          <button onClick={() => setShowCrop(true)} className={iconBtn} title={t('card.crop')}>
            <Crop className="h-4 w-4" />
          </button>
          <button onClick={() => setShowAdjust(true)} className={iconBtn} title={t('card.adjust')}>
            <SlidersHorizontal className="h-4 w-4" />
          </button>
          <span className="mx-0.5 h-4 w-px bg-neutral-200 sm:mx-1" />
          <button onClick={() => rotateImage(image.id, 'ccw')} className={iconBtn} title={t('card.rotateCcw')}>
            <RotateCcw className="h-4 w-4" />
          </button>
          <button onClick={() => rotateImage(image.id, 'cw')} className={iconBtn} title={t('card.rotateCw')}>
            <RotateCw className="h-4 w-4" />
          </button>
          <span className="mx-0.5 h-4 w-px bg-neutral-200 sm:mx-1" />
          <button
            onClick={() => flipImage(image.id, 'h')}
            className={`flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg p-1.5 transition-colors ${image.flipH ? 'bg-brand-50 text-brand-600 ring-1 ring-brand-200' : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900'}`}
            title={t('card.flipH')}
          >
            <FlipHorizontal className="h-4 w-4" />
          </button>
          <button
            onClick={() => flipImage(image.id, 'v')}
            className={`flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg p-1.5 transition-colors ${image.flipV ? 'bg-brand-50 text-brand-600 ring-1 ring-brand-200' : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900'}`}
            title={t('card.flipV')}
          >
            <FlipVertical className="h-4 w-4" />
          </button>
          {(image.rotation !== 0 || image.flipH || image.flipV) && (
            <>
              <span className="mx-0.5 h-4 w-px bg-neutral-200 sm:mx-1" />
              <button
                onClick={() => resetTransform(image.id)}
                className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg p-1.5 text-amber-500 transition-colors hover:bg-amber-50 hover:text-amber-700"
                title={t('card.rotateReset')}
              >
                <Undo2 className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      )}

      {showPreview && image.status === 'done' && previewBlobUrlRef.current && (
        <div className="mt-3 border-t border-neutral-100 pt-3">
          <ImageCompare
            beforeSrc={image.previewUrl}
            afterSrc={previewBlobUrlRef.current}
            beforeLabel={t('card.before')}
            afterLabel={t('card.after')}
          />
          <div className="mt-2 flex justify-between text-[11.5px]">
            <span className="text-neutral-500">{formatFileSize(image.originalSize)}</span>
            <span className="font-bold text-brand-600">
              {formatFileSize(image.compressedSize!)} · {t('card.reduced', { ratio: ratio.toFixed(0) })}
            </span>
          </div>
        </div>
      )}

      {/* Crop modal */}
      {showCrop && (
        <ImageCropModal
          imageUrl={image.previewUrl}
          fileName={image.file.name}
          onCrop={(croppedFile) => {
            cropImage(image.id, croppedFile)
            setShowCrop(false)
          }}
          onClose={() => setShowCrop(false)}
        />
      )}

      {/* Adjust modal */}
      {showAdjust && (
        <ImageAdjustModal
          imageUrl={image.previewUrl}
          fileName={image.file.name}
          onAdjust={(adjustedFile) => {
            adjustImage(image.id, adjustedFile)
            setShowAdjust(false)
          }}
          onClose={() => setShowAdjust(false)}
        />
      )}
    </div>
  )
}