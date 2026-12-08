import type { Metadata } from 'next';
import LegalPageLayout from '@/components/LegalPageLayout';

const CANONICAL_URL = 'https://skyglassiptv-app.com/terms-of-service/';

export const metadata: Metadata = {
  title: 'Terms of Service | Sky Glass IPTV',
  description:
    'Review the terms governing Sky Glass IPTV subscriptions, compatible player usage, connection limits, and reseller accounts.',
  alternates: {
    canonical: CANONICAL_URL,
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: 'Terms of Service | Sky Glass IPTV',
    description:
      'Review the terms governing Sky Glass IPTV subscriptions, compatible player usage, connection limits, and reseller accounts.',
    url: CANONICAL_URL,
    siteName: 'Sky Glass IPTV',
    type: 'website',
    locale: 'en_GB',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Terms of Service | Sky Glass IPTV',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service | Sky Glass IPTV',
    description:
      'Review the terms governing Sky Glass IPTV subscriptions, compatible player usage, connection limits, and reseller accounts.',
    images: ['/opengraph-image'],
  },
};

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout
      badge="SERVICE AGREEMENT"
      title="Terms of Service"
      subtitle="Please read these terms carefully before purchasing a Sky Glass IPTV subscription, requesting a trial, or using our reseller panel."
      lastUpdated="December 2026"
      icon="plans"
      tone="orchid-cobalt"
      activeSlug="terms-of-service"
      sections={[
        {
          title: 'Application vs. Subscription Access',
          content: (
            <>
              <p>
                An IPTV player application and an IPTV subscription are separate components. Installing a compatible IPTV player on your Smart TV, Firestick, Android, iOS, Windows, or macOS device provides only the viewing interface and does not include channels or media by itself.
              </p>
              <p>
                Access to subscription features requires valid, active login credentials issued upon order confirmation.
              </p>
            </>
          ),
        },
        {
          title: 'Device Compatibility & Internet Requirements',
          content: (
            <p>
              Streaming performance (including HD, Full HD, and 4K playback) depends on your broadband speed, network stability, device hardware, and compatible player version. Users are encouraged to verify device compatibility and test their setup with a 24-hour trial prior to choosing a long-term package.
            </p>
          ),
        },
        {
          title: 'Account Credentials & Connection Limits',
          content: (
            <>
              <p>
                Your login details are issued for personal household use according to the connection limit specified in your chosen plan. Publicly posting credentials, restreaming feeds, or exceeding simultaneous connection allowances may result in temporary suspension or termination of access.
              </p>
            </>
          ),
        },
        {
          title: 'Channel & Catalogue Availability',
          content: (
            <p>
              Live channel line-ups, Electronic Programme Guide (EPG) data, 7-day catch-up availability, and on-demand libraries are updated periodically and may change without prior notice due to upstream maintenance, regional routing, or technical updates.
            </p>
          ),
        },
        {
          title: 'Reseller Programme Conduct',
          content: (
            <p>
              Authorized resellers using the Sky Glass IPTV Reseller Panel are responsible for providing accurate product descriptions and first-line customer support to their own clients, and must not misrepresent independent IPTV services as official broadcaster products.
            </p>
          ),
        },
      ]}
    />
  );
}
