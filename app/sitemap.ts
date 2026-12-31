import type {MetadataRoute} from 'next';
import { fallbackProjects, programStories } from '@/lib/content';

export const dynamic = 'force-static';

const base = 'https://prernafoundation.org';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/', '/about-us/', '/projects/', '/impact/', '/programs/', '/gallery/',
    '/contact/', '/donate-now/', '/credits/', '/education/', '/environment/',
    '/health/', '/natural-farming/', '/skill-development/',
    '/water-conservation/', '/women-empowerment/',
    ...fallbackProjects.map((project) => `/${project.slug}/`),
    ...programStories.map((program) => `/programs/${program.slug}/`),
  ];

  return paths.map((path) => ({ url: `${base}${path}` }));
}
