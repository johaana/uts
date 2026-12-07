import { MetadataRoute } from 'next';

/**
 * @fileOverview Production Robots.txt Configuration
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/admin',
        '/management',
        '/asego-sandbox',
        '/api/v1/intelligence/all'
      ],
    },
    sitemap: 'https://www.utsavs.com/sitemap.xml',
  };
}
