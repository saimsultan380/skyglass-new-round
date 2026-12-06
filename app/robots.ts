import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const isStaging =
    process.env.VERCEL_ENV === 'preview' ||
    process.env.NEXT_PUBLIC_IS_STAGING === 'true';

  if (isStaging) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://skyglassiptv-app.com/sitemap.xml',
  };
}
