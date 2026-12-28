import { useRef, useState } from 'react'
import { Alert, Button, Checkbox, PasswordInput, PhoneInput, Spinner, TextField } from '@idds/react'

import { validate } from './validate.js'
import '../shared/idds-fixes.css'

export function AccountForm({ onSubmit, submitting }) {
  const [values, setValues] = useState(/** @type {Record<string, any>} */ ({}))
  const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}))
  const form = useRef(null)
  const failed = Object.keys(errors).length

  const set = (/** @type {string} */ name) => (value) => {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors(({ [name]: _removed, ...rest }) => rest)
  }
  const field = (name) => ({
    id: `field-${name}`, // without it a label with spaces breaks aria-describedby
    value: values[name] ?? '',
    onChange: set(name),
    required: true,
    disabled: submitting,
    status: /** @type {'error' | 'neutral'} */ (errors[name] ? 'error' : 'neutral'),
    statusMessage: errors[name],
    'aria-invalid': Boolean(errors[name]),
  })

  function handleSubmit(event) {
    event.preventDefault()
    const next = validate(values)
    setErrors(next)
    if (Object.keys(next).length === 0) return onSubmit(values)
    // Move focus to the first invalid field once React has rendered the errors.
    requestAnimationFrame(() => form.current?.querySelector('[aria-invalid="true"], .ina-phone-input__wrapper--status-error input')?.focus())
  }

  return (
    <form ref={form} noValidate onSubmit={handleSubmit} className="grid gap-4">
      {failed ? (
        <Alert variant="critical" title={`${failed} isian perlu diperbaiki`} message="Periksa kolom yang ditandai." />
      ) : null}

      <TextField label="Nama lengkap" autoComplete="name" {...field('fullName')} />
      <PhoneInput label="Nomor ponsel" helperText="Dipakai untuk menghubungi Anda." {...field('phone')} />
      <TextField label="Email" type="email" autoComplete="email" {...field('email')} />
      <PasswordInput label="Kata sandi" helperText="Minimal 8 karakter." autoComplete="new-password" {...field('password')} />
      <PasswordInput label="Konfirmasi kata sandi" autoComplete="new-password" {...field('confirm')} />

      <div>
        <Checkbox
          checked={Boolean(values.agreed)}
          onChange={set('agreed')}
          disabled={submitting}
          invalid={Boolean(errors.agreed)}
          label="Saya menyetujui Ketentuan dan Kebijakan Privasi."
        />
        {errors.agreed ? <p className="mt-1 text-caption text-negative-600 dark:text-content-negative">{errors.agreed}</p> : null}
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={submitting}
        prefixIcon={submitting ? <Spinner size={16} spinnerOnly color="inherit" /> : undefined}
      >
        {submitting ? 'Membuat akun…' : 'Buat akun'}
      </Button>
    </form>
  )
}
