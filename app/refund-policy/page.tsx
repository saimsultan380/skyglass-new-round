import type { Metadata } from 'next';
import LegalPageLayout from '@/components/LegalPageLayout';

const CANONICAL_URL = 'https://skyglassiptv-app.com/refund-policy/';

export const metadata: Metadata = {
  title: 'Refund Policy | Sky Glass IPTV',
  description:
    'Understand our 24-hour trial recommendation, refund eligibility, technical troubleshooting process, and billing resolution steps.',
  alternates: {
    canonical: CANONICAL_URL,
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: 'Refund Policy | Sky Glass IPTV',
    description:
      'Understand our 24-hour trial recommendation, refund eligibility, technical troubleshooting process, and billing resolution steps.',
    url: CANONICAL_URL,
    siteName: 'Sky Glass IPTV',
    type: 'website',
    locale: 'en_GB',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Refund Policy | Sky Glass IPTV',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Refund Policy | Sky Glass IPTV',
    description:
      'Understand our 24-hour trial recommendation, refund eligibility, technical troubleshooting process, and billing resolution steps.',
    images: ['/opengraph-image'],
  },
};

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      badge="BILLING & REFUNDS"
      title="Refund Policy"
      subtitle="Clear, fair guidelines on 24-hour trials, activation timelines, technical support resolution, and refund eligibility."
      lastUpdated="December 2026"
      icon="payment"
      tone="amber-rose"
      activeSlug="refund-policy"
      sections={[
        {
          title: 'Test First With Our 24-Hour Trial',
          content: (
            <p>
              Because IPTV performance varies across internet providers, Wi-Fi environments, television operating systems, and third-party IPTV players, we strongly encourage new users to request a 24-hour trial or start with the 1-Month (£12) plan before committing to 3, 6, or 12-month packages.
            </p>
          ),
        },
        {
          title: 'When You Are Eligible for a Refund',
          content: (
            <>
              <p>You may request a full or pro-rated refund within 7 days of purchase if:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Your login credentials were not delivered within 24 hours of confirmed payment.</li>
                <li>A verified server-side fault prevents your account from functioning and our support team cannot resolve the issue within 48 hours of your ticket.</li>
                <li>A duplicate payment was accidentally charged for the same subscription order.</li>
              </ul>
            </>
          ),
        },
        {
          title: 'Situations Not Covered After Activation',
          content: (
            <>
              <p>Once login credentials have been delivered and activated, refunds generally cannot be issued for:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Local ISP throttling, unstable Wi-Fi, or insufficient broadband bandwidth on the user&apos;s network.</li>
                <li>Incompatibility with unsupported hardware (such as restricted app stores) where alternative players were not checked prior to ordering.</li>
                <li>Account suspension resulting from credential sharing or exceeding simultaneous connection limits.</li>
                <li>Used reseller panel credits once allocated to end-customer accounts.</li>
              </ul>
            </>
          ),
        },
        {
          title: 'How to Request Assistance or a Refund',
          content: (
            <p>
              Contact our 24/7 support team via WhatsApp or email with your order reference, device model, and a brief description of the issue. Our technicians will first attempt quick troubleshooting, and if eligible under the criteria above, process your refund back to the original payment method within 5–7 business days.
            </p>
          ),
        },
      ]}
    />
  );
}
