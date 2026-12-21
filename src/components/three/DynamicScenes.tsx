'use client';

import dynamic from 'next/dynamic';

function SceneLoadingFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-transparent">
      <div className="w-24 h-24 rounded-full border border-teal-light/25 animate-pulse bg-teal/5" />
    </div>
  );
}

export const DynamicHeroCoreScene = dynamic(
  () => import('./HeroCoreScene').then((mod) => mod.HeroCoreScene),
  { ssr: false, loading: () => <SceneLoadingFallback /> }
);

export const DynamicAboutStructure3D = dynamic(
  () => import('./AboutStructure3D').then((mod) => mod.AboutStructure3D),
  { ssr: false, loading: () => <SceneLoadingFallback /> }
);

export const DynamicTechShowcase3D = dynamic(
  () => import('./TechShowcase3D').then((mod) => mod.TechShowcase3D),
  { ssr: false, loading: () => <SceneLoadingFallback /> }
);

export const DynamicLivingAICore3D = dynamic(
  () => import('./LivingAICore3D').then((mod) => mod.LivingAICore3D),
  { ssr: false, loading: () => <SceneLoadingFallback /> }
);

export const DynamicContactSphere3D = dynamic(
  () => import('./ContactSphere3D').then((mod) => mod.ContactSphere3D),
  { ssr: false, loading: () => <SceneLoadingFallback /> }
);
