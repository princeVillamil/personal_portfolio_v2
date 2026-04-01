'use client'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'

interface SceneCanvasProps {
  children: React.ReactNode
}

export function SceneCanvas({ children }: SceneCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  )
}
