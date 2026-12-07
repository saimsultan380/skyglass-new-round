import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SmoothScroll from '@/components/SmoothScroll';
import { PricingTierProvider } from '@/components/TierToggle';
import { faqItems } from '@/lib/faqData';

import Hero from '@/sections/Hero';
import ValueProposition from '@/sections/ValueProposition';
import Pricing from '@/sections/Pricing';
import PriceComparison from '@/sections/PriceComparison';
import ValueExplainer from '@/sections/ValueExplainer';
import WhatIs from '@/sections/WhatIs';
import Features from '@/sections/Features';
import DeviceCompatibility from '@/sections/DeviceCompatibility';
import IPTVPlayers from '@/sections/IPTVPlayers';
import AndroidGuide from '@/sections/AndroidGuide';
import HowItWorks from '@/sections/HowItWorks';
import ResellerProgram from '@/sections/ResellerProgram';
import Troubleshooting from '@/sections/Troubleshooting';
import BenefitsGlance from '@/sections/BenefitsGlance';
import Testimonials from '@/sections/Testimonials';
import FAQ from '@/sections/FAQ';
import ContactSection from '@/sections/ContactSection';

const CANONICAL_URL = 'https://skyglassiptv-app.com/';

export const metadata: Metadata = {
  title: 'Sky Glass IPTV | Sky Glass App IPTV & Buy IPTV Subscription',
  description:
    'Buy Sky Glass IPTV! Download IPTV Skyglass app, compare UK IPTV subscription plans, check compatible devices and get simple Sky glass setup guide. Contact Us!',
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: 'Sky Glass IPTV | Sky Glass App IPTV & Buy IPTV Subscription',
    description:
      'Buy Sky Glass IPTV! Download IPTV Skyglass app, compare UK IPTV subscription plans, check compatible devices and get simple Sky glass setup guide. Contact Us!',
    url: CANONICAL_URL,
    siteName: 'Sky Glass IPTV',
    type: 'website',
    locale: 'en_GB',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Sky Glass IPTV | Sky Glass App IPTV & Buy IPTV Subscription',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sky Glass IPTV | Sky Glass App IPTV & Buy IPTV Subscription',
    description:
      'Buy Sky Glass IPTV! Download IPTV Skyglass app, compare UK IPTV subscription plans, check compatible devices and get simple Sky glass setup guide. Contact Us!',
    images: ['/opengraph-image'],
  },
};

export default function Home() {
  const homeStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://skyglassiptv-app.com/#organization',
        name: 'Sky Glass IPTV',
        url: 'https://skyglassiptv-app.com/',
        logo: {
          '@type': 'ImageObject',
          url: 'https://skyglassiptv-app.com/images/logo-light.png',
          width: 1267,
          height: 353,
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+44-7848-476242',
          contactType: 'customer support',
          availableLanguage: 'English',
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://skyglassiptv-app.com/#website',
        url: 'https://skyglassiptv-app.com/',
        name: 'Sky Glass IPTV',
        publisher: {
          '@id': 'https://skyglassiptv-app.com/#organization',
        },
        inLanguage: 'en-GB',
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />
      <Navbar />
      <main id="main-content">
        <Hero />
        <ValueProposition />
        <PricingTierProvider>
          <Pricing />
          <PriceComparison />
        </PricingTierProvider>
        <ValueExplainer />
        <WhatIs />
        <Features />
        <DeviceCompatibility />
        <IPTVPlayers />
        <AndroidGuide />
        <HowItWorks />
        <ResellerProgram />
        <Troubleshooting />
        <BenefitsGlance />
        <Testimonials index="12" surface="base" />
        <FAQ />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
