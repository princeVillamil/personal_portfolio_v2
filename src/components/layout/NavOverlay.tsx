'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useNav } from '@/lib/nav-context'
import { useEffect, useState } from 'react'

/* ─── Instant snap variant factory ─────────────────────────────────
   duration: 0 = no animation at all, just appears/disappears
   delay controls the spiral order
────────────────────────────────────────────────────────────────── */
const snap = (enterDelay: number, exitDelay: number) => ({
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0, delay: enterDelay } },
  exit: { opacity: 0, transition: { duration: 0, delay: exitDelay } },
})

/* Spiral IN:  Header→Footer→Contact(BR)→Writing(BL)→Experiments(TL)→About(TR)
   Spiral OUT: About(TR)→Experiments(TL)→Writing(BL)→Contact(BR)→Footer→Header */
const v = {
  header: snap(0.0, 0.0),
  footer: snap(0.2, 0.2),
  contact: snap(0.4, 0.4), // 3rd
  experiments: snap(0.6, 0.6), // 4th
  writing: snap(0.8, 0.8), // 5th
  about: snap(1.0, 1.0), // 6th

  // Assuming you still want the logo at the very end of the chain:
  logo: snap(1.2, 1.2),
}

/* ─── Links*/
const links = [
  {
    id: 'experiments',
    href: '/experiments',
    label: 'Experiments.',
    sub: 'Projects & builds',
    variants: v.experiments,
    isContact: false,
  },
  {
    id: 'about',
    href: '/about',
    label: 'About.',
    sub: 'Who I am',
    variants: v.about,
    isContact: false,
  },
  {
    id: 'writing',
    href: '/notes',
    label: 'Writing.',
    sub: 'Thoughts & notes',
    variants: v.writing,
    isContact: false,
  },
  {
    id: 'contact',
    href: '/contact',
    label: 'Contact.',
    sub: null,
    variants: v.contact,
    isContact: true,
  },
]

