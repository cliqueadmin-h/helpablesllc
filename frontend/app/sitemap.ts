import { teammates } from '@/lib/teammates';
import { MetadataRoute } from 'next';
import { getEntries } from '@/lib/cms';

const BASE_URL = 'https://helpables.io';

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    ...teammates.map(({ id }) => ({ url: `${BASE_URL}/solutions/${id}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    {
      url: BASE_URL,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/work/autocare`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/services`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/privacy`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  try {
    const [services, posts] = await Promise.all([
      getEntries('services', { pagination: { pageSize: 100 } }),
      getEntries('blogs', { pagination: { pageSize: 100 } }),
    ]);

    const serviceRoutes: MetadataRoute.Sitemap = (services ?? [])
      .filter((s: any) => s?.attributes?.slug)
      .map((service: any) => ({
        url: `${BASE_URL}/services/${service.attributes.slug}`,
        lastModified: new Date(service.attributes.updatedAt),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      }));

    const blogRoutes: MetadataRoute.Sitemap = (posts ?? [])
      .filter((p: any) => p?.attributes?.slug)
      .map((post: any) => ({
        url: `${BASE_URL}/blog/${post.attributes.slug}`,
        lastModified: new Date(post.attributes.updatedAt),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      }));

    return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
  } catch {
    return staticRoutes;
  }
}
