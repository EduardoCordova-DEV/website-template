import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { Header } from './shared/components/Header'
import { Footer } from './shared/components/Footer'
import { Main } from './app/components/Main'
import { ThemeProvider } from './context/ThemeContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <div className="grid min-h-screen grid-rows-[auto_1fr_auto]">
        <Header />
        <Main />
        <Footer />
      </div>
    </ThemeProvider>
  </StrictMode>,
)
