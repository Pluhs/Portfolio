import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource/dm-mono/latin-400.css'
import './styles.css'
import App from './App'
import '@fontsource/jersey-10/latin-400.css'
import './expedition.css'
import './night-work.css'
import './studio.css'
import './studio-work.css'
import './studio-sans.css'
import './edition.css'
import './edition-work.css'
import './chroma.css'
import './story.css'
import './folio.css'
import './journey.css'
import './voyage.css'
import './metro.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

if (import.meta.env.PROD && location.hostname === 'pluhs.github.io') {
  const beacon = document.createElement('script')
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  beacon.dataset.cfBeacon = '{"token":"08032db301de4d9386ca91a2079f2af4"}'
  document.head.append(beacon)
}
