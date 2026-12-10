import { useState } from 'react'
import { motion } from 'framer-motion'
import { Braces, Database, Layers3 } from 'lucide-react'
import { useMobileReveal } from './useMobileReveal'

const disciplines = [
  { label: 'Backend', Icon: Braces, title: 'Services & identity', copy: 'I build C# services for point-of-sale workflows, including reporting and authentication.', tools: ['C#', '.NET', 'OpenIddict'] },
  { label: 'Frontend', Icon: Layers3, title: 'Back-office interfaces', copy: 'I build React interfaces that help retail and hospitality teams work with transaction and reporting data.', tools: ['React', 'TypeScript', 'Vite'] },
  { label: 'Data', Icon: Database, title: 'Data & delivery', copy: 'I work with SQL Server and Oracle and package services for containerized deployments.', tools: ['SQL Server', 'Oracle', 'Docker'] },
]


export default function EngineeringFocus() {
  const [active, setActive] = useState(0)
  const reveal = useMobileReveal()
  const discipline = disciplines[active]

  return (
    <motion.section className="engineering-panel" aria-labelledby="engineering-title" {...reveal}>
      <div>
        <h3 id="engineering-title">Engineering focus</h3>
        <div className="discipline-controls" role="group" aria-label="Engineering areas">
          {disciplines.map(({ label, Icon }, index) => (
            <button key={label} type="button" aria-pressed={index === active} aria-controls="discipline-detail" onClick={() => setActive(index)}>
              <Icon size={16} aria-hidden="true" />{label}
            </button>
          ))}
        </div>
      </div>
      <div id="discipline-detail" className="discipline-detail" aria-live="polite" aria-atomic="true">
        <h4>{discipline.title}</h4>
        <p>{discipline.copy}</p>
        <ul className="tags" aria-label="Technologies">
          {discipline.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </div>
    </motion.section>
  )
}
