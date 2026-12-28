/* IDDS rendered-page audit. Run in the page: paste into DevTools, or evaluate with a
   browser tool, then call IddsAudit(). Read-only. Heuristic: confirm each finding. */
globalThis.IddsAudit = function IddsAudit(options) {
  const limit = (options && options.limit) || 8
  const SPACING = [0, 1, 2, 4, 8, 12, 16, 24, 32, 40, 48, 56, 64, 80, 128]
  const found = new Map()
  const RULE_PART = {
    'idds-header-logo': 'header', 'idds-footer-anatomy': 'footer', 'idds-chip-wraps': 'chips',
    'idds-card-width': 'cards', 'idds-card-empty-media': 'cards', 'idds-card-media-hidden': 'cards',
    'idds-drawer-not-dialog': 'overlay',
  }
  const PARTS = [
    ['footer', 'footer'], ['header', 'header'], ['aside', 'sidebar'], ['[role=dialog], .ina-drawer, .ina-modal', 'overlay'],
    ['.ina-input-search', 'search'], ['.ina-chip', 'chips'], ['.ina-card, .ina-card-plain', 'cards'],
    ['table, .ina-table', 'table'], ['form', 'form'], ['button, .ina-button', 'buttons'],
  ]
  const where = (el) => {
    if (el.id) return `#${el.id}`
    const cls = [...el.classList].slice(0, 3).join('.')
    const text = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30)
    return `${el.tagName.toLowerCase()}${cls ? '.' + cls : ''}${text ? ` "${text}"` : ''}`
  }
  const add = (severity, rule, detail, el) => {
    const entry = found.get(rule) || { severity, rule, count: 0, parts: {}, examples: [] }
    entry.count++
    // Which row of the requirement table (workflows/build.md) this belongs to.
    const part = RULE_PART[rule] || (el && PARTS.find(([selector]) => el.closest(selector))?.[1]) || (/^(text|font)-/.test(rule) ? 'text' : 'page')
    entry.parts[part] = (entry.parts[part] || 0) + 1
    if (entry.examples.length < limit) entry.examples.push({ element: el ? where(el) : 'document', detail })
    found.set(rule, entry)
  }
  const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  const color = (value) => {
    canvas.clearRect(0, 0, 1, 1)
    canvas.fillStyle = value
    canvas.fillRect(0, 0, 1, 1)
    const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data
    return { r, g, b, a: a / 255 }
  }
  const mix = (top, under) => ({
    r: top.r * top.a + under.r * (1 - top.a),
    g: top.g * top.a + under.g * (1 - top.a),
    b: top.b * top.a + under.b * (1 - top.a),
    a: 1,
  })
  const background = (el) => {
    const layers = []
    for (let node = el; node; node = node.parentElement) {
      const style = getComputedStyle(node)
      if (style.backgroundImage !== 'none') return null // image or gradient: judge by eye
      const c = color(style.backgroundColor)
      if (c.a > 0) layers.push(c)
      if (c.a >= 1) break
    }
    return layers.reverse().reduce((under, top) => mix(top, under), { r: 255, g: 255, b: 255, a: 1 })
  }
  const luminance = ({ r, g, b }) => {
    const [x, y, z] = [r, g, b].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4))
    return 0.2126 * x + 0.7152 * y + 0.0722 * z
  }
  const ratio = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
    return (hi + 0.05) / (lo + 0.05)
  }
  const visible = (el) => {
    const r = el.getBoundingClientRect()
    return r.width > 1 && r.height > 1 && el.checkVisibility({ opacityProperty: true, visibilityProperty: true })
  }
  const name = (el) =>
    (el.getAttribute('aria-label') || '').trim() ||
    (el.getAttribute('aria-labelledby') || '').split(' ').map((id) => document.getElementById(id)?.textContent || '').join('').trim() ||
    (el.labels && [...el.labels].map((l) => l.textContent).join('').trim()) ||
    (el.textContent || '').trim() ||
    el.querySelector('img[alt]:not([alt=""])')?.getAttribute('alt') ||
    el.getAttribute('title') ||
    (/^(submit|button|reset)$/.test(el.type) && el.tagName === 'INPUT' ? el.value : '')

  if (!document.documentElement.lang) add('moderate', 'html-lang', 'Tambahkan lang="id"')
  if (!getComputedStyle(document.documentElement).getPropertyValue('--ina-primary-primary').trim())
    add('critical', 'idds-css-missing', 'Variabel --ina-* tidak ada: CSS IDDS belum dimuat')
  const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth
  if (overflow > 1) add('serious', 'horizontal-scroll', `${overflow}px lebih lebar dari viewport`)
  const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(visible)
  const h1 = headings.filter((h) => h.tagName === 'H1').length
  if (h1 !== 1) add('moderate', 'h1-count', `${h1} elemen h1`)
  headings.reduce((prev, h) => {
    const level = Number(h.tagName[1])
    if (prev && level > prev + 1) add('minor', 'heading-skip', `h${prev} ke h${level}`, h)
    return level
  }, 0)

  for (const el of document.body.querySelectorAll('*')) {
    if (el.closest('svg') || !visible(el)) continue
    const style = getComputedStyle(el)
    const text = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())
    const disabled = el.closest(':disabled,[aria-disabled="true"]')
    if (text && !disabled) {
      const size = parseFloat(style.fontSize)
      if (size < 12) add('moderate', 'text-too-small', `${size}px`, el)
      if (!/inter/i.test(style.fontFamily.split(',')[0]) && !el.closest('code,pre,kbd'))
        add('moderate', 'font-not-inter', style.fontFamily.split(',')[0], el)
      const bg = background(el)
      if (bg) {
        const value = ratio(mix(color(style.color), bg), bg)
        const min = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700) ? 3 : 4.5
        if (value < min) add('serious', 'text-contrast', `${value.toFixed(2)}:1, minimum ${min}:1`, el)
      }
    }
    if (/gradient/.test(style.backgroundImage)) add('minor', 'gradient', 'Periksa apakah gradien memang perlu', el)
    for (const prop of ['paddingTop', 'paddingLeft', 'marginTop', 'marginBottom', 'rowGap', 'columnGap']) {
      const px = parseFloat(style[prop])
      // IDDS components set their own spacing.
      if (px > 0 && !SPACING.includes(px) && !String(el.className).includes('ina-') && !(prop.startsWith('margin') && px > 128))
        add('minor', 'spacing-off-scale', `${prop} ${px}px`, el)
    }
    if (el.matches('input:not([type=hidden]),select,textarea') && !name(el)) add('critical', 'field-without-label', 'Input tanpa label', el)
    if (el.matches('button,a[href],[role=button],[role=tab]') && !name(el)) add('critical', 'control-without-name', 'Kontrol tanpa nama aksesibel', el)
    if (el.matches('img') && !el.hasAttribute('alt')) add('serious', 'image-without-alt', el.src.slice(-60), el)
    if (el.matches('[onclick]:not(button,a,input,select,textarea,summary,[tabindex])')) add('serious', 'click-without-keyboard', 'Gunakan button atau a', el)
    if (el.matches('button,[role=button],input[type=checkbox],input[type=radio],select')) {
      const box = (el.matches('input') && el.closest('label')) || el
      const r = box.getBoundingClientRect()
      if (r.width < 24 || r.height < 24) add('moderate', 'target-too-small', `${Math.round(r.width)}×${Math.round(r.height)}px, minimum 24×24`, el)
    }
  }
  // Icon-only controls need 3:1 against their background (WCAG 1.4.11).
  for (const control of document.querySelectorAll('button, [role=button], a[href], [class*="clear-button"], [class*="preview-remove"]')) {
    const icon = control.querySelector('svg')
    if (!icon || !visible(control) || !visible(icon)) continue
    // Screen-reader-only text does not make the icon decorative.
    if ([...control.querySelectorAll('*'), control].some((el) => !el.closest('svg') && visible(el) && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))) continue
    if (control.closest(':disabled,[aria-disabled="true"],[class*="--disabled"]')) continue
    const bg = background(control)
    if (!bg) continue
    // Icon sets often start with an invisible path, so take the first shape that paints.
    const paint = [...icon.querySelectorAll('path, circle, rect, line, polyline, polygon'), icon]
      .map((shape) => getComputedStyle(shape))
      .map((style) => (style.stroke !== 'none' ? style.stroke : style.fill))
      .find((value) => value && value !== 'none')
    if (!paint) continue
    const value = ratio(mix(color(paint), bg), bg)
    if (value < 3) add('serious', 'icon-contrast', `${value.toFixed(2)}:1, minimum 3:1`, control)
  }
  // Page rules from the IDDS guides that are reliable to detect.
  for (const list of document.querySelectorAll('.ina-chip__list'))
    if (new Set([...list.children].filter(visible).map((c) => c.offsetTop)).size > 1)
      add('serious', 'idds-chip-wraps', 'Chip harus satu baris yang bisa digulir horizontal', list)
  for (const card of document.querySelectorAll('.ina-card, .ina-card-plain')) {
    if (!visible(card)) continue
    const width = card.getBoundingClientRect().width
    if (!card.matches('[class*=variant-horizontal]') && card.matches('.ina-card') && width > 401)
      add('moderate', 'idds-card-width', `Kartu vertikal ${Math.round(width)}px, maksimum 400px`, card)
    const media = card.querySelector('.ina-card__media')
    if (media && !media.children.length && visible(media))
      add('serious', 'idds-card-empty-media', 'Area gambar kosong: beri gambar atau pakai CardPlain', card)
    if (media && !visible(media)) add('moderate', 'idds-card-media-hidden', 'Area gambar disembunyikan lewat CSS', card)
  }
  const logo = (root) => root.querySelector('img, svg[role=img], [data-logo]')
  const header = document.querySelector('header')
  // With a sidebar, the logo lives there.
  if (header && !logo(header) && ![...document.querySelectorAll('aside')].some(logo)) add('serious', 'idds-header-logo', 'Header tanpa logo (pakai placeholder berlabel dengan data-logo)', header)
  const footer = document.querySelector('footer')
  if (footer && (!logo(footer) || footer.querySelectorAll('a, [data-placeholder]').length < 3))
    add('serious', 'idds-footer-anatomy', 'Footer butuh logo, deskripsi, kolom tautan, dan media sosial', footer)
  for (const slot of document.querySelectorAll('[data-placeholder]'))
    add('minor', 'idds-placeholder', 'Placeholder masih tersisa: ganti sebelum rilis', slot)
  for (const drawer of document.querySelectorAll('.ina-drawer'))
    if (visible(drawer) && !drawer.closest('[role=dialog]') && !drawer.querySelector('[role=dialog]'))
      add('serious', 'idds-drawer-not-dialog', 'Drawer tanpa role="dialog"', drawer)
  const order = ['critical', 'serious', 'moderate', 'minor']
  return {
    url: location.href,
    viewport: `${innerWidth}×${innerHeight}`,
    theme: document.documentElement.getAttribute('data-theme') || 'light',
    brand: document.documentElement.getAttribute('data-brand') || document.documentElement.getAttribute('data-ina-brand') || 'default',
    findings: [...found.values()].sort((a, b) => order.indexOf(a.severity) - order.indexOf(b.severity)),
    disclaimer: 'Tanpa temuan bukan berarti sesuai IDDS. Periksa tiap bagian terhadap workflows/build.md.',
    notChecked: ['keyboard order and focus visibility', 'screen reader output', 'text over images', 'hover, error, loading and empty states', 'copy quality'],
  }
}
