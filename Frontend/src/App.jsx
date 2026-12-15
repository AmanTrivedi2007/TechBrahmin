import { useEffect, useState } from 'react'
import { BrowserRouter, Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Services from './pages/Services'
import Products from './pages/Products'
import Contact from './pages/Contact'
import Projects from './pages/Projects'
import { Logo } from './components/Logo'
import { SITE_CONTACT } from './config/site'

const LINKS = [['/', 'Home'], ['/services', 'Services'], ['/products', 'Products'], ['/projects', 'Projects'], ['/contact', 'Contact']]

function getInitialTheme() {
  try {
    const savedTheme = window.localStorage.getItem('tech-brahmin-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  } catch (error) {
    console.warn('Could not read the saved theme preference.', error)
  }
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Layout({ children, theme, onThemeToggle }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const closeOnEscape = event => {
      if (event.key === 'Escape') setOpen(false)
    }
    const closeOnOutside = event => {
      if (!event.target.closest('.nav, .menu')) setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutside)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutside)
    }
  }, [open])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="nav">
        <div className="wrap bar">
          <Link to="/" className="logo-link">
            <Logo />
          </Link>
          <nav id="primary-navigation" className={'links' + (open ? ' open' : '')} aria-label="Primary navigation" onClick={() => setOpen(false)}>
            {LINKS.map(([to, l]) => <NavLink key={to} to={to} end={to === '/'}>{l}</NavLink>)}
          </nav>
          <div className="nav-actions">
            <button
              className="theme-toggle"
              type="button"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              onClick={onThemeToggle}
            >
              {theme === 'light' ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 15.2A8.2 8.2 0 0 1 8.8 4a8.2 8.2 0 1 0 11.2 11.2Z" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" /></svg>
              )}
              <span className="theme-label">{theme === 'light' ? 'Dark' : 'Light'} mode</span>
            </button>
            <button
              className="menu"
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="primary-navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
              )}
            </button>
          </div>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="foot">
        <div className="wrap">
          <div className="foot-brand">
            <Logo footer />
            <p>We build software with agencies and software companies, and we are developing products of our own.</p>
          </div>
          <div className="foot-right">
            <nav className="foot-links" aria-label="Footer navigation">
              {LINKS.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
            </nav>
            <a className="foot-email" href={`mailto:${SITE_CONTACT.email}`}>{SITE_CONTACT.email}</a>
          </div>
          <p className="foot-copy">© {new Date().getFullYear()} Tech Brahmin</p>
        </div>
      </footer>
    </>
  )
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) themeColor.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--bg').trim())
    try {
      window.localStorage.setItem('tech-brahmin-theme', theme)
    } catch (error) {
      console.warn('Could not save the theme preference.', error)
    }
  }, [theme])

  return (
    <BrowserRouter>
      <ScrollTop />
      <Layout theme={theme} onThemeToggle={() => setTheme(current => current === 'light' ? 'dark' : 'light')}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
