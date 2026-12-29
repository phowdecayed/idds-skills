// One page per template, chosen by the URL hash.
import React from 'react'
import { createRoot } from 'react-dom/client'
import '@idds/react/index.css'
import './live.css'
import { setBrandTheme } from '@idds/react'
import { Dashboard } from '../tpl/dashboard/Dashboard.jsx'
import { Formulir } from '../tpl/formulir/Formulir.jsx'
import { KatalogArtikel } from '../tpl/katalog-artikel/KatalogArtikel.jsx'
import { LayananPublik } from '../tpl/publik/LayananPublik.jsx'

setBrandTheme('inagov')
const PAGES = {
  dashboard: <Dashboard />,
  formulir: <Formulir />,
  katalog: <KatalogArtikel />,
  pencarian: <KatalogArtikel searchable />,
  publik: <LayananPublik />,
  loading: <LayananPublik state="loading" />,
  error: <LayananPublik state="error" />,
}
createRoot(document.getElementById('root')).render(PAGES[location.hash.slice(1)])
