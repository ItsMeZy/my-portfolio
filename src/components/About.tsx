import { motion, useReducedMotion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { useMobileReveal } from './useMobileReveal'

const interests = [
  { title: 'Basketball & running', detail: 'I play league basketball around Como and Cantù as a guard or small forward. I’ve run the StraLugano 10 km and I’m training for a half marathon.' },
  { title: 'Photography & video', detail: 'I shoot with a Sony Alpha 6300 and edit in Lightroom. Sorting my own RAW shoots inspired my photo culling app.' },
  { title: 'Cooking & meal prep', detail: 'I like making fresh pasta, slow-cooking meals, and revisiting Filipino and Italian family recipes.' },
  { title: 'Home lab & local AI', detail: 'I use a Raspberry Pi 3 for media and self-hosting experiments, and try local coding agents with open-weight models.' },
  { title: 'Co-op & building games', detail: 'I enjoy modded Minecraft, especially Create Chronicles and Prominence II, as well as Monster Hunter Wilds and Valorant.' },
  { title: 'Music & stories', detail: 'I listen to LANY and Forrest Frank and spend downtime with anime, manga, and science fiction.' },
]

export default function About() {
  const reduceMotion = useReducedMotion()
  const reveal = useMobileReveal()

  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="container about-layout">
        <div className="section-header about-intro">
          <SectionHeading id="about-title">Beyond the code</SectionHeading>
          <motion.p className="section-copy" {...reveal}>Photography and cooking have both given me ideas for software I can use myself. Away from the screen, I spend most of my time training, playing basketball, or trying a new recipe.</motion.p>
        </div>
        <motion.ul className="interests"
          initial={reduceMotion || reveal['data-mobile-reveal'] === 'active' ? false : { opacity: .85 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: .2 }}
          transition={{ duration: reduceMotion ? 0 : .24 }}
        >
          {interests.map(({ title, detail }) => (
            <motion.li key={title} {...reveal}>
              <h3>{title}</h3>
              <p>{detail}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
