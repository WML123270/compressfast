'use client'

import { useCallback, useState, useRef } from 'react'
import Link from 'next/link'
import { useDropzone, type FileRejection } from 'react-dropzone'
import { AlertCircle, Loader2, Camera, Crown, UploadCloud } from 'lucide-react'
import { useCompressionStore } from '@/lib/store/compression-store'
import { isTIFF } from '@/lib/compression/tiff'
import { getLimits, getMonthlyFreeQuota, getMonthlyQuota } from '@/lib/compression/types'
import { formatFileSize } from '@/lib/compression/utils'
import { useT } from '@/lib/i18n/context'
import { trackPro } from '@/lib/pro-funnel'
import { ProductWindow } from '@/components/compressor/ProductWindow'
import { SAMPLE_IMAGES, type SampleImage } from '@/lib/sample-images'

const ACCEPT = {
  'image/png': ['.png'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/webp': ['.webp'],
  'image/avif': ['.avif'],
  'image/gif': ['.gif'],
  'image/bmp': ['.bmp'],
  'image/svg+xml': ['.svg'],
  'image/heic': ['.heic', '.heif'],
  'image/tiff': ['.tif', '.tiff'],
}

export function DropZone({ hideDropBox = false }: { hideDropBox?: boolean }) {
  const { t, locale } = useT()
  const { files, addFiles, isCompressing, isPro } = useCompressionStore()
  const limits = getLimits(isPro)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [limitHit, setLimitHit] = useState(false)
  const [sampleLoading, setSampleLoading] = useState<string | null>(null)

  const showError = (message: string, isLimit = false) => {
    setError(message)
    setLimitHit(isLimit)
  }

  const handleCameraCapture = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const capturedFiles = e.target.files
    if (!capturedFiles || capturedFiles.length === 0) return
    setError(null)
    setLimitHit(false)

    const imageFiles = Array.from(capturedFiles).filter(f => f.type.startsWith('image/') || isTIFF(f))
    if (imageFiles.length === 0) {
      setError(t('dropzone.error.imagesOnly'))
      return
    }

    const available = limits.maxFiles - files.length
    if (available <= 0) {
      showError(t('dropzone.error.tooMany', { maxFiles: limits.maxFiles }), true)
      return
    }

    // Monthly quota check for free users
    if (!isPro) {
      const q = getMonthlyQuota()
      if (q.count >= getMonthlyFreeQuota()) {
        showError(t('pro.quotaExceeded'), true)
        return
      }
    }

    addFiles(imageFiles)

    // Reset input value so same camera can be opened again
    e.target.value = ''
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files.length, addFiles, t, isPro, limits])

  const onDrop = useCallback(
    (acceptedFiles: File[], fileRejections: FileRejection[]) => {
      setError(null)
      setLimitHit(false)
      if (fileRejections.length > 0) {
        const first = fileRejections[0]?.errors[0]
        if (first?.code === 'file-too-large') showError(t('dropzone.error.tooLarge', { maxSize: formatFileSize(limits.maxSizePerFile) }), true)
        else if (first?.code === 'file-invalid-type') setError(t('dropzone.error.unsupported'))
        else if (first?.code === 'too-many-files') showError(t('dropzone.error.tooMany', { maxFiles: limits.maxFiles }), true)
        else setError(t('dropzone.error.invalid'))
        return
      }
      const imageFiles = acceptedFiles.filter(f => f.type.startsWith('image/') || isTIFF(f))
      if (imageFiles.length === 0) {
        setError(t('dropzone.error.imagesOnly'))
        return
      }
      const available = limits.maxFiles - files.length
      if (available <= 0) {
        showError(t('dropzone.error.tooMany', { maxFiles: limits.maxFiles }), true)
        return
      }
      // Monthly quota check for free users
      if (!isPro) {
        const q = getMonthlyQuota()
        if (q.count >= getMonthlyFreeQuota()) {
          showError(t('pro.quotaExceeded'), true)
          return
        }
      }
      if (imageFiles.length > available) {
        showError(t('dropzone.remaining', { n: available }), true)
      }
      addFiles(imageFiles)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [files.length, addFiles, t]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPT,
    maxSize: limits.maxSizePerFile,
    maxFiles: limits.maxFiles,
    disabled: isCompressing,
    multiple: true,
  })

  const handleSample = useCallback(async (sample: SampleImage) => {
    setSampleLoading(sample.name)
    setError(null)
    try {
      const file = await sample.generator()
      addFiles([file])
    } catch {
      setError(t('dropzone.samples.error'))
    }
    setSampleLoading(null)
  }, [addFiles, t])

  const remaining = limits.maxFiles - files.length
  const isZh = locale === 'zh'

  return (
    <div className="space-y-3">
      {/* 产品窗口（标题栏 + 拖拽区）。首页无文件时由首屏充当唯一上传入口，这里不重复出现 */}
      {!hideDropBox && (
      <ProductWindow locale={locale}>
        <div
          {...getRootProps()}
          className={[
            'group relative cursor-pointer overflow-hidden rounded-2xl border border-dashed px-5 py-9 text-center transition-all duration-300',
            isDragActive
              ? 'border-brand-400 bg-brand-50/80 shadow-[0_0_0_4px_rgba(124,92,255,0.10)]'
              : 'border-brand-200/90 bg-gradient-to-b from-brand-50/40 via-white to-sky-50/40 hover:border-brand-300 hover:shadow-[0_0_0_4px_rgba(124,92,255,0.06)]',
            isCompressing ? 'pointer-events-none opacity-50' : '',
          ].join(' ')}
        >
          <input {...getInputProps()} />

          {/* 上传图标 */}
          <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-100 bg-white shadow-sm">
            <UploadCloud className={`h-5 w-5 transition-colors ${isDragActive ? 'text-brand-600' : 'text-brand-400'}`} />
          </span>

          <p className="mb-1 text-[15px] font-bold text-neutral-800">
            {isDragActive ? t('dropzone.dragActive') : t('dropzone.drag')}
          </p>
          <p className="text-[13px] text-neutral-500">
            {isPro
              ? t('dropzone.hintPro', { maxFiles: limits.maxFiles, maxSize: formatFileSize(limits.maxSizePerFile) })
              : t('dropzone.hint', { maxFiles: limits.maxFiles, maxSize: formatFileSize(limits.maxSizePerFile) })
            }
          </p>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/80 px-3 py-1 text-[11.5px] text-neutral-500">
            {t('dropzone.paste')}
            <kbd className="hidden rounded bg-neutral-100 px-1 py-0.5 font-mono text-[10px] text-neutral-500 sm:inline">⌘V</kbd>
          </p>

          {/* Camera capture — primary action for mobile users */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleCameraCapture}
              multiple
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                cameraInputRef.current?.click()
              }}
              disabled={isCompressing}
              className="btn-primary px-5 py-2.5 text-sm"
            >
              <Camera className="h-4 w-4" />
              <span>{t('dropzone.camera')}</span>
            </button>
          </div>

          {remaining < limits.maxFiles && remaining > 0 && (
            <p className="mt-3 text-[13px] font-medium text-brand-600">{t('dropzone.remaining', { n: remaining })}</p>
          )}
        </div>
      </ProductWindow>
      )}

      {/* Sample images — only show when no files loaded */}
      {files.length === 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-neutral-200" />
            <p className="whitespace-nowrap text-[11.5px] font-semibold text-neutral-400">{t('dropzone.samples.label')}</p>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-neutral-200" />
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SAMPLE_IMAGES.map((sample) => {
              const isLoading = sampleLoading === sample.name
              return (
                <button
                  key={sample.name}
                  onClick={() => handleSample(sample)}
                  disabled={isCompressing || sampleLoading !== null}
                  className="group flex items-center gap-2.5 rounded-xl border border-neutral-200/70 bg-white p-2.5 text-left transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg border border-neutral-100 bg-neutral-50 text-[15px] transition-colors group-hover:border-brand-100 group-hover:bg-brand-50">
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin text-brand-600" /> : sample.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[12.5px] font-semibold text-neutral-800 transition-colors group-hover:text-brand-700">
                      {isZh
                        ? { photo: '风景照', screenshot: '截图', design: 'Logo', gradient: '渐变' }[sample.name]
                        : { photo: 'Photo', screenshot: 'Screenshot', design: 'Logo', gradient: 'Gradient' }[sample.name]
                      }
                    </span>
                    <span className="block text-[10.5px] text-neutral-400">{sample.size}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {error && (
        <div className="animate-slide-up rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-600">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
          {limitHit && !isPro && (
            <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-red-200 pt-2 text-[12px] text-neutral-700">
              <span>
                {isZh ? 'Pro 支持每次 500 张、单张 50MB' : 'Pro supports 500 per batch and 50MB per file'}
              </span>
              <Link
                href={`/${locale}/pro`}
                data-testid="dropzone-upgrade"
                onClick={() => trackPro('click', 'dropzone')}
                className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-2.5 py-1 text-[11.5px] font-semibold text-white transition-colors hover:bg-brand-700"
              >
                <Crown className="h-3 w-3" />
                {isZh ? '升级 Pro' : 'Upgrade'}
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  )
}