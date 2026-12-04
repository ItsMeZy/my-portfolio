import { motion, useReducedMotion } from 'framer-motion'
import { profile, projects } from '../portfolio'

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="top" className="hero" aria-labelledby="intro-title">
      <div className="container hero-inner">
        <motion.div
          className="hero-title"
          initial={reduceMotion ? false : { opacity: .7, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 240, damping: 24 }}
        >
          <p className="hero-role">Software engineer</p>
          <h1 id="intro-title">{profile.name}</h1>
          <p className="hero-location">{profile.location}</p>
        </motion.div>
        <motion.div
          className="hero-intro"
          initial={reduceMotion ? false : { opacity: .75, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 240, damping: 24, delay: .09 }}
        >
          <p className="hero-lead">I build point-of-sale software for retail and hospitality.</p>
          <p className="hero-context">Since 2019, I’ve worked across React interfaces, .NET services and databases at Zucchetti.</p>
          <div className="hero-actions">
            {projects.length > 0 && <a href="#projects" className="button button-primary">Explore projects</a>}
            <a href={profile.linkedin} className="text-link">LinkedIn</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
