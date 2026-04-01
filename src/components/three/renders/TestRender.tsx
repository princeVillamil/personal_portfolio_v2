'use client'
import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const SETTINGS = {
  SIZE: 4.5,

  MORPH_SPEED: 0.2,

  MOUSE_MOVE_STRENGTH: 1.2,
  MOUSE_ROTATION_STRENGTH: 0.4,
  MOUSE_DAMPING: 0.05,
  SMOOTH_MOUSE_LERP: 0.08,

  BASE_ROTATION_SPEED_Y: 0.3,
  BASE_ROTATION_SPEED_X: 0.15,

  SCALE_PULSE_AMPLITUDE: 0.05,
  SCALE_PULSE_SPEED: 1.2,

  LINE_COLOR: '#ffffff',
  LINE_OPACITY: 0.9,

  INNER_COLOR: '#d1d9e6',
  INNER_RADIUS_RATIO: 0.35,
  INNER_ROUGHNESS: 0.35,
  INNER_METALNESS: 0.05,
}

function buildPolyGeometry(
  type: 'cube' | 'octahedron' | 'icosahedron',
  r: number
) {
  let geo: THREE.BufferGeometry
  if (type === 'cube') geo = new THREE.BoxGeometry(r * 1.8, r * 1.8, r * 1.8)
  else if (type === 'octahedron') geo = new THREE.OctahedronGeometry(r)
  else geo = new THREE.IcosahedronGeometry(r)

  geo = geo.toNonIndexed()
  return geo.getAttribute('position') as THREE.BufferAttribute
}

const SHAPES: ('cube' | 'octahedron' | 'icosahedron')[] = [
  'cube',
  'octahedron',
  'icosahedron',
]

export function TestRender() {
  const meshRef = useRef<THREE.Mesh>(null)
  const edgesRef = useRef<THREE.LineSegments>(null)
  const morphT = useRef(0)

  const mouse = useRef({ x: 0, y: 0 })
  const smoothMouse = useRef({ x: 0, y: 0 })

  const RADIUS = SETTINGS.SIZE

  const edgeGeos = useMemo(() => {
    return SHAPES.map((s) => {
      let base: THREE.BufferGeometry
      if (s === 'cube')
        base = new THREE.BoxGeometry(RADIUS * 1.8, RADIUS * 1.8, RADIUS * 1.8)
      else if (s === 'octahedron') base = new THREE.OctahedronGeometry(RADIUS)
      else base = new THREE.IcosahedronGeometry(RADIUS)

      return new THREE.EdgesGeometry(base)
    })
  }, [])

  const morphGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const src = edgeGeos[0].getAttribute('position') as THREE.BufferAttribute
    const positions = new Float32Array(src.count * 3)

    for (let i = 0; i < src.count * 3; i++) positions[i] = src.array[i]

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [edgeGeos])

  /* ================= MOUSE ================= */

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  /* ================= ANIMATION ================= */

  useFrame(({ clock }, delta) => {
    if (!edgesRef.current || !meshRef.current) return

    const t = clock.getElapsedTime()

    morphT.current =
      (morphT.current + delta * SETTINGS.MORPH_SPEED) % SHAPES.length

    const fromIdx = Math.floor(morphT.current)
    const toIdx = (fromIdx + 1) % SHAPES.length
    const blend = morphT.current - fromIdx
    const smooth = blend * blend * (3 - 2 * blend)

    const fromGeo = edgeGeos[fromIdx]
    const toGeo = edgeGeos[toIdx]

    const fromPos = fromGeo.getAttribute('position') as THREE.BufferAttribute
    const toPos = toGeo.getAttribute('position') as THREE.BufferAttribute
    const outPos = morphGeo.getAttribute('position') as THREE.BufferAttribute

    const count = Math.min(fromPos.count, toPos.count, outPos.count)

    for (let i = 0; i < count; i++) {
      outPos.setXYZ(
        i,
        fromPos.getX(i) + (toPos.getX(i) - fromPos.getX(i)) * smooth,
        fromPos.getY(i) + (toPos.getY(i) - fromPos.getY(i)) * smooth,
        fromPos.getZ(i) + (toPos.getZ(i) - fromPos.getZ(i)) * smooth
      )
    }

    outPos.needsUpdate = true
    morphGeo.computeBoundingSphere()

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

    edgesRef.current.position.x +=
      (mx * 0.8 - edgesRef.current.position.x) * 0.03
    edgesRef.current.position.y +=
      (my * 0.8 - edgesRef.current.position.y) * 0.03

    const scale =
      1 +
      Math.sin(t * SETTINGS.SCALE_PULSE_SPEED) * SETTINGS.SCALE_PULSE_AMPLITUDE

    edgesRef.current.scale.setScalar(scale)
    meshRef.current.scale.setScalar(scale * 0.98)
  })

  return (
    <group>
      {/* Wireframe */}
      <lineSegments ref={edgesRef} geometry={morphGeo}>
        <lineBasicMaterial
          color={SETTINGS.LINE_COLOR}
          transparent
          opacity={SETTINGS.LINE_OPACITY}
        />
      </lineSegments>

      {/* Inner pearl core */}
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
