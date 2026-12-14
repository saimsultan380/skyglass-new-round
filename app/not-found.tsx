import type { Metadata } from 'next';
import Link from 'next/link';
import Button from '@/components/Button';

export const metadata: Metadata = {
  title: '404 — Page Not Found | Sky Glass IPTV',
  description:
    'The requested page could not be found. Return to Sky Glass IPTV to view subscription plans, compatible devices, or setup guidance.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-bg-base p-6">
      <div className="max-w-lg w-full rounded-[32px] sky-frame-border bg-bg-raised p-8 sm:p-10 text-center shadow-glow space-y-6">
        <span className="inline-flex rounded-full sky-gradient-bg px-4 py-1 font-mono text-xs font-medium text-white">
          404
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-text-primary">
          Page Not Found
        </h1>
        <p className="text-text-secondary text-[15px] leading-relaxed">
          Return to Sky Glass IPTV to compare subscription plans, check compatible devices, or view setup guidance.
        </p>

        <div className="pt-1">
          <Button variant="primary" href="/">
            Back to Sky Glass IPTV
          </Button>
        </div>

        <nav
          aria-label="Key pages"
          className="pt-4 border-t border-border flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-text-secondary"
        >
          <Link href="/sky-glass-iptv-subscription/" className="hover:text-accent-text transition-colors">
            Subscription Plans
          </Link>
          <Link href="/#devices" className="hover:text-accent-text transition-colors">
            Supported Devices
          </Link>
          <Link href="/installation-guide/" className="hover:text-accent-text transition-colors">
            Installation Guide
          </Link>
          <Link href="/reseller/" className="hover:text-accent-text transition-colors">
            Reseller Panel
          </Link>
          <Link href="/blog/" className="hover:text-accent-text transition-colors">
            Blog &amp; Guides
          </Link>
          <Link href="/contact/" className="hover:text-accent-text transition-colors">
            Contact Us
          </Link>
        </nav>
      </div>
    </main>
  );
}
