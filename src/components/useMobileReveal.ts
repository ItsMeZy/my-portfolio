import { useSyncExternalStore } from 'react'
import type { MotionProps } from 'framer-motion'

const query = '(max-width: 56rem) and (prefers-reduced-motion: no-preference)'

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function getSnapshot() {
  return window.matchMedia(query).matches
}

const reveal = {
  'data-mobile-reveal': 'active',
  initial: { opacity: .45, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: .15 },
  transition: { duration: .4, ease: [.2, .75, .25, 1] },
} satisfies MotionProps & { 'data-mobile-reveal': string }

const visible = { 'data-mobile-reveal': 'static' } as const

export function useMobileReveal() {
  return useSyncExternalStore(subscribe, getSnapshot) ? reveal : visible
}
