'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

const words = [
  'Software Engineer',
  'FastAPI',
  'PostgreSQL',
  'Redis',
  'Celery',
  'React',
  'TypeScript',
  'WebSockets',
  'Docker',
]

export function RotatingWords() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length)
    }, 2000) // change every 2s (adjust as you like)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="mt-4 h-10 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.p
          key={words[index]}
          className="text-display-md font-display text-white/80 text-center tracking-wider uppercase"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {words[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
