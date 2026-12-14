import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext.jsx'
import App from './App.jsx'
// Шрифты (DESIGN.md: typography) — локальные файлы из npm, без внешних сервисов:
// Nunito — текст, Lora — название «Fig tree» и заголовки.
import '@fontsource-variable/nunito'
import '@fontsource-variable/lora'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      {/* basename — подпапка сайта на GitHub Pages (vite.config.js: base). */}
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <App />
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
)
