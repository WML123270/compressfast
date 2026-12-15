/**
 * 品牌 Logo ——「玻璃球 + 橙色托底弧」，与首屏玻璃球/轨道装饰同一套视觉语言。
 * 渐变牌紫→蓝，球体带边缘光与左上高光，底部橙色弧呼应首屏标题的下划橙线。
 */
export function BrandLogo({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label="极速压图"
      className={className}
    >
      <defs>
        <linearGradient id="brandLogoG" x1="14" y1="8" x2="108" y2="116" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9B7BFF" />
          <stop offset="0.5" stopColor="#6C7CF8" />
          <stop offset="1" stopColor="#3FA9FF" />
        </linearGradient>
        <linearGradient id="brandLogoSheen" x1="22" y1="12" x2="84" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="brandLogoOrb" cx="0.36" cy="0.27" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.42" stopColor="#EAF0FF" />
          <stop offset="0.72" stopColor="#CFC0FF" />
          <stop offset="1" stopColor="#9EC0FF" />
        </radialGradient>
      </defs>

      <rect x="10" y="10" width="100" height="100" rx="30" fill="url(#brandLogoG)" />
      <rect x="10" y="10" width="100" height="100" rx="30" fill="url(#brandLogoSheen)" />
      <rect
        x="11.2" y="11.2" width="97.6" height="97.6" rx="28.8"
        stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.6"
      />

      {/* 玻璃球 */}
      <circle cx="60" cy="55" r="27" fill="url(#brandLogoOrb)" />
      <ellipse cx="50" cy="44" rx="8.5" ry="5.2" fill="#FFFFFF" opacity="0.95" transform="rotate(-28 50 44)" />

      {/* 橙色托底弧：压下去的动势 */}
      <path d="M35 89C47 79 73 79 85 89" stroke="#FFB067" strokeWidth="5.5" strokeLinecap="round" fill="none" />
    </svg>
  )
}