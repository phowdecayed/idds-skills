# Pattern: Empty State

## IDDS

Source: https://design.inadigital.go.id/pattern/empty-state/guide/ — illustration or icon,
title, description, optional CTA (e.g. "Tambah data"); never only "Kosong". No component is
exported: compose it (see `../templates/katalog-artikel/`). The official examples center it
in the content area, also on admin pages.

Illustration: "Ilustrasi State", standard size 280x210px (4:3), no text inside, background
shapes in the brand's dynamic color and subjects in static colors
(https://design.inadigital.go.id/foundation/illustration/). Without an official asset, use a
labelled placeholder.

## Name the cause first (skill convention)

| Cause | Title | Description | Action |
|---|---|---|---|
| never had data | Belum ada pengajuan | Pengajuan dari pemohon akan muncul di sini. | Buat pengajuan |
| filter or search | Tidak ada hasil | Ganti kata kunci atau status yang dipilih. | Atur ulang filter |
| no permission | Halaman ini dibatasi | Minta akses kepada admin instansi Anda. | Kembali ke beranda |
| failed to load | Data belum bisa dimuat | Periksa koneksi Anda, lalu coba lagi. | Coba lagi |

A load failure is not "no data": never show the first row of this table when the request
failed.

## Check

The message is real text, the illustration is decorative (`alt=""`), and the action works
with the keyboard. No jokes and no "Oops" in official services.
