import type { MetadataRoute } from 'next';
import { allProjects } from '@/data/projects';
import { profile, siteUrl } from '@/data/profile';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl();
  if (!origin) return [];
  return ['/', ...allProjects.map(({ slug }) => `/projects/${slug}`), ...(profile.resume ? ['/resume'] : [])]
    .map((path) => ({ url: new URL(path, origin).toString() }));
}
