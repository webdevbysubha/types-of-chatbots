import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import '../styles/Home.css'

function scrollToChatbots() {
  const el = document.getElementById('chatbots')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export default function Layout({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'
  const [menuOpen, setMenuOpen] = useState(false)

  const handleChatbotsClick = (e) => {
    e.preventDefault()
    if (isHome) {
      scrollToChatbots()
    } else {
      navigate('/', { state: { scrollToChatbots: true }, replace: false })
    }
  }

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return
    const onEscape = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onEscape)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <div className="page-layout">
      <nav className={`topnav ${menuOpen ? 'menu-open' : ''}`} aria-label="Main navigation">
        <div className="topnav-inner">
          <Link to="/" className="topnav-logo">
            Subha's Chatbot Lab
          </Link>
          <div className="topnav-menu">
            <NavLink to="/" className="topnav-link" end>Home</NavLink>
            <a
              href="/#chatbots"
              className="topnav-link"
              onClick={handleChatbotsClick}
            >
              Chatbots
            </a>
            <NavLink to="/about" className="topnav-link">About</NavLink>
            <NavLink to="/contact" className="topnav-link">Contact</NavLink>
          </div>
          <button
            type="button"
            className={`topnav-burger ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="topnav-burger-line" />
            <span className="topnav-burger-line" />
            <span className="topnav-burger-line" />
          </button>
        </div>
        <div
          className={`topnav-mobile ${menuOpen ? 'is-open' : ''}`}
          aria-hidden={!menuOpen}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="topnav-mobile-screen">
            <button
              type="button"
              className="topnav-mobile-close"
              aria-label="Close menu"
              onClick={closeMenu}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            <nav className="topnav-mobile-nav" aria-label="Mobile navigation">
              <NavLink to="/" className="topnav-mobile-link" end onClick={closeMenu}>
                Home
              </NavLink>
              <a
                href="/#chatbots"
                className="topnav-mobile-link"
                onClick={(e) => {
                  handleChatbotsClick(e)
                  closeMenu()
                }}
              >
                Chatbots
              </a>
              <NavLink to="/about" className="topnav-mobile-link" onClick={closeMenu}>
                About
              </NavLink>
              <NavLink to="/contact" className="topnav-mobile-link" onClick={closeMenu}>
                Contact
              </NavLink>
            </nav>
          </div>
        </div>
      </nav>

      {children}

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-left">
            <p className="footer-copyright">
              © {new Date().getFullYear()} Subha
            </p>
            <p className="footer-rights">All rights reserved.</p>
          </div>
          <div className="footer-center">
            <nav className="footer-nav" aria-label="Quick links">
              <Link to="/">Home</Link>
              <span className="footer-sep" aria-hidden="true">|</span>
              <a href="/#chatbots" onClick={handleChatbotsClick}>Chatbots</a>
              <span className="footer-sep" aria-hidden="true">|</span>
              <Link to="/about">About</Link>
              <span className="footer-sep" aria-hidden="true">|</span>
              <Link to="/contact">Contact</Link>
            </nav>
            <div className="footer-social" aria-label="Social links">
              <a href="https://github.com/webdevbysubha" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <svg className="footer-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/subha-mondal10/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg className="footer-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="https://www.youtube.com/@subhamondal3.0" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg className="footer-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="https://wa.me/917003329220" rel="noopener noreferrer" aria-label="WhatsApp">
                <svg className="footer-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>
          <div className="footer-right">
            <p className="footer-brand">
              Made with <span className="footer-heart" aria-hidden="true">
                <svg className="footer-heart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </span> by Subha
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
