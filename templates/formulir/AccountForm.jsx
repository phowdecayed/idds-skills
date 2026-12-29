import { useRef, useState } from 'react'
import { Alert, Button, PasswordInput, PhoneInput, Spinner, TextField } from '@idds/react'

import { IconBrandGoogle } from '@tabler/icons-react'
import { validate } from './validate.js'
import '../shared/idds-fixes.css'

export function AccountForm({ onSubmit, submitting, onGoogle, termsHref, privacyHref }) {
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
    size: /** @type {const} */ ('lg'),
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
    <form ref={form} noValidate onSubmit={handleSubmit} className="registration-form grid grid-cols-1 gap-6">
      {failed ? (
        <Alert variant="critical" title={`${failed} isian perlu diperbaiki`} message="Periksa kolom yang ditandai." />
      ) : null}

      <TextField label="Nama lengkap" autoComplete="name" {...field('fullName')} />
      <PhoneInput label="Nomor ponsel" defaultCountry="ID" allowClear helperText="Nomor ini digunakan untuk menghubungi Anda." {...field('phone')} />
      <TextField label="Email" type="email" autoComplete="email" {...field('email')} />
      <PasswordInput label="Kata sandi" placeholder="Isi kata sandi Anda" helperText="Minimal 8 karakter." autoComplete="new-password" {...field('password')} />
      <PasswordInput label="Konfirmasi kata sandi" placeholder="Ulangi kata sandi Anda" autoComplete="new-password" {...field('confirm')} />

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={submitting}
        prefixIcon={submitting ? <Spinner size={16} spinnerOnly color="inherit" /> : undefined}
      >
        {submitting ? 'Membuat akun…' : 'Buat akun'}
      </Button>

      {onGoogle ? (
        <>
          <div className="flex items-center gap-4 text-caption text-content-secondary">
            <span className="flex-1 border-t border-stroke-secondary" />Atau
            <span className="flex-1 border-t border-stroke-secondary" />
          </div>
          <Button type="button" hierarchy="secondary" size="lg" className="w-full"
            prefixIcon={<IconBrandGoogle size={20} aria-hidden="true" />}
            disabled={submitting} onClick={() => onGoogle()}>
            Buat akun dengan Google
          </Button>
        </>
      ) : null}

      <p className="text-center text-caption-sm text-content-secondary">
        Dengan mendaftar, Anda menyetujui{' '}
        <a className="text-guide-600 underline dark:text-guide-300" href={termsHref}>Ketentuan</a> dan{' '}
        <a className="text-guide-600 underline dark:text-guide-300" href={privacyHref}>Kebijakan Privasi</a> kami.
      </p>
    </form>
  )
}
