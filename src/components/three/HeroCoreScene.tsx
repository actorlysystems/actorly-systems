'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SceneWrapper } from './SceneWrapper';
import { useAnimation, useTheme } from '@/components/animation';

interface HeroCoreProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function NeuralNetworkCore({ scrollProgressRef }: HeroCoreProps) {
  const { tier, reducedMotion } = useAnimation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const rootGroup = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const satellitesRef = useRef<THREE.Group>(null);
  const entranceRef = useRef(0.5);

  const particleCount = tier === 'low' ? 180 : tier === 'medium' ? 400 : 700;

  // Neural connecting lines inside & around core
  const neuralLineGeometry = useMemo(() => {
    const nodeCount = tier === 'low' ? 14 : 24;
    const nodes: THREE.Vector3[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.05 + (i % 3) * 0.16;
      nodes.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        )
      );
    }

    const positions: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 1.35) {
          positions.push(nodes[i].x, nodes[i].y, nodes[i].z);
          positions.push(nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geom;
  }, [tier]);

  // Ambient deep space particle field
  const starPositions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 18;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 11;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    return arr;
  }, [particleCount]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scrollP = scrollProgressRef.current;

    if (entranceRef.current < 1) {
      entranceRef.current = THREE.MathUtils.lerp(entranceRef.current, 1, Math.min(1, delta * 2.4));
    }

    const scrollScale = 1 + scrollP * 0.28;
    const finalScale = entranceRef.current * scrollScale;

    if (rootGroup.current) {
      rootGroup.current.scale.setScalar(finalScale);
      if (!reducedMotion) {
        const targetRotY = state.pointer.x * 0.28 + t * 0.1;
        const targetRotX = -state.pointer.y * 0.2 + scrollP * 0.35;
        rootGroup.current.rotation.y = THREE.MathUtils.lerp(
          rootGroup.current.rotation.y,
          targetRotY,
          0.06
        );
        rootGroup.current.rotation.x = THREE.MathUtils.lerp(
          rootGroup.current.rotation.x,
          targetRotX,
          0.06
        );
      }
      rootGroup.current.position.y = THREE.MathUtils.lerp(
        rootGroup.current.position.y,
        scrollP * -0.45,
        0.08
      );
    }

    // Subtle pointer camera parallax + scroll zoom
    const targetCamX = reducedMotion ? 0 : state.pointer.x * 0.38;
    const targetCamY = reducedMotion ? 0 : state.pointer.y * 0.24;
    const targetCamZ = 6.2 - scrollP * 1.4;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.05);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, 0.05);
    state.camera.lookAt(0, 0, 0);

    if (reducedMotion) return;

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y = t * 0.35;
      innerCoreRef.current.rotation.z = t * 0.2;
      const pulse = 1 + Math.sin(t * 2.1) * 0.05 + scrollP * 0.15;
      innerCoreRef.current.scale.setScalar(pulse);
    }

    if (shellRef.current) {
      shellRef.current.rotation.y = -t * 0.12;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.32;
      ring1Ref.current.rotation.x = 1.05 + scrollP * 0.55;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.24;
      ring2Ref.current.rotation.y = 0.72 + scrollP * 0.4;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = t * 0.19;
      ring3Ref.current.rotation.z = 0.4 + scrollP * 0.5;
    }

    if (satellitesRef.current) {
      satellitesRef.current.rotation.y = t * 0.28;
    }
  });

  return (
    <>
      <ambientLight intensity={isDark ? 0.72 : 0.95} />
      <hemisphereLight args={['#BAE6FD', '#0F172A', 0.6]} />
      <directionalLight position={[4, 6, 5]} intensity={1.3} color="#E0F2FE" />
      <pointLight position={[4, 4, 4]} intensity={isDark ? 2.6 : 2.8} color="#38BDF8" />
      <pointLight position={[-4, -3, 3]} intensity={isDark ? 2.0 : 2.0} color="#818CF8" />
      <pointLight position={[0, 0, 2]} intensity={1.8} color="#5B8F88" />

      {/* Background ambient particle field */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={starPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.032}
          color={isDark ? '#7AA9A3' : '#3F6B65'}
          transparent
          opacity={isDark ? 0.55 : 0.42}
          sizeAttenuation
        />
      </points>

      {/* Subtle digital floor grid */}
      <gridHelper
        args={[24, 36, isDark ? '#38BDF8' : '#5B8F88', isDark ? '#1F2A2A' : '#CBD8D6']}
        position={[0, -3.1, -1.5]}
        rotation={[0.08, 0, 0]}
      />

      {/* Main Centerpiece */}
      <group ref={rootGroup} position={[0, 0, 0]}>
        {/* Inner Glowing AI Energy Core */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[0.72, 2]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#5B8F88"
            emissiveIntensity={1.65}
            roughness={0.2}
            metalness={0.4}
            wireframe={false}
          />
        </mesh>

        {/* Core wireframe lattice */}
        <mesh scale={0.92}>
          <icosahedronGeometry args={[0.92, 1]} />
          <meshBasicMaterial color="#7AA9A3" wireframe transparent opacity={0.38} />
        </mesh>

        {/* Neural Network Connecting Lines */}
        <lineSegments geometry={neuralLineGeometry}>
          <lineBasicMaterial color="#38BDF8" transparent opacity={0.32} />
        </lineSegments>

        {/* Transparent Outer Glass Sphere */}
        <mesh ref={shellRef}>
          <sphereGeometry args={[1.48, tier === 'low' ? 24 : 40, tier === 'low' ? 24 : 40]} />
          <meshStandardMaterial
            color="#A5D8E6"
            emissive="#38BDF8"
            emissiveIntensity={0.08}
            transparent
            opacity={0.2}
            roughness={0.12}
            metalness={0.35}
          />
        </mesh>

        {/* Orbiting Metallic Rings */}
        <mesh ref={ring1Ref} rotation={[1.05, 0.2, 0]}>
          <torusGeometry args={[2.02, 0.022, 12, 64]} />
          <meshStandardMaterial
            color="#94A3B8"
            emissive="#38BDF8"
            emissiveIntensity={0.45}
            metalness={0.88}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ring2Ref} rotation={[0.45, 0.72, 0.3]}>
          <torusGeometry args={[2.34, 0.016, 12, 64]} />
          <meshStandardMaterial
            color="#7AA9A3"
            emissive="#5B8F88"
            emissiveIntensity={0.4}
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>

        <mesh ref={ring3Ref} rotation={[-0.6, 0.1, 0.4]}>
          <torusGeometry args={[2.68, 0.012, 12, 64]} />
          <meshStandardMaterial
            color="#A5B4FC"
            emissive="#818CF8"
            emissiveIntensity={0.35}
            metalness={0.82}
            roughness={0.24}
          />
        </mesh>

        {/* Orbiting Glass Satellites */}
        <group ref={satellitesRef}>
          {[
            [2.05, 0.25, 0.3],
            [-1.7, 0.95, 1.1],
            [0.6, -1.6, 1.5],
            [-1.2, -1.1, -1.4],
          ].map((pos, idx) => (
            <Float key={idx} speed={1.8} rotationIntensity={0.4} floatIntensity={0.4}>
              <mesh position={pos as [number, number, number]}>
                <sphereGeometry args={[0.095, 16, 16]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? '#38BDF8' : '#7AA9A3'}
                  emissive={idx % 2 === 0 ? '#38BDF8' : '#5B8F88'}
                  emissiveIntensity={0.9}
                  roughness={0.15}
                  metalness={0.6}
                />
              </mesh>
            </Float>
          ))}
        </group>

        {/* Neural Sparkles */}
        {!reducedMotion && (
          <Sparkles
            count={tier === 'low' ? 28 : 70}
            scale={4.8}
            size={2}
            speed={0.45}
            color="#38BDF8"
            opacity={0.7}
          />
        )}
      </group>
    </>
  );
}

export function HeroCoreScene({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  return (
    <SceneWrapper
      className="w-full h-full"
      cameraPosition={[0, 0, 6.2]}
      fov={45}
      ariaLabel="Actorly Systems 3D AI Intelligence Core"
    >
      <NeuralNetworkCore scrollProgressRef={scrollProgressRef} />
    </SceneWrapper>
  );
}
