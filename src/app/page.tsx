'use client'

import dynamic from 'next/dynamic'
import { SceneLights } from '@/components/three/SceneLights'
import { TestRender } from '@/components/three/renders/TestRender'
import { HeroReveal, heroItem } from '@/components/three/HeroReveal'
import { RotatingWords } from '@/components/three/RotatingWords'
import { motion } from 'framer-motion'
// import { useNav } from '@/lib/nav-context'
import { InitialLoader } from '@/components/ui/InitialLoader'

const SceneCanvas = dynamic(
  () => import('@/components/three/SceneCanvas').then((m) => m.SceneCanvas),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-[#B0BAC9]" />,
  }
)

export default function Home() {
  // const { isOpen } = useNav()

  return (
    <>
      <InitialLoader />
      <section
        className="relative w-full h-[100svh] overflow-hidden bg-background"
        style={{
          backgroundColor: '#0a0a0a',
        }}
      >
        {/* 3D canvas */}
        <div className="absolute inset-0">
          <SceneCanvas>
            <SceneLights />
            <TestRender />
          </SceneCanvas>
        </div>

        {/* Typography */}
        <HeroReveal>
          <motion.h1
            variants={heroItem}
            className="text-display-xl font-display text-white text-center leading-none tracking-widest uppercase"
          >
            Prince Villamil
          </motion.h1>
          <RotatingWords />
        </HeroReveal>

        {/* Bottom-left copyright */}
        <div
          className="absolute bottom-6 left-6 text-white/50 text-caption
                        tracking-widest uppercase pointer-events-none"
        >
          © 2025 Prince Jeffrey Villamil
        </div>

        {/* Bottom-right credit */}
        <div
          className="absolute bottom-6 right-6 text-white/50 text-caption
                        tracking-widest uppercase pointer-events-none"
        >
          Made with Next.js, R3F
        </div>
      </section>
    </>
  )
}
