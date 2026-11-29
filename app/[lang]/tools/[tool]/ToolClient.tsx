'use client'

import { useEffect } from 'react'
import { DropZone } from '@/components/compressor/DropZone'
import { ImageList } from '@/components/compressor/ImageList'
import { CompressionControls } from '@/components/compressor/CompressionControls'
import { QuotaBanner } from '@/components/compressor/QuotaBanner'
import { useCompressionStore } from '@/lib/store/compression-store'

interface Props {
  defaultSettings?: {
    quality?: number
    outputFormat?: string
    speed?: number
    resizeWidth?: number
    resizeHeight?: number
    lossless?: boolean
    stripMetadata?: boolean
    targetKB?: number
    fitMode?: 'contain' | 'pad'
    padColor?: string
    productFill?: number
  }
}

export default function ToolClient({ defaultSettings }: Props) {
  const { setOptions, checkProStatus, syncServerQuota } = useCompressionStore()

  useEffect(() => {
    if (defaultSettings) {
      const updates: Record<string, unknown> = {}
      if (defaultSettings.quality !== undefined) updates.quality = defaultSettings.quality
      if (defaultSettings.outputFormat !== undefined) updates.outputFormat = defaultSettings.outputFormat
      if (defaultSettings.speed !== undefined) updates.speed = defaultSettings.speed
      if (defaultSettings.lossless !== undefined) updates.lossless = defaultSettings.lossless
      if (defaultSettings.stripMetadata !== undefined) updates.stripMetadata = defaultSettings.stripMetadata
      if (defaultSettings.targetKB !== undefined) updates.targetKB = defaultSettings.targetKB
      // 电商主图预设：固定画布 + 白底补边 + 商品占比
      if (defaultSettings.resizeWidth !== undefined) updates.resizeWidth = defaultSettings.resizeWidth
      if (defaultSettings.resizeHeight !== undefined) updates.resizeHeight = defaultSettings.resizeHeight
      if (defaultSettings.fitMode !== undefined) updates.fitMode = defaultSettings.fitMode
      if (defaultSettings.padColor !== undefined) updates.padColor = defaultSettings.padColor
      if (defaultSettings.productFill !== undefined) updates.productFill = defaultSettings.productFill
      if (Object.keys(updates).length > 0) {
        setOptions(updates as Parameters<typeof setOptions>[0])
      }
    }
    // Sync server quota on mount
    checkProStatus().then(() => {
      if (!useCompressionStore.getState().isPro) syncServerQuota()
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <DropZone />
      <div className="max-w-2xl mx-auto">
        <QuotaBanner />
      </div>
      <CompressionControls />
      <ImageList />
    </>
  )
}
