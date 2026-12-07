import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import SubscriptionPageContent from '@/sections/SubscriptionPageContent';
import { subscriptionFaqs } from '@/lib/subscriptionData';

const CANONICAL_URL = 'https://skyglassiptv-app.com/sky-glass-iptv-subscription/';
const PAGE_TITLE = 'Sky Glass IPTV Subscription: Buy UK IPTV Subscription 75% Off';
const PAGE_DESCRIPTION =
  'Buy a Sky Glass IPTV subscription in the UK. Get £3.54/month (15% off) on a 12-month IPTV plan. Compare plans, device options & prices. Avail Sky Glass IPTV free trial';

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
