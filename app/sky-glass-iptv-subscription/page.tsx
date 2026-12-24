import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import SubscriptionPageContent from '@/sections/SubscriptionPageContent';
import { subscriptionFaqs } from '@/lib/subscriptionData';

const CANONICAL_URL = 'https://skyglassiptv-app.com/sky-glass-iptv-subscription/';
const PAGE_TITLE = 'Sky Glass IPTV Subscription: Buy UK IPTV';
const PAGE_DESCRIPTION =
  'Compare Sky Glass IPTV subscription prices for 1–3 screens in the UK. One-screen Standard costs £12 for one month or £45 upfront for 12 months.';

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

export default function SubscriptionPage() {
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
            name: 'Subscription',
            item: CANONICAL_URL,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: subscriptionFaqs.map((item) => ({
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
        <SubscriptionPageContent />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
