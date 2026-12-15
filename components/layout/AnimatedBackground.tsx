/**
 * 首页装饰背景（克制糖果风格）
 * 细点阵 + 柔和彩晕 + 两侧「公转轨道 + 玻璃气泡」装饰，与首屏玻璃球同一套语言。
 * 纯装饰，pointer-events-none + 负 z-index，不影响内容交互与布局。
 * 尊重 prefers-reduced-motion（旋转与漂浮动画降级为静态）。
 */

function BubbleMotif({ id, className }: { id: string; className?: string }) {
  const glass = `${id}-glass`
  const ring = `${id}-ring`
  const soft = `${id}-soft`

  return (
    <svg className={className} viewBox="0 0 260 260" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={glass} cx="0.36" cy="0.28" r="0.8">
          <stop stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="0.4" stopColor="#F2F5FF" stopOpacity="0.9" />
          <stop offset="0.74" stopColor="#D2C6FF" stopOpacity="0.62" />
          <stop offset="1" stopColor="#A8C6FF" stopOpacity="0.5" />
        </radialGradient>
        <linearGradient id={ring} x1="26" y1="26" x2="234" y2="234" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8FB6FF" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#BCA6FF" stopOpacity="0.7" />
          <stop offset="1" stopColor="#FFB2D3" stopOpacity="0.8" />
        </linearGradient>
        <filter id={soft} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* 公转轨道（虚线，缓慢自转） */}
      <g
        className="animate-orbit motion-reduce:animate-none"
        style={{ transformOrigin: '130px 130px' }}
      >
        <circle
          cx="130" cy="130" r="106"
          stroke={`url(#${ring})`}
          strokeWidth="1.4"
          strokeDasharray="2 11"
          strokeLinecap="round"
          opacity="0.8"
        />
      </g>

      {/* 主气泡 + 落地阴影 */}
      <ellipse cx="122" cy="176" rx="52" ry="12" fill="#9FB6FF" opacity="0.22" filter={`url(#${soft})`} />
      <circle cx="118" cy="110" r="57" fill={`url(#${glass})`} stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="1.4" />
      {/* 顶部高光弧 */}
      <path
        d="M76 82C88 62 110 52 132 54"
        stroke="#FFFFFF"
        strokeOpacity="0.95"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* 左上镜面亮点 */}
      <ellipse cx="96" cy="86" rx="16" ry="10.5" fill="#FFFFFF" opacity="0.85" transform="rotate(-28 96 86)" />
      {/* 底部反光 */}
      <path
        d="M84 142C94 162 112 170 130 168"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* 小气泡 */}
      <circle cx="199" cy="82" r="17" fill={`url(#${glass})`} stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.1" />
      <ellipse cx="193" cy="76" rx="5.4" ry="3.6" fill="#FFFFFF" opacity="0.9" transform="rotate(-28 193 76)" />
      <circle cx="182" cy="186" r="9.5" fill={`url(#${glass})`} stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1" />
      <circle cx="228" cy="160" r="4.2" fill="#FFFFFF" opacity="0.9" />
    </svg>
  )
}

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* 细点阵（上半屏可见，向下淡出） */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(20,22,42,0.05) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(78% 62% at 50% 26%, #000 22%, transparent 82%)',
          WebkitMaskImage: 'radial-gradient(78% 62% at 50% 26%, #000 22%, transparent 82%)',
        }}
      />

      {/* 柔和彩晕 ×3（与首屏光晕同色系） */}
      <div
        className="absolute animate-float rounded-full opacity-28 blur-[90px] [animation-delay:-2s] [animation-duration:11s] motion-reduce:animate-none"
        style={{ width: 380, height: 380, top: -130, left: '6%', background: 'radial-gradient(circle, #C3D2FF, transparent 70%)' }}
      />
      <div
        className="absolute animate-float rounded-full opacity-30 blur-[90px] [animation-delay:-5s] [animation-duration:13s] motion-reduce:animate-none"
        style={{ width: 360, height: 360, top: 70, right: '3%', background: 'radial-gradient(circle, #FFC9DF, transparent 70%)' }}
      />
      <div
        className="absolute animate-float rounded-full opacity-25 blur-[90px] [animation-delay:-8s] [animation-duration:12s] motion-reduce:animate-none"
        style={{ width: 320, height: 320, top: 320, left: '44%', background: 'radial-gradient(circle, #CDBBFF, transparent 70%)' }}
      />

      {/* 两侧装饰：公转轨道 + 玻璃气泡 */}
      <BubbleMotif id="bub-l" className="absolute -left-[92px] top-[236px] w-[300px] opacity-80" />
      <BubbleMotif id="bub-r" className="absolute -right-[112px] top-[440px] w-[310px] -scale-x-100 opacity-70" />
    </div>
  )
}