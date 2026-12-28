# Pattern: Public Service Form

For requests such as certificates, permits and complaints. **Skill convention** unless a
line says **IDDS**.

## Before the first field

Say what the service is, what to prepare, accepted file formats and sizes, and cost or
processing time only when the agency has stated them. With many services, let people search.

## Steps

**IDDS**: use at most 3-5 stepper steps (the same page also says horizontal suits 2-6). A short
request stays on one page.

| Step | Holds | Watch for |
|---|---|---|
| Pemohon | identity and contact | a reason next to each sensitive field; format help for NIK and KK |
| Permohonan | fields of the chosen service | show only what that service needs |
| Berkas | uploads | one field per document, replace and remove, progress and failure |
| Tinjau | everything, grouped, with "Ubah" links | a declaration only if the agency requires one |

The result is a separate page: ticket number, service, time, status, next step and where to
check later.

```txt
Permohonan terkirim.
Nomor tiket: DS-2026-000123
Simpan nomor ini untuk memeriksa status.
```

## Errors

Put the message under its field, keep it until fixed, and keep every value the user typed,
also after a server failure. After a failed submit, move focus to a summary that links to
the fields.

```txt
Nomor KK berisi 16 angka. Anda baru mengisi 15.
Berkas lebih besar dari 5 MB. Pilih berkas yang lebih kecil.
```

## Upload safety

**IDDS** (https://design.inadigital.go.id/getting-started/security/): server-side validation
is still required. The upload components support `allowedExtensions` and
`validateMagicNumber`, and text inputs `securityConfig` for XSS; read that page before
shipping, including its advice on renaming files (UUID) and malware scanning.

Uploading must work without drag and drop.
