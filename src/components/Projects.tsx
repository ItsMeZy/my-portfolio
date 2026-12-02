import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Check, Leaf } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import colonno from '../assets/colonno.jpg'
import { projects } from '../portfolio'

const formats = ['All', 'Web', 'Desktop', 'Research'] as const

function ProjectArtwork({ feature }: { feature: 'photo-cull' | 'smart-pantry' }) {
  const artwork = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: artwork, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [12, -12])
  const isPhoto = feature === 'photo-cull'

  return (
    <figure ref={artwork} className={`project-art ${isPhoto ? 'photo-art' : 'pantry-art'}`}>
      <motion.div
        className="project-art-motion"
        aria-hidden="true"
        style={reduceMotion ? undefined : { y }}
        initial={reduceMotion ? false : { opacity: 0.75, clipPath: 'inset(9% 0% 9% 0%)' }}
        whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: reduceMotion ? 0 : 0.48, ease: 'easeOut' }}
      >
        {isPhoto ? (
          <div className="photo-compare">
            <div className="photo-frame"><img src={colonno} alt="" loading="lazy" /></div>
            <div className="photo-frame chosen-frame"><img src={colonno} alt="" loading="lazy" /><Check size={16} /></div>
          </div>
        ) : (
          <div className="pantry-note">
            <p><Leaf size={17} /> Use these first</p>
            <ul>
              <li><span>Spinach</span><strong>Today</strong></li>
              <li><span>Mushrooms</span><span>Tomorrow</span></li>
              <li><span>Greek yogurt</span><span>In 3 days</span></li>
            </ul>
          </div>
        )}
      </motion.div>
      {isPhoto ? (
        <figcaption>
          <span>RAW comparison study</span>
          <a href="https://commons.wikimedia.org/wiki/File:Colonno_-_Vista_dal_Lago_di_Como.JPG">Lake Como · JmTVW</a>
        </figcaption>
      ) : <figcaption>Pantry workflow illustration</figcaption>}
    </figure>
  )
}

export default function Projects() {
  const reduceMotion = useReducedMotion()
  const [format, setFormat] = useState<(typeof formats)[number]>('All')
  const visibleProjects = format === 'All' ? projects : projects.filter((project) => project.format === format)

  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-header projects-header">
          <div>
            <h2 id="projects-title">Selected work</h2>
          </div>
          <div className="project-filters" role="group" aria-label="Filter projects">
            {formats.map((option) => (
              <button type="button" key={option} aria-pressed={format === option} onClick={() => setFormat(option)}>
                {format === option && (
                  <motion.span className="filter-indicator" layoutId={reduceMotion ? undefined : 'project-filter'} />
                )}
                <span>{option}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="visually-hidden" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'} shown</p>
        <div className="project-grid">
          <AnimatePresence mode={reduceMotion ? 'sync' : 'popLayout'}>
            {visibleProjects.map(({ feature, category, title, description, stack, repository }) => (
                <motion.article
                  className="project-card"
                  data-feature={feature}
                  key={title}
                  layout={reduceMotion ? false : 'position'}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.22, layout: { type: 'spring', stiffness: 320, damping: 32 } }}
                >
                  {feature && <ProjectArtwork feature={feature} />}
                  <div className="project-body">
                    <p className="project-category">{category}</p>
                    <h3>{title}</h3>
                    <p className="project-description">{description}</p>
                    {stack && (
                      <ul className="tags" aria-label="Technologies">
                        {stack.map((technology) => <li key={technology}>{technology}</li>)}
                      </ul>
                    )}
                    {repository && (
                      <a className="project-link" href={repository} aria-label={`View code on GitHub: ${title}`}>
                        <FaGithub size={18} aria-hidden="true" /> View on GitHub
                      </a>
                    )}
                  </div>
                </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
