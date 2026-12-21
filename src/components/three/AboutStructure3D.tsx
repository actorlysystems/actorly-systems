'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SceneWrapper } from './SceneWrapper';
import { useAnimation } from '@/components/animation/AnimationProvider';

function ArchitecturalLattice({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const { reducedMotion, tier } = useAnimation();
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const p = scrollProgressRef.current;

    if (groupRef.current) {
      const targetScale = 0.88 + p * 0.24;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.08)
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        (reducedMotion ? 0 : t * 0.18) + p * Math.PI * 0.85 + state.pointer.x * 0.35,
        0.06
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        p * 0.45 - state.pointer.y * 0.25,
        0.06
      );
    }

    if (reducedMotion) return;

    if (innerRef.current) {
      innerRef.current.rotation.x = t * 0.3 + p * 1.1;
      innerRef.current.rotation.z = t * 0.22;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.28 + p * 0.8;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y = -t * 0.24 - p * 0.6;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 4, 4]} intensity={2.2} color="#5B8F88" />
      <pointLight position={[-3, -2, 3]} intensity={1.8} color="#38BDF8" />

      <group ref={groupRef}>
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.35}>
          {/* Central Octahedral Engineering Core */}
          <mesh ref={innerRef}>
            <octahedronGeometry args={[0.95, 0]} />
            <meshStandardMaterial
              color="#5B8F88"
              emissive="#3F6B65"
              emissiveIntensity={0.8}
              metalness={0.65}
              roughness={0.22}
            />
          </mesh>

          {/* Outer Glass Cube Frame */}
          <mesh rotation={[0.45, 0.45, 0]}>
            <boxGeometry args={[1.95, 1.95, 1.95]} />
            <meshStandardMaterial
              color="#7AA9A3"
              wireframe
              transparent
              opacity={0.42}
            />
          </mesh>

          {/* Orbital Architectural Rings */}
          <mesh ref={ringARef} rotation={[1.1, 0.3, 0]}>
            <torusGeometry args={[1.75, 0.025, 14, 80]} />
            <meshStandardMaterial
              color="#38BDF8"
              emissive="#38BDF8"
              emissiveIntensity={0.5}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>

          <mesh ref={ringBRef} rotation={[-0.6, 0.8, 0.2]}>
            <torusGeometry args={[2.05, 0.018, 12, 80]} />
            <meshStandardMaterial
              color="#7AA9A3"
              emissive="#5B8F88"
              emissiveIntensity={0.45}
              metalness={0.8}
              roughness={0.25}
            />
          </mesh>

          {/* Corner Nodes */}
          {[
            [1.3, 1.1, 0.8],
            [-1.3, 1.1, -0.8],
            [1.2, -1.2, -0.7],
            [-1.2, -1.2, 0.7],
          ].map((pos, idx) => (
            <mesh key={idx} position={pos as [number, number, number]}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial
                color="#38BDF8"
                emissive="#5B8F88"
                emissiveIntensity={0.95}
              />
            </mesh>
          ))}
        </Float>

        {!reducedMotion && (
          <Sparkles
            count={tier === 'low' ? 18 : 42}
            scale={4.5}
            size={1.8}
            speed={0.35}
            color="#5B8F88"
            opacity={0.6}
          />
        )}
      </group>
    </>
  );
}

export function AboutStructure3D({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  return (
    <SceneWrapper
      className="w-full h-full min-h-[340px] lg:min-h-[440px]"
      cameraPosition={[0, 0, 5.4]}
      fov={44}
      ariaLabel="Interactive 3D modular system architecture lattice"
    >
      <ArchitecturalLattice scrollProgressRef={scrollProgressRef} />
    </SceneWrapper>
  );
}
