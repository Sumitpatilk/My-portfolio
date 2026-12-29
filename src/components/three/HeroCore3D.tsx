import {
  Float,
  MeshDistortMaterial,
  OrbitControls,
  RoundedBox,
  Sparkles,
} from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group, Mesh } from 'three'

interface HeroCore3DProps {
  reducedMotion: boolean
}

/**
 * Interactive futuristic 3D developer workspace with holographic monitor,
 * orbital DevOps ring, and ambient particles.
 */
export function HeroCore3D({ reducedMotion }: HeroCore3DProps) {
  const workspaceRef = useRef<Group>(null)
  const outerRingRef = useRef<Mesh>(null)
  const innerRingRef = useRef<Mesh>(null)

  useFrame((state, delta) => {
    if (reducedMotion) {
      return
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.22
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= delta * 0.3
    }
    if (workspaceRef.current) {
      workspaceRef.current.rotation.y = state.pointer.x * 0.32
      workspaceRef.current.rotation.x = -state.pointer.y * 0.18
    }
  })

  return (
    <>
      <ambientLight intensity={0.65} />
      <directionalLight position={[5, 6, 5]} intensity={1.7} color="#22d3ee" />
      <pointLight position={[-5, -3, -3]} intensity={1.3} color="#818cf8" />

      {!reducedMotion ? (
        <Sparkles
          count={55}
          scale={7.5}
          size={1.7}
          speed={0.3}
          color="#38bdf8"
          opacity={0.5}
        />
      ) : null}

      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={reducedMotion ? 0 : 0.25}
        floatIntensity={reducedMotion ? 0 : 0.45}
      >
        <group ref={workspaceRef} position={[0, -0.1, 0]}>
          {/* Sleek Desk Platform */}
          <RoundedBox args={[2.9, 0.12, 1.55]} radius={0.05} position={[0, -0.82, 0]}>
            <meshStandardMaterial
              color="#0f172a"
              metalness={0.85}
              roughness={0.25}
            />
          </RoundedBox>

          {/* Desk Glow Trim */}
          <mesh position={[0, -0.89, 0]}>
            <boxGeometry args={[2.75, 0.025, 1.4]} />
            <meshStandardMaterial
              color="#22d3ee"
              emissive="#22d3ee"
              emissiveIntensity={0.85}
            />
          </mesh>

          {/* Main Monitor Stand */}
          <mesh position={[0, -0.52, -0.32]}>
            <cylinderGeometry args={[0.06, 0.1, 0.52, 16]} />
            <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
          </mesh>

          {/* Main Ultrawide Developer Monitor */}
          <group position={[0, 0.12, -0.28]}>
            <RoundedBox args={[2.3, 1.28, 0.08]} radius={0.05}>
              <meshStandardMaterial
                color="#0b1120"
                metalness={0.85}
                roughness={0.2}
              />
            </RoundedBox>

            {/* Glowing Screen Surface */}
            <mesh position={[0, 0, 0.045]}>
              <planeGeometry args={[2.12, 1.12]} />
              <meshStandardMaterial
                color="#082f49"
                emissive="#0c4a6e"
                emissiveIntensity={0.75}
                roughness={0.15}
              />
            </mesh>

            {/* Stylized Code Lines on Screen */}
            {[0.32, 0.14, -0.04, -0.22, -0.38].map((yPos, idx) => (
              <mesh
                key={yPos}
                position={[-0.35 + (idx % 2) * 0.16, yPos, 0.055]}
              >
                <boxGeometry args={[1.15 - (idx % 3) * 0.22, 0.055, 0.01]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? '#22d3ee' : '#818cf8'}
                  emissive={idx % 2 === 0 ? '#22d3ee' : '#818cf8'}
                  emissiveIntensity={1.1}
                />
              </mesh>
            ))}
          </group>

          {/* Keyboard / Console Slab */}
          <RoundedBox
            args={[1.35, 0.05, 0.48]}
            radius={0.02}
            position={[0, -0.73, 0.34]}
            rotation={[0.08, 0, 0]}
          >
            <meshStandardMaterial
              color="#1e293b"
              metalness={0.75}
              roughness={0.3}
            />
          </RoundedBox>

          {/* Floating AI/Cloud Core Orb above workspace */}
          <mesh position={[1.45, 0.85, 0.35]}>
            <icosahedronGeometry args={[0.26, 2]} />
            <MeshDistortMaterial
              color="#22d3ee"
              emissive="#0284c7"
              emissiveIntensity={0.9}
              roughness={0.15}
              metalness={0.85}
              distort={reducedMotion ? 0 : 0.22}
              speed={reducedMotion ? 0 : 1.6}
            />
          </mesh>

          {/* Orbital DevOps Rings */}
          <mesh ref={outerRingRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
            <torusGeometry args={[2.35, 0.02, 16, 100]} />
            <meshStandardMaterial
              color="#818cf8"
              emissive="#6366f1"
              emissiveIntensity={0.75}
              metalness={0.9}
              roughness={0.15}
            />
            <mesh position={[2.35, 0, 0]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial
                color="#22d3ee"
                emissive="#22d3ee"
                emissiveIntensity={1.4}
              />
            </mesh>
          </mesh>

          <mesh ref={innerRingRef} rotation={[-Math.PI / 3.2, 0.4, 0]}>
            <torusGeometry args={[1.95, 0.014, 16, 90]} />
            <meshStandardMaterial
              color="#22d3ee"
              emissive="#06b6d4"
              emissiveIntensity={0.55}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
        </group>
      </Float>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={!reducedMotion}
        autoRotateSpeed={0.55}
      />
    </>
  )
}
