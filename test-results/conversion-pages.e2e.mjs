// 新转换落地页 E2E：JPG→AVIF / PNG→AVIF / TIFF→JPG
// 运行：node test-results/conversion-pages.e2e.mjs
// 线上：BASE_URL=https://compressfast.site BLOCK_TRACK=1 node test-results/conversion-pages.e2e.mjs
import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const BASE = process.env.BASE_URL || 'http://localhost:3100'
const OUT = path.join(__dirname, 'conversion-pages')
fs.rmSync(OUT, { recursive: true, force: true })
fs.mkdirSync(OUT, { recursive: true })

const JPG = path.join(ROOT, 'public/demo-photo.jpg')
const PNG = path.join(OUT, 'transparent.png')
const TIFF_LZW = path.join(OUT, 'scan-lzw.tif')
const TIFF_ZIP = path.join(OUT, 'scan-deflate.tif')

// 透明 PNG 与两种常见 TIFF 压缩（LZW / Deflate）
await sharp({
  create: { width: 96, height: 64, channels: 4, background: { r: 0, g: 128, b: 255, alpha: 0.6 } },
}).png().toFile(PNG)
const scanSource = await sharp(JPG).resize(640, 480, { fit: 'cover' }).removeAlpha().toBuffer()
await sharp(scanSource).tiff({ compression: 'lzw' }).toFile(TIFF_LZW)
await sharp(scanSource).tiff({ compression: 'deflate' }).toFile(TIFF_ZIP)

let passed = 0
let failed = 0
function ok(name, detail) {
  passed++
  console.log(`PASS  ${name}  ${detail || ''}`)
}
function bad(name, detail) {
  failed++
  console.log(`FAIL  ${name}  ${detail || ''}`)
}

const browser = await chromium.launch({ headless: true })

async function open(ctx, lang, slug) {
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  const url = slug ? `${BASE}/${lang}/tools/${slug}` : `${BASE}/${lang}`
  const res = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 })
  if (res?.status() !== 200) throw new Error(`HTTP ${res?.status()}`)
  const h1 = (await page.locator('h1').first().textContent()) || ''
  if (!h1.trim()) throw new Error('缺少 H1')
  return { page, errors, h1 }
}

async function compressAll(page) {
  const btn = page.getByRole('button', { name: /^(Compress All|压缩全部)/ }).first()
  await btn.waitFor({ state: 'visible', timeout: 30000 })
  await btn.click()
}

async function downloadFirst(page, dest) {
  const btn = page.getByRole('button', { name: /^(Download|下载)$/ }).first()
  await btn.waitFor({ state: 'visible', timeout: 90000 })
  const [d] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), btn.click()])
  await d.saveAs(dest)
  return d.suggestedFilename()
}

function isAvifFile(file) {
  const buf = fs.readFileSync(file)
  // ISO BMFF: ....ftyp + brand 'avif' 或 'avis'
  const brand = buf.subarray(8, 12).toString('latin1')
  return buf.subarray(4, 8).toString('latin1') === 'ftyp' && (brand === 'avif' || brand === 'avis')
}

// ── 1. 三个页面 × 两种语言的静态结构 ─────────────────
const STATIC_CASES = [
  { slug: 'jpg-to-avif', pro: true, h1: { zh: 'JPG', en: 'JPG' } },
  { slug: 'png-to-avif', pro: true, h1: { zh: 'PNG', en: 'PNG' } },
  { slug: 'tiff-to-jpg', pro: false, h1: { zh: 'TIFF', en: 'TIFF' } },
]

