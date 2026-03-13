"use client"

import React, { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, MeshDistortMaterial, Sphere, Box, Torus } from "@react-three/drei"
import * as THREE from "three"

// Floating Sphere with distortion
function FloatingSphere({ position, color, size = 1 }: { position: [number, number, number]; color: string; size?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[size, 32, 32]} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  )
}

// Floating Cube
function FloatingCube({ position, color, size = 1 }: { position: [number, number, number]; color: string; size?: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.4
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
      <Box ref={meshRef} args={[size, size, size]} position={position}>
        <meshStandardMaterial
          color={color}
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.8}
        />
      </Box>
    </Float>
  )
}

// Floating Torus
function FloatingTorus({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Float speed={3} rotationIntensity={1.5} floatIntensity={2}>
      <Torus ref={meshRef} args={[1, 0.3, 16, 32]} position={position}>
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.8}
        />
      </Torus>
    </Float>
  )
}

// Main Floating Shapes Scene
export function FloatingShapes() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#E91E8C" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4A90D9" />
      
      <FloatingSphere position={[-4, 2, -2]} color="#E91E8C" size={0.8} />
      <FloatingSphere position={[4, -2, -1]} color="#4A90D9" size={0.6} />
      <FloatingSphere position={[2, 3, -3]} color="#FFD93D" size={0.5} />
      
      <FloatingCube position={[-3, -3, -2]} color="#E91E8C" size={0.7} />
      <FloatingCube position={[3, 2, -2]} color="#4A90D9" size={0.5} />
      
      <FloatingTorus position={[0, -3, -1]} color="#FFD93D" />
    </Canvas>
  )
}

// Background Scene for sections
export function BackgroundShapes({ className }: { className?: string }) {
  return (
    <div className={className}>
      <FloatingShapes />
    </div>
  )
}
