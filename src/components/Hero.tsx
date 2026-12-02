import { useState } from 'react'
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { Braces, Database, Layers3, MapPin } from 'lucide-react'
import { profile } from '../portfolio'

const disciplines = [
  { label: 'Backend', Icon: Braces, title: 'Services & identity', copy: 'I build C# services for point-of-sale workflows, including reporting and authentication.', tools: ['C#', '.NET', 'OpenIddict'] },
  { label: 'Frontend', Icon: Layers3, title: 'Back-office interfaces', copy: 'I build React interfaces that help retail and hospitality teams work with transaction and reporting data.', tools: ['React', 'TypeScript', 'Vite'] },
  { label: 'Data', Icon: Database, title: 'Data & delivery', copy: 'I work with SQL Server and Oracle and package services for containerized deployments.', tools: ['SQL Server', 'Oracle', 'Docker'] },
]

export default function Hero() {
  const [active, setActive] = useState(0)
  const reduceMotion = useReducedMotion()
  const discipline = disciplines[active]
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const x = useSpring(pointerX, { stiffness: 180, damping: 28 })
  const y = useSpring(pointerY, { stiffness: 180, damping: 28 })
  const spotlight = useMotionTemplate`radial-gradient(220px circle at ${x}px ${y}px, color-mix(in srgb, var(--accent) 13%, transparent), transparent)`

  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.42 }}
        >
          <p className="eyebrow">Software engineer</p>
          <h1>Zyril Errol <span>Gatchalian</span></h1>
          <p className="hero-lead">I build point-of-sale software for retail and hospitality.</p>
          <p className="hero-context">At Zucchetti since 2019, I’ve worked across checkout and back-office applications, from React interfaces to .NET services and databases.</p>
          <div className="hero-actions">
            <a href="#experience" className="button button-primary">View experience</a>
            <a href="#projects" className="button button-secondary">Explore my projects</a>
          </div>
          <p className="hero-location"><MapPin size={16} aria-hidden="true" /> {profile.location}</p>
        </motion.div>

        <motion.section
          className="engineering-panel"
          aria-labelledby="engineering-title"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.48, delay: reduceMotion ? 0 : 0.08 }}
          onPointerMove={(event) => {
            if (reduceMotion || event.pointerType !== 'mouse') return
            const bounds = event.currentTarget.getBoundingClientRect()
            pointerX.set(event.clientX - bounds.left)
            pointerY.set(event.clientY - bounds.top)
          }}
        >
          {!reduceMotion && <motion.div className="engineering-spotlight" style={{ backgroundImage: spotlight }} aria-hidden="true" />}
          <h2 id="engineering-title">Engineering focus</h2>
          <div className="discipline-controls" role="group" aria-label="Engineering areas">
            {disciplines.map(({ label, Icon }, index) => (
              <button key={label} type="button" aria-pressed={index === active} aria-controls="discipline-detail" onClick={() => setActive(index)}>
                {index === active && (
                  <motion.span
                    className="discipline-indicator"
                    layoutId={reduceMotion ? undefined : 'engineering-focus'}
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    aria-hidden="true"
                  />
                )}
                <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          <div id="discipline-detail" className="discipline-detail" aria-live="polite" aria-atomic="true">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={discipline.label}
                initial={reduceMotion ? false : { opacity: 0, y: 7 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.15 }}
              >
                <h3>{discipline.title}</h3>
                <p>{discipline.copy}</p>
                <ul className="discipline-tools" aria-label="Technologies">
                  {discipline.tools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.section>
      </div>
    </section>
  )
}