{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 } })
  if (process.env.BLOCK_TRACK === '1' || !process.env.BASE_URL) {
    await ctx.route('**/api/admin/track', (route) => route.abort())
  }

  for (const item of STATIC_CASES) {
    for (const lang of ['zh', 'en']) {
      let page
      try {
        const opened = await open(ctx, lang, item.slug)
        page = opened.page
        const body = (await page.locator('body').textContent()) || ''
        if (!opened.h1.includes(item.h1[lang])) throw new Error(`H1 不含 ${item.h1[lang]}：${opened.h1}`)

        // FAQ 数量（JSON-LD FAQPage）
        const faqCount = await page.locator('details').count()
        if (faqCount < 8) throw new Error(`FAQ 只有 ${faqCount} 条`)

        // canonical
        const canonical = await page.locator('link[rel=canonical]').getAttribute('href')
        if (!canonical || !canonical.endsWith(`/${lang}/tools/${item.slug}`)) {
          throw new Error(`canonical 错误：${canonical}`)
        }

        // AVIF 页面的 Pro 提示；TIFF 页面的多页/大小提示
        if (item.pro) {
          const needle = lang === 'zh' ? 'AVIF 编码是 Pro 功能' : 'AVIF encoding is a Pro feature'
          if (!body.includes(needle)) throw new Error('缺少 AVIF Pro 提示')
          const proLink = await page.locator('a[href$="/pro"]').count()
          if (proLink === 0) throw new Error('缺少 Pro 链接')
        } else {
          const needle = lang === 'zh' ? '多页 TIFF 只转换第一页' : 'only the first page is converted'
          if (!body.includes(needle)) throw new Error('缺少 TIFF 多页提示')
        }

        // 移动端无页面级横向溢出
        await page.setViewportSize({ width: 360, height: 800 })
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
        if (overflow > 1) throw new Error(`移动端横向溢出 ${overflow}px`)

        if (opened.errors.length) throw new Error(`页面异常：${opened.errors[0]}`)
        ok(`${lang}/${item.slug} 结构`, `FAQ ${faqCount}`)
      } catch (err) {
        if (page) await page.screenshot({ path: path.join(OUT, `fail-${lang}-${item.slug}.png`), fullPage: true }).catch(() => {})
        bad(`${lang}/${item.slug} 结构`, String(err?.message || err))
      } finally {
        if (page) await page.close()
      }
    }
  }

  // ── 2. 免费用户在小页面上转 AVIF：应优雅回退为原格式 JPEG ──
  for (const lang of ['zh', 'en']) {
    let page
    try {
      const opened = await open(ctx, lang, 'jpg-to-avif')
      page = opened.page
      await page.locator('input[type=file]').first().setInputFiles(JPG)
      await page.waitForTimeout(800)
      const body = (await page.locator('body').textContent()) || ''
      const locked = lang === 'zh' ? 'Pro 专属' : 'Pro Only'
      if (!body.includes(locked)) throw new Error('免费用户未看到 AVIF 锁定')
      const upsell = lang === 'zh' ? '升级 Pro 解锁 AVIF' : 'Upgrade to Pro for AVIF'
      if (!body.includes(upsell)) throw new Error('缺少 AVIF 升级引导')

      await compressAll(page)
      const dest = path.join(OUT, `${lang}-free-fallback.jpg`)
      const name = await downloadFirst(page, dest)
      const meta = await sharp(dest).metadata()
      if (meta.format !== 'jpeg') throw new Error(`回退格式 ${meta.format}，期望 jpeg`)
      if (!name.endsWith('.jpg')) throw new Error(`回退文件名 ${name}`)
      if (opened.errors.length) throw new Error(`页面异常：${opened.errors[0]}`)
      ok(`${lang}/jpg-to-avif 免费回退`, `${name} ${meta.width}x${meta.height}`)
    } catch (err) {
      if (page) await page.screenshot({ path: path.join(OUT, `fail-${lang}-free-avif.png`), fullPage: true }).catch(() => {})
      bad(`${lang}/jpg-to-avif 免费回退`, String(err?.message || err))
    } finally {
      if (page) await page.close()
    }
  }
  await ctx.close()
}

// ── 3. TIFF → JPG：LZW（中文）/ Deflate（英文） ────────
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 }, acceptDownloads: true })
  await ctx.route('**/api/admin/track', (route) => route.abort())
  for (const [lang, fixture, label] of [['zh', TIFF_LZW, 'lzw'], ['en', TIFF_ZIP, 'deflate']]) {
    let page
    try {
      const opened = await open(ctx, lang, 'tiff-to-jpg')
      page = opened.page
      await page.locator('input[type=file]').first().setInputFiles(fixture)
      // 预览异步生成，等缩略图从占位图替换掉
      await page.waitForTimeout(1500)
      await compressAll(page)
      const dest = path.join(OUT, `${lang}-tiff-${label}.jpg`)
      const name = await downloadFirst(page, dest)
      const meta = await sharp(dest).metadata()
      if (meta.format !== 'jpeg') throw new Error(`输出格式 ${meta.format}，期望 jpeg`)
      if (meta.width !== 640 || meta.height !== 480) throw new Error(`尺寸 ${meta.width}x${meta.height}，期望 640x480`)
      if (!name.endsWith('.jpg')) throw new Error(`文件名 ${name}`)
      if (opened.errors.length) throw new Error(`页面异常：${opened.errors[0]}`)
      ok(`${lang}/tiff-to-jpg (${label})`, `${name} ${(fs.statSync(dest).size / 1024).toFixed(1)}KB`)
    } catch (err) {
      if (page) await page.screenshot({ path: path.join(OUT, `fail-${lang}-tiff.png`), fullPage: true }).catch(() => {})
      bad(`${lang}/tiff-to-jpg (${label})`, String(err?.message || err))
    } finally {
      if (page) await page.close()
    }
  }
  await ctx.close()
}

