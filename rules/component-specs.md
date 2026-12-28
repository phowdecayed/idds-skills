# Spec sizes from IDDS images

Read from the diagrams on the official component and pattern guides (2026-12-28), not from
page text. The IDDS packages already apply their own spacing: use this **only when building a
component yourself** (shadcn, Svelte, plain CSS), and never to override a package component.

| Element | Spacing |
|---|---|
| Card content | padding 24; 32 between description and CTA; media 16:9 |
| Card data (metric) | padding 20; 8 between text and chart; order title, value, trend with context |
| Table cell | padding 12 × 16; 16 between avatar and text; numeric headers right-aligned too |
| Accordion | padding 16; 16 title to content; 8 before chevron |
| Alert | padding 16; 12 after icon |
| Toast | padding 16; 8 between items; at most one action |
| Badge | padding 2 × 12; 4 icon gap |
| Chip | padding 6 × 12; 4 icon gap |
| Modal | header 56; padding 16 × 24; centered; scroll vertically only |
| Breadcrumb | chevron with 8 on each side |
| Pagination | 4 between buttons |
| Empty state | padding 24; 24 above actions; two buttons: secondary left, primary right |
| OTP | padding 24 × 16; boxes in one row; all boxes red on error |
| Login | 32 between header, fields, captcha, actions |
| Footer (desktop) | 80 side padding; 40 top and bottom; 32 below logo row |
| Blog post blocks | divider with 32 above and below |
