import type { ToolPageData } from './tool-pages'

/**
 * 卖家向落地页 —— 打高商业意图的平台规格词。
 * 和通用工具页的区别：页面承诺的不是「压得小」，而是「符合平台要求」，
 * 所以 defaultSettings 直接带上画布尺寸 + 白底补边 + 商品占比。
 *
 * 规格数值取各平台公开文档 + 社区实践，页面上统一表述为「官方要求 / 建议」，
 * 并在 FAQ 里提示「以 Seller Central 为准」，避免承诺合规。
 */

export const SELLER_PAGES: Record<string, ToolPageData> = {
  'amazon-image-requirements': {
    slug: 'amazon-image-requirements',
    titleEn: 'Amazon Image Requirements — Size, White Background, 2000px | CompressFast',
    titleZh: '亚马逊主图要求 2026 — 尺寸、纯白底、85% 占比 | 极速压图',
    descriptionEn:
      'Amazon main image rules in one place: pure white background (RGB 255,255,255), product filling 85% of the frame, square 1:1, 2000px, JPEG under 10MB. Fix any photo in one click — processed in your browser, never uploaded.',
    descriptionZh:
      '亚马逊主图要求一次讲清：纯白底（RGB 255,255,255）、商品占画面 85%、正方形 1:1、2000px、JPEG 且小于 10MB。上传一张图自动补白底到合规尺寸，全程浏览器本地处理，图片不上传。',
    keywords: [
      'amazon image requirements',
      'amazon product image size',
      'amazon main image requirements',
      'amazon image size 2000x2000',
      'amazon white background requirement',
      'amazon listing image guidelines',
      'amazon image resizer',
      'amazon photo requirements',
      'amazon 主图要求',
      '亚马逊图片尺寸',
    ],
    heroTitleEn: 'Amazon Main Image Requirements, Solved in One Click',
    heroTitleZh: '亚马逊主图要求，一键做到位',
    heroSubEn:
      'Pure white background, product at 85% of the frame, 2000×2000 square, JPEG under 10MB. Drop a photo and the preset does the rest — right in your browser.',
    heroSubZh:
      '纯白底、商品占 85%、2000×2000 正方形、JPEG 且小于 10MB。拖入一张图，预设自动补齐——全部在浏览器本地完成。',
    targetFormat: 'jpeg',
    defaultSettings: {
      quality: 85,
      speed: 3,
      outputFormat: 'jpeg',
      resizeWidth: 2000,
      resizeHeight: 2000,
      fitMode: 'pad',
      padColor: '#ffffff',
      productFill: 0.85,
      stripMetadata: true,
    },
    benefits: [
      {
        icon: '🎯',
        titleEn: 'Locked to the Spec',
        titleZh: '锁死平台规格',
        descEn:
          'Output is always 2000×2000, background RGB 255,255,255, product at 85% of the frame. No manual canvas work, no measuring.',
        descZh:
          '输出固定 2000×2000、背景 RGB 255,255,255、商品占画面 85%。不用手动拉画布，也不用目测比例。',
      },
      {
        icon: '🔒',
        titleEn: 'Never Uploaded',
        titleZh: '图片不上传',
        descEn:
          'Decoding, padding and encoding all run in your browser. Unreleased SKUs never touch a server.',
        descZh:
          '解码、补白底、编码全部在你的浏览器里完成。未上架的新品图不会经过任何服务器。',
      },
      {
        icon: '⚡',
        titleEn: 'Whole Batch at Once',
        titleZh: '整批一起处理',
        descEn:
          'Drop 30 images and the same preset applies to every one of them. Pro handles 500 per batch with ZIP download.',
        descZh:
          '一次拖入 30 张，同一套预设自动套用到每一张。Pro 单批 500 张，支持 ZIP 打包下载。',
      },
    ],
    howTo: [
      {
        step: 1,
        titleEn: 'Drop your product photos',
        titleZh: '拖入商品图',
        descEn:
          'Drag in one image or a whole SKU batch. JPG, PNG, WebP and HEIC all work. Nothing is uploaded.',
        descZh: '拖入一张或整批 SKU 图片，支持 JPG、PNG、WebP、HEIC，全程不上传。',
      },
      {
        step: 2,
        titleEn: 'The Amazon preset is already applied',
        titleZh: '亚马逊预设已自动套用',
        descEn:
          'The page loads with 2000×2000, white background and 85% product fill. Adjust quality if you want a smaller file.',
        descZh:
          '页面默认就是 2000×2000、纯白底、商品占 85%。想要更小的文件可以再调画质。',
      },
      {
        step: 3,
        titleEn: 'Download and list',
        titleZh: '下载后直接上传',
        descEn:
          'Export JPEG files and upload them to Seller Central. Each file is already square, white-backed and under the size limit.',
        descZh:
          '导出 JPEG 后直接上传到卖家后台。每张图都已是正方形、纯白底，且体积在限制内。',
      },
    ],
    faqs: [
      {
        qEn: 'What are Amazon main image requirements?',
        qZh: '亚马逊主图的具体要求是什么？',
        aEn:
          'Amazon requires the main image to have a pure white background (RGB 255,255,255), show the product filling at least 85% of the frame, be square (1:1), and be at least 1000px on the longest side to enable zoom — 1600px or more is recommended, and 2000px is a safe default. Files must be JPEG, PNG, GIF or TIFF and stay under 10MB. The product must not be cropped, and no watermarks, borders, text or props are allowed on the main image. Category-specific rules (apparel, shoes, bags) can differ, so always confirm in Seller Central before publishing.',
        aZh:
          '亚马逊要求主图使用纯白背景（RGB 255,255,255），商品至少占画面 85%，正方形 1:1，最长边不少于 1000px 才能开启放大功能——建议 1600px 以上，2000px 是比较稳妥的默认值。格式支持 JPEG、PNG、GIF、TIFF，单图小于 10MB。主图不能裁切商品，也不能出现水印、边框、文字或额外道具。服装、鞋包等类目另有规定，发布前请以卖家后台的官方说明为准。',
      },
      {
        qEn: 'Does Amazon really require a pure white background?',
        qZh: '亚马逊真的要求纯白底吗？',
        aEn:
          'Yes for the main image. Amazon specifies RGB 255,255,255 — a light grey or a slightly warm white can still get the listing suppressed or lose the featured image slot. Secondary images may use lifestyle scenes and different backgrounds. One practical trap: JPEG compression can shift 255 to 254 at the edges, so export at a reasonable quality instead of the lowest possible setting.',
        aZh:
          '主图是的。亚马逊明确要求 RGB 255,255,255——浅灰或者偏暖的白仍可能被判定不合规，导致 listing 被抑制或失去主图位。副图可以使用场景图和其它背景。一个容易踩的坑：JPEG 压缩会把边缘的 255 压成 254，所以不要用最低画质导出。',
      },
      {
        qEn: 'What size should Amazon product images be?',
        qZh: '亚马逊商品图应该做多大？',
        aEn:
          'Aim for 2000×2000. Amazon needs at least 1000px on the longest side for the zoom feature to work, and images below 1600px start to look soft when shoppers zoom in. 2000px gives you margin for Amazon\'s own re-encoding while keeping the file well under the 10MB limit.',
        aZh:
          '建议 2000×2000。最长边至少 1000px 才能启用放大镜功能，低于 1600px 的图在买家放大时会明显发虚。2000px 能给亚马逊自己的二次编码留出余量，同时体积远低于 10MB 上限。',
      },
      {
        qEn: 'Why do products have to fill 85% of the frame?',
        qZh: '为什么商品要占画面 85%？',
        aEn:
          'Amazon crops main images into different aspect ratios across search results, the product page and mobile. If the product fills the whole frame, those crops cut into the product. 85% leaves a safe margin of roughly 7.5% on each side, so the product stays intact and still looks large in the grid.',
        aZh:
          '亚马逊在搜索结果、详情页和移动端会把主图裁成不同的比例。商品占满整个画面时，这些裁切会切到商品本身。85% 相当于四边各留约 7.5% 的安全边，商品既不会被切，在列表里看也不显小。',
      },
      {
        qEn: 'Can I use a photo with a non-white background?',
        qZh: '背景不是白色的照片能用吗？',
        aEn:
          'Not as a main image. A non-white background main image is the most common reason listings lose the featured image or get suppressed in search. Use it as a secondary image instead, or cut the product out and place it on pure white before uploading.',
        aZh:
          '不能作为主图。背景不白是主图失去展示位、甚至被搜索抑制最常见的原因。这类图可以放到副图，或者先把商品抠出来、放到纯白底上再上传。',
      },
      {
        qEn: 'Does this tool remove the background for me?',
        qZh: '这个工具会自动抠掉背景吗？',
        aEn:
          'No. It pads your existing photo onto a white square canvas at the right size and ratio — it does not cut the product out of a busy background. If your photo was shot on a messy surface, remove the background first (we have a browser-based background remover), then run it through this page.',
        aZh:
          '不会。它做的是把现有照片按正确尺寸和比例放到白色正方形画布上，并不会把商品从杂乱背景里抠出来。如果原图背景杂乱，建议先用本站的 AI 去背景工具处理，再回到这个页面导出。',
      },
      {
        qEn: 'Is it safe to process unreleased product photos here?',
        qZh: '未上架的新品图放这里安全吗？',
        aEn:
          'Yes. Every step — decoding, canvas padding, JPEG encoding — happens inside your browser using Web Workers. There is no upload request at all. You can disconnect from the internet after the page loads and it still works, which you can verify in your browser\'s network panel.',
        aZh:
          '安全。解码、画布补白、JPEG 编码全部在你的浏览器里通过 Web Worker 完成，整个过程不会发起任何上传请求。页面加载完成后断网也照样能用——你可以打开浏览器的网络面板自行验证。',
      },
    ],
    detailedGuideEn:
      'Amazon is unusually strict about main images, and the reason is mechanical rather than aesthetic. Your main image is rendered at wildly different sizes: a thumbnail in search results, a zoomable image on the product page, a square tile in a mobile carousel, and increasingly inside AI shopping answers that summarise listings without a click. One image has to survive all of those crops. The white background, the 85% fill and the square ratio are not style preferences — they are the constraints that keep the product recognisable in every one of those contexts.\n\nThe published rules are short. Main image: pure white background at RGB 255,255,255. The product must fill at least 85% of the frame. The image must be square (1:1), at least 1000px on the longest side to enable zoom, with 1600px or more recommended. Accepted formats are JPEG, PNG, GIF and TIFF, and each file must stay under 10MB. No watermarks, no borders, no added text, no props that are not part of what the buyer receives. The product itself must not be cropped. Some categories — apparel, shoes, bags — allow or require model shots instead, so treat this as the default and confirm the category rules in Seller Central.\n\nOf those rules, the 85% fill is the one sellers get wrong most often, because it is invisible until Amazon crops your image. If the product touches all four edges, a square-to-landscape crop in search results slices the top and bottom off your product. Leaving roughly 7.5% on each side gives Amazon room to crop without cutting into the item, while still keeping it large enough to read in a thumbnail. When you photograph on a white sweep, frame the product so there is visible white space around it, then trim to 85% afterwards.\n\nThe background is the second most common failure. "White" means RGB 255,255,255, not the warm white of a living room wall or the grey-white of an unlit photo tent. Cameras also tend to underexpose white surfaces into 240-250, which reads as light grey. Two practical fixes: shoot with the product slightly overexposed against a white sweep, or cut the product out and place it on a true 255 white canvas. Watch the export quality too — aggressive JPEG compression pushes the bright edge pixels down to 253 or 254, so exporting at quality 85 or above keeps the background clean.\n\nSize is the easiest rule to satisfy and the easiest to overdo. Under 1000px, the zoom feature disappears and buyers cannot inspect stitching, texture or labels. Between 1000px and 1600px zoom works but looks soft. At 2000px you have enough detail for zoom plus margin for Amazon\'s own re-encoding, which happens after upload and can soften an image further. Going beyond that mostly adds file size, and files over 10MB are rejected outright.\n\nIf you already have photos and just need them compliant, the workflow here is three steps. Drop the image — it never leaves your browser, which matters if the SKU has not launched yet. The page loads with the Amazon preset already applied: 2000×2000 canvas, RGB 255,255,255 fill, product at 85%. Adjust the quality slider only if you want a smaller file; the default of 85 keeps the background clean. Then download the JPEG and upload it to Seller Central.\n\nWhat this page does not do is cut the product out of a busy background. If your photo was shot on a desk, a floor or a coloured backdrop, run it through a background remover first and then bring the cutout here — otherwise you will get a perfectly sized, perfectly square image with an obvious grey desk still in it.',
    detailedGuideZh:
      '亚马逊对主图的严格程度在电商平台里算高的，而且原因很机械，跟审美无关。你的主图会在完全不同的尺寸下被渲染：搜索结果里的缩略图、详情页可放大的大图、移动端轮播里的方形卡片，以及越来越多「不点进链接、直接由 AI 总结商品」的购物回答。同一张图必须扛住所有这些裁切。纯白底、85% 占比、正方形这三条不是风格偏好，而是让商品在上述每个场景里都能被认出来的约束条件。\n\n公开的规则其实很短。主图：纯白背景，RGB 255,255,255。商品至少占画面 85%。图片必须正方形（1:1），最长边不少于 1000px 才会启用放大功能，建议 1600px 以上。支持 JPEG、PNG、GIF、TIFF，单图小于 10MB。不能有水印、边框、额外文字，也不能出现买家收不到的道具。商品本身不能被裁切。服装、鞋、包等类目允许或要求模特图，所以把这些当成默认规则，具体以卖家后台的类目说明为准。\n\n这些规则里，85% 是最容易被做错的一条，因为它在被裁切之前是看不见的。商品如果顶到四条边，搜索结果里从正方形裁成横图时，商品的上下就会被切掉。四边各留约 7.5%，既给了亚马逊裁切空间不切到商品，又能保证它在缩略图里依然够大。在白底上拍摄时，让商品四周留出可见的白边，事后再收到 85%。\n\n背景是第二常见的失分点。「白色」指的是 RGB 255,255,255，不是客厅墙面的暖白，也不是没打光的摄影棚灰白。相机还容易把白色拍欠曝成 240–250，看起来就是浅灰。两个实用做法：白底上略微过曝拍摄，或者把商品抠出来放到真正的 255 白画布上。导出质量也要注意——JPEG 压缩太狠会把亮部边缘压到 253、254，所以画质不要低于 85。\n\n尺寸是最好满足、也最容易被过度处理的一条。低于 1000px，放大镜功能消失，买家看不到走线、材质和标签。1000–1600px 之间能用放大但会发虚。2000px 既够放大，又给亚马逊上传后的二次编码留了余量——二次编码会进一步让图变软。再往上主要是增加体积，超过 10MB 会直接被拒。\n\n如果你已经有现成的图，只是要让它合规，这里的流程就三步。拖入图片——它不会离开你的浏览器，这对还没上架的新品尤其重要。页面加载时亚马逊预设已经套好：2000×2000 画布、RGB 255,255,255 填充、商品占 85%。只有想要更小文件时才需要动画质滑块，默认的 85 能保证背景干净。然后下载 JPEG，上传到卖家后台。\n\n这个页面不做的一件事，是把商品从杂乱背景里抠出来。如果你的照片是在桌面、地板或彩色背景布上拍的，先用去背景工具处理，再把抠好的图拿过来——否则你会得到一张尺寸完美、正方形完美、但里面还摆着一张灰色办公桌的主图。',
    relatedTools: ['compress-jpeg', 'resize-image', 'remove-metadata'],
  },

  'shopify-product-image-size': {
    slug: 'shopify-product-image-size',
    titleEn: 'Shopify Product Image Size — 2048×2048 Square, Under 200KB | CompressFast',
    titleZh: 'Shopify 商品图尺寸 — 2048×2048 正方形、200KB 内 | 极速压图',
    descriptionEn:
      'Shopify recommends 2048×2048 for square product images. This page outputs exactly that — square, white-padded, and compressed to a sane weight so your theme stops cropping and your product pages stay fast. Runs in your browser, nothing uploaded.',
    descriptionZh:
      'Shopify 官方建议正方形商品图用 2048×2048。这个页面直接输出这个规格——正方形、补白底、压到合理体积，主题不用再裁你的图，商品页也不会被大图拖慢。全程浏览器本地处理，图片不上传。',
    keywords: [
      'shopify product image size',
      'shopify image size 2048x2048',
      'shopify product image dimensions',
      'shopify image compression',
      'shopify image optimizer',
      'shopify product images cropped',
      'shopify 商品图尺寸',
      'shopify 图片压缩',
    ],
    heroTitleEn: 'Shopify Product Image Size, Done Right',
    heroTitleZh: 'Shopify 商品图尺寸，一次做对',
    heroSubEn:
      '2048×2048 square, white-padded, compressed to a few hundred KB — the same ratio across your whole catalog, so the theme stops cropping your photos.',
    heroSubZh:
      '2048×2048 正方形、补白底、压到几百 KB——全店统一比例，主题就不会再按自己的规则裁你的图。',
    targetFormat: 'jpeg',
    defaultSettings: {
      quality: 82,
      speed: 3,
      outputFormat: 'jpeg',
      resizeWidth: 2048,
      resizeHeight: 2048,
      fitMode: 'pad',
      padColor: '#ffffff',
      productFill: 0.92,
      stripMetadata: true,
    },
    benefits: [
      {
        icon: '📐',
        titleEn: 'One Ratio for the Whole Catalog',
        titleZh: '全店统一比例',
        descEn:
          'Square 1:1 at 2048px. Themes crop mixed ratios from the center — heads, labels and edges get cut. Uniform squares mean your crop wins, not the theme\'s.',
        descZh:
          '统一 1:1 正方形、2048px。主题遇到混用比例时会从中心裁切，人物头部、标签、边缘都可能被切掉。比例统一，裁切权就在你手里。',
      },
      {
        icon: '⚡',
        titleEn: 'Sane File Weight',
        titleZh: '体积压到合理区间',
        descEn:
          'Quality 82 JPEG keeps product photos visually identical at a few hundred KB. Heavy source images are the most common reason a product page feels slow on mobile.',
        descZh:
          '画质 82 的 JPEG 在几百 KB 下和原图几乎看不出差别。源图过重，正是商品页在手机上变慢最常见的原因。',
      },
      {
        icon: '🔒',
        titleEn: 'Never Uploaded',
        titleZh: '图片不上传',
        descEn:
          'Decoding, padding and encoding all run in your browser. Unreleased SKUs and supplier photos never touch a server.',
        descZh:
          '解码、补白底、编码全部在浏览器里完成。未上架的新品图和供应商原图不会经过任何服务器。',
      },
    ],
    howTo: [
      {
        step: 1,
        titleEn: 'Drop your product photos',
        titleZh: '拖入商品图',
        descEn:
          'Drop one image or a whole collection. JPEG, PNG, WebP and HEIC all work, up to 30 images per batch (500 with Pro).',
        descZh:
          '拖入单张或整批商品图，支持 JPEG、PNG、WebP、HEIC，单批 30 张（Pro 500 张）。',
      },
      {
        step: 2,
        titleEn: 'The Shopify preset is already applied',
        titleZh: 'Shopify 预设已自动套用',
        descEn:
          '2048×2048 canvas, product at 92% of the frame, quality 82. Adjust only if you need a smaller file.',
        descZh:
          '页面默认 2048×2048 画布、商品占 92%、画质 82。只有需要更小体积时才需要手动调。',
      },
      {
        step: 3,
        titleEn: 'Upload to Shopify',
        titleZh: '上传到 Shopify',
        descEn:
          'Export the JPEGs and drop them into Products → Media. Shopify generates the smaller variants and serves WebP automatically.',
        descZh:
          '导出 JPEG 后放进后台的「商品 → 媒体」。Shopify 会自动生成小尺寸变体，并自动以 WebP 提供给支持的浏览器。',
      },
    ],
    faqs: [
      {
        qEn: 'What size should Shopify product images be?',
        qZh: 'Shopify 商品图应该做多大？',
        aEn:
          'Shopify recommends 2048×2048 px for square product images. The hard ceilings are generous: product and collection images can be up to 5000×5000 px or 25 megapixels in the admin (the API caps product media at 4472×4472 / 20MP), and every file must be under 20MB. In practice 2048 is the sweet spot — sharp on retina screens, sharp when zoomed, and far enough below the limit that you will never hit it.',
        aZh:
          'Shopify 官方建议正方形商品图使用 2048×2048。硬性上限很宽松：后台的商品图和合集图最大 5000×5000 或 2500 万像素（通过 API 上传的商品媒体上限是 4472×4472 / 2000 万像素），单文件小于 20MB。实际用 2048 最划算——视网膜屏清晰、放大也清晰，而且离上限很远，永远不会撞线。',
      },
      {
        qEn: 'Why do my Shopify product images look cropped?',
        qZh: '为什么我的 Shopify 商品图被裁了？',
        aEn:
          'Because your theme renders every product image inside a fixed frame and crops to that ratio — usually from the center. If your catalog mixes square, portrait and landscape photos, the theme has no choice but to cut. The fix is not a setting, it is consistency: pick one ratio (1:1 is the safest, since Dawn and most Online Store 2.0 themes are designed around square) and export everything to it before uploading.',
        aZh:
          '因为主题会把每张商品图放进固定框架里按该比例裁切，而且通常是从中心裁。如果你的目录里正方形、竖版、横版混着用，主题只能动刀。解法不是某个开关，而是统一：选一个比例（1:1 最稳，Dawn 和大多数 Online Store 2.0 主题都是按正方形设计的），上传前把所有图都导成这个比例。',
      },
      {
        qEn: 'What file size should Shopify images be?',
        qZh: 'Shopify 图片多大体积合适？',
        aEn:
          'Shopify does not publish a target, only the 20MB ceiling — and that ceiling is not a goal. For product photos, aim for roughly 100–300KB per image. Shopify generates responsive variants for grids and thumbnails, but the product page hero is often served close to full size, and that is where heavy files hurt most on mobile connections.',
        aZh:
          'Shopify 只公布了 20MB 的上限，没有推荐值——而上限不是目标。商品照片建议控制在 100–300KB 之间。Shopify 会为网格和缩略图生成响应式变体，但商品页主图往往接近原尺寸输出，手机网络下大文件主要就是在这一环拖慢体验。',
      },
      {
        qEn: 'Should I upload PNG or JPEG to Shopify?',
        qZh: 'Shopify 该传 PNG 还是 JPEG？',
        aEn:
          'JPEG for anything photographic, PNG only when you need transparency (logos, cut-out graphics). A white-background product photo saved as PNG is often 5–10× larger than the same photo as JPEG with no visible difference. Shopify converts and serves WebP automatically, so you do not need to export WebP yourself.',
        aZh:
          '照片一律用 JPEG，只有需要透明背景时（logo、抠好的图形）才用 PNG。同一张白底商品图存成 PNG，体积常常是 JPEG 的 5–10 倍，而肉眼看不出区别。Shopify 会自动转换并以 WebP 输出，你不需要自己导 WebP。',
      },
      {
        qEn: 'Does Shopify compress images automatically?',
        qZh: 'Shopify 会自动压缩图片吗？',
        aEn:
          'Yes, partly. Shopify resizes images for each theme slot, serves WebP or AVIF to browsers that support them, and strips metadata. What it cannot do is recover detail you destroyed by over-compressing before upload, or shrink a source that is already full of noise. Upload a clean, correctly sized source and let Shopify handle delivery.',
        aZh:
          '会，但只是一部分。Shopify 会为每个主题位置生成不同尺寸、向支持的浏览器输出 WebP 或 AVIF，并清除元数据。它做不到的是：把你上传前就压坏的细节找回来，或者把一张满是噪点的源图变小。正确做法是上传干净、尺寸正确的源图，把分发交给 Shopify。',
      },
      {
        qEn: 'Will a 2048px image slow down my store?',
        qZh: '2048px 的图会不会拖慢店铺？',
        aEn:
          'Not by itself — a well-compressed 2048px JPEG is a few hundred KB, and the collection grid loads smaller variants rather than the full file. The slowdowns come from 2–5MB camera originals, PNG exports of photos, and stores that upload 4000px files "just in case". Size to 2048 and compress once; that is the whole optimisation.',
        aZh:
          '不会——压得合理的 2048px JPEG 只有几百 KB，而且集合页加载的是更小的变体，不是原文件。真正拖慢店铺的是 2–5MB 的相机原图、把照片存成 PNG，以及「以防万一」上传 4000px 文件。做成 2048 再压一次，优化就结束了。',
      },
      {
        qEn: 'Is it safe to process supplier or unreleased photos here?',
        qZh: '供应商图、未上架新品图放这里安全吗？',
        aEn:
          'Yes. Decoding, canvas padding and JPEG encoding all run in Web Workers inside your browser. No upload request is made — you can load the page, disconnect from the internet, and it still works. Your browser\'s network panel will show zero image uploads.',
        aZh:
          '安全。解码、画布补白、JPEG 编码全部在浏览器的 Web Worker 里完成，不会发起任何上传请求。你可以加载完页面后直接断网，功能照常。打开浏览器的网络面板能看到零上传。',
      },
    ],
    detailedGuideEn:
      'Shopify is the opposite of Amazon in one important way: it barely restricts you. Files up to 20MB, images up to 5000×5000 in the admin, PNG or JPEG or HEIC. That freedom is the trap. With no platform rule deciding how your store looks, the decision falls to whatever you happened to upload — and most catalogs end up as a mix of phone photos in three different ratios, which the theme then crops however it likes.\n\nThe most common complaint from Shopify merchants is not "my images are too small", it is "my images look cropped". The cause is mechanical. Every theme renders product images inside a fixed frame, and when the source ratio does not match that frame, the theme crops — almost always from the center. A portrait photo in a square frame loses the top and bottom. A landscape photo loses the sides. If your catalog mixes ratios, some products lose their model\'s head and others lose a label, and the collection grid looks uneven no matter how good the photography is.\n\nSo the first decision is not resolution, it is ratio. Square (1:1) is the safest default because Dawn and most Online Store 2.0 themes are built around it. Portrait 4:5 gives apparel about 25% more vertical presence on mobile and is a legitimate choice — but only if the entire catalog uses it. The rule that matters is consistency, not which ratio you pick.\n\nResolution comes second. Shopify recommends 2048×2048 for square product images. The hard limits are 5000×5000 or 25 megapixels through the admin, and 4472×4472 or 20MP for media created through the API; every file must stay under 20MB. Uploading a 6000px camera original gains you nothing — no theme displays product images anywhere near that size, and Shopify will generate the sizes it actually needs. Going the other direction is worse: upscaling a 900px supplier photo to 2048 adds pixels but no detail.\n\nFile weight is the part most stores ignore. Shopify does a lot for you automatically — it generates responsive variants for grids, converts to WebP or AVIF for browsers that support them, and strips metadata. But it cannot undo damage. If you export a photo as PNG at 4MB, Shopify will serve a 4MB-equivalent image on the product page, and mobile shoppers will feel it. A 2048px product photo compressed to 150–300KB is visually indistinguishable on screen and roughly ten times lighter. On a store with a few hundred SKUs, that difference is the whole difference between a snappy catalog and a sluggish one.\n\nTo use this page: drop your photos, and the Shopify preset is already applied — 2048×2048 canvas, product at 92% of the frame, quality 82, metadata stripped. The 92% fill leaves a thin white margin so the theme has room to crop without touching the product, while keeping the item large in the grid. Adjust the quality slider only if you want a smaller file; below about 70 you will start to see mush in gradients and fine texture. Export, then upload through Products → Media.\n\nThere are cases where this page is the wrong tool. If you deliberately sell apparel on 4:5 images, do not force them into squares — use the resize tool and keep the ratio. Banners, hero images and blog graphics should keep their own aspect ratios. And if a product photo needs a transparent background, export PNG rather than JPEG. For everything that lives in a product grid, though, uniform 2048px squares are the lowest-effort way to make a store look deliberate.',
    detailedGuideZh:
      'Shopify 和亚马逊在一个关键点上正好相反：它几乎不管你。单文件 20MB、后台图片最大 5000×5000、PNG/JPEG/HEIC 都收。这份自由恰恰是陷阱。没有平台规则替你决定店铺长什么样，决定权就落在「你碰巧上传了什么」上——而大多数店的目录最终是三种不同比例的随手拍混在一起，主题只能按自己的方式裁。\n\nShopify 卖家最常见的抱怨不是「图太小」，而是「图被裁了」。原因很机械：每个主题都把商品图放进固定框架，源图比例和框架对不上时，主题就会裁——而且几乎总是从中心裁。竖图放进方框，上下被切；横图放进方框，两边被切。比例一混，有的商品被切掉模特脑袋，有的被切掉标签，摄影再好，集合页看起来也是乱的。\n\n所以第一个决定不是分辨率，是比例。正方形（1:1）是最稳的默认值，因为 Dawn 和大多数 Online Store 2.0 主题都是按正方形设计的。竖版 4:5 能让服装在手机上多出约 25% 的纵向展示空间，也是合理选择——前提是全店统一。真正重要的是统一，而不是选了哪个比例。\n\n分辨率排在第二位。Shopify 建议正方形商品图用 2048×2048。硬性上限是后台 5000×5000 或 2500 万像素、API 创建的商品媒体 4472×4472 或 2000 万像素，单文件 20MB 以内。上传 6000px 的相机原图没有任何收益——没有主题会把商品图显示到那个尺寸，Shopify 会自己生成它真正需要的尺寸。反过来更糟：把 900px 的供应商图放大到 2048，只增加像素，不增加细节。\n\n体积是大多数店忽略的一环。Shopify 自动做了很多事——为网格生成响应式变体、向支持的浏览器输出 WebP 或 AVIF、清除元数据。但它没法逆转损伤。你把照片导成 4MB 的 PNG，商品页就会输出 4MB 量级的图，手机用户能感觉到。一张 2048px 的商品图压到 150–300KB，屏幕上看不出差别，体积却轻了近十倍。几百个 SKU 的店，这就是「顺畅」和「卡顿」的全部差距。\n\n这个页面的用法：拖入图片，Shopify 预设已经套好——2048×2048 画布、商品占 92%、画质 82、已清除元数据。92% 会留一圈很细的白边，给主题留出裁切空间又不切到商品，同时保证商品在网格里够大。只有想要更小体积时才动画质滑块；低于 70，渐变和细纹理就开始糊。导出后从「商品 → 媒体」上传。\n\n也有不适合用这个页面的情况。如果你刻意用 4:5 卖服装，别硬塞成正方形——用尺寸调整工具保持比例。Banner、首屏大图和博客配图应该保留自己的比例。需要透明背景的商品图要导 PNG 而不是 JPEG。但凡是会出现在商品网格里的图，统一的 2048px 正方形，是让店铺看起来「有设计」的最省力做法。',
    relatedTools: ['resize-image', 'compress-jpeg', 'convert-to-webp'],
  },
}
