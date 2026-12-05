import { MetadataRoute } from 'next';

const DOMAIN = 'https://needradar.net';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${DOMAIN}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${DOMAIN}/pricing`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  ];
}
