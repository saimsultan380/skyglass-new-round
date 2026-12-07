import { ReactNode } from 'react';
import Link from 'next/link';
import Navbar from './Navbar';
import Footer from './Footer';
import SmoothScroll from './SmoothScroll';
import RealisticIcon, { type IconTone, type RealisticIconName } from './RealisticIcon';
import Button from './Button';

export interface LegalSectionItem {
  title: string;
  content: ReactNode;
}

interface LegalPageLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  icon: RealisticIconName;
  tone: IconTone;
  activeSlug: 'privacy-policy' | 'terms-of-service' | 'refund-policy' | 'disclaimer';
  sections: LegalSectionItem[];
}

const legalTabs = [
  { slug: 'privacy-policy', label: 'Privacy Policy', href: '/privacy-policy/' },
  { slug: 'terms-of-service', label: 'Terms of Service', href: '/terms-of-service/' },
  { slug: 'refund-policy', label: 'Refund Policy', href: '/refund-policy/' },
  { slug: 'disclaimer', label: 'Affiliation Disclaimer', href: '/disclaimer/' },
] as const;

export default function LegalPageLayout({
  badge,
  title,
  subtitle,
  lastUpdated,
  icon,
  tone,
  activeSlug,
  sections,
}: LegalPageLayoutProps) {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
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
        name: title,
        item: `https://skyglassiptv-app.com/${activeSlug}/`,
      },
    ],
  };

  return (
    <SmoothScroll>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />
      <main id="main-content" className="pt-28 sm:pt-36 pb-20 sm:pb-28 bg-bg-base">
        <div className="site-container">
          {/* Top Navigation & Policy Switcher Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <Link
              href="/"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-border bg-bg-raised px-4 py-2 text-sm font-medium text-text-primary shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M12.5 8H3.5M3.5 8L7.2 4.3M3.5 8L7.2 11.7"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Back to Home</span>
            </Link>

            <nav aria-label="Legal policies" className="flex flex-wrap items-center gap-2">
              {legalTabs.map((tab) => {
                const isActive = tab.slug === activeSlug;
                return (
                  <Link
                    key={tab.slug}
                    href={tab.href}
                    className={`inline-flex min-h-[40px] items-center rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                      isActive
                        ? 'sky-gradient-bg text-white shadow-sm'
                        : 'border border-border bg-bg-raised text-text-secondary hover:text-text-primary hover:border-accent/50'
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Rounded Hero Banner */}
          <div className="rounded-[32px] sky-frame-border-raised bg-bg-raised p-7 sm:p-10 lg:p-12 shadow-soft mb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3.5">
                <RealisticIcon name={icon} tone={tone} size="lg" />
                <span className="eyebrow-pill">{badge}</span>
              </div>
              <span className="inline-flex self-start sm:self-auto items-center rounded-full border border-border bg-bg-base px-3.5 py-1.5 font-mono text-xs text-text-secondary">
                Last updated: {lastUpdated}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-text-primary mb-4">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed max-w-3xl">
              {subtitle}
            </p>
          </div>

          {/* Content Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              {sections.map((sec, idx) => (
                <section
                  key={sec.title}
                  className="rounded-3xl border border-border bg-bg-base p-6 sm:p-8 shadow-soft"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full sky-gradient-soft border border-border font-mono text-xs font-medium text-accent-text">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-text-primary">
                      {sec.title}
                    </h2>
                  </div>
                  <div className="space-y-3.5 text-[15px] sm:text-base text-text-secondary leading-relaxed">
                    {sec.content}
                  </div>
                </section>
              ))}
            </div>

            {/* Sticky Help Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl sky-frame-border bg-bg-raised p-6 sm:p-8 shadow-soft space-y-5">
              <RealisticIcon name="support" tone="rose-orchid" size="md" />
              <h3 className="font-display text-xl font-medium text-text-primary">
                Questions About Our Policies?
              </h3>
              <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                If you need clarification regarding subscriptions, account credentials, supported devices, or privacy requests, contact our support desk directly.
              </p>
              <div className="space-y-3 pt-1">
                <Button variant="primary" href="/contact/" className="w-full">
                  Contact Customer Support
                </Button>
                <Button variant="secondary" href="/sky-glass-iptv-subscription/" className="w-full">
                  View Subscription Plans
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </SmoothScroll>
  );
}
