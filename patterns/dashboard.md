# Pattern: Dashboard

A dashboard answers "what is the situation and what needs me now".

## IDDS

Source: https://design.inadigital.go.id/pattern/dashboard/guide/ — priority metrics on top,
detail below; short titles; not too many metrics. Metric cards: `content.md` (Card data).

## Screen (skill convention)

| Order | Block | Rule of thumb |
|---|---|---|
| 1 | title and scope | say which unit and period the numbers cover |
| 2 | filters | only ones that change the page; keep the selection visible |
| 3 | metric cards | three to five: label, value, comparison period |
| 4 | chart | only when a shape says more than a table |
| 5 | work queue | the records behind the numbers, with status and next action |

## Charts (skill convention)

Trend over time: line. Comparison between categories: bar. Part of a whole: only with very
few parts. Label the axes, show the period, and give the same data as text or a table.

## States

| State | What to show |
|---|---|
| loading | skeletons with the final layout |
| nothing yet | why, and when data will appear |
| filter finds nothing | the active filter and a reset |
| one block fails | that block says so and offers retry; the rest stays |
| stale or partial | time of last update and what is missing |

```txt
Belum ada pengajuan pada periode ini.
Pilih rentang tanggal lain untuk melihat data.
```
