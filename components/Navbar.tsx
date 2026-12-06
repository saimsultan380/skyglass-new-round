'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import Button from './Button';

const navLinks = [
  { label: 'Plans', href: '/#pricing' },
  { label: 'Features', href: '/#features' },
  { label: 'Devices', href: '/#devices' },
  { label: 'Setup Guide', href: '/#guide' },
  { label: 'Reseller', href: '/#reseller' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-nav pt-3 sm:pt-4 pointer-events-none">
        <div className="site-container">
          <div
            className={`pointer-events-auto flex items-center justify-between gap-3 rounded-full px-4 sm:px-6 transition-all duration-300 ease-editorial ${
              isScrolled || menuOpen
                ? 'h-14 sm:h-16 bg-bg-base/92 backdrop-blur-lg border border-border shadow-soft'
                : 'h-16 sm:h-[72px] bg-bg-base/80 backdrop-blur-md border border-border/75 shadow-soft'
            }`}
          >
            {/* Brand Logo */}
            <Link
              href="/#top"
              aria-label="Sky Glass IPTV Home"
              className="inline-flex min-h-[44px] items-center flex-shrink-0 pl-1"
            >
              <Image
                src="/images/logo-light.png"
                alt="Sky Glass IPTV"
                width={154}
                height={42}
                priority
                className="brand-logo-light h-7 sm:h-8 w-auto object-contain"
              />
              <Image
                src="/images/logo-dark.png"
                alt="Sky Glass IPTV"
                width={154}
                height={42}
                priority
                className="brand-logo-dark h-7 sm:h-8 w-auto object-contain"
              />
            </Link>

            {/* Desktop Pill Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden xl:flex items-center gap-0.5 rounded-full bg-bg-raised/85 p-1 border border-border"
            >
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[38px] items-center rounded-full px-3.5 text-[14px] font-medium text-text-secondary transition-all duration-150 hover:bg-bg-base hover:text-text-primary hover:shadow-sm"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              <div className="hidden sm:block">
                <Button variant="primary" href="/#pricing" className="min-h-[42px] text-sm px-5 py-2.5">
                  View Plans
                </Button>
              </div>
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex xl:hidden h-11 w-11 items-center justify-center rounded-full border border-border bg-bg-raised text-text-primary shadow-soft transition-colors hover:border-accent"
              >
                {menuOpen ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 7H20M4 12H20M4 17H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Rounded Floating Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.215, 0.61, 0.355, 1] }}
            className="fixed inset-x-0 top-[76px] sm:top-[86px] bottom-0 z-drawer px-4 pb-6 xl:hidden overflow-y-auto"
          >
            <div className="mx-auto max-w-container rounded-3xl sky-frame-border bg-bg-base/95 backdrop-blur-xl p-6 shadow-glow flex flex-col justify-between min-h-[calc(100vh-104px)]">
              <nav aria-label="Mobile Navigation" className="space-y-1.5">
                {navLinks.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[50px] items-center justify-between rounded-2xl px-4 py-2.5 text-lg font-display font-medium text-text-primary hover:bg-bg-raised transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full sky-gradient-soft font-mono text-xs text-accent-text">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="pt-6 space-y-3">
                <Button
                  variant="primary"
                  href="/#pricing"
                  onClick={() => setMenuOpen(false)}
                  className="w-full"
                >
                  View IPTV Subscription Plans
                </Button>
                <Button
                  variant="secondary"
                  href="/#contact"
                  onClick={() => setMenuOpen(false)}
                  className="w-full"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
