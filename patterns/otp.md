# OTP Verification

**IDDS** (https://design.inadigital.go.id/pattern/otp/guide/): 4-6 numeric digits, one per
box, auto-advance, paste supported, error shown with red border and helper text, resend with
a countdown.

## Skill convention

Say where the code went (masked), how long it is valid, and give a way back to fix the
number. Use `OneTimePassword`; do not build your own boxes.

```tsx
import { Button, OneTimePassword } from '@idds/react'

<OneTimePassword
  length={6}
  value={code}
  onChange={setCode}
  onComplete={verify}
  title="Verifikasi nomor ponsel"
  description="Masukkan 6 digit kode yang dikirim ke +62 812 **** 4321."
  error={hasError}
  helperText={hasError ? 'Kode salah atau sudah kedaluwarsa. Periksa kembali atau kirim ulang.' : undefined}
/>
{seconds > 0 ? (
  <p>Kirim ulang kode dalam {seconds} detik</p>
) : (
  <Button hierarchy="link" onClick={resend}>Kirim ulang kode</Button>
)}
```

- Attempts, expiry and rate limits are enforced by the server.
- Do not announce the countdown every second to screen readers.
- Verify in the browser that paste and SMS autofill work in your version.

## States
Empty · typing · verifying · wrong or expired · too many attempts (say when to retry) ·
resent · verified.
