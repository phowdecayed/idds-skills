/* IDDS brand theme generator. Classic script (works from file://) and Node import.
   Sets globalThis.IddsTheme. Skill convention: IDDS publishes no generator; the scale
   curve is averaged from the brand scales shipped in @idds/styles 1.6.43. */
(function () {
  const STEPS = ['25', '50', '100', '200', '300', '400', '500', '600', '700', '800', '900']
  const list = (s) => s.split(' ')
  // Scale values and light-mode action color of the shipped brands.
  const BRANDS = {
    inagov: { label: 'INAgov', primary: '#196bcd', scale: list('#f6f9ff #eff5fd #c0d7f9 #a1c4f5 #629cef #196bcd #0956c3 #0a489f #083575 #022a5b #041225') },
    panrb: { label: 'PANRB', primary: '#b42b2d', scale: list('#fdf3f3 #fce4e4 #facecf #f5acad #ed7c7e #e15254 #cd3537 #b42b2d #8f2527 #772526 #400f10') },
    bkn: { label: 'BKN', primary: '#de1d5e', scale: list('#fdf2f7 #fde6f1 #fdcde3 #fca5cb #f96da7 #f24286 #de1d5e #c41249 #a2123c #871436 #53041a') },
    lan: { label: 'LAN', primary: '#2663a3', scale: list('#f3f6fc #e5edf9 #c6daf1 #94bde5 #5b9bd5 #3781c7 #2663a3 #1f4f85 #1e446e #1e3a5c #14263d') },
    bgn: { label: 'BGN', primary: '#0058ff', scale: list('#ebf8ff #d3eeff #b1e2ff #7bd4ff #3eb8ff #1194ff #0070ff #0058ff #0048cf #0641a2 #071e49') },
    inaku: { label: 'INAku', primary: '#06264d', scale: list('#e8f1fc #d9e9f9 #abd1ff #629cef #3a78c1 #194472 #06264d #041d35 #020f1f #020b17 #01080f') },
    inapas: { label: 'INApas', primary: '#cc1515', scale: list('#fef2f2 #f9dcdc #f9cdc7 #ffa194 #ff5f42 #e8422d #cc1515 #a00000 #680000 #290404 #140202') },
  }
  const WHITE = '#ffffff'
  const DARK_BG = '#141414'
  // In dark mode IDDS Button text is --ina-base-white, which becomes near black.
  const DARK_TEXT = '#141414'
  // IDDS status colors, for "too close to a status color" warnings.
  const STATUS = { error: '#d50b0b', success: '#288034', warning: '#855f00' }

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
  function parseHex(input) {
    let h = String(input || '').trim().replace(/^#/, '')
    if (/^[0-9a-f]{3}$/i.test(h)) h = [...h].map((c) => c + c).join('')
    if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error('Warna harus hex 6 digit, contoh #196bcd.')
    return '#' + h.toLowerCase()
  }
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const linear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  const gamma = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)
  const toHex = (c) => '#' + c.map((v) => Math.round(clamp(v, 0, 1) * 255).toString(16).padStart(2, '0')).join('')

  function toOklch(hex) {
    const [r, g, b] = rgb(hex).map(linear)
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
    const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
    const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
    const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
    return { L, C: Math.hypot(a, bb), H: Math.atan2(bb, a) }
  }
  function oklabToLinear(L, a, b) {
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
    return [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ]
  }
  function fromOklch({ L, C, H }) {
    let chroma = C
    let lin = oklabToLinear(L, chroma * Math.cos(H), chroma * Math.sin(H))
    // Reduce chroma until the color fits sRGB, so the hue does not drift.
    while (chroma > 0.001 && lin.some((v) => v < -0.0001 || v > 1.0001)) {
      chroma *= 0.95
      lin = oklabToLinear(L, chroma * Math.cos(H), chroma * Math.sin(H))
    }
    return toHex(lin.map((v) => gamma(clamp(v, 0, 1))))
  }

  const luminance = (hex) => {
    const [r, g, b] = rgb(hex).map(linear)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  function contrast(a, b) {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
    return Math.floor(((hi + 0.05) / (lo + 0.05)) * 100) / 100
  }
  // IDDS Button hover: color-mix(primary 90%, transparent) over the page background.
  const over = (color, bg, alpha) => {
    const under = rgb(bg)
    return toHex(rgb(color).map((v, i) => v * alpha + under[i] * (1 - alpha)))
  }

  const average = (values) => values.reduce((a, b) => a + b, 0) / values.length
  // inaku is left out of the curve: its base is unusually dark and skews the average.
  const curveSources = Object.entries(BRANDS).filter(([k]) => k !== 'inaku').map(([, v]) => v.scale.map(toOklch))
  const CURVE_L = STEPS.map((_, i) => average(curveSources.map((s) => s[i].L)))
  const CURVE_C = STEPS.map((_, i) => average(curveSources.map((s) => s[i].C / Math.max(...s.map((x) => x.C)))))

  function scaleFrom(hex, chromaFactor) {
    const base = toOklch(hex)
    // Anchor the brand color at the step (300-700) with the closest lightness.
    let anchor = 4
    for (let i = 4; i <= 8; i++) if (Math.abs(CURVE_L[i] - base.L) < Math.abs(CURVE_L[anchor] - base.L)) anchor = i
    const top = Math.max(CURVE_L[0], base.L + 0.005)
    const bottom = Math.min(CURVE_L[10], base.L - 0.005)
    const scale = {}
    STEPS.forEach((step, i) => {
      if (i === anchor && chromaFactor === 1) return (scale[step] = hex)
      const L = i <= anchor
        ? base.L + ((CURVE_L[i] - CURVE_L[anchor]) * (top - base.L)) / (CURVE_L[0] - CURVE_L[anchor] || 1)
        : base.L - ((CURVE_L[anchor] - CURVE_L[i]) * (base.L - bottom)) / (CURVE_L[anchor] - CURVE_L[10] || 1)
      scale[step] = fromOklch({ L: clamp(L, 0, 1), C: base.C * (CURVE_C[i] / CURVE_C[anchor]) * chromaFactor, H: base.H })
    })
    return { scale, anchor: STEPS[anchor] }
  }

  const passesLight = (c) => contrast(c, WHITE) >= 4.5 && contrast(over(c, WHITE, 0.9), WHITE) >= 4.5
  // Dark mode: readable button text and at least 3:1 against the dark page.
  const passesDark = (c, text) => contrast(c, text) >= 4.5 && contrast(c, DARK_BG) >= 3 && contrast(over(c, DARK_BG, 0.9), text) >= 4.5

  /**
   * generate({ name, primary, secondary?, darkText? })
   * darkText: the color IDDS puts on a primary button in dark mode.
   */
  function generate(options) {
    const name = String(options.name || 'instansi').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') || 'instansi'
    const primary = parseHex(options.primary)
    const main = scaleFrom(primary, 1)
    const secondary = options.secondary ? scaleFrom(parseHex(options.secondary), 1).scale : scaleFrom(primary, 0.12).scale
    const darkText = parseHex(options.darkText || DARK_TEXT)
    const warnings = []

    // The brand color is never changed silently: a failing action color is only suggested away.
    const action = primary
    let suggestedAction = null
    if (!passesLight(action)) {
      suggestedAction = STEPS.map((s) => main.scale[s]).find((c, i) => i >= 5 && passesLight(c)) || main.scale['900']
      warnings.push(`Teks putih di tombol ${primary}: ${contrast(primary, WHITE)}:1, saat hover ${contrast(over(primary, WHITE, 0.9), WHITE)}:1 (minimum 4.5:1). Saran warna aksi: ${suggestedAction}.`)
    }
    const darkOrder = ['400', '300', '500', '200']
    const darkStep = darkOrder.find((s) => passesDark(main.scale[s], darkText))
    const darkAction = darkStep ? main.scale[darkStep] : main.scale['300']
    if (!darkStep) warnings.push('Tidak ada shade yang lulus kontras di mode gelap; periksa warna aksi gelap secara manual.')

    if (darkAction !== primary && passesDark(primary, darkText)) warnings.push(`Warna asli ${primary} juga lulus di mode gelap; ganti --ina-primary-primary pada blok gelap bila ingin memakainya.`)

    const hue = toOklch(primary)
    if (hue.C > 0.05) {
      for (const [status, color] of Object.entries(STATUS)) {
        const delta = Math.abs(Math.atan2(Math.sin(hue.H - toOklch(color).H), Math.cos(hue.H - toOklch(color).H))) * (180 / Math.PI)
        if (delta < 25) warnings.push(`Hue mirip warna ${status}: status ${status} wajib memakai ikon dan teks, bukan warna saja.`)
      }
    }
    return { name, primary, anchor: main.anchor, scale: main.scale, secondary, action, suggestedAction, darkAction, darkText, warnings }
  }

  /** Contrast rows for a result of generate(). */
  function report(theme, useSuggested) {
    const action = (useSuggested && theme.suggestedAction) || theme.action
    const rows = [
      ['Terang: teks tombol primary', WHITE, action, 4.5],
      ['Terang: teks tombol primary (hover)', WHITE, over(action, WHITE, 0.9), 4.5],
      ['Terang: warna brand di atas putih', action, WHITE, 4.5],
      ['Terang: primary-500 sebagai garis atau fokus di atas putih', theme.scale['500'], WHITE, 3],
      ['Terang: teks primary-700 di atas primary-50', theme.scale['700'], theme.scale['50'], 4.5],
      ['Gelap: teks tombol primary', theme.darkText, theme.darkAction, 4.5],
      ['Gelap: tombol terhadap latar', theme.darkAction, DARK_BG, 3],
    ]
    return rows.map(([label, fg, bg, min]) => ({ label, fg, bg, min, ratio: contrast(fg, bg), pass: contrast(fg, bg) >= min }))
  }

  function declarations(theme, action) {
    return [
      ...STEPS.map((s) => `  --ina-primary-${s}: ${theme.scale[s]};`),
      `  --ina-primary-primary: ${action};`,
      ...STEPS.map((s) => `  --ina-secondary-${s}: ${theme.secondary[s]};`),
    ].join('\n')
  }
  function toCSS(theme, useSuggested) {
    const action = (useSuggested && theme.suggestedAction) || theme.action
    return `/* Tema IDDS "${theme.name}" dari ${theme.primary}. Muat sesudah CSS komponen IDDS. */
:root[data-ina-brand='${theme.name}'] {
${declarations(theme, action)}
}

:root[data-ina-brand='${theme.name}'][data-theme='dark'] {
  --ina-primary-primary: ${theme.darkAction};
}
`
  }
  function toSetup(theme, framework) {
    return `// Sesudah CSS komponen dan CSS tema di atas.
import { setCustomTheme } from '@idds/${framework || 'react'}'

document.documentElement.setAttribute('data-ina-brand', '${theme.name}')
// colors kosong: menghapus warna default inline tanpa menimpa mode gelap.
setCustomTheme({ name: '${theme.name}', colors: {} })
`
  }
  function toJSON(theme) {
    return JSON.stringify(theme, null, 2)
  }

  globalThis.IddsTheme = { STEPS, BRANDS, generate, report, toCSS, toSetup, toJSON, contrast, parseHex }
})()
