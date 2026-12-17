import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
document.addEventListener('pointermove', (e) => {
  const card = (e.target as Element).closest<HTMLElement>('.crystal')
  if (!card) return
  const { left, top } = card.getBoundingClientRect()
  card.style.setProperty('--mx', `${e.clientX - left}px`)
  card.style.setProperty('--my', `${e.clientY - top}px`)
})
