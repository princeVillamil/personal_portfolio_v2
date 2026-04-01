// 'use client'

// export function SceneLights() {
//   return (
//     <>
//       {/* Soft ambient — lifts the shadows */}
//       <ambientLight intensity={0.4} />

//       {/* Key light — main directional from top-left */}
//       <directionalLight
//         position={[5, 8, 5]}
//         intensity={1.2}
//         color="#ffffff"
//       />

//       {/* Fill light — cool blue from bottom-right */}
//       <directionalLight
//         position={[-4, -3, 2]}
//         intensity={0.4}
//         color="#b0c8ff"
//       />

//       {/* Subtle back rim */}
//       <pointLight
//         position={[0, 0, -6]}
//         intensity={0.3}
//         color="#ffffff"
//       />
//     </>
//   )
// }
'use client'

export function SceneLights() {
  return (
    <>
      {/* Global ambient (soft blue-grey fill) */}
      <ambientLight intensity={0.6} color="#b7c3d6" />

      {/* Key light — top-left studio light */}
      <directionalLight
        position={[-6, 8, 6]}
        intensity={1.0}
        color="#ffffff"
        castShadow={false}
      />

      {/* Fill light — cool blue-grey */}
      <directionalLight position={[6, -4, 4]} intensity={0.5} color="#b8c7e6" />

      {/* Rim light — subtle separation */}
      <directionalLight
        position={[0, 0, -8]}
        intensity={0.25}
        color="#e6eefc"
      />
    </>
  )
}
