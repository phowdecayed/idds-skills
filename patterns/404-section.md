# Page Not Found (404)

**IDDS** (https://design.inadigital.go.id/pattern/404-section/guide/): title, description and
a CTA such as "Kembali ke Beranda". Layouts: horizontal, with icon, vertical. Calm and
polite; no jokes, no blaming the user.

## Skill convention

```tsx
import { Button } from '@idds/react'

<main className="mx-auto grid max-w-md justify-items-center gap-4 px-4 py-20 text-center">
  <h1 className="text-h4 font-semibold text-content-primary">Halaman tidak ditemukan</h1>
  <p className="text-body-sm text-content-secondary">
    Tautan mungkin sudah berubah atau salah ketik. Periksa alamatnya atau kembali ke beranda.
  </p>
  <Button onClick={() => window.location.assign('/')}>Kembali ke Beranda</Button>
</main>
```

- Return HTTP status 404 from the server.
- Illustration is optional and comes from official assets.
- Do not use it for 403, 500 or offline; each needs its own message.

The official examples show the code "404" above the title; in the horizontal layout the text
is left-aligned beside the illustration.
