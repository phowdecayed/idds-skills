# Need → Component

Usage rules: `../rules/components.md`.

| Need | Use |
|---|---|
| Main action | `Button` |
| Alternative / quiet action | `Button` secondary / tertiary |
| Destructive action | `Button` + `useConfirmation` |
| Short / long text | `TextField` / `TextArea` |
| Password, phone, OTP | `PasswordInput`, `PhoneInput`, `OneTimePassword` |
| One of few (all visible) | `RadioInput` |
| One or many of a long list | `SelectDropdown` (searchable, `multiple`) |
| Several of few | `Checkbox` |
| Instant setting | `Toggle` |
| Date or period | `DatePicker`, `MonthPicker`, `YearPicker` |
| Documents | `FileUpload`, `SingleFileUpload` |
| Filters | `Chip`, `SelectDropdown`, `InputSearch` |
| Persistent message | `Alert` |
| Temporary feedback | `useToast` |
| Status label | `Badge` |
| Progress through steps | `Stepper` |
| Sections of one page | `TabHorizontal`, `TabVertical` |
| Records | `Table` + `Pagination` |
| Row actions | icon buttons (≤3) or `BasicDropdown` (`ActionDropdown` is broken in 1.6.74, see Known gaps) |
| Short decision | `Modal` |
| Detail beside a list | `Drawer` (mobile: `BottomSheet`) |
| Waiting | `Spinner` (<3s), `Skeleton`, `ProgressBar` |
| FAQ, extra detail | `Accordion` |
| Location in hierarchy | `Breadcrumb` |
| Charts | your chart library with IDDS tokens (the packages export no chart) |
| Empty state, header, sidebar, footer | compose your own, see `../patterns/` |
