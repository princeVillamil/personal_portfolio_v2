'use client'
import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const SETTINGS = {
  SIZE: 4.5,
  MORPH_SPEED: 0.15,
  MOUSE_MOVE_STRENGTH: 1.2,
  MOUSE_ROTATION_STRENGTH: 0.4,
  MOUSE_DAMPING: 0.05,
  SMOOTH_MOUSE_LERP: 0.08,
  BASE_ROTATION_SPEED_Y: 0.2,
  BASE_ROTATION_SPEED_X: 0.1,
  SCALE_PULSE_AMPLITUDE: 0.05,
  SCALE_PULSE_SPEED: 1.2,
  LINE_COLOR: '#ffffff',
  LINE_OPACITY: 0.8,
  INNER_COLOR: '#d1d9e6',
  INNER_RADIUS_RATIO: 0.35,
  INNER_ROUGHNESS: 0.35,
  INNER_METALNESS: 0.05,
}

const VERTEX_COUNT = 1500

function buildLogoGeometry(type: string, r: number) {
  const geo = new THREE.BufferGeometry()
  const pos = new Float32Array(VERTEX_COUNT * 3)

  if (type === 'react') {
    const perEllipse = VERTEX_COUNT / 3
    for (let e = 0; e < 3; e++) {
      const rot = (e * Math.PI) / 3
      const offset = e * perEllipse
      for (let i = 0; i < perEllipse; i += 2) {
        const t1 = (i / perEllipse) * Math.PI * 2
        const t2 = ((i + 1) / perEllipse) * Math.PI * 2
        const x1 = r * Math.cos(t1)
        const y1 = r * 0.4 * Math.sin(t1)
        const x2 = r * Math.cos(t2)
        const y2 = r * 0.4 * Math.sin(t2)
        const idx1 = (offset + i) * 3
        const idx2 = (offset + i + 1) * 3
        pos[idx1] = x1 * Math.cos(rot) - y1 * Math.sin(rot)
        pos[idx1 + 1] = x1 * Math.sin(rot) + y1 * Math.cos(rot)
        pos[idx1 + 2] = Math.sin(t1 * 2) * 0.2
        pos[idx2] = x2 * Math.cos(rot) - y2 * Math.sin(rot)
        pos[idx2 + 1] = x2 * Math.sin(rot) + y2 * Math.cos(rot)
        pos[idx2 + 2] = Math.sin(t2 * 2) * 0.2
      }
    }
  } else if (type === 'nextjs') {
    const circleCount = Math.floor(VERTEX_COUNT * 0.7)
    const lineCount = VERTEX_COUNT - circleCount
    for (let i = 0; i < circleCount; i += 2) {
      const t1 = (i / circleCount) * Math.PI * 2
      const t2 = ((i + 1) / circleCount) * Math.PI * 2
      pos[i * 3] = r * Math.cos(t1)
      pos[i * 3 + 1] = r * Math.sin(t1)
      pos[(i + 1) * 3] = r * Math.cos(t2)
      pos[(i + 1) * 3 + 1] = r * Math.sin(t2)
    }
    for (let i = 0; i < lineCount; i += 2) {
      const t1 = (i / lineCount) * 2 - 1
      const t2 = ((i + 1) / lineCount) * 2 - 1
      const idx1 = (circleCount + i) * 3
      const idx2 = (circleCount + i + 1) * 3
      pos[idx1] = t1 * r * 0.7
      pos[idx1 + 1] = -t1 * r * 0.7
      pos[idx1 + 2] = t1 * r * 0.3
      pos[idx2] = t2 * r * 0.7
      pos[idx2 + 1] = -t2 * r * 0.7
      pos[idx2 + 2] = t2 * r * 0.3
    }
  } else if (type === 'tailwind') {
    const half = VERTEX_COUNT / 2
    for (let w = 0; w < 2; w++) {
      const offset = w * half
      const side = w === 0 ? 1 : -1
      for (let i = 0; i < half; i += 2) {
        const t1 = (i / half) * Math.PI * 2
        const t2 = ((i + 1) / half) * Math.PI * 2
        const x1 = r * 0.8 * Math.cos(t1) + side * r * 0.3
        const y1 = r * 0.4 * Math.sin(t1) + side * r * 0.3
        const x2 = r * 0.8 * Math.cos(t2) + side * r * 0.3
        const y2 = r * 0.4 * Math.sin(t2) + side * r * 0.3
        const idx1 = (offset + i) * 3
        const idx2 = (offset + i + 1) * 3
        pos[idx1] = x1
        pos[idx1 + 1] = y1
        pos[idx1 + 2] = Math.cos(t1) * 0.5
        pos[idx2] = x2
        pos[idx2 + 1] = y2
        pos[idx2 + 2] = Math.cos(t2) * 0.5
      }
    }
  } else {
    const boxCount = Math.floor(VERTEX_COUNT * 0.6)
    const innerCount = VERTEX_COUNT - boxCount
    const s = r * 0.8
    for (let i = 0; i < boxCount; i += 2) {
      const t1 = (i / boxCount) * 4
      const t2 = ((i + 1) / boxCount) * 4
      const getP = (t: number) => {
        if (t < 1) return { x: -s, y: -s + t * 2 * s }
        if (t < 2) return { x: -s + (t - 1) * 2 * s, y: s }
        if (t < 3) return { x: s, y: s - (t - 2) * 2 * s }
        return { x: s - (t - 3) * 2 * s, y: -s }
      }
      const p1 = getP(t1)
      const p2 = getP(t2)
      pos[i * 3] = p1.x
      pos[i * 3 + 1] = p1.y
      pos[(i + 1) * 3] = p2.x
      pos[(i + 1) * 3 + 1] = p2.y
    }
    for (let i = 0; i < innerCount; i += 2) {
      const t1 = i / innerCount
      const t2 = (i + 1) / innerCount
      const idx1 = (boxCount + i) * 3
      const idx2 = (boxCount + i + 1) * 3
      pos[idx1] = -s * 0.4 + t1 * s * 0.8
      pos[idx1 + 1] = Math.sin(t1 * Math.PI * 2) * s * 0.3
      pos[idx1 + 2] = 0.2
      pos[idx2] = -s * 0.4 + t2 * s * 0.8
      pos[idx2 + 1] = Math.sin(t2 * Math.PI * 2) * s * 0.3
      pos[idx2 + 2] = 0.2
    }
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  return geo
}

const SHAPES = ['react', 'nextjs', 'tailwind', 'typescript']

export function TestRender() {
  const meshRef = useRef<THREE.Mesh>(null)
  const edgesRef = useRef<THREE.LineSegments>(null)
  const morphT = useRef(0)
  const mouse = useRef({ x: 0, y: 0 })
  const smoothMouse = useRef({ x: 0, y: 0 })
  const RADIUS = SETTINGS.SIZE
  const logoGeos = useMemo(() => {
    return SHAPES.map((s) => buildLogoGeometry(s, RADIUS))
  }, [RADIUS])
  const morphGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(VERTEX_COUNT * 3)
    const firstPos = (
      logoGeos[0].getAttribute('position') as THREE.BufferAttribute
    ).array
    for (let i = 0; i < VERTEX_COUNT * 3; i++) positions[i] = firstPos[i]
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [logoGeos])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame(({ clock }, delta) => {
    if (!edgesRef.current || !meshRef.current) return
    const t = clock.getElapsedTime()
    morphT.current =
      (morphT.current + delta * SETTINGS.MORPH_SPEED) % SHAPES.length
    const fromIdx = Math.floor(morphT.current)
    const toIdx = (fromIdx + 1) % SHAPES.length
    const blend = morphT.current - fromIdx
    const smooth = blend * blend * (3 - 2 * blend)
    const fromPos = logoGeos[fromIdx].getAttribute(
      'position'
    ) as THREE.BufferAttribute
    const toPos = logoGeos[toIdx].getAttribute(
      'position'
    ) as THREE.BufferAttribute
    const outPos = morphGeo.getAttribute('position') as THREE.BufferAttribute
    for (let i = 0; i < VERTEX_COUNT; i++) {
      outPos.setXYZ(
        i,
        fromPos.getX(i) + (toPos.getX(i) - fromPos.getX(i)) * smooth,
        fromPos.getY(i) + (toPos.getY(i) - fromPos.getY(i)) * smooth,
        fromPos.getZ(i) + (toPos.getZ(i) - fromPos.getZ(i)) * smooth
      )
    }
    outPos.needsUpdate = true
    smoothMouse.current.x +=
      (mouse.current.x - smoothMouse.current.x) * SETTINGS.SMOOTH_MOUSE_LERP
    smoothMouse.current.y +=
      (mouse.current.y - smoothMouse.current.y) * SETTINGS.SMOOTH_MOUSE_LERP
    const mx = smoothMouse.current.x
    const my = smoothMouse.current.y
    meshRef.current.position.x +=
      (mx * SETTINGS.MOUSE_MOVE_STRENGTH - meshRef.current.position.x) *
      SETTINGS.MOUSE_DAMPING
    meshRef.current.position.y +=
      (my * SETTINGS.MOUSE_MOVE_STRENGTH - meshRef.current.position.y) *
      SETTINGS.MOUSE_DAMPING
    edgesRef.current.rotation.y =
      t * SETTINGS.BASE_ROTATION_SPEED_Y + mx * SETTINGS.MOUSE_ROTATION_STRENGTH
    edgesRef.current.rotation.x =
      t * SETTINGS.BASE_ROTATION_SPEED_X +
      my * SETTINGS.MOUSE_ROTATION_STRENGTH * 0.75
    const scale =
      1 +
      Math.sin(t * SETTINGS.SCALE_PULSE_SPEED) * SETTINGS.SCALE_PULSE_AMPLITUDE
    edgesRef.current.scale.setScalar(scale)
    meshRef.current.scale.setScalar(scale * 0.98)
  })

  return (
    <group>
      <lineSegments ref={edgesRef} geometry={morphGeo}>
        <lineBasicMaterial
          color={SETTINGS.LINE_COLOR}
          transparent
          opacity={SETTINGS.LINE_OPACITY}
          linewidth={1}
        />
      </lineSegments>
      <mesh ref={meshRef}>
        <sphereGeometry args={[RADIUS * SETTINGS.INNER_RADIUS_RATIO, 48, 48]} />
        <meshStandardMaterial
          color={SETTINGS.INNER_COLOR}
          roughness={SETTINGS.INNER_ROUGHNESS}
          metalness={SETTINGS.INNER_METALNESS}
        />
      </mesh>
    </group>
  )
}
