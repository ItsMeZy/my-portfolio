import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowDown, MapPin, Pause, Play } from 'lucide-react'
import { experience, profile, projects } from '../portfolio'

const coreStack = ['C#', '.NET', 'React', 'TypeScript', 'SQL Server', 'Docker']
const localTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: profile.timeZone,
  hour: '2-digit',
  minute: '2-digit',
  timeZoneName: 'short',
})

function LocalTime() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let timeout: number

    function scheduleTick() {
      timeout = window.setTimeout(() => {
        setNow(new Date())
        scheduleTick()
      }, 60_000 - Date.now() % 60_000)
    }

    scheduleTick()
    return () => window.clearTimeout(timeout)
  }, [])

  return <time className="hero-time" dateTime={now.toISOString()}>{localTime.format(now)}</time>
}

export default function Hero() {
  const dots = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const [tickerPaused, setTickerPaused] = useState(false)

  function moveHighlight(event: PointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== 'mouse' || !dots.current) return

    const bounds = dots.current.getBoundingClientRect()
    dots.current.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
    dots.current.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
    dots.current.dataset.tracking = 'true'
  }

  function hideHighlight() {
    dots.current?.removeAttribute('data-tracking')
  }

  return (
    <section id="top" className="hero" aria-labelledby="intro-title" onPointerMove={moveHighlight} onPointerLeave={hideHighlight}>
      <div className="hero-dots" ref={dots} aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-meta">
          <a className="hero-employment" href="#experience">
            <span className="status-dot" aria-hidden="true" />
            Currently at {experience.company}
          </a>
          <div className="hero-place">
            <p className="hero-location"><MapPin size={16} aria-hidden="true" />{profile.location}</p>
            <LocalTime />
          </div>
        </div>
        <div className="hero-title">
          <h1 id="intro-title">{profile.name}</h1>
          <p className="hero-role">Software engineer</p>
        </div>
        <div className="hero-bottom">
          <div className="hero-intro">
            <p className="hero-lead">I build point-of-sale software for retail and hospitality.</p>
            <p className="hero-context">Since 2019, I’ve worked across React interfaces, .NET services and databases at Zucchetti.</p>
          </div>
          <div className="hero-actions">
            {projects.length > 0 && (
              <a href="#projects" className="button button-primary">View work <ArrowDown className="hero-action-arrow" size={16} aria-hidden="true" /></a>
            )}
            <a href="#contact" className="button button-secondary">Contact</a>
          </div>
        </div>
      </div>
      <div className="hero-stack">
        <div className="container hero-stack-inner">
          <span>Core stack</span>
          <button
            type="button"
            className="icon-button stack-toggle"
            aria-label="Pause technology ticker"
            aria-pressed={tickerPaused}
            onClick={() => setTickerPaused(!tickerPaused)}
          >
            {tickerPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
          <div className="stack-window">
            <div className="stack-track">
              <ul aria-label="Core technologies">
                {coreStack.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
              <ul className="stack-repeat" aria-hidden="true">
                {coreStack.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
