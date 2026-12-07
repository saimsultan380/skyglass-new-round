import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import ResellerPageContent from '@/sections/ResellerPageContent';
import { resellerFaqs } from '@/lib/resellerData';

const CANONICAL_URL = 'https://skyglassiptv-app.com/reseller/';

export const metadata: Metadata = {
  title: 'Become Sky Glass IPTV Reseller UK | Buy IPTV Reseller Plans',
  description:
    'Explore Sky Glass IPTV reseller options in the UK. Use our private panel to manage customer accounts, track renewals and choose credit plans from 120 credits',
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: 'Become Sky Glass IPTV Reseller UK | Buy IPTV Reseller Plans',
    description:
      'Explore Sky Glass IPTV reseller options in the UK. Use our private panel to manage customer accounts, track renewals and choose credit plans from 120 credits',
    url: CANONICAL_URL,
    siteName: 'Sky Glass IPTV',
    type: 'website',
    locale: 'en_GB',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Become Sky Glass IPTV Reseller UK | Buy IPTV Reseller Plans',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Become Sky Glass IPTV Reseller UK | Buy IPTV Reseller Plans',
    description:
      'Explore Sky Glass IPTV reseller options in the UK. Use our private panel to manage customer accounts, track renewals and choose credit plans from 120 credits',
    images: ['/opengraph-image'],
  },
};

export default function ResellerPage() {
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
            name: 'Reseller',
            item: CANONICAL_URL,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: resellerFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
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
        <ResellerPageContent />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
