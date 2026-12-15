import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import BlogHubContent from '@/sections/BlogHubContent';
import { blogPosts } from '@/lib/blogData';

const CANONICAL_URL = 'https://skyglassiptv-app.com/blog/';
const PAGE_TITLE = 'Sky Glass IPTV Blog: UK Setup & Streaming Troubleshooting Guides';
const PAGE_DESCRIPTION =
  'Read Sky Glass IPTV setup tutorials and streaming guides for UK viewers. Learn how to install IPTV on iPhone, fix buffering on Firestick, and optimise playback.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: CANONICAL_URL,
    siteName: 'Sky Glass IPTV',
    type: 'website',
    locale: 'en_GB',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: PAGE_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ['/opengraph-image'],
  },
};

export default function BlogPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://skyglassiptv-app.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: CANONICAL_URL,
          },
        ],
      },
      {
        '@type': 'Blog',
        '@id': `${CANONICAL_URL}#blog`,
        url: CANONICAL_URL,
        name: 'Sky Glass IPTV Blog & Guides',
        description: PAGE_DESCRIPTION,
        inLanguage: 'en-GB',
        blogPost: blogPosts.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.h1,
          description: post.metaDescription,
          image: post.image ? `https://skyglassiptv-app.com${post.image}` : 'https://skyglassiptv-app.com/opengraph-image',
          url: `https://skyglassiptv-app.com${post.href}`,
          datePublished: post.publishedIso,
        })),
      },
    ],
  };

  return (
    <SmoothScroll>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <main id="main-content">
        <BlogHubContent />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
