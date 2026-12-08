import * as React from 'preact/compat'
import * as THREE from 'three'
import { render } from 'preact'
import { Canvas } from '@react-three/fiber'

/*export default function ThreeScene() {
  return (
    <Canvas camera={{ fov: 50 }} style={{ height: '500px' }}>
      <Environment preset="sunset" />
      <mesh>
        <torusKnotGeometry args={[1, 0.3, 128, 16]} />
        <meshStandardMaterial color="coral" roughness={0.2} metalness={0.8} />
      </mesh>
      <OrbitControls autoRotate />
    </Canvas>
  )
}*/