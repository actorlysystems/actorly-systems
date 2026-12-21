'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SceneWrapper } from './SceneWrapper';
import { useAnimation, useTheme } from '@/components/animation';

export type TechModelId = 'ai' | 'web' | 'cloud' | 'automation' | 'mobile' | 'data';

export interface TechShowcaseItem {
  id: TechModelId;
  code: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  href: string;
  accent: string;
  cameraPos: [number, number, number];
}

export const TECH_SHOWCASE_ITEMS: TechShowcaseItem[] = [
  {
    id: 'ai',
    code: '01 / AI',
    title: 'AI Intelligence',
    tagline: 'Retrieval-grounded neural copilots & automation.',
    description:
      'Production-safe AI integrations connecting OpenAI and Anthropic APIs with your approved documentation, WhatsApp channels, and lead qualification queues.',
    highlights: ['RAG Knowledge Indexing', 'WhatsApp & Web Copilots', 'Human Escalation Guardrails'],
    href: '/solutions/ai-intelligent-solutions/',
    accent: '#38BDF8',
    cameraPos: [0, 0.2, 5.2],
  },
  {
    id: 'web',
    code: '02 / WEB',
    title: 'Web Development',
    tagline: 'Headless storefronts, web apps & design systems.',
    description:
      'High-craft Next.js applications, custom storefronts, and interactive product interfaces engineered for Core Web Vitals, accessibility, and SEO clarity.',
    highlights: ['Next.js & React Architecture', 'Headless E-commerce', 'Accessible Design Systems'],
    href: '/solutions/digital-experiences/',
    accent: '#5B8F88',
    cameraPos: [0.35, 0.15, 5.4],
  },
  {
    id: 'cloud',
    code: '03 / CLOUD',
    title: 'Cloud Computing',
    tagline: 'Resilient servers, DNS hygiene & API bridges.',
    description:
      'Right-sized cloud environments, zero-downtime deployment pipelines, authenticated business email, and fault-tolerant REST/GraphQL integrations.',
    highlights: ['Cloud Server Provisioning', 'SPF / DKIM / DMARC Email', 'Hardened API Gateways'],
    href: '/solutions/cloud-digital-infrastructure/',
    accent: '#7AA9A3',
    cameraPos: [-0.3, 0.25, 5.5],
  },
  {
    id: 'automation',
    code: '04 / AUTO',
    title: 'Automation',
    tagline: 'Eliminating manual handoffs across tools.',
    description:
      'Event-driven webhooks, CRM/ERP synchronization, automated GST invoicing, and custom internal portals built around your exact operations.',
    highlights: ['Webhook Pipelines & Queues', 'ERP & Accounting Sync', 'Custom Ops Dashboards'],
    href: '/solutions/business-systems-automation/',
    accent: '#818CF8',
    cameraPos: [0, 0.1, 5.3],
  },
  {
    id: 'mobile',
    code: '05 / MOBILE',
    title: 'Mobile Applications',
    tagline: 'Dependable iOS & Android companion software.',
    description:
      'Cross-platform mobile apps for customer booking, real-time status notifications, and field proof-of-delivery built for everyday hardware.',
    highlights: ['iOS & Android Apps', 'Offline Field Sync', 'Push & Booking Workflows'],
    href: '/solutions/mobile-applications/',
    accent: '#38BDF8',
    cameraPos: [0.4, 0.2, 5.1],
  },
  {
    id: 'data',
    code: '06 / DATA',
    title: 'Data Intelligence',
    tagline: 'Structured telemetry, analytics & SEO clarity.',
    description:
      'Clean operational dashboards, conversion attribution, and technical performance optimization turning raw operational signals into clear decisions.',
    highlights: ['Operational Dashboards', 'Core Web Vitals Tuning', 'Structured Attribution'],
    href: '/services/seo-optimization/',
    accent: '#7AA9A3',
    cameraPos: [-0.25, 0.35, 5.4],
  },
];

/* Model A: AI Neural Brain */
function AIModel() {
  const { reducedMotion } = useAnimation();
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const { pts, lineGeom } = useMemo(() => {
    const arr: THREE.Vector3[] = [];
    for (let i = 0; i < 20; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 20);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.05 + (i % 2) * 0.28;
      arr.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta) * 1.15,
          r * Math.sin(phi) * Math.sin(theta) * 0.9,
          r * Math.cos(phi)
        )
      );
    }
    const coords: number[] = [];
    for (let i = 0; i < arr.length; i++) {
      coords.push(0, 0, 0, arr[i].x, arr[i].y, arr[i].z);
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i].distanceTo(arr[j]) < 1.25) {
          coords.push(arr[i].x, arr[i].y, arr[i].z, arr[j].x, arr[j].y, arr[j].z);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
    return { pts: arr, lineGeom: g };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = t * 0.28;
    }
    if (coreRef.current && !reducedMotion) {
      coreRef.current.scale.setScalar(1 + Math.sin(t * 3) * 0.08);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.45, 2]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.6} />
      </mesh>
      <lineSegments geometry={lineGeom}>
        <lineBasicMaterial color="#7AA9A3" transparent opacity={0.45} />
      </lineSegments>
      {pts.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]}>
          <sphereGeometry args={[0.075, 12, 12]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#38BDF8' : '#818CF8'}
            emissive={i % 2 === 0 ? '#38BDF8' : '#818CF8'}
            emissiveIntensity={1.1}
          />
        </mesh>
      ))}
    </group>
  );
}

/* Model B: Floating 3D Browser Window & Code Panels */
function WebModel() {
  const { reducedMotion } = useAnimation();
  const groupRef = useRef<THREE.Group>(null);
  const floatPanelRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.28;
      groupRef.current.rotation.x = Math.cos(t * 0.4) * 0.08;
    }
    if (floatPanelRef.current && !reducedMotion) {
      floatPanelRef.current.position.y = 0.25 + Math.sin(t * 1.6) * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main Browser Frame */}
      <RoundedBox args={[2.8, 1.85, 0.1]} radius={0.1} smoothness={4}>
        <meshStandardMaterial
          color="#3A4C4F"
          emissive="#162426"
          emissiveIntensity={0.45}
          metalness={0.72}
          roughness={0.22}
        />
      </RoundedBox>
      {/* Glowing Perimeter Frame */}
      <mesh position={[0, 0, -0.01]}>
        <boxGeometry args={[2.88, 1.93, 0.04]} />
        <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.28} />
      </mesh>
      {/* Top Bar */}
      <mesh position={[0, 0.72, 0.065]}>
        <boxGeometry args={[2.6, 0.22, 0.02]} />
        <meshStandardMaterial color="#4D666A" emissive="#1E3033" emissiveIntensity={0.35} />
      </mesh>
      {[-1.08, -0.94, -0.8].map((x, idx) => (
        <mesh key={idx} position={[x, 0.72, 0.085]}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshStandardMaterial
            color={idx === 0 ? '#38BDF8' : idx === 1 ? '#5B8F88' : '#818CF8'}
            emissive={idx === 0 ? '#38BDF8' : '#5B8F88'}
            emissiveIntensity={0.9}
          />
        </mesh>
      ))}
      {/* Code / UI Lines */}
      {[0.32, 0.1, -0.12, -0.34, -0.56].map((y, idx) => (
        <mesh key={idx} position={[-0.45 + (idx % 2) * 0.12, y, 0.07]}>
          <boxGeometry args={[1.35 - (idx % 3) * 0.25, 0.09, 0.02]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#5B8F88' : '#38BDF8'}
            emissive={idx % 2 === 0 ? '#5B8F88' : '#38BDF8'}
            emissiveIntensity={0.65}
          />
        </mesh>
      ))}
      {/* Floating Side UI Panel */}
      <RoundedBox ref={floatPanelRef} args={[0.85, 1.05, 0.08]} radius={0.08} position={[0.92, 0.2, 0.28]}>
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#38BDF8"
          emissiveIntensity={0.35}
          transparent
          opacity={0.78}
        />
      </RoundedBox>
    </group>
  );
}

/* Model C: Cloud Computing Infrastructure */
function CloudModel() {
  const { reducedMotion } = useAnimation();
  const groupRef = useRef<THREE.Group>(null);
  const packetRef = useRef<THREE.Mesh>(null);

  const pillars: [number, number, number][] = [
    [-1.1, -0.55, 0.4],
    [1.1, -0.55, 0.4],
    [0, -0.55, -0.9],
  ];

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = t * 0.24;
    }
    if (packetRef.current && !reducedMotion) {
      const a = t * 2.2;
      packetRef.current.position.set(Math.cos(a) * 1.15, Math.sin(a * 2) * 0.35, Math.sin(a) * 0.9);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Cloud Cluster */}
      <Float speed={1.6} floatIntensity={0.25}>
        {[
          [0, 0.65, 0, 0.52],
          [-0.48, 0.48, 0.1, 0.38],
          [0.48, 0.48, -0.1, 0.38],
          [0.15, 0.52, 0.36, 0.32],
        ].map(([x, y, z, r], idx) => (
          <mesh key={idx} position={[x, y, z]}>
            <sphereGeometry args={[r, 24, 24]} />
            <meshStandardMaterial
              color="#7AA9A3"
              emissive="#38BDF8"
              emissiveIntensity={0.35}
              roughness={0.2}
              metalness={0.4}
            />
          </mesh>
        ))}
      </Float>

      {/* Server Nodes */}
      {pillars.map((pos, idx) => (
        <group key={idx} position={pos}>
          <RoundedBox args={[0.52, 0.9, 0.52]} radius={0.06}>
            <meshStandardMaterial
              color="#3E5456"
              emissive="#152628"
              emissiveIntensity={0.45}
              metalness={0.75}
              roughness={0.22}
            />
          </RoundedBox>
          <mesh position={[0, 0.22, 0.27]}>
            <boxGeometry args={[0.3, 0.05, 0.02]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.4} />
          </mesh>
          <mesh position={[0, 0.02, 0.27]}>
            <boxGeometry args={[0.3, 0.05, 0.02]} />
            <meshStandardMaterial color="#7AA9A3" emissive="#5B8F88" emissiveIntensity={1.1} />
          </mesh>
        </group>
      ))}

      {/* Orbiting Data Packet */}
      <mesh ref={packetRef}>
        <sphereGeometry args={[0.09, 14, 14]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
}

/* Model D: Automation Interconnected Gears */
function GearWheel({
  radius,
  teeth,
  color,
  position,
  speed,
}: {
  radius: number;
  teeth: number;
  color: string;
  position: [number, number, number];
  speed: number;
}) {
  const { reducedMotion } = useAnimation();
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current && !reducedMotion) {
      ref.current.rotation.z = state.clock.getElapsedTime() * speed;
    }
  });

  return (
    <group ref={ref} position={position}>
      <mesh>
        <torusGeometry args={[radius, 0.11, 14, 48]} />
        <meshStandardMaterial color={color} metalness={0.85} roughness={0.22} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[radius * 0.34, radius * 0.34, 0.18, 24]} />
        <meshStandardMaterial color="#38BDF8" emissive="#5B8F88" emissiveIntensity={0.6} metalness={0.7} />
      </mesh>
      {Array.from({ length: teeth }).map((_, i) => {
        const angle = (i / teeth) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * (radius + 0.14), Math.sin(angle) * (radius + 0.14), 0]}
            rotation={[0, 0, angle]}
          >
            <boxGeometry args={[0.18, 0.12, 0.16]} />
            <meshStandardMaterial color={color} metalness={0.85} roughness={0.22} />
          </mesh>
        );
      })}
    </group>
  );
}

function AutomationModel() {
  const { reducedMotion } = useAnimation();
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.45) * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      <GearWheel radius={0.78} teeth={10} color="#7AA9A3" position={[-0.68, 0.22, 0]} speed={0.55} />
      <GearWheel radius={0.54} teeth={8} color="#818CF8" position={[0.72, -0.32, 0.15]} speed={-0.8} />
      <GearWheel radius={0.42} teeth={6} color="#94A3B8" position={[0.45, 0.85, -0.15]} speed={0.95} />
    </group>
  );
}

/* Model E: Floating Smartphone & UI Components */
function MobileModel() {
  const { reducedMotion } = useAnimation();
  const groupRef = useRef<THREE.Group>(null);
  const chipRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = Math.sin(t * 0.65) * 0.42;
      groupRef.current.rotation.z = Math.cos(t * 0.4) * 0.06;
    }
    if (chipRef.current && !reducedMotion) {
      chipRef.current.position.y = -0.2 + Math.sin(t * 1.9) * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Titanium Chassis */}
      <RoundedBox args={[1.24, 2.4, 0.14]} radius={0.14} smoothness={4}>
        <meshStandardMaterial
          color="#5A7276"
          emissive="#1C2C2F"
          emissiveIntensity={0.45}
          metalness={0.82}
          roughness={0.18}
        />
      </RoundedBox>
      {/* Screen */}
      <RoundedBox args={[1.08, 2.2, 0.03]} radius={0.1} position={[0, 0, 0.07]}>
        <meshStandardMaterial
          color="#13262E"
          emissive="#1A3A44"
          emissiveIntensity={0.85}
          roughness={0.2}
        />
      </RoundedBox>
      {/* UI Blocks */}
      <RoundedBox args={[0.84, 0.42, 0.02]} radius={0.05} position={[0, 0.56, 0.095]}>
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.95} />
      </RoundedBox>
      <RoundedBox args={[0.84, 0.36, 0.02]} radius={0.05} position={[0, 0.05, 0.095]}>
        <meshStandardMaterial color="#7AA9A3" emissive="#5B8F88" emissiveIntensity={0.8} />
      </RoundedBox>
      <RoundedBox args={[0.84, 0.36, 0.02]} radius={0.05} position={[0, -0.45, 0.095]}>
        <meshStandardMaterial color="#A5B4FC" emissive="#818CF8" emissiveIntensity={0.8} />
      </RoundedBox>
      {/* Floating Card */}
      <RoundedBox ref={chipRef} args={[0.72, 0.44, 0.05]} radius={0.06} position={[0.88, -0.2, 0.35]}>
        <meshStandardMaterial color="#7AA9A3" emissive="#38BDF8" emissiveIntensity={0.7} />
      </RoundedBox>
    </group>
  );
}

/* Model F: Data Intelligence Bars & Rings */
function DataModel() {
  const { reducedMotion } = useAnimation();
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const bars = [0.65, 1.15, 0.9, 1.55, 1.25, 1.75, 1.05];

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = t * 0.25;
    }
    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z = -t * 0.4;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.75, 0]}>
        <torusGeometry args={[1.55, 0.03, 12, 72]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.8} />
      </mesh>
      {bars.map((h, idx) => {
        const angle = (idx / bars.length) * Math.PI * 2;
        const r = 0.92;
        return (
          <mesh
            key={idx}
            position={[Math.cos(angle) * r, -0.75 + h / 2, Math.sin(angle) * r]}
          >
            <boxGeometry args={[0.24, h, 0.24]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#38BDF8' : '#7AA9A3'}
              emissive={idx % 2 === 0 ? '#38BDF8' : '#5B8F88'}
              emissiveIntensity={0.65}
              metalness={0.5}
              roughness={0.25}
            />
          </mesh>
        );
      })}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 1.7, 20]} />
        <meshStandardMaterial color="#818CF8" emissive="#818CF8" emissiveIntensity={0.9} />
      </mesh>
    </group>
  );
}

function ShowcaseStage({ activeItem }: { activeItem: TechShowcaseItem }) {
  const { reducedMotion, tier } = useAnimation();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const wrapperRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const [cx, cy, cz] = activeItem.cameraPos;
    const px = reducedMotion ? 0 : state.pointer.x * 0.35;
    const py = reducedMotion ? 0 : state.pointer.y * 0.25;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, cx + px, 0.06);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, cy + py, 0.06);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, cz, 0.06);
    state.camera.lookAt(0, 0, 0);

    if (wrapperRef.current && !reducedMotion) {
      wrapperRef.current.rotation.x = THREE.MathUtils.lerp(
        wrapperRef.current.rotation.x,
        -state.pointer.y * 0.16,
        0.06
      );
    }
  });

  return (
    <>
      <ambientLight intensity={isDark ? 0.95 : 1.05} />
      <hemisphereLight args={['#BAE6FD', '#1E293B', isDark ? 0.85 : 0.7]} />
      <directionalLight position={[5, 6, 5]} intensity={1.8} color="#E0F2FE" />
      <pointLight position={[4, 4, 4]} intensity={2.8} color={activeItem.accent} />
      <pointLight position={[-4, -3, 3]} intensity={2.0} color="#818CF8" />

      <gridHelper
        args={[16, 24, activeItem.accent, isDark ? '#243235' : '#CBD8D6']}
        position={[0, -2.0, 0]}
      />

      <group ref={wrapperRef}>
        {activeItem.id === 'ai' && <AIModel />}
        {activeItem.id === 'web' && <WebModel />}
        {activeItem.id === 'cloud' && <CloudModel />}
        {activeItem.id === 'automation' && <AutomationModel />}
        {activeItem.id === 'mobile' && <MobileModel />}
        {activeItem.id === 'data' && <DataModel />}
      </group>

      {!reducedMotion && (
        <Sparkles
          count={tier === 'low' ? 18 : 48}
          scale={5}
          size={2}
          speed={0.4}
          color={activeItem.accent}
        />
      )}
    </>
  );
}

export function TechShowcase3D({
  activeId,
  onCycle,
}: {
  activeId: TechModelId;
  onCycle?: () => void;
}) {
  const activeItem =
    TECH_SHOWCASE_ITEMS.find((item) => item.id === activeId) ?? TECH_SHOWCASE_ITEMS[0];

  return (
    <div
      onClick={onCycle}
      data-cursor="explore"
      className="w-full h-full cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label={`Interactive 3D model for ${activeItem.title}. Click to switch technology model.`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onCycle?.();
        }
      }}
    >
      <SceneWrapper
        className="w-full h-full min-h-[380px] lg:min-h-[500px]"
        cameraPosition={[0, 0.2, 5.2]}
        fov={44}
        ariaLabel={`${activeItem.title} interactive 3D showcase`}
      >
        <ShowcaseStage activeItem={activeItem} />
      </SceneWrapper>
    </div>
  );
}
