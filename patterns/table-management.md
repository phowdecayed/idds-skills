# Pattern: Table Management

## IDDS

Source: https://design.inadigital.go.id/pattern/table/guide/ — at most 3-4 lines per cell,
short headers, identity column first and status/actions last, text left and numbers right,
pagination default 30 rows. Cell rules: `../rules/components.md`.

## Screen (skill convention)

Title and one primary action, then search and filters, then the table, then pagination.

| Column in a service queue | Content |
|---|---|
| Nomor tiket | identity, stays visible |
| Pemohon | name |
| Layanan | type of request |
| Masuk | date, sortable |
| Status | badge with text |
| Aksi | "Lihat detail" first; the rest in a menu |

Pick status words once for the whole product, for example: Draf, Terkirim, Diperiksa, Perlu
perbaikan, Disetujui, Ditolak, Selesai.

## Rules (skill convention)

- Label search and filters visibly. A search box with a visible search icon or button may
  carry only an accessible name.
- Keep search, filters and page in the URL so a list can be shared and restored.
- Destructive actions sit apart, name the object and ask for confirmation.
- Bulk actions appear only after selection and show the count.
- On a phone, turn rows into cards or let only the table scroll sideways.

## States

Loading keeps the columns in place. "No data yet" and "no result for this filter" are
different messages. A failed load offers "Coba lagi" and keeps the filters.

## Check

A real `table` with a caption or label, `th` headers, sort direction exposed, named icon
buttons and pagination arrows.
