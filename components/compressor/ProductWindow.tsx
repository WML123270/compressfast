/**
 * 产品窗口外壳 —— 标题栏（三色点 + 站名 + Web Worker 标签）+ 毛玻璃卡片。
 *
 * 由 DropZone（水合后）和首页 SSR 占位版共用：两处若各写一份，改版时必然漂移
 * （2026-08-23 就发生过——占位版还停留在旧的虚线框样式，导致水合前后闪烁）。
 */
export function ProductWindow({
  locale,
  children,
}: {
  locale: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-[28px] bg-gradient-to-b from-brand-200/70 via-neutral-200/40 to-sky-200/60 p-[1px] shadow-[0_24px_60px_-28px_rgba(20,22,42,0.35)]">
      <div className="overflow-hidden rounded-[27px] bg-white/85 backdrop-blur-xl">
        {/* 标题栏 */}
        <div className="flex items-center gap-2.5 border-b border-neutral-100 bg-gradient-to-r from-brand-50/60 via-white to-sky-50/60 px-4 py-3">
          <span className="flex flex-none gap-1.5">
            <i className="h-2.5 w-2.5 rounded-full bg-brand-400/80" />
            <i className="h-2.5 w-2.5 rounded-full bg-amber-300/90" />
            <i className="h-2.5 w-2.5 rounded-full bg-emerald-300/90" />
          </span>
          <span className="truncate text-[12.5px] font-semibold text-neutral-500">
            {locale === 'zh' ? '极速压图 — 浏览器本地' : 'CompressFast — In Browser'}
          </span>
          <span className="ml-auto flex-none rounded-full border border-brand-100 bg-white/80 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-brand-600">
            Web Worker
          </span>
        </div>

        {/* 主体 */}
        <div className="p-4 sm:p-5">{children}</div>
      </div>
    </div>
  )
}