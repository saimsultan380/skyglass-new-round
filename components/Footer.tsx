import Image from 'next/image';
import Link from 'next/link';
import Button from './Button';
import RealisticIcon from './RealisticIcon';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';

const planLinks = [
  { label: 'View IPTV Subscription Plans', href: '/sky-glass-iptv-subscription/' },
  { label: 'Compare Subscription Prices', href: '/#compare' },
  { label: 'Get a 24-hour Free Trial', href: '/#trial' },
  { label: 'How It Works (4 Steps)', href: '/#guide' },
  { label: 'Reseller Panel Programme', href: '/reseller/' },
  { label: 'IPTV Blog & Guides', href: '/blog/' },
];

const deviceLinks = [
  { label: 'Installation Guide', href: '/installation-guide/' },
  { label: 'Firestick Code (9557305)', href: '/sky-glass-iptv-downloader-code-for-firestick/' },
  { label: 'Sky Glass App for Android', href: '/sky-glass-iptv-app-for-android/' },
  { label: 'Install IPTV on iPhone', href: '/skyglass-iptv-on-iphone/' },
  { label: 'Fix IPTV Buffering Guide', href: '/sky-glass-iptv-keeps-buffering/' },
  { label: 'Supported Devices', href: '/#devices' },
  { label: 'Contact Support', href: '/contact/' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms of Service', href: '/terms-of-service/' },
  { label: 'Refund Policy', href: '/refund-policy/' },
  { label: 'Affiliation Disclaimer', href: '/disclaimer/' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-bg-base pt-8 sm:pt-12 pb-8 sm:pb-12 border-t border-border">
      <div className="site-container">
        {/* Elevated Rounded Footer Shell */}
        <div className="rounded-[36px] border border-border bg-bg-base p-6 sm:p-10 lg:p-12 shadow-soft">
          {/* Top Brand & Feature Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-9 mb-10 border-b border-border">
            <div className="space-y-3">
              <Link href="/" className="inline-flex items-center">
                <Image
                  src="/images/logo-light.png"
                  alt="Sky Glass IPTV"
                  width={162}
                  height={44}
                  className="brand-logo-light h-8 sm:h-9 w-auto object-contain"
                />
                <Image
                  src="/images/logo-dark.png"
                  alt="Sky Glass IPTV"
                  width={162}
                  height={44}
                  className="brand-logo-dark h-8 sm:h-9 w-auto object-contain"
                />
              </Link>
              <p className="text-sm sm:text-[15px] text-text-secondary max-w-lg leading-relaxed">
                Sky Glass IPTV | Sky Glass App IPTV &amp; Buy IPTV Subscription — UK streaming plans, compatible player guides, and multi-device setup support.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full bg-bg-raised border border-border px-3.5 py-2 text-xs font-medium text-text-primary">
                <RealisticIcon name="uhd-4k" tone="orchid-cobalt" size="xs" />
                <span>HD • Full HD • 4K</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-bg-raised border border-border px-3.5 py-2 text-xs font-medium text-text-primary">
                <RealisticIcon name="shield-bolt" tone="amber-rose" size="xs" />
                <span>99.9% Uptime</span>
              </span>
              <a
                href="#top"
                aria-label="Scroll back to top"
                className="inline-flex h-10 items-center gap-1.5 rounded-full sky-gradient-soft border border-border px-4 text-xs font-medium text-text-primary transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span>Top</span>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M8 12.5V3.5M8 3.5L4.3 7.2M8 3.5L11.7 7.2"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* 4-Column Navigation & Action Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-10 mb-8 border-b border-border">
            <div className="lg:col-span-3">
              <div className="flex items-center gap-2.5 pb-3 mb-4 border-b border-border">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FE9024]" aria-hidden="true" />
                <h3 className="font-display text-base font-medium tracking-[-0.015em] text-text-primary">
                  Subscriptions
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-text-secondary">
                {planLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[36px] items-center hover:text-accent-text transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <div className="flex items-center gap-2.5 pb-3 mb-4 border-b border-border">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FD297B]" aria-hidden="true" />
                <h3 className="font-display text-base font-medium tracking-[-0.015em] text-text-primary">
                  Devices &amp; Guides
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-text-secondary">
                {deviceLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[36px] items-center hover:text-accent-text transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <div className="flex items-center gap-2.5 pb-3 mb-4 border-b border-border">
                <span className="h-2.5 w-2.5 rounded-full bg-[#4B5BFF]" aria-hidden="true" />
                <h3 className="font-display text-base font-medium tracking-[-0.015em] text-text-primary">
                  Legal &amp; Policies
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-text-secondary">
                {legalLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[36px] items-center hover:text-accent-text transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Start Card */}
            <div className="sm:col-span-2 lg:col-span-4">
              <div className="rounded-3xl sky-gradient-soft border border-border p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <RealisticIcon name="crown" tone="sky-spectrum" size="sm" />
                  <div>
                    <div className="font-display text-base font-medium text-text-primary">
                      Ready to Get Started?
                    </div>
                    <div className="text-xs text-text-secondary">
                      Plans from £8.50/month • £42.50/year (15% off)
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <Button variant="primary" href="/sky-glass-iptv-subscription/" className="min-h-[42px] text-xs px-4 py-2.5 flex-1 whitespace-nowrap">
                    Choose a Plan
                  </Button>
                  <Button variant="secondary" href={getWhatsAppUrl(WA_MESSAGES.generalFooter)} external className="min-h-[42px] text-xs px-4 py-2.5 flex-1 whitespace-nowrap">
                    WhatsApp
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Non-Affiliation Notice & Copyright Bottom Row */}
          <div className="space-y-5">
            <div className="rounded-2xl bg-bg-raised border border-border px-4 sm:px-5 py-3.5 text-xs text-text-secondary leading-relaxed">
              <strong className="font-medium text-text-primary">Independent Service Notice: </strong>
              The name Sky Glass is associated with Sky&apos;s television products. An independently operated Sky Glass IPTV application or service should not be assumed to be an official Sky product. Read our full{' '}
              <Link href="/disclaimer/" className="text-accent-text underline underline-offset-2 hover:opacity-80">
                Affiliation Disclaimer
              </Link>
              .
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-text-secondary">
              <p>© {year} Sky Glass IPTV. All rights reserved.</p>
              <div className="flex flex-wrap items-center gap-4">
                {legalLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="hover:text-text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
