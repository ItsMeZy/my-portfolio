import EngineeringFocus from './EngineeringFocus'
import SectionHeading from './SectionHeading'
import { motion, useReducedMotion } from 'framer-motion'
import { certification, education, experience, skills } from '../portfolio'
import { useMobileReveal } from './useMobileReveal'

const areas = [
  { title: 'Enterprise POS & web applications', text: 'Build and maintain POS software and React back-office interfaces for retail and hospitality workflows.' },
  { title: 'Modular .NET services', text: 'Develop C# services, reporting tools, and authentication and identity integrations.' },
  { title: 'Data integration', text: 'Work with SQL Server and Oracle to connect relational data to web applications and reports.' },
  { title: 'Testing & deployment', text: 'Automate test and deployment workflows and package services for containerized environments.' },
]

export default function Experience() {
  const reduceMotion = useReducedMotion()
  const reveal = useMobileReveal()

  return (
    <section id="experience" className="section experience-section" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-header">
          <SectionHeading id="experience-title">Experience &amp; education</SectionHeading>
        </div>
        <div className="career-grid">
          <article className="employment">
            <motion.div className="experience-role" {...reveal}>
              <h3>{experience.role}</h3>
              <p>{experience.company}</p>
            </motion.div>
            <ul className="career-periods" aria-label="Employment history">
              {experience.periods.map(({ type, start, startLabel, end, endLabel }) => (
                <motion.li key={type} {...reveal}>
                  <h4>{type}</h4>
                  <p><time dateTime={start}>{startLabel}</time> – {end ? <time dateTime={end}>{endLabel}</time> : endLabel}</p>
                </motion.li>
              ))}
            </ul>
            <motion.ul className="experience-areas" initial={reduceMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{
              visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.09 } },
            }}>
              {areas.map(({ title, text }) => (
                <motion.li key={title} variants={{
                  hidden: { opacity: .8 },
                  visible: { opacity: 1, transition: { duration: reduceMotion ? 0 : .24 } },
                }}>
                  <h4>{title}</h4><p>{text}</p>
                </motion.li>
              ))}
            </motion.ul>
          </article>
          <motion.article className="education" {...reveal}>
            <h3>{education.field}</h3>
            <p className="education-institution">{education.institution} <span>{education.fullName}</span></p>
            <ul className="education-records">
              <li>
                <h4>Master of Science studies</h4>
                <p>{education.masterPeriod}</p>
              </li>
              <li>
                <h4>Bachelor of Science</h4>
                <p>{education.bachelorPeriod}</p>
                <p><a href={education.source}>Thesis</a><span className="record-detail">{education.thesis}</span></p>
              </li>
              <li>
                <h4>{certification.name}</h4>
                <p>{certification.issuer}<time className="record-detail" dateTime={certification.date}>{certification.dateLabel}</time></p>
              </li>
            </ul>
          </motion.article>
        </div>
        <EngineeringFocus />
        <section className="technical-skills" aria-labelledby="skills-title">
          <h3 id="skills-title">Technical skills</h3>
          <dl className="skills-grid">
            {skills.map(({ title, tools }) => (
              <motion.div className="skill-group" key={title} {...reveal}>
                <dt>{title}</dt>
                <dd>
                  <ul className="tags">
                    {tools.map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                </dd>
              </motion.div>
            ))}
          </dl>
        </section>
      </div>
    </section>
  )
}
