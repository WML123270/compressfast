'use client'

import { useCompressionStore } from '@/lib/store/compression-store'
import { Settings2 } from 'lucide-react'
import { useT } from '@/lib/i18n/context'
import { QualityPresets } from './QualityPresets'
import { PlatformPresets } from './PlatformPresets'
import { ScenePresets } from './ScenePresets'
import { QualitySpeedControls } from './QualitySpeedControls'
import { CompressionModeToggle } from './CompressionModeToggle'
import { ResizeControls } from './ResizeControls'
import { FormatSelector, AvifSection } from './FormatSelector'
import { PresetManager } from './PresetManager'

/**
 * CompressionControls — orchestrator for all compression settings.
 * Each logical section lives in its own component file for maintainability.
 */
export function CompressionControls() {
  const { t } = useT()
  const { files, options } = useCompressionStore()
  const hasFiles = files.length > 0
  const hasPending = files.some(f => f.status === 'pending')

  if (!hasFiles) return null

  return (
    <div className="animate-slide-up rounded-2xl border border-neutral-200/70 bg-white p-4 shadow-[0_1px_2px_rgba(20,22,42,0.04),0_18px_40px_-24px_rgba(20,22,42,0.18)] sm:p-5">
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center gap-2 border-b border-neutral-100 pb-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
          <Settings2 className="h-4 w-4" />
        </span>
        <span className="text-[14px] font-bold text-neutral-900">{t('controls.title')}</span>
        {hasPending && (
          <span className="text-[12px] font-medium text-amber-600">
            {t('controls.pendingHint')}
          </span>
        )}
      </div>

      <div className="space-y-5">
        {/* Quality mode sections */}
        {!options.targetKB && (
          <>
            <QualityPresets />
            <PlatformPresets />
            <ScenePresets />
            <QualitySpeedControls />
          </>
        )}

        {/* Mode toggle + target KB input */}
        <CompressionModeToggle />

        {/* Resize controls */}
        <ResizeControls />

        {/* Format selector + AVIF section */}
        <FormatSelector />
        <AvifSection />

        {/* Custom presets (海外版 only, Pro gated) */}
        <PresetManager />
      </div>
    </div>
  )
}