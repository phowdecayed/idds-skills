import React from 'react'
import { createRoot } from 'react-dom/client'
import { Alert, Button, Stepper, setBrandTheme } from '@idds/react'
import '@idds/react/index.css'
import '../tpl/shared/idds-fixes.css'

setBrandTheme('inagov')
createRoot(document.getElementById('root')).render(
  <>
    <h1>Kontras</h1>
    <Alert variant="caution" title="Perhatian" message="Periksa data." />
    <Stepper steps={[{ label: 'Isi data' }, { label: 'Tinjau' }]} currentStep={0} />
    <Button>Kirim</Button>
  </>,
)
