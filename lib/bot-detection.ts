/**
 * 简单的爬虫 / 自动化 UA 检测
 * 用于 /api/admin/track 过滤机器流量，避免污染统计（2026-08-18 的 209 次压缩暴增即爬虫所致）。
 *
 * 只匹配高置信度信号，避免误伤真实用户：
 * - 真实 Android 手机报 "Linux; Android"
 * - 真实小米 MiuiBrowser 报 "X11; Linux x86_64"（带 Device/Model 标记）→ 不能一刀切拦 x86_64
 * - 无头 Chrome 跑在 ARM 云服务器报 "X11; Linux aarch64"（无 Device/Model）→ 高置信度爬虫
 */

const BOT_TOKENS = [
  // 搜索引擎 / AI 爬虫
  'gptbot', 'chatgpt', 'googlebot', 'bingbot', 'baiduspider', 'yandex',
  'bytespider', 'petalbot', 'facebookexternalhit', 'twitterbot', 'linkedinbot',
  'duckduckbot', 'slurp', 'mj12bot', 'semrush', 'ahrefs', 'dotbot',
  // AI 检索 / 训练爬虫（2026 新增，AEO 观察用）
  'oai-searchbot', 'chatgpt-user', 'perplexity', 'claude-web', 'claude-user',
  'anthropic-ai', 'applebot', 'amazonbot', 'ccbot', 'meta-externalagent',
  'googleother', 'cohere-ai', 'youbot', 'diffbot',
  // 自动化 / 无头浏览器
  'headlesschrome', 'phantomjs', 'puppeteer', 'playwright', 'selenium',
  // 命令行 / 脚本 HTTP 客户端
  'wget', 'curl/', 'python-requests', 'go-http-client', 'node-fetch', 'scrapy',
  // 监控 / 可用性探测
  'pingdom', 'uptimerobot',
]

/**
 * 爬虫归类：把 UA 映射成一个可读名字，用于后台「谁在爬我」统计。
 * 没命中任何规则但被判定为机器人的，统一记为 other。
 */
const BOT_LABELS: [RegExp, string][] = [
  [/gptbot/i, 'OpenAI GPTBot'],
  [/oai-searchbot/i, 'OpenAI SearchBot'],
  [/chatgpt-user/i, 'ChatGPT-User'],
  [/perplexity/i, 'PerplexityBot'],
  [/claude-web|claude-user|anthropic-ai/i, 'Claude'],
  [/googlebot/i, 'Googlebot'],
  [/googleother/i, 'GoogleOther'],
  [/bingbot/i, 'Bingbot'],
  [/baiduspider/i, 'Baiduspider'],
  [/applebot/i, 'Applebot'],
  [/amazonbot/i, 'Amazonbot'],
  [/ccbot/i, 'CCBot'],
  [/meta-externalagent/i, 'Meta'],
  [/bytespider/i, 'Bytespider'],
  [/petalbot/i, 'PetalBot'],
  [/yandex/i, 'Yandex'],
  [/headlesschrome|puppeteer|playwright|selenium/i, 'Headless 浏览器'],
  [/curl\//i, 'curl'],
  [/wget/i, 'wget'],
  [/python-requests/i, 'python-requests'],
  [/scrapy/i, 'Scrapy'],
  [/uptimerobot|pingdom/i, '监控探针'],
]

export function classifyBot(userAgent: string | null | undefined): string {
  if (!userAgent) return '无 UA'
  for (const [re, name] of BOT_LABELS) {
    if (re.test(userAgent)) return name
  }
  return '其他爬虫'
}

/** 无头 Chrome 跑在 ARM 云服务器上的典型签名 */
const HEADLESS_ARM = /x11; linux aarch64/i

/**
 * 手机厂商浏览器 —— 只存在于特定品牌手机，永远不该出现在桌面平台。
 * 爬虫 UA 轮换库常把「手机浏览器 + 桌面 OS」拼成矛盾 UA
 * （如 8/21 的 "Windows NT 5.2 + VivoBrowser"）。
 */
const MOBILE_ONLY_BROWSERS = [
  'vivobrowser',
  'miuibrowser',
  'huaweibrowser',
  'oppobrowser',
  'mzbrowser',      // 魅族
  'samsungbrowser', // 三星 Internet（Android 独占）
]

/**
 * 桌面平台签名。注意：故意不含 "x11; linux" —— 真实小米 MiuiBrowser 会报
 * "X11; Linux x86_64"（带 Device/Model），加 x11 会误伤真实用户。
 */
const DESKTOP_PLATFORMS = [
  'windows nt',
  'macintosh',
  'mac os x',
]

export function isLikelyBot(userAgent: string | null | undefined): boolean {
  if (!userAgent) return true // 真实浏览器必带 UA
  const ua = userAgent.toLowerCase()
  if (HEADLESS_ARM.test(ua)) return true
  if (BOT_TOKENS.some((token) => ua.includes(token))) return true
  // 手机厂商浏览器 + 桌面平台 = 矛盾 UA（爬虫轮换库典型破绽）
  const hasMobileBrowser = MOBILE_ONLY_BROWSERS.some((t) => ua.includes(t))
  const hasDesktopPlatform = DESKTOP_PLATFORMS.some((t) => ua.includes(t))
  if (hasMobileBrowser && hasDesktopPlatform) return true
  return false
}
