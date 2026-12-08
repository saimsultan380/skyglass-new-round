import type { Metadata } from 'next';
import LegalPageLayout from '@/components/LegalPageLayout';

const CANONICAL_URL = 'https://skyglassiptv-app.com/privacy-policy/';

export const metadata: Metadata = {
  title: 'Privacy Policy | Sky Glass IPTV',
  description:
    'Learn how Sky Glass IPTV collects, uses, and safeguards account, payment, and support information.',
  alternates: {
    canonical: CANONICAL_URL,
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: 'Privacy Policy | Sky Glass IPTV',
    description:
      'Learn how Sky Glass IPTV collects, uses, and safeguards account, payment, and support information.',
    url: CANONICAL_URL,
    siteName: 'Sky Glass IPTV',
    type: 'website',
    locale: 'en_GB',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Privacy Policy | Sky Glass IPTV',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy | Sky Glass IPTV',
    description:
      'Learn how Sky Glass IPTV collects, uses, and safeguards account, payment, and support information.',
    images: ['/opengraph-image'],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      badge="PRIVACY & DATA PROTECTION"
      title="Privacy Policy"
      subtitle="How we handle personal details, subscription credentials, technical diagnostics, and customer support communications."
      lastUpdated="December 2026"
      icon="shield-bolt"
      tone="cobalt-violet"
      activeSlug="privacy-policy"
      sections={[
        {
          title: 'Information We Collect',
          content: (
            <>
              <p>
                When you request a Sky Glass IPTV subscription, a 24-hour trial, or reseller account assistance, we collect only the minimum details necessary to fulfil your request—typically your name or alias, email address, WhatsApp contact number (where chosen as your delivery channel), and selected plan duration.
              </p>
              <p>
                We do not store raw payment card numbers on our servers. All transactions are processed through secure third-party payment gateways.
              </p>
            </>
          ),
        },
        {
          title: 'How Your Information Is Used',
          content: (
            <>
              <p>We use the information you provide strictly to:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Deliver your IPTV subscription login credentials and setup instructions.</li>
                <li>Provide technical troubleshooting, installation guidance, and renewal reminders.</li>
                <li>Monitor active connection limits associated with your subscription package.</li>
                <li>Prevent unauthorized account sharing, fraud, or service abuse.</li>
              </ul>
            </>
          ),
        },
        {
          title: 'Cookies & Theme Preferences',
          content: (
            <p>
              Our website uses essential browser storage (such as <code className="font-mono text-xs text-text-primary">localStorage</code>) to remember your chosen Light or Dark display theme and ensure smooth navigation. We do not sell, rent, or trade visitor data to third-party advertising networks.
            </p>
          ),
        },
        {
          title: 'Data Retention & Security',
          content: (
            <p>
              Subscription records and support correspondence are retained only for the duration of your active service and a reasonable period thereafter to assist with renewals or billing enquiries. Access to customer records is restricted to authorized support personnel.
            </p>
          ),
        },
        {
          title: 'Your UK GDPR & Privacy Rights',
          content: (
            <p>
              You may request access to, correction of, or deletion of your personal contact details held by us at any time by reaching out through our Customer Support channels listed on the home page.
            </p>
          ),
        },
      ]}
    />
  );
}
