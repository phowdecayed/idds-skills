import { useState } from 'react'
import { Alert } from '@idds/react'

import { AccountForm } from './AccountForm.jsx'

/** @param {{ register?: (values: Record<string, any>) => Promise<unknown>, onGoogle?: () => void, termsHref?: string, privacyHref?: string }} props */
export function Formulir({
  register = () => Promise.resolve(),
  onGoogle,
  termsHref = '/ketentuan',
  privacyHref = '/kebijakan-privasi',
}) {
  const [state, setState] = useState('idle')

  async function submit(values) {
    setState('submitting')
    try {
      await register(values)
      setState('success')
    } catch {
      setState('error')
    }
  }

  return (
    <main className="px-4 py-6 text-content-primary md:py-16">
      <section aria-labelledby="registration-title" className="mx-auto w-full max-w-[538px] rounded-lg border border-stroke-primary bg-background-primary p-4 shadow-sm sm:p-8">
        <div className="mb-8">
          <h1 id="registration-title" className="text-h5 font-semibold">Buat akun Anda</h1>
          <p className="mt-2 text-caption text-content-secondary">Masukkan informasi berikut untuk membuat akun.</p>
        </div>

        {state === 'error' ? (
          <div className="mb-4">
            <Alert variant="critical" title="Akun belum bisa dibuat" message="Data Anda masih tersimpan di formulir. Coba lagi beberapa saat." />
          </div>
        ) : null}

        {state === 'success' ? (
          <Alert variant="success" title="Akun berhasil dibuat" message="Cek email Anda untuk verifikasi." />
        ) : (
          <AccountForm onSubmit={submit} submitting={state === 'submitting'}
            onGoogle={onGoogle} termsHref={termsHref} privacyHref={privacyHref} />
        )}
      </section>
    </main>
  )
}
