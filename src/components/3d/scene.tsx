"use client"

import React, { Suspense, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, Environment, Stars, OrbitControls } from "@react-three/drei"
import * as THREE from "three"

// Animated Brain Logo Component
function BrainLogo() {
  const meshRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={meshRef}>
        {/* Brain shape approximation using spheres */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[1.2, 32, 32]} />
          <meshStandardMaterial
            color="#E91E8C"
            emissive="#E91E8C"
            emissiveIntensity={0.3}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>
        
        {/* Left hemisphere */}
        <mesh position={[-0.4, 0.2, 0]}>
          <sphereGeometry args={[0.9, 32, 32]} />
          <meshStandardMaterial
            color="#E91E8C"
            emissive="#E91E8C"
            emissiveIntensity={0.3}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>
        
        {/* Right hemisphere */}
        <mesh position={[0.4, 0.2, 0]}>
          <sphereGeometry args={[0.9, 32, 32]} />
          <meshStandardMaterial
            color="#E91E8C"
            emissive="#E91E8C"
            emissiveIntensity={0.3}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>
        
        {/* Lightning bolt */}
        <mesh position={[0, -0.3, 1]} rotation={[0, 0, Math.PI / 6]}>
          <boxGeometry args={[0.15, 1.5, 0.1]} />
          <meshStandardMaterial
            color="#FFD93D"
            emissive="#FFD93D"
            emissiveIntensity={0.8}
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>
        <mesh position={[0.2, -0.8, 1]} rotation={[0, 0, -Math.PI / 4]}>
          <boxGeometry args={[0.15, 0.8, 0.1]} />
          <meshStandardMaterial
            color="#FFD93D"
            emissive="#FFD93D"
            emissiveIntensity={0.8}
            roughness={0.2}
            metalness={0.9}
          />
        </mesh>
      </group>
    </Float>
  )
}

// Floating Particles
function Particles({ count = 100 }) {
  const particles = useRef<THREE.Points>(null)
  
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20
    
    const colorChoice = Math.random()
    if (colorChoice < 0.33) {
      colors[i * 3] = 0.91 // R for magenta
      colors[i * 3 + 1] = 0.12 // G
      colors[i * 3 + 2] = 0.55 // B
    } else if (colorChoice < 0.66) {
      colors[i * 3] = 0.29 // R for blue
      colors[i * 3 + 1] = 0.56 // G
      colors[i * 3 + 2] = 0.85 // B
    } else {
      colors[i * 3] = 1 // R for yellow
      colors[i * 3 + 1] = 0.85 // G
      colors[i * 3 + 2] = 0.24 // B
    }
  }
  
  useFrame((state) => {
    if (particles.current) {
      particles.current.rotation.y = state.clock.elapsedTime * 0.05
      particles.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  return (
    <points ref={particles}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  )
}

// Main Scene Component
export function Scene3D({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#E91E8C" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4A90D9" />
          <spotLight
            position={[0, 10, 0]}
            angle={0.3}
            penumbra={1}
            intensity={1}
            color="#FFD93D"
          />
          
          <BrainLogo />
          <Particles count={200} />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  )
}

// Hero Scene with gradient background
export function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-dopamine-purple via-dopamine-purple-light/50 to-dopamine-purple" />
      <Scene3D className="w-full h-full opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-t from-dopamine-purple via-transparent to-transparent" />
    </div>
  )
}
