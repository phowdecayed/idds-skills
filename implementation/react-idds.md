# React

Official docs: https://design.inadigital.go.id/getting-started/code/react/
Requirements: React 18+, Node 16+; Tailwind v4 recommended.

Setup: `tailwind-token-mapping.md`. Props: `component-api.md`.

```tsx
// main.tsx
import { createRoot } from 'react-dom/client'
import '@idds/react/index.css'
import './main.css'
import {
  ConfirmationProvider,
  ToastProvider,
  setBrandTheme,
  setThemeMode,
} from '@idds/react'
import App from './App'

setBrandTheme('inagov')
setThemeMode('light')

createRoot(document.getElementById('root')!).render(
  <ToastProvider>
    <ConfirmationProvider>
      <App />
    </ConfirmationProvider>
  </ToastProvider>,
)
```

```tsx
import { useState } from 'react'
import { Button, TextField, useToast } from '@idds/react'

export function ProfileForm({ save }: { save: (name: string) => Promise<void> }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const { toast } = useToast()

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!name.trim()) return setError('Nama lengkap wajib diisi.')
    try {
      await save(name)
      toast({ state: 'positive', title: 'Perubahan tersimpan' })
    } catch {
      setError('Data belum bisa disimpan. Periksa koneksi Anda, lalu coba lagi.')
    }
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-4">
      <TextField
        label="Nama lengkap"
        required
        value={name}
        onChange={(value) => { setName(value); setError('') }}
        status={error ? 'error' : 'neutral'}
        statusMessage={error || undefined}
        aria-invalid={!!error}
      />
      <Button type="submit">Simpan</Button>
    </form>
  )
}
```

Next.js App Router: import the CSS in the root layout, mark files using IDDS hooks or event
handlers `'use client'`, and call `setBrandTheme` in a client effect (it needs `document`).

For a custom institution theme, replace `setBrandTheme` with the steps in `brand-theming.md`.
