// One probe per known gap in implementation/known-gaps.md. A probe renders the unpatched
// package and returns true while the bug is still there.
// React and Vue snippets run in a module; `h`, `I`/`V`, `mount`, `$`, `$$`, `sleep`, `ratio` are in scope.
export const MANUAL_OK = 1
export const MOBILE = { width: 375, height: 800 }
// The part of Tailwind's preflight that matters for component sizes, in a layer as Tailwind ships it.
const PREFLIGHT = '@layer base { *{margin:0;padding:0;box-sizing:border-box} img{display:block;max-width:100%} }'

const react = (element, check, extra = {}) => ({ kind: 'react', element, check, ...extra })
const vue = (setup, check, extra = {}) => ({ kind: 'vue', element: setup, check, ...extra })
const js = (run, extra = {}) => ({ kind: 'js', check: run, ...extra })
const click = async (page, selector) => { await page.locator(selector).first().click(); await page.waitForTimeout(400) }

const dark = async (p) => {
  await p.evaluate(() => { document.documentElement.setAttribute('data-theme', 'dark'); document.body.style.background = 'var(--ina-background-primary)' })
  await p.waitForTimeout(600)
}

export const PROBES = {
  'accordion.closed-focusable': react(`h(I.Accordion, { title: 'T' }, h('button', null, 'di dalam'))`,
    `getComputedStyle($$('button').at(-1)).visibility === 'visible'`),
  'actiondropdown.menu-hidden': react(`h(I.ActionDropdown, { label: 'Aksi', items: [{ label: 'Satu', onClick() {} }] })`,
    `getComputedStyle($('.ina-action-dropdown__menu')).visibility === 'hidden'`, { act: (p) => click(p, '.ina-action-dropdown button') }),
  'alert.mobile-10px': react(`h(I.Alert, { variant: 'info', title: 'T', message: 'Pesan penting' })`,
    `parseFloat(getComputedStyle($('.ina-alert__description')).fontSize) < 12`, { viewport: MOBILE }),
  'avatar.initials-10px': react(`h(I.Avatar, { size: 32, initials: 'AB' })`,
    `$$('[class*=ina-avatar] *, [class*=ina-avatar]').some((e) => !e.children.length && e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) <= 10)`, { viewport: MOBILE }),
  'badge.neutral-dark': react(`h(I.Badge, { variant: 'neutral' }, 'Netral')`,
    `ratio($('[class*=ina-badge]')) < 1.5`, { dark: true }),
  'button.sm-10px': react(`h(I.Button, { size: 'sm' }, 'Kirim')`,
    `parseFloat(getComputedStyle($('button')).fontSize) <= 10`, { viewport: MOBILE }),
  'button.dark-contrast': react(`h(I.Button, null, 'Kirim')`, `ratio($('button')) < 4.5`, { dark: true }),
  'card.empty-media': react(`h(I.Card, { title: 'T', description: 'D' })`,
    `!!$('.ina-card__media') && !$('.ina-card__media').children.length && $('.ina-card__media').getBoundingClientRect().height > 1`),
  'cardplain.stretches': react(`h('div', { style: { width: 300 } }, h(I.CardPlain, null, h('button', null, 'ok')))`,
    `$('button').getBoundingClientRect().width > 200`),
  'chip.no-pressed': react(`h(I.Chip, { options: [{ label: 'Satu', value: '1' }], selected: '1', onSelect() {} })`,
    `!$('.ina-chip__item').hasAttribute('aria-pressed')`),
  'chip.wraps': react(`h('div', { style: { width: 200 } }, h(I.Chip, { options: ['Kependudukan', 'Perizinan', 'Kesehatan'].map((l) => ({ label: l, value: l })), onSelect() {} }))`,
    `new Set($$('.ina-chip__item').map((e) => e.getBoundingClientRect().top)).size > 1`),
  'datepicker.crash': react(`h(I.DatePicker, { label: 'Tanggal' })`, `errors.length > 0`),
  'drawer.no-dialog': react(`h(I.Drawer, { isOpen: true, onClose() {}, title: 'T' }, 'isi')`,
    `!!$('.ina-drawer') && !$('[role=dialog]')`),
  'inputsearch.clear-unfocusable': react(`h(I.InputSearch, { value: 'abc', onChange() {} })`,
    `$('.ina-input-search__clear-button').tabIndex < 0`),
  'inputsearch.inline-onchange': react(
    `h(() => { const [n, setN] = React.useState(0); return h(I.InputSearch, { value: 'a', onChange: () => setN((x) => x + 1) }) })`,
    `errors.some((e) => /Maximum update depth/.test(e))`),
  'inputsearch.strips-punctuation': react(
    `h(() => { const [v, setV] = React.useState(''); return h(I.InputSearch, { value: v, onChange: (e) => setV(e && e.target ? e.target.value : e) }) })`,
    `$('input').value !== 'PS-2026-0148'`, { act: async (p) => { await p.locator('input').pressSequentially('PS-2026-0148'); await p.waitForTimeout(300) } }),
  'textfield.clear-icon-contrast': react(`h(I.TextField, { label: 'Nama', value: 'abc', onChange() {} })`,
    `ratio($('[class*=clear-button]')) < 3`),
  'pagination.unnamed-arrows': react(`h(I.Pagination, { currentPage: 2, totalPages: 5, pageSize: 10, pageSizeOptions: [10], onPageChange() {}, onPageSizeChange() {} })`,
    `$$('.ina-pagination__nav-button').some((e) => !e.getAttribute('aria-label') && !e.textContent.trim())`),
  'phoneinput.small-target': react(`h(I.PhoneInput, { label: 'Nomor', value: '', onChange() {} })`,
    `$('.ina-phone-input__country-button').getBoundingClientRect().height < 24`, { viewport: MOBILE, css: PREFLIGHT }),
  'selectdropdown.unlabelled': react(`h(I.SelectDropdown, { label: 'Jenis', options: [{ label: 'A', value: 'a' }], onSelect() {} })`,
    `$$('input').some((e) => !e.labels.length && !e.getAttribute('aria-label') && !e.getAttribute('aria-labelledby'))`),
  'alert.caution-contrast': react(`h(I.Alert, { variant: 'caution', title: 'Perhatian', message: 'x' })`, `ratio($('.ina-alert__title')) < 4.5`),
  'button.hover-contrast': react(`h(I.Button, null, 'Kirim')`, `ratio($('button')) < 4.5`, { act: async (p) => { await p.locator('button').hover(); await p.waitForTimeout(500) } }),
  'stepper.inactive-contrast': react(`h(I.Stepper, { steps: [{ label: 'Isi data' }, { label: 'Tinjau' }], currentStep: 0 })`,
    `$$('#root *').filter((e) => !e.children.length && /^(Tinjau|2)$/.test(e.textContent.trim())).some((e) => ratio(e) < 4.5)`),
  'alert.dark-description': react(`h(I.Alert, { variant: 'info', title: 'T', message: 'Pesan' })`, `ratio($('.ina-alert__description')) < 4.5`, { act: dark }),
  'alert.info-contrast': react(`h(I.Alert, { variant: 'info', title: 'Info', message: 'x' })`, `ratio($('.ina-alert__title')) < 4.5`),
  'chip.dark-unreadable': react(`h(I.Chip, { options: [{ label: 'Biasa', value: '1' }], onSelect() {} })`, `ratio($('.ina-chip__item')) < 4.5`, { act: dark }),
  'chip.filled-selected-contrast': react(`h(I.Chip, { variant: 'filled', options: [{ label: 'Isi', value: '1' }], selected: '1', onSelect() {} })`, `ratio($('.ina-chip__item')) < 4.5`),
  'badge.brand-contrast': react(`h(I.Badge, { variant: 'brand' }, 'brand')`, `ratio($('.ina-badge')) < 4.5`),
  'radio.dark-label': react(`h(I.RadioInput, { label: 'Jenis', options: [{ label: 'A', value: 'a' }], value: 'a', onChange() {} })`, `ratio($('.ina-radio-input__main-label')) < 4.5`, { act: dark }),
  'textfield.dark-error-contrast': react(`h(I.TextField, { label: 'Nama', required: true, status: 'error', statusMessage: 'Belum diisi.' })`, `ratio($('.ina-text-field__helper-text--error')) < 4.5`, { act: dark }),
  'textfield.label-id': react(`h(I.TextField, { label: 'Kata sandi', status: 'error', statusMessage: 'x' })`,
    `($('input').getAttribute('aria-describedby') || '').split(' ').some((id) => !document.getElementById(id))`),
  'textfield.no-invalid': react(`h(I.TextField, { label: 'Nama', status: 'error', statusMessage: 'x' })`,
    `!$('input').hasAttribute('aria-invalid')`),
  'input.placeholder-contrast': react(`h(I.TextField, { label: 'Nama', placeholder: 'Contoh' })`, `ratio($('input'), '::placeholder') < 4.5`),
  'input.required-contrast': react(`h(I.TextField, { label: 'Nama', required: true })`, `ratio($('[class*=__required]')) < 4.5`),
  'toast.not-announced': react(
    `h(I.ToastProvider, null, h(() => { const { toast } = I.useToast(); return h('button', { onClick: () => toast({ title: 'Tersimpan' }) }, 'go') }))`,
    `!!$('[class*=ina-toast]') && !$('[role=status], [role=alert], [aria-live]')`, { act: (p) => click(p, '#root button') }),

  'vue.accordion-double': vue(`() => h(V.Accordion, { title: 'T', onToggle: () => window.calls++ }, { default: () => 'isi' })`,
    `window.calls === 2`, { act: (p) => click(p, '.ina-accordion button, .ina-accordion__toggle, .ina-accordion__header') }),
  'vue.card-empty-media': vue(`() => h(V.Card, { title: 'T', description: 'D' })`,
    `!!$('.ina-card__media') && !$('.ina-card__media').children.length && $('.ina-card__media').getBoundingClientRect().height > 1`),
  'vue.chip-double': vue(`() => h(V.Chip, { options: [{ label: 'Satu', value: '1' }], onSelect: () => window.calls++ })`,
    `window.calls === 2`, { act: (p) => click(p, '.ina-chip__item') }),
  'vue.chip-wraps': vue(`() => h('div', { style: 'width:200px' }, h(V.Chip, { options: ['Kependudukan', 'Perizinan', 'Kesehatan'].map((l) => ({ label: l, value: l })) }))`,
    `new Set($$('.ina-chip__item').map((e) => e.getBoundingClientRect().top)).size > 1`),
  'vue.pagination-english': vue(`() => h(V.Pagination, { modelValue: 2, totalPages: 5, pageSize: 10, pageSizeOptions: [10] })`,
    `$$('button[aria-label]').some((e) => /previous|next/i.test(e.getAttribute('aria-label')))`),
  'vue.table-double': vue(`() => h(V.Table, { columns: [{ header: 'N', accessor: 'n' }], data: [{ n: 'baris' }], rowClickable: true, onRowClick: () => window.calls++ })`,
    `window.calls === 2`, { act: (p) => click(p, 'tbody td') }),
  'vue.tabs-double': vue(`() => h(V.TabHorizontal, { items: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }], value: 'a', onChange: () => window.calls++ })`,
    `window.calls === 2`, { act: (p) => p.getByText('B', { exact: true }).click() }),

  'js.initall-throws': js(`const m = await import('@idds/js'); try { m.initAll(); return false } catch (e) { return e instanceof ReferenceError }`),
  'js.table-sortable': js(`try { new InaUI.Table('#t', { columns: [{ header: 'N', accessor: 'n', sortable: true }], data: [{ n: 'a' }] }) } catch (e) { return /field/.test(e.message) }
    await sleep(500); return errors.some((e) => /field is not defined/.test(e))`),
  'js.toast-html': js(`InaUI.showToast({ title: '<b id="raw">x</b>' }); await sleep(500); return !!document.getElementById('raw')`),
}
