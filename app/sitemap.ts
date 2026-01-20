import { MetadataRoute } from 'next';
import { properties } from './data/properties';

// ISR: Revalidate sitemap every 3600 seconds (1 hour)
export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  // Safe: NEXT_PUBLIC_SITE_URL is intentionally public for SEO
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yoursite.com';

  // Homepage
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
  ];

  // Property detail pages (exclude admin routes)
  const propertyPages = properties
    .filter((property) => property.status !== 'Draft' && property.status !== 'Archived')
    .map((property) => ({
      url: `${baseUrl}/property/${property.id}`,
      lastModified: property.statusChangedAt ? new Date(property.statusChangedAt) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }));

  return [...routes, ...propertyPages];
}
