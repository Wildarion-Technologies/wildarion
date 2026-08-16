'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, ContactShadows, Float } from '@react-three/drei'
import * as THREE from 'three'

function Wheel({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null!)
  
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 5
    }
  })

  return (
    <mesh ref={meshRef} position={position} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.35, 0.35, 0.15, 32]} />
      <meshStandardMaterial color="#1A1A1A" metalness={0.6} roughness={0.4} />
    </mesh>
  )
}

function AutoBody() {
  return (
    <group>
      <mesh position={[0, 0.6, 0]} castShadow>
        <boxGeometry args={[2.4, 0.9, 1.5]} />
        <meshStandardMaterial color="#F5C518" metalness={0.4} roughness={0.3} />
      </mesh>
      
      <mesh position={[1.3, 0.5, 0]} castShadow>
        <boxGeometry args={[0.4, 0.7, 1.2]} />
        <meshStandardMaterial color="#F5C518" metalness={0.4} roughness={0.3} />
      </mesh>

      <mesh position={[0.1, 1.15, 0]} castShadow>
        <boxGeometry args={[1.8, 0.7, 1.3]} />
        <meshStandardMaterial color="#2D2D2D" metalness={0.2} roughness={0.7} />
      </mesh>

      <mesh position={[0.1, 1.55, 0]} castShadow>
        <boxGeometry args={[1.9, 0.08, 1.4]} />
        <meshStandardMaterial color="#1A1A1A" metalness={0.3} roughness={0.6} />
      </mesh>

      <mesh position={[1.05, 1.05, 0]}>
        <boxGeometry args={[0.05, 0.6, 1.1]} />
        <meshStandardMaterial 
          color="#87CEEB" 
          transparent 
          opacity={0.3} 
          metalness={0.9} 
          roughness={0.05} 
        />
      </mesh>

      <mesh position={[0.2, 1.0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.9, 0.5]} />
        <meshStandardMaterial 
          color="#FFFFFF" 
          emissive="#D4A853" 
          emissiveIntensity={2}
        />
      </mesh>

      <mesh position={[1.5, 0.6, 0.4]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#FFF8E7" emissive="#FFF8E7" emissiveIntensity={3} />
      </mesh>

      <mesh position={[1.5, 0.6, -0.4]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#FFF8E7" emissive="#FFF8E7" emissiveIntensity={3} />
      </mesh>

      <mesh position={[-1.2, 0.7, 0]}>
        <boxGeometry args={[0.1, 0.2, 0.8]} />
        <meshStandardMaterial color="#FF3333" emissive="#FF3333" emissiveIntensity={1} />
      </mesh>

      <mesh position={[0, 0.6, 0.76]}>
        <boxGeometry args={[1.8, 0.5, 0.02]} />
        <meshStandardMaterial color="#FFFFFF" metalness={0.1} roughness={0.2} />
      </mesh>

      <mesh position={[0, 0.6, -0.76]}>
        <boxGeometry args={[1.8, 0.5, 0.02]} />
        <meshStandardMaterial color="#FFFFFF" metalness={0.1} roughness={0.2} />
      </mesh>

      <Wheel position={[1.2, 0.35, 0]} />
      <Wheel position={[-0.7, 0.35, 0.65]} />
      <Wheel position={[-0.7, 0.35, -0.65]} />

      <mesh position={[1.1, 0.9, 0]} rotation={[0, 0, -0.3]}>
        <cylinderGeometry args={[0.03, 0.03, 0.6, 8]} />
        <meshStandardMaterial color="#888888" metalness={0.8} roughness={0.2} />
      </mesh>

      <mesh position={[-0.3, 0.75, 0]}>
        <boxGeometry args={[0.5, 0.15, 0.8]} />
        <meshStandardMaterial color="#8B4513" roughness={0.9} />
      </mesh>
    </group>
  )
}

function Road() {
  const meshRef = useRef<THREE.Mesh>(null!)
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const ctx = canvas.getContext('2d')!
    
    ctx.fillStyle = '#2D2D2D'
    ctx.fillRect(0, 0, 512, 512)
    
    ctx.fillStyle = '#F5E6C8'
    for (let i = 0; i < 512; i += 64) {
      ctx.fillRect(240, i, 32, 32)
    }
    
    const tex = new THREE.CanvasTexture(canvas)
    tex.wrapS = THREE.RepeatWrapping
    tex.wrapT = THREE.RepeatWrapping
    tex.repeat.set(1, 4)
    return tex
  }, [])

  useFrame((_, delta) => {
    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.MeshStandardMaterial
      if (mat.map) mat.map.offset.y -= delta * 0.5
    }
  })

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[8, 40]} />
      <meshStandardMaterial map={texture} metalness={0.1} roughness={0.8} />
    </mesh>
  )
}

function CityBuildings() {
  const buildings = useMemo(() => {
    const items = []
    for (let i = 0; i < 20; i++) {
      items.push({
        position: [
          (Math.random() > 0.5 ? 1 : -1) * (4 + Math.random() * 6),
          Math.random() * 3 + 1,
          (Math.random() - 0.5) * 30,
        ] as [number, number, number],
        scale: [
          1 + Math.random() * 2,
          Math.random() * 6 + 2,
          1 + Math.random() * 2,
        ] as [number, number, number],
        color: Math.random() > 0.5 ? '#D4A853' : '#1A1A1A',
      })
    }
    return items
  }, [])

  return (
    <group>
      {buildings.map((b, i) => (
        <mesh key={i} position={b.position} scale={b.scale} castShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial 
            color={b.color} 
            transparent 
            opacity={0.15} 
            metalness={0.1} 
            roughness={0.9} 
          />
        </mesh>
      ))}
    </group>
  )
}

function FloatingParticles() {
  const pointsRef = useRef<THREE.Points>(null!)
  
  const particles = useMemo(() => {
    const count = 200
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = Math.random() * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return positions
  }, [])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02
      pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.5
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#D4A853" transparent opacity={0.6} />
    </points>
  )
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.4} color="#F5E6C8" />
      <directionalLight 
        position={[5, 10, 5]} 
        intensity={1.5} 
        color="#FFF8E7"
        castShadow
      />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#D4A853" />
      
      <fog attach="fog" args={['#F5E6C8', 10, 30]} />
      
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
        <AutoBody />
      </Float>
      
      <Road />
      <CityBuildings />
      <FloatingParticles />
      
      <ContactShadows 
        position={[0, 0.01, 0]} 
        opacity={0.4} 
        scale={10} 
        blur={2} 
        far={4} 
        color="#1A1A1A" 
      />
      
      <Environment preset="sunset" />
    </>
  )
}

export default function Scene3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        shadows
        camera={{ position: [4, 3, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <SceneContent />
      </Canvas>
    </div>
  )
}