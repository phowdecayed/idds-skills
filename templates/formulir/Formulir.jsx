import { useState } from 'react'
import { Alert } from '@idds/react'

import { AccountForm } from './AccountForm.jsx'

/** @param {{ register?: (values: Record<string, any>) => Promise<unknown> }} props */
export function Formulir({ register = () => Promise.resolve() }) {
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
    <main className="mx-auto max-w-md px-4 py-8 text-content-primary">
      <header className="mb-6 text-center">
        <span data-logo className="mb-4 inline-block rounded border border-dashed border-stroke-secondary px-3 py-1 text-caption">
          Logo instansi
        </span>
        <h1 className="text-h4 font-semibold md:text-h3">Buat Akun</h1>
        <p className="mt-2 text-body-sm text-content-secondary">Isi data berikut untuk menggunakan layanan.</p>
      </header>

      {state === 'error' ? (
        <div className="mb-4">
          <Alert variant="critical" title="Akun belum bisa dibuat" message="Data Anda masih tersimpan di formulir. Coba lagi beberapa saat." />
        </div>
      ) : null}

      {state === 'success' ? (
        <Alert variant="success" title="Akun berhasil dibuat" message="Cek email Anda untuk verifikasi." />
      ) : (
        <AccountForm onSubmit={submit} submitting={state === 'submitting'} />
      )}
    </main>
  )
}
