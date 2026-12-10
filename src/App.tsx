import { useLayoutEffect, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUp, Mail } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import About from './components/About'
import Navbar from './components/NavBar'
import PageCursor from './components/PageCursor'
import SectionHeading from './components/SectionHeading'
import { useMobileReveal } from './components/useMobileReveal'
import { profile, projects } from './portfolio'

function App() {
  const [isDark, setIsDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const reveal = useMobileReveal()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 36, restDelta: 0.001 })

  useLayoutEffect(() => {
    // On direct visits, the fragment target only exists after React renders.
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [])

  function toggleTheme() {
    const nextTheme = isDark ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    setIsDark(nextTheme === 'dark')
    try {
      localStorage.setItem('portfolio-theme', nextTheme)
    } catch {
      // The theme remains usable when browser storage is unavailable.
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <PageCursor />
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Experience />
        {projects.length > 0 && <Projects />}
        <About />
      </main>
      <footer id="contact" className="contact" aria-labelledby="contact-title">
        <div className="container contact-inner">
          <div>
            <SectionHeading id="contact-title">Let’s talk.</SectionHeading>
            <p>Have a project, a role, or a question in mind?</p>
          </div>
          <motion.div className="contact-actions" {...reveal}>
            <a className="button button-primary" href={`mailto:${profile.email}`}>
              <Mail size={18} aria-hidden="true" /> {profile.email}
            </a>
            <a className="button button-secondary" href={profile.linkedin}>
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </motion.div>
        </div>
        <div className="container footer-note">
          <span>{profile.name}</span>
          <a className="text-link" href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </footer>
    </MotionConfig>
  )
}

export default App
