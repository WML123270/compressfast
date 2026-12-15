/**
 * 品牌 Logo —— 紫罗兰→青蓝渐变圆角方块 + 压缩箭头图标。
 * 图标沿用桌面 ui/ 的 jisuyatu-favicon.svg（原创品牌资产），只把配色并入新色系。
 */
export function BrandLogo({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-label="极速压图"
      className={className}
    >
      <defs>
        <linearGradient id="brandLogoG" x1="10" y1="6" x2="112" y2="116" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8B72FF" />
          <stop offset="0.52" stopColor="#7C5CFF" />
          <stop offset="1" stopColor="#4C8DFF" />
        </linearGradient>
        <linearGradient id="brandLogoSheen" x1="20" y1="10" x2="70" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="12" y="12" width="96" height="96" rx="28" fill="url(#brandLogoG)" />
      <rect x="12" y="12" width="96" height="96" rx="28" fill="url(#brandLogoSheen)" />
      <rect x="32" y="24" width="56" height="26" rx="6" stroke="#fff" strokeWidth="5" fill="none" />
      <path
        d="M60 54 L60 66 M53 60 L60 68 L67 60"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <rect x="44" y="72" width="32" height="18" rx="5" stroke="#fff" strokeWidth="5" fill="none" />
    </svg>
  )
}