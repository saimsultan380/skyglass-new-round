import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import ContactPageContent from '@/sections/ContactPageContent';
import { contactFaqs } from '@/lib/contactData';

const CANONICAL_URL = 'https://skyglassiptv-app.com/contact/';

export const metadata: Metadata = {
  title: 'Contact Sky Glass IPTV UK Support For Trial, Setup & Help',
  description:
    'Contact Sky Glass IPTV in UK for subscription, Skyglass app downloads, installation, reseller enquiries & a free trial. Get support with setup and playback',
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: 'Contact Sky Glass IPTV UK Support For Trial, Setup & Help',
    description:
      'Contact Sky Glass IPTV in UK for subscription, Skyglass app downloads, installation, reseller enquiries & a free trial. Get support with setup and playback',
    url: CANONICAL_URL,
    siteName: 'Sky Glass IPTV',
    type: 'website',
    locale: 'en_GB',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Contact Sky Glass IPTV UK Support For Trial, Setup & Help',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Sky Glass IPTV UK Support For Trial, Setup & Help',
    description:
      'Contact Sky Glass IPTV in UK for subscription, Skyglass app downloads, installation, reseller enquiries & a free trial. Get support with setup and playback',
    images: ['/opengraph-image'],
  },
};

export default function ContactPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${CANONICAL_URL}#contactpage`,
        url: CANONICAL_URL,
        name: 'Contact Sky Glass IPTV UK Support For Trial, Setup & Help',
        inLanguage: 'en-GB',
      },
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
            name: 'Contact',
            item: CANONICAL_URL,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: contactFaqs.map((item) => ({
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
        <ContactPageContent />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
