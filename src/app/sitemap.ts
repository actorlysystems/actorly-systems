import type { MetadataRoute } from 'next';
import { SOLUTION_DIVISIONS } from '@/data/solutions';
import { SERVICES_LIST } from '@/data/services';
import { CONCEPT_PROJECTS } from '@/data/work';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://actorlysystems.space';
  const staticRoutes = [
    '/',
    '/about/',
    '/solutions/',
    '/services/',
    '/ai-solutions/',
    '/work/',
    '/contact/',
    '/privacy-policy/',
    '/terms-and-conditions/',
  ];

  const divisionRoutes = SOLUTION_DIVISIONS.map((d) => `/solutions/${d.slug}/`);
  const serviceRoutes = SERVICES_LIST.map((s) => `/services/${s.slug}/`);
  const workRoutes = CONCEPT_PROJECTS.map((w) => `/work/${w.slug}/`);

  return [...staticRoutes, ...divisionRoutes, ...serviceRoutes, ...workRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));
}
