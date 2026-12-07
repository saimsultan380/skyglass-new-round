import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import InstallationGuideContent from '@/sections/InstallationGuideContent';
import { deviceGuides, installationFaqs } from '@/lib/installationGuideData';

const CANONICAL_URL = 'https://skyglassiptv-app.com/installation-guide/';

export const metadata: Metadata = {
  title: 'Sky Glass IPTV Installation & Setup: Sky Glass App Download',
  description:
    'Follow Sky Glass IPTV setup steps. Find the Sky Glass IPTV download, Sky Glass app download, and installation help for Firestick, Smart TVs, Android & more',
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: 'Sky Glass IPTV Installation & Setup: Sky Glass App Download',
    description:
      'Follow Sky Glass IPTV setup steps. Find the Sky Glass IPTV download, Sky Glass app download, and installation help for Firestick, Smart TVs, Android & more',
    url: CANONICAL_URL,
    siteName: 'Sky Glass IPTV',
    type: 'article',
    locale: 'en_GB',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Sky Glass IPTV Installation & Setup: Sky Glass App Download',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sky Glass IPTV Installation & Setup: Sky Glass App Download',
    description:
      'Follow Sky Glass IPTV setup steps. Find the Sky Glass IPTV download, Sky Glass app download, and installation help for Firestick, Smart TVs, Android & more',
    images: ['/opengraph-image'],
  },
};

export default function InstallationGuidePage() {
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
            name: 'Installation Guide',
            item: CANONICAL_URL,
          },
        ],
      },
      ...deviceGuides.map((guide) => ({
        '@type': 'HowTo',
        name: guide.heading,
        description: guide.intro,
        step: guide.steps.map((s, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: s.lead ? s.lead.replace(/:$/, '') : `Step ${idx + 1}`,
          text: s.lead ? `${s.lead} ${s.text}` : s.text,
        })),
      })),
      {
        '@type': 'FAQPage',
        mainEntity: installationFaqs.map((item) => ({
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
        <InstallationGuideContent />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
