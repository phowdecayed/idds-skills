// Fills accessibility gaps of @idds/react 1.6.74 (CSS-only fixes: idds-fixes.css). Skill convention, not part of IDDS.
// Re-check on newer versions and delete what the package then does itself.
import { useEffect } from 'react'

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])'

// Safari does not focus a button on click, so remember what the pointer pressed.
let pressed = null
if (typeof document !== 'undefined')
  document.addEventListener(
    'pointerdown',
    (event) => (pressed = /** @type {Element} */ (event.target).closest?.(FOCUSABLE) ?? null),
    true,
  )

/**
 * Drawer has no dialog role or focus handling. Give it `panelClassName={name}` and call
 * useDrawerDialog(open, name, label). Escape is already handled by Drawer.
 */
export function useDrawerDialog(open, panelClass, label) {
  useEffect(() => {
    if (!open) return undefined
    const opener = document.activeElement === document.body ? pressed : document.activeElement
    let inerted = []
    let panel
    // Drawer mounts its portal after the first render.
    const frame = requestAnimationFrame(() => {
      panel = document.querySelector(`.${panelClass}`)
      if (!panel) return
      panel.setAttribute('role', 'dialog')
      panel.setAttribute('aria-modal', 'true')
      panel.setAttribute('aria-label', label)
      panel.tabIndex = -1
      inerted = /** @type {HTMLElement[]} */ ([...document.body.children]).filter((el) => !el.contains(panel) && !el.inert)
      inerted.forEach((el) => (el.inert = true))
      ;(panel.querySelector(FOCUSABLE) || panel).focus()
    })
    return () => {
      cancelAnimationFrame(frame)
      inerted.forEach((el) => (el.inert = false))
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [open, panelClass, label])
}

/** Pagination arrow buttons have no accessible name. Pass a ref that wraps <Pagination>. */
export function usePaginationLabels(ref) {
  useEffect(() => {
    const arrows = ref.current?.querySelectorAll('.ina-pagination__nav-button') ?? []
    const names = arrows.length === 4
      ? ['Halaman pertama', 'Halaman sebelumnya', 'Halaman berikutnya', 'Halaman terakhir']
      : ['Halaman sebelumnya', 'Halaman berikutnya']
    arrows.forEach((button, i) => names[i] && button.setAttribute('aria-label', names[i]))
  })
}

/** Chip buttons do not expose their state. Pass a ref that wraps <Chip>. */
export function useChipPressed(ref) {
  useEffect(() => {
    for (const chip of ref.current?.querySelectorAll('.ina-chip__item') ?? [])
      chip.setAttribute('aria-pressed', String(chip.classList.contains('ina-chip__item--selected')))
  })
}

/** InputSearch's clear control is a div with no name or tab stop. Pass a ref that wraps it. */
export function useSearchClear(ref, label = 'Hapus pencarian') {
  useEffect(() => {
    const clear = ref.current?.querySelector('.ina-input-search__clear-button')
    if (!clear) return undefined
    clear.setAttribute('role', 'button')
    clear.setAttribute('aria-label', label)
    clear.tabIndex = 0
    const onKey = (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      event.preventDefault()
      clear.click()
      ref.current.querySelector('input')?.focus()
    }
    clear.addEventListener('keydown', onKey)
    return () => clear.removeEventListener('keydown', onKey)
  })
}