// ── 3b. 通用首页上传 TIFF（原格式）→ 应输出 PNG 而不是伪 .tiff ──
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 }, acceptDownloads: true })
  await ctx.route('**/api/admin/track', (route) => route.abort())
  let page
  try {
    const opened = await open(ctx, 'zh', '')
    page = opened.page
    await page.locator('input[type=file]').first().setInputFiles(TIFF_LZW)
    await page.waitForTimeout(1500)
    await compressAll(page)
    const dest = path.join(OUT, 'zh-home-tiff-original.png')
    const name = await downloadFirst(page, dest)
    const meta = await sharp(dest).metadata()
    if (meta.format !== 'png') throw new Error(`输出格式 ${meta.format}，期望 png`)
    if (!name.endsWith('.png')) throw new Error(`文件名 ${name}`)
    if (opened.errors.length) throw new Error(`页面异常：${opened.errors[0]}`)
    ok('zh/首页 TIFF 原格式回退 PNG', `${name} ${(fs.statSync(dest).size / 1024).toFixed(1)}KB`)
  } catch (err) {
    if (page) await page.screenshot({ path: path.join(OUT, 'fail-zh-home-tiff.png'), fullPage: true }).catch(() => {})
    bad('zh/首页 TIFF 原格式回退 PNG', String(err?.message || err))
  } finally {
    if (page) await page.close()
  }
  await ctx.close()
}

// ── 4. Pro 用户 JPG → AVIF 真实编码 ───────────────────
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 1000 }, acceptDownloads: true })
  await ctx.route('**/api/admin/track', (route) => route.abort())
  await ctx.route('**/api/verify-license', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{"valid":true}' })
  )
  await ctx.addInitScript(() => {
    try { localStorage.setItem('pro_license', 'E2E-TEST-CODE') } catch {}
  })

  let page
  try {
    const opened = await open(ctx, 'en', 'jpg-to-avif')
    page = opened.page
    await page.waitForTimeout(1500) // 等 verify-license 返回
    const body = (await page.locator('body').textContent()) || ''
    if (body.includes('Pro Only')) throw new Error('Pro 用户仍看到 AVIF 锁定')

    await page.locator('input[type=file]').first().setInputFiles(JPG)
    await page.waitForTimeout(800)
    await compressAll(page)
    const dest = path.join(OUT, 'en-pro.jpg-to-avif.avif')
    const name = await downloadFirst(page, dest)
    if (!name.endsWith('.avif')) throw new Error(`文件名 ${name}`)
    if (!isAvifFile(dest)) throw new Error('输出不是 AVIF 容器')
    if (fs.statSync(dest).size <= 0) throw new Error('AVIF 输出为空')
    if (opened.errors.length) throw new Error(`页面异常：${opened.errors[0]}`)
    ok('en/jpg-to-avif Pro 真实编码', `${name} ${(fs.statSync(dest).size / 1024).toFixed(1)}KB`)
  } catch (err) {
    if (page) await page.screenshot({ path: path.join(OUT, 'fail-en-pro-avif.png'), fullPage: true }).catch(() => {})
    bad('en/jpg-to-avif Pro 真实编码', String(err?.message || err))
  } finally {
    if (page) await page.close()
  }
  await ctx.close()
}

await browser.close()

console.log(`\n转换页 E2E：${passed}/${passed + failed} 通过`)
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify({ passed, failed }, null, 2))
process.exit(failed > 0 ? 1 : 0)
