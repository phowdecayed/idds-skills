# Vue 3

Official docs: https://design.inadigital.go.id/getting-started/code/vue/
Requirements: Vue 3.4+.

Setup: `tailwind-token-mapping.md` (same CSS, `@idds/vue`). Props: `component-api.md`, and
read its **Vue differences** first: the main table there is React. Bind callbacks as
`:on-change` / `:on-select`, because the `@` forms fire twice on several components.

```ts
// main.ts
import { createApp } from 'vue'
import '@idds/vue/index.css'
import './main.css'
import { setBrandTheme, setThemeMode } from '@idds/vue'
import App from './App.vue'

setBrandTheme('inagov')
setThemeMode('light')
createApp(App).mount('#app')
```

Wrap the app in `<ToastProvider>` and `<ConfirmationProvider>` to use `useToast` and
`useConfirmation`.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Button, TextField, useToast } from '@idds/vue'

const props = defineProps<{ save: (name: string) => Promise<void> }>()
const name = ref('')
const error = ref('')
const { toast } = useToast()

async function submit() {
  error.value = name.value.trim() ? '' : 'Nama lengkap wajib diisi.'
  if (error.value) return
  try {
    await props.save(name.value)
    toast({ state: 'positive', title: 'Perubahan tersimpan' })
  } catch {
    error.value = 'Data belum bisa disimpan. Periksa koneksi Anda, lalu coba lagi.'
  }
}
</script>

<template>
  <form novalidate class="grid gap-4" @submit.prevent="submit">
    <TextField
      v-model="name"
      label="Nama lengkap"
      required
      :status="error ? 'error' : 'neutral'"
      :status-message="error"
    />
    <Button type="submit">Simpan</Button>
  </form>
</template>
```

Nuxt: register the CSS in `nuxt.config`, set the brand in a client-only plugin.

For a custom institution theme, replace `setBrandTheme` with the steps in `brand-theming.md`.
