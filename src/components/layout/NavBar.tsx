'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useNav } from '@/lib/nav-context'
import { usePathname } from 'next/navigation'

export function NavBar() {
  const { isOpen, toggle } = useNav()
  const pathname = usePathname()

  // Determine if we are on a dark page (Home) or light page (Experiments)
  const isDarkPage = pathname === '/'

  // If the menu is open, we always want white text because the overlay is dark.
  // Otherwise, use white for dark pages and black (#111) for light pages.
  const uiColor = isOpen || isDarkPage ? '#ffffff' : '#ffffff'

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        zIndex: 100,
        pointerEvents: 'none',
      }}
    >
      <Link
        href="/"
        onClick={() => isOpen && toggle()}
        style={{
          fontFamily: 'var(--font-display)',
          // visibility: isOpen ? 'hidden' : 'visible',
          fontSize: '1.25rem',
          letterSpacing: '0.1em',
          color: uiColor,
          pointerEvents: 'auto',
          textDecoration: 'none',
          transition: 'color 0.4s ease',
        }}
      >
        PV
      </Link>

      <button
        onClick={toggle}
        aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={isOpen}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '7px',
          padding: '8px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          pointerEvents: 'auto',
        }}
      >
        <motion.span
          style={{
            display: 'block',
            width: '24px',
            height: '1px',
            backgroundColor: uiColor,
            transformOrigin: 'center',
          }}
          animate={isOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.span
          style={{
            display: 'block',
            width: '24px',
            height: '1px',
            backgroundColor: uiColor,
            transformOrigin: 'center',
          }}
          animate={isOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />
      </button>
    </header>
  )
}
