import { useRef, useState } from 'react'
import { Alert, Button, PasswordInput, PhoneInput, Spinner, TextField } from '@idds/react'

import { validate } from './validate.js'
import '../shared/idds-fixes.css'

// Google mark from https://design.inadigital.go.id/playground/react/form-submission
function GoogleLogo() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  )
}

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
      <PhoneInput
        label="Nomor ponsel"
        defaultCountry="ID"
        allowClear
        helperText="Informasi ini digunakan untuk menghubungi Anda dan tidak akan dibagikan kepada pihak lain."
        {...field('phone')}
      />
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
            prefixIcon={<GoogleLogo />}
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
