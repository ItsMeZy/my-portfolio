import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function SectionHeading({ id, children }: { id?: string; children: ReactNode }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.h2
      id={id}
      initial={reduceMotion ? false : { opacity: .68, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: .25 }}
      transition={{ duration: reduceMotion ? 0 : .4, ease: [.2, .75, .25, 1] }}
    >
      {children}
    </motion.h2>
  )
}
