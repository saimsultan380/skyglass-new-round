import type { Metadata } from 'next';
import LegalPageLayout from '@/components/LegalPageLayout';

const CANONICAL_URL = 'https://skyglassiptv-app.com/disclaimer/';

export const metadata: Metadata = {
  title: 'Affiliation & Legal Disclaimer | Sky Glass IPTV',
  description:
    'Important brand non-affiliation notice, trademark statement, and independent IPTV application & guide disclaimer.',
  alternates: {
    canonical: CANONICAL_URL,
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: 'Affiliation & Legal Disclaimer | Sky Glass IPTV',
    description:
      'Important brand non-affiliation notice, trademark statement, and independent IPTV application & guide disclaimer.',
    url: CANONICAL_URL,
    siteName: 'Sky Glass IPTV',
    type: 'website',
    locale: 'en_GB',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Affiliation & Legal Disclaimer | Sky Glass IPTV',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Affiliation & Legal Disclaimer | Sky Glass IPTV',
    description:
      'Important brand non-affiliation notice, trademark statement, and independent IPTV application & guide disclaimer.',
    images: ['/opengraph-image'],
  },
};

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      badge="BRAND & LEGAL NOTICE"
      title="Affiliation & Legal Disclaimer"
      subtitle="Transparency statement regarding trademarks, independent operation, third-party IPTV players, and verified downloads."
      lastUpdated="December 2026"
      icon="tv-4k"
      tone="sky-spectrum"
      activeSlug="disclaimer"
      sections={[
        {
          title: 'Non-Affiliation Statement',
          content: (
            <>
              <p>
                The name &ldquo;Sky Glass&rdquo; is associated with Sky UK Limited and Comcast Corporation&apos;s television hardware and broadcasting products. This website is an independently operated IPTV setup resource and subscription service portal and is <strong>not affiliated with, endorsed by, sponsored by, or an official product of Sky UK Limited</strong> or any of its subsidiaries.
              </p>
              <p>
                All third-party product names, device brands (including Amazon Fire TV, Android, Apple TV, Samsung, LG, Roku, MAG, Formuler, and Enigma2), and player names (such as TiviMate, IPTV Smarters, and IBO Player) remain the property of their respective owners and are referenced strictly to describe hardware and software compatibility.
              </p>
            </>
          ),
        },
        {
          title: 'Third-Party IPTV Player Applications',
          content: (
            <p>
              We do not own or develop third-party media players listed in our compatibility guides. Availability, pricing, and features of applications in the Amazon Appstore, Google Play Store, Apple App Store, Samsung Tizen Store, LG Content Store, or Roku Channel Store are controlled solely by their respective developers.
            </p>
          ),
        },
        {
          title: 'Safe Installation & Verified Sources',
          content: (
            <p>
              When installing APK files on Android or Fire TV devices, users should always verify device compatibility, check installation permissions, and download only from sources confirmed by their authorized provider. Never install unverified files from unfamiliar websites.
            </p>
          ),
        },
        {
          title: 'User Responsibility',
          content: (
            <p>
              Users are responsible for ensuring that their use of internet streaming applications and subscription credentials complies with applicable laws and broadband terms in their jurisdiction.
            </p>
          ),
        },
      ]}
    />
  );
}
