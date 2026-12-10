import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { profile, projects } from '../portfolio'

const sections = [
  { id: 'experience', label: 'Career' },
  ...(projects.length ? [{ id: 'projects', label: 'Work' }] : []),
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
const railSections = [{ id: 'top', label: 'Intro' }, ...sections]

interface NavbarProps {
  isDark: boolean
  toggleTheme: () => void
}

export default function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [active, setActive] = useState('top')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const root = document.documentElement
    const elements = sections.map(({ id }) => document.getElementById(id))
    let scrollPadding = 0

    const updateActiveSection = () => {
      const maxScroll = root.scrollHeight - root.clientHeight
      if (maxScroll > 0 && root.scrollTop >= maxScroll - 1) {
        // Anchors near the footer can share the same scroll position.
        const target = elements.find((element) => element && `#${element.id}` === window.location.hash)
        const targetIsClamped = target && target.getBoundingClientRect().top >= scrollPadding - 1
        setActive(targetIsClamped ? target.id : 'contact')
        return
      }

      const marker = Math.max(scrollPadding + 1, root.clientHeight * 0.32)
      const current = elements.findLast((element) => element && element.getBoundingClientRect().top <= marker)
      setActive(current?.id ?? 'top')
    }

    const updateViewport = () => {
      scrollPadding = Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0
      updateActiveSection()
    }

    updateViewport()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('hashchange', updateActiveSection)
    window.addEventListener('resize', updateViewport)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('hashchange', updateActiveSection)
      window.removeEventListener('resize', updateViewport)
    }
  }, [])

  return (
    <>
      <header
        className="site-header"
        data-menu-open={menuOpen}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
        }}
        onKeyDown={(event) => {
          if (event.key !== 'Escape' || !menuOpen) return
          setMenuOpen(false)
          menuButton.current?.focus()
        }}
      >
        <div className="container header-inner">
          <a href="#top" className="wordmark" aria-label={`${profile.name} home`} onClick={() => setMenuOpen(false)}>
            <img className="monogram" src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="40" height="40" />
            <span>{profile.name}</span>
          </a>
          <button
            ref={menuButton}
            type="button"
            className="icon-button menu-button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
          <nav className="site-nav" id="primary-navigation" aria-label="Main navigation">
            {railSections.map(({ id, label }) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>
                {active === id && <motion.span className="nav-indicator" layoutId={reduceMotion ? undefined : 'site-nav-indicator'} />}
                <span className="nav-label">
                  <span>{label}</span>
                  <span aria-hidden="true">{label}</span>
                </span>
              </a>
            ))}
          </nav>
          <button className="icon-button" onClick={toggleTheme} aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {isDark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>
        </div>
      </header>
      <nav className="section-rail" aria-label="Page sections">
        {railSections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-label={label} aria-current={active === id ? 'location' : undefined}>
            <span className="rail-dot" aria-hidden="true" />
            <span className="rail-label" aria-hidden="true">{label}</span>
          </a>
        ))}
      </nav>
    </>
  )
}
