'use client'
import { useRef, useMemo, useEffect, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Sphere } from '@react-three/drei'
import * as THREE from 'three'

const REPULSION_RADIUS = 2.2
const REPULSION_STRENGTH = 3.5
const CENTER_ATTRACTION = 1.2
const DAMPING = 0.88
const EXPLOSION_FORCE = 6

const CENTER = new THREE.Vector3(0, 0, 0)

export function SphereCluster() {
  const groupRef = useRef<THREE.Group>(null)
  const mouse3D = useRef(new THREE.Vector3(9999, 9999, 0))
  const velocities = useRef<THREE.Vector3[]>([])
  const positions = useRef<THREE.Vector3[]>([])
  const { size, camera } = useThree()

  const [isHovering, setIsHovering] = useState(false)

  const spheres = useMemo(() => {
    const arr = Array.from({ length: 22 }, () => ({
      origin: new THREE.Vector3(
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 2
      ),
      radius: 0.12 + Math.random() * 0.5,
      floatSpeed: 0.25 + Math.random() * 0.35,
      floatOffset: Math.random() * Math.PI * 2,
    }))

    velocities.current = arr.map(() => new THREE.Vector3())
    positions.current = arr.map((s) => s.origin.clone())

    return arr
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const ndcX = (e.clientX / size.width) * 2 - 1
      const ndcY = -(e.clientY / size.height) * 2 + 1
      const vec = new THREE.Vector3(ndcX, ndcY, 0.5)
      vec.unproject(camera)
      vec.sub(camera.position).normalize()
      const dist = -camera.position.z / vec.z
      mouse3D.current.copy(camera.position).addScaledVector(vec, dist)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [size, camera])

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return

    const t = clock.getElapsedTime()
    const dt = Math.min(delta, 0.05)

    // --- COLLISION DETECTION ---
    for (let i = 0; i < positions.current.length; i++) {
      for (let j = i + 1; j < positions.current.length; j++) {
        const posA = positions.current[i]
        const posB = positions.current[j]
        const velA = velocities.current[i]
        const velB = velocities.current[j]
        const sphereA = spheres[i]
        const sphereB = spheres[j]

        const diff = posA.clone().sub(posB)
        const dist = diff.length()
        const minDist = sphereA.radius + sphereB.radius

        if (dist < minDist && dist > 0.0001) {
          const normal = diff.normalize()
          const overlap = minDist - dist

          // Separate spheres
          posA.addScaledVector(normal, overlap * 0.5)
          posB.addScaledVector(normal, -overlap * 0.5)

          // Simple velocity response (elastic-ish)
          const relativeVel = velA.clone().sub(velB)
          const separatingVelocity = relativeVel.dot(normal)

          if (separatingVelocity < 0) {
            const impulse = normal.multiplyScalar(-separatingVelocity * 0.5)
            velA.add(impulse)
            velB.sub(impulse)
          }
        }
      }
    }

    // --- UPDATE EACH SPHERE ---
    groupRef.current.children.forEach((child, i) => {
      const s = spheres[i]
      const pos = positions.current[i]
      const vel = velocities.current[i]
      if (!s || !pos || !vel) return

      // Floating motion
      const floatY = Math.sin(t * s.floatSpeed + s.floatOffset) * 0.12
      const floatX = Math.cos(t * s.floatSpeed * 0.6 + s.floatOffset) * 0.06

      // Center attraction (disabled during hover explosion)
      if (!isHovering) {
        const toCenter = CENTER.clone().sub(pos)
        vel.addScaledVector(toCenter, CENTER_ATTRACTION * dt)
      }

      // Explosion
      if (isHovering) {
        const dir = pos.clone().sub(CENTER).normalize()
        const randomOffset = new THREE.Vector3(
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5
        )
        vel.addScaledVector(dir.add(randomOffset), EXPLOSION_FORCE * dt)
      }

      // Mouse repulsion
      const toMouse = pos.clone().sub(mouse3D.current)
      const d = toMouse.length()
      if (d < REPULSION_RADIUS && d > 0.01) {
        const force = (1 - d / REPULSION_RADIUS) ** 2 * REPULSION_STRENGTH
        vel.addScaledVector(toMouse.normalize(), force * dt)
      }

      // Integrate
      vel.multiplyScalar(DAMPING)
      pos.addScaledVector(vel, dt * 60)

      child.position.set(pos.x + floatX, pos.y + floatY, pos.z)
    })
  })

  return (
    <group
      ref={groupRef}
      onPointerEnter={() => setIsHovering(true)}
      onPointerLeave={() => setIsHovering(false)}
    >
      {spheres.map((s, i) => (
        <Sphere key={i} args={[s.radius, 32, 32]} position={s.origin.toArray()}>
          <meshStandardMaterial
            color="#ffffff"
            roughness={0.8}
            metalness={0.05}
          />
        </Sphere>
      ))}
    </group>
  )
}
