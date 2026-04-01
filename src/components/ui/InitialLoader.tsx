'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export function InitialLoader() {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Duration of the loading bar in ms
    const duration = 700
    const intervalTime = 20
    const increment = 100 / (duration / intervalTime)

    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        const newProgress = oldProgress + increment
        if (newProgress >= 100) {
          clearInterval(timer)
          // Hide the whole component slightly after 100%
          setTimeout(() => setIsVisible(false), 400)
          return 100
        }
        return newProgress
      })
    }, intervalTime)

    return () => clearInterval(timer)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: '#0a0a0a',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: 'min(400px, 70vw)',
              color: 'white',
              fontFamily: 'var(--font-body), sans-serif',
              userSelect: 'none',
            }}
          >
            {/* Typography */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                marginBottom: '16px',
                fontSize: '11px',
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
                fontWeight: 400,
                opacity: 0.9,
              }}
            >
              Loading
            </motion.div>

            {/* Progress Bar Container */}
            <div
              style={{
                width: '100%',
                height: '1px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '3px',
                boxSizing: 'content-box',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {/* Filled portion */}
              <motion.div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  backgroundColor: 'white',
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
