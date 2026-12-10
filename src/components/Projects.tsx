import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import colonno from '../assets/colonno.jpg'
import { projects, type Project } from '../portfolio'
import SectionHeading from './SectionHeading'
import { useMobileReveal } from './useMobileReveal'

const formats = ['All', 'Web', 'Desktop', 'Research'] as const

function ProjectArtwork({ feature }: { feature: NonNullable<Project['feature']> }) {
  const isPhoto = feature === 'photo-cull'

  return (
    <figure className={`project-art ${isPhoto ? 'photo-art' : 'pantry-art'}`} aria-hidden="true">
      {isPhoto ? (
        <div className="photo-compare">
          <div className="photo-frame"><img src={colonno} alt="" loading="lazy" /></div>
          <div className="photo-frame chosen-frame"><img src={colonno} alt="" loading="lazy" /><span>Selected</span></div>
        </div>
      ) : (
        <div className="pantry-note">
          <p>Use these first</p>
          <ul>
            <li><span>Spinach</span><strong>Today</strong></li>
            <li><span>Mushrooms</span><span>Tomorrow</span></li>
            <li><span>Greek yogurt</span><span>In 3 days</span></li>
          </ul>
        </div>
      )}
    </figure>
  )
}

function ProjectDescription({ title, description, stack, repository, feature }: Project) {
  return (
    <div>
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
      {feature === 'photo-cull' && (
        <a className="project-credit" href="https://commons.wikimedia.org/wiki/File:Colonno_-_Vista_dal_Lago_di_Como.JPG">Photo by JmTVW</a>
      )}
    </div>
  )
}

export default function Projects() {
  const reduceMotion = useReducedMotion()
  const reveal = useMobileReveal()
  const [format, setFormat] = useState<(typeof formats)[number]>('All')
  const visibleProjects = format === 'All' ? projects : projects.filter((project) => project.format === format)

  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-header projects-header">
          <SectionHeading id="projects-title">Selected work</SectionHeading>
          <motion.div className="project-filters" role="group" aria-label="Filter projects" {...reveal}>
            {formats.map((option) => (
              <button type="button" key={option} aria-pressed={format === option} onClick={() => setFormat(option)}>
                {format === option && (
                  <motion.span className="filter-indicator" layoutId={reduceMotion ? undefined : 'project-filter'} />
                )}
                <span>{option}</span>
              </button>
            ))}
          </motion.div>
        </div>
        <p className="visually-hidden" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'} shown</p>
        <div className="project-grid">
          <AnimatePresence mode={reduceMotion ? 'sync' : 'popLayout'}>
            {visibleProjects.map((project) => (
              <motion.article
                className="project-card"
                data-feature={project.feature}
                key={project.title}
                layout={reduceMotion ? false : 'position'}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.22, layout: { type: 'spring', stiffness: 320, damping: 32 } }}
              >
                {project.feature ? (
                  <>
                    <details className="project-disclosure">
                      <motion.summary className="project-summary" {...reveal}>
                        <h3><span>{project.title}</span><ChevronDown className="project-chevron" size={22} aria-hidden="true" /></h3>
                      </motion.summary>
                      <div className="project-expanded">
                        <p className="project-category">{project.category}</p>
                        <ProjectDescription {...project} />
                      </div>
                    </details>
                    <ProjectArtwork feature={project.feature} />
                  </>
                ) : (
                  <motion.div className="project-body" {...reveal}>
                    <div className="project-heading">
                      <h3>{project.title}</h3>
                      <p className="project-category">{project.category}</p>
                    </div>
                    <ProjectDescription {...project} />
                  </motion.div>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
        {visibleProjects.length === 0 && (
          <div className="projects-empty">
            <p>No projects in this category.</p>
            <button type="button" className="text-link" onClick={() => setFormat('All')}>Show all projects</button>
          </div>
        )}
      </div>
    </section>
  )
}
