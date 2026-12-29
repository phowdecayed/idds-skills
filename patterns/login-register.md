# Pattern: Login & Register

## IDDS

Source: https://design.inadigital.go.id/pattern/login-register/guide/ — email and password,
"forgot password" under the password, captcha when needed, SSO optional, labels "Masuk" /
"Daftar", specific errors ("Email tidak valid.", "Kata sandi minimal 8 karakter.").

Official example order: logo, title, description (left-aligned); fields; "Lupa kata sandi?";
captcha; full-width "Masuk"; divider "Atau"; outlined SSO button. Registration adds
"Konfirmasi Kata Sandi" and "Sudah punya akun? Masuk". Include only what the product has.

## Decisions to confirm (skill convention)

| Question | Why it matters |
|---|---|
| Which identifier: email, phone or username? | sets the input type and error text |
| Password, one-time code or SSO? | changes the whole screen |
| Which data does registration legally need? | ask nothing more, and say why for NIK |
| Does the account belong to a unit or region? | show it before submitting, so nobody registers in the wrong one |

## Behaviour (skill convention)

- For login, center a 360-480px column. For registration, follow the standalone card in [Official reference screens](official-examples.md).
- Submit with Enter; let password managers and pasting work, also for one-time codes.
- The show-password button has a name.
- A failed sign-in does not reveal whether the account exists.

```txt
Email atau kata sandi belum cocok. Periksa lagi, atau atur ulang kata sandi Anda.
Kode sudah tidak berlaku. Minta kode baru.
Jangan berikan kode ini kepada siapa pun, termasuk petugas.
```
