import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import FirestickBlogContent from '@/sections/FirestickBlogContent';
import { blogPosts, firestickFaqs } from '@/lib/blogData';

const post = blogPosts[2];
const CANONICAL_URL = `https://skyglassiptv-app.com${post.href}`;

export const metadata: Metadata = {
  title: post.seoTitle,
  description: post.metaDescription,
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: post.seoTitle,
    description: post.metaDescription,
    url: CANONICAL_URL,
    siteName: 'Sky Glass IPTV',
    type: 'article',
    locale: 'en_GB',
    publishedTime: post.publishedIso,
    images: [
      {
        url: post.image || '/opengraph-image',
        width: post.image ? post.imageWidth : 1200,
        height: post.image ? post.imageHeight : 630,
        alt: post.seoTitle,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: post.seoTitle,
    description: post.metaDescription,
    images: [post.image || '/opengraph-image'],
  },
};

export default function FirestickDownloaderBlogPage() {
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
            item: 'https://skyglassiptv-app.com/blog/',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.h1,
            item: CANONICAL_URL,
          },
        ],
      },
      {
        '@type': 'BlogPosting',
        '@id': `${CANONICAL_URL}#article`,
        headline: post.h1,
        description: post.metaDescription,
        url: CANONICAL_URL,
        datePublished: post.publishedIso,
        dateModified: post.publishedIso,
        inLanguage: 'en-GB',
        author: {
          '@type': 'Organization',
          name: 'Sky Glass IPTV',
          url: 'https://skyglassiptv-app.com/',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Sky Glass IPTV',
          url: 'https://skyglassiptv-app.com/',
        },
        mainEntityOfPage: CANONICAL_URL,
      },
      {
        '@type': 'FAQPage',
        mainEntity: firestickFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q.replace(/^\d+\.\s*/, ''),
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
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
        <FirestickBlogContent />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
