"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function FloatingPodiumScene() {
  const bottleRef = useRef<THREE.Group>(null);
  const podiumRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (bottleRef.current) {
      // Gentle idle float & gentle mouse parallax
      bottleRef.current.position.y = 0.55 + Math.sin(t * 1.2) * 0.05;
      bottleRef.current.rotation.y = t * 0.25 + state.pointer.x * 0.3;
      bottleRef.current.rotation.x = Math.sin(t * 0.8) * 0.03 - state.pointer.y * 0.15;
    }
  });

  return (
    <group position={[0, -0.4, 0]}>
      {/* Stone Cylindrical Studio Podium */}
      <mesh ref={podiumRef} position={[0, -0.2, 0]} receiveShadow>
        <cylinderGeometry args={[1.5, 1.55, 0.4, 64]} />
        <meshStandardMaterial
          color="#143c30"
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* Decorative Pedestal Ring */}
      <mesh position={[0, -0.01, 0]}>
        <cylinderGeometry args={[1.52, 1.52, 0.02, 64]} />
        <meshStandardMaterial
          color="#F28C28"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* 3D Luxury Perfume / Essence Bottle Group */}
      <group ref={bottleRef} position={[0, 0.55, 0]} castShadow>
        {/* Main Glass Body */}
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.9, 32]} />
          <meshPhysicalMaterial
            color="#285647"
            transmission={0.85}
            opacity={1}
            transparent
            roughness={0.15}
            ior={1.5}
            thickness={0.8}
            metalness={0.1}
          />
        </mesh>

        {/* Minimalist Label Band */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.425, 0.425, 0.45, 32]} />
          <meshStandardMaterial
            color="#F4EEE1"
            roughness={0.6}
            metalness={0.05}
          />
        </mesh>

        {/* Golden Neck Collar */}
        <mesh position={[0, 0.52, 0]}>
          <cylinderGeometry args={[0.18, 0.22, 0.16, 32]} />
          <meshStandardMaterial
            color="#F28C28"
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>

        {/* Geometric Luxury Dropper / Cap */}
        <mesh position={[0, 0.75, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.16, 0.32, 32]} />
          <meshStandardMaterial
            color="#07201A"
            roughness={0.3}
            metalness={0.2}
          />
        </mesh>
      </group>

      {/* Studio Lighting Rig */}
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[3, 5, 4]}
        intensity={1.8}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        color="#F4EEE1"
      />
      <pointLight position={[-3, 2, -2]} intensity={0.9} color="#F28C28" />
      <directionalLight position={[0, 2, -4]} intensity={1.2} color="#458a74" />
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="w-full h-full min-h-[380px] sm:min-h-[440px] relative pointer-events-auto">
      <Canvas
        shadows
        camera={{ position: [0, 1.2, 3.6], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        <FloatingPodiumScene />
      </Canvas>
    </div>
  );
}