/* ─── Overlay */
export function NavOverlay() {
  const { isOpen, close } = useNav()
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, close])

  const getGridStyles = () => {
    if (!hoveredId)
      return { gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr' }

    // experiments: top-left, about: top-right, writing: bottom-left, contact: bottom-right
    const isLeft = hoveredId === 'experiments' || hoveredId === 'writing'
    const isTop = hoveredId === 'experiments' || hoveredId === 'about'

    return {
      gridTemplateColumns: isLeft ? '1.3fr 0.7fr' : '0.7fr 1.3fr',
      gridTemplateRows: isTop ? '1.3fr 0.7fr' : '0.7fr 1.3fr',
    }
  }

  const getLogoPosition = () => {
    if (!hoveredId) return { top: '50%', left: '50%' }
    const isLeft = hoveredId === 'experiments' || hoveredId === 'writing'
    const isTop = hoveredId === 'experiments' || hoveredId === 'about'

    // 1.3 / (1.3 + 0.7) = 1.3 / 2.0 = 65%
    return {
      top: isTop ? '65%' : '35%',
      left: isLeft ? '65%' : '35%',
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            display: 'flex',
            flexDirection: 'column',
            width: '100vw',
            height: '100vh',
          }}
        >
          {/* ── Quadrant grid ── */}
          <div
            style={{
              flex: 1,
              display: 'grid',
              ...getGridStyles(),
              position: 'relative',
              overflow: 'hidden',
              transition:
                'grid-template-columns 0.5s cubic-bezier(0.16, 1, 0.3, 1), grid-template-rows 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {links.map((link) => (
              <motion.div
                key={link.id}
                variants={link.variants}
                initial="hidden"
                animate="show"
                exit="exit"
                onMouseEnter={() => setHoveredId(link.id)}
                onMouseLeave={() => setHoveredId(null)}
                whileHover={{ backgroundColor: '#000000' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group cursor-pointer border border-white/5"
                style={{
                  border: '1px solid rgba(255,255,255,0.06)',
                  backgroundColor: '#1A1A1A',
                  overflow: 'hidden',
                  position: 'relative',
                  transformOrigin: 'center',
                }}
                onClick={!link.isContact ? close : undefined}
              >
                {link.isContact ? (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      padding: '40px 48px',
                      height: '100%',
                    }}
                  >
                    <ContactQuadrant />
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      padding: '63px 63px',
                      width: '100%',
                      height: '100%',
                      textDecoration: 'none',
                    }}
                  >
                    <QuadrantContent label={link.label} sub={link.sub} />
                  </Link>
                )}
              </motion.div>
            ))}

            {/* ── Central logo ── */}
            <motion.div
              variants={v.logo}
              initial="hidden"
              animate="show"
              exit="exit"
              style={{
                position: 'absolute',
                ...getLogoPosition(),
                transform: 'translate(-50%, -50%)',
                zIndex: 10,
                pointerEvents: 'none',
                width: '55px',
                height: '55px',
                borderRadius: '100%',
                border: '1px solid rgba(255,255,255,0.06)',
                backgroundColor: '#1A1A1A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition:
                  'top 0.5s cubic-bezier(0.16, 1, 0.3, 1), left 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <span
                className="font-display tracking-widest"
                style={{ fontSize: '18px', color: '#ffffff' }}
              >
                PV
              </span>
            </motion.div>
          </div>

          {/* ── Footer ── */}
          <motion.footer
            variants={v.footer}
            initial="hidden"
            animate="show"
            exit="exit"
            style={{
              backgroundColor: 'rgba(17, 17, 17, 0.85)',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              padding: '24px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
            }}
          >
            <span
              className="font-body text-white/30 tracking-widest uppercase"
              style={{ fontSize: '11px' }}
            >
              © 2025 Prince Jeffrey Villamil
            </span>
            <div className="flex items-center gap-6">
              <span
                className="font-body text-white/30 tracking-widest uppercase hover:text-white"
                style={{ fontSize: '11px' }}
              >
                Made with Next.js, R3F
              </span>
            </div>
          </motion.footer>
        </div>
      )}
    </AnimatePresence>
  )
}

/* ─── Quadrant content ─────────────────────────────────────────────── */
function QuadrantContent({
  label,
  sub,
}: {
  label: string
  sub: string | null
}) {
  return (
    <div>
      {sub && (
        <p
          className="font-body text-white/30 tracking-[0.18em] uppercase mb-2"
          style={{ fontSize: '11px' }}
        >
          {sub}
        </p>
      )}
      <h2
        className="font-display text-white leading-none tracking-wide uppercase"
        style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
      >
        {label}
      </h2>
    </div>
  )
}

/* ─── Contact quadrant ─────────────────────────────────────────────── */
function ContactQuadrant() {
  const contacts = [
    {
      label: 'jeffreyvillamilwork@gmail.com',
      href: 'mailto:jeffreyvillamilwork@gmail.com',
    },
    {
      label: 'github.com/princeVillamil',
      href: 'https://github.com/princeVillamil',
    },
    {
      label: 'linkedin.com/in/princevillamil',
      href: 'https://my.linkedin.com/in/princevillamil',
    },
  ]

  return (
    <>
      <div>
        <p
          className="font-body text-white/30 tracking-[0.18em] uppercase mb-2"
          style={{ fontSize: '11px' }}
        >
          Get in touch
        </p>
        <h2
          className="font-display text-white leading-none tracking-wide uppercase"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
        >
          Contact.
        </h2>
      </div>

      <div className="flex flex-col items-end gap-2 pointer-events-auto">
        {contacts.map((c) => (
          <a
            key={c.label}
            href={c.href}
            onClick={(e) => e.stopPropagation()}
            className="font-body text-white/40 tracking-wide hover:text-white border-b border-white/10 pb-1"
            style={{ fontSize: '13px' }}
            target={c.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
          >
            {c.label}
          </a>
        ))}
      </div>
    </>
  )
}
