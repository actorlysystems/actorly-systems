'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SceneWrapper } from './SceneWrapper';
import { useAnimation } from '@/components/animation/AnimationProvider';

function NeuralKnowledgeNetwork() {
  const { reducedMotion, tier } = useAnimation();
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const { nodes, linesGeom } = useMemo(() => {
    const count = tier === 'low' ? 14 : 22;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.2 + (i % 3) * 0.25;
      pts.push(
        new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi)
        )
      );
    }

    const lineCoords: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      lineCoords.push(0, 0, 0, pts[i].x, pts[i].y, pts[i].z);
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.45) {
          lineCoords.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    return { nodes: pts, linesGeom: geom };
  }, [tier]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        (reducedMotion ? 0 : t * 0.16) + state.pointer.x * 0.3,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.22,
        0.05
      );
    }
    if (coreRef.current && !reducedMotion) {
      const s = 1 + Math.sin(t * 2.5) * 0.08;
      coreRef.current.scale.setScalar(s);
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[3, 3, 3]} intensity={2.5} color="#38BDF8" />
      <pointLight position={[-3, -2, 2]} intensity={1.8} color="#818CF8" />

      <group ref={groupRef}>
        <mesh ref={coreRef}>
          <sphereGeometry args={[0.42, 24, 24]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#5B8F88"
            emissiveIntensity={1.6}
            roughness={0.2}
          />
        </mesh>

        <lineSegments geometry={linesGeom}>
          <lineBasicMaterial color="#7AA9A3" transparent opacity={0.35} />
        </lineSegments>

        {nodes.map((pt, idx) => (
          <mesh key={idx} position={[pt.x, pt.y, pt.z]}>
            <sphereGeometry args={[idx % 4 === 0 ? 0.085 : 0.055, 12, 12]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#38BDF8' : '#818CF8'}
              emissive={idx % 2 === 0 ? '#38BDF8' : '#5B8F88'}
              emissiveIntensity={1.1}
            />
          </mesh>
        ))}

        {!reducedMotion && (
          <Sparkles
            count={tier === 'low' ? 20 : 50}
            scale={3.8}
            size={2.2}
            speed={0.5}
            color="#38BDF8"
          />
        )}
      </group>
    </>
  );
}

export function LivingAICore3D({ className = '' }: { className?: string }) {
  return (
    <SceneWrapper
      className={`w-full h-full ${className}`}
      cameraPosition={[0, 0, 4.5]}
      fov={44}
      ariaLabel="Living AI neural knowledge network 3D visualization"
    >
      <NeuralKnowledgeNetwork />
    </SceneWrapper>
  );
}
