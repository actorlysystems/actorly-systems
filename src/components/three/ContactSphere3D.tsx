'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SceneWrapper } from './SceneWrapper';
import { useAnimation, useTheme } from '@/components/animation';

function ContactAmbientSphere() {
  const { reducedMotion, tier } = useAnimation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        (reducedMotion ? 0 : t * 0.12) + state.pointer.x * 0.25,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.18,
        0.04
      );
    }
    if (sphereRef.current && !reducedMotion) {
      sphereRef.current.rotation.y = -t * 0.2;
      const pulse = 1 + Math.sin(t * 1.6) * 0.04;
      sphereRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <>
      <ambientLight intensity={isDark ? 0.4 : 0.85} />
      <pointLight position={[3, 4, 4]} intensity={2.3} color="#38BDF8" />
      <pointLight position={[-4, -2, 3]} intensity={1.7} color="#5B8F88" />

      <gridHelper
        args={[20, 28, '#5B8F88', isDark ? '#1F2625' : '#CBD8D6']}
        position={[0, -2.2, 0]}
      />

      <group ref={groupRef}>
        <mesh ref={sphereRef}>
          <sphereGeometry args={[1.08, 32, 32]} />
          <meshStandardMaterial
            color="#3F6B65"
            emissive="#38BDF8"
            emissiveIntensity={0.65}
            roughness={0.22}
            metalness={0.65}
          />
        </mesh>

        <mesh rotation={[0.9, 0.3, 0]}>
          <torusGeometry args={[1.65, 0.018, 12, 80]} />
          <meshStandardMaterial color="#7AA9A3" emissive="#38BDF8" emissiveIntensity={0.5} />
        </mesh>

        {/* Floating geometric solids */}
        <Float speed={1.5} floatIntensity={0.5}>
          <mesh position={[-2.1, 0.85, 0.4]}>
            <octahedronGeometry args={[0.24, 0]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.7} />
          </mesh>
        </Float>
        <Float speed={1.8} floatIntensity={0.55}>
          <mesh position={[2.2, -0.5, 0.5]}>
            <tetrahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial color="#818CF8" emissive="#818CF8" emissiveIntensity={0.65} />
          </mesh>
        </Float>

        {!reducedMotion && (
          <Sparkles
            count={tier === 'low' ? 18 : 45}
            scale={5.5}
            size={2}
            speed={0.35}
            color="#7AA9A3"
          />
        )}
      </group>
    </>
  );
}

export function ContactSphere3D({ className = '' }: { className?: string }) {
  return (
    <SceneWrapper
      className={`w-full h-full ${className}`}
      cameraPosition={[0, 0.2, 5.2]}
      fov={44}
      ariaLabel="Interactive 3D ambient sphere for Actorly Systems contact section"
    >
      <ContactAmbientSphere />
    </SceneWrapper>
  );
}
