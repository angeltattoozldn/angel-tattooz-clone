import type { MetadataRoute } from 'next'
import { client } from '@/sanity/lib/client'
import { groq } from 'next-sanity'
import { servicesData } from '@/app/services/[slug]/page'
import { stylesData } from '@/app/styles/[slug]/page'
import { aftercareGuides } from '@/app/aftercare/[slug]/page'
import { getAllServiceAreaSlugs } from '@/config/service-areas.config'
import { LANDING_PAGES } from '@/config/landing-pages.config'
import { AREA_SERVICE_PAGES } from '@/config/area-service-pages.config'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let posts = [];
  try {
    posts = await client.fetch(
      groq`*[_type == "post" && !(_id in path("drafts.**"))]{ "slug": slug.current, publishedAt }`
    );
  } catch (err) {
    console.error("Failed to fetch Sanity blog posts for sitemap:", err);
  }

  const blogUrls = posts.map((post: any) => ({
    url: `https://www.angeltattooz.co.uk/blog/${post.slug}/`,
    lastModified: new Date(post.publishedAt || Date.now()),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const staticUrls = [
    '',
    '/about-us',
    '/bookings',
    '/contact-us',
    '/faq',
    '/gallery',
    '/services',
    '/services/first-tattoo-guide',
    '/services/cover-up-tattoos',
    '/blog',
    '/styles',
    '/aftercare',
    '/privacy-and-terms',
    '/privacy-policy',
    '/terms-of-service',
    '/payments',
    '/studio-team',
  ].map((route) => ({
    url: route === '' ? 'https://www.angeltattooz.co.uk/' : `https://www.angeltattooz.co.uk${route}/`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  const serviceUrls = Object.keys(servicesData).map(slug => ({
    url: `https://www.angeltattooz.co.uk/services/${slug}/`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const styleUrls = Object.keys(stylesData).map(slug => ({
    url: `https://www.angeltattooz.co.uk/styles/${slug}/`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const aftercareUrls = Object.keys(aftercareGuides).map(slug => ({
    url: `https://www.angeltattooz.co.uk/aftercare/${slug}/`,
    lastModified: new Date(),
    changeFrequency: 'yearly',
    priority: 0.7,
  }));

  const areaUrls = getAllServiceAreaSlugs().map(slug => ({
    url: `https://www.angeltattooz.co.uk/areas/${slug}/`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Style / service landing pages defined in config/landing-pages.config.ts (deduped against styleUrls/serviceUrls)
  const configLandingUrls = LANDING_PAGES.map(page => ({
    url: `https://www.angeltattooz.co.uk/${page.section}/${page.slug}/`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  // North London hub + area x service pages
  const areaHubUrls = [
    {
      url: 'https://www.angeltattooz.co.uk/areas/north-london/',
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    ...AREA_SERVICE_PAGES.map(page => ({
      url: `https://www.angeltattooz.co.uk/areas/${page.areaSlug}/${page.serviceSlug}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];

  // Dedicated SEO landing pages
  const landingPageUrls = [
    '/tattoo-artists-welwyn-garden-city',
    '/tattoo-studio-potters-bar-hatfield',
    '/best-first-tattoo-studio-london-southgate',
    '/best-tattoo-cover-up-studio-london',
  ].map(route => ({
    url: `https://www.angeltattooz.co.uk${route}/`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // Deduplicate URLs just in case (e.g. if servicesData contains cover-up-tattoos)
  const allUrlsMap = new Map<string, any>();
  for (const entry of [
    ...staticUrls,
    ...blogUrls,
    ...serviceUrls,
    ...styleUrls,
    ...aftercareUrls,
    ...areaUrls,
    ...configLandingUrls,
    ...areaHubUrls,
    ...landingPageUrls
  ]) {
    allUrlsMap.set(entry.url, entry);
  }

  return Array.from(allUrlsMap.values()) as MetadataRoute.Sitemap;
}
