import { useRef } from 'react'
import { useInView, useAnimation as useFramerAnimation } from 'framer-motion'
import { useEffect } from 'react'

export function useFadeIn(amount = 0.12) {
  const ref = useRef(null)
  const controls = useFramerAnimation()
  const inView = useInView(ref, { once: true, amount })

  useEffect(() => {
    if (inView) controls.start('visible')
  }, [inView, controls])

  return { ref, animate: controls }
}

// Reusable motion variants
export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export const fadeUpStagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

export const fadeUpChild = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
}

// Spread these props onto any motion element for scroll-triggered fade-up
// Usage: <motion.div {...inView()} ...>
export const inView = (amount = 0.12) => ({
  variants: fadeUp,
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, amount },
})

// For stagger containers
export const inViewStagger = (amount = 0.1) => ({
  variants: fadeUpStagger,
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, amount },
})
