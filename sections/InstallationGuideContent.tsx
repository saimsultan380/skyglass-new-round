'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';
import Button from '@/components/Button';
import SectionHeader from '@/components/SectionHeader';
import RealisticIcon from '@/components/RealisticIcon';
import DeviceRow from '@/components/DeviceRow';
import Accordion, { AccordionItem } from '@/components/Accordion';
import Testimonials from '@/sections/Testimonials';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';
import {
  credentialRows,
  deviceCategories,
  deviceGuides,
  installationFaqs,
  installPlayersTable,
  installProblems,
  prerequisites,
  supportChecklist,
  type DeviceCategoryKey,
} from '@/lib/installationGuideData';
import { useSectionReveal } from '@/lib/motion';

function DownloaderCodeBadge({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full sky-frame-border bg-bg-base px-4 py-2 shadow-soft">
      <span className="font-mono text-xs uppercase tracking-[0.07em] text-text-secondary">
        Downloader code:
      </span>
      <span className="font-mono text-base font-medium tracking-[0.08em] sky-gradient-text">
        {code}
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-h-[30px] items-center gap-1.5 rounded-full sky-gradient-bg px-3 py-1 font-mono text-[11px] font-medium text-white shadow-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
        aria-label={`Copy Downloader code ${code}`}
      >
        {copied ? (
          <>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3.5 8.5L6.5 11.5L12.5 4.8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Copied</span>
          </>
        ) : (
          <>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.8" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M10.5 5.5V4.2C10.5 3.54 9.96 3 9.3 3H4.2C3.54 3 3 3.54 3 4.2V9.3C3 9.96 3.54 10.5 4.2 10.5H5.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}

export default function InstallationGuideContent() {
  const heroRef = useRef<HTMLElement>(null);
  const prereqRef = useRef<HTMLElement>(null);
  const devicesRef = useRef<HTMLElement>(null);
  const playersRef = useRef<HTMLElement>(null);
  const credentialsRef = useRef<HTMLElement>(null);
  const problemsRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const helpRef = useRef<HTMLElement>(null);

  const [activeCategory, setActiveCategory] = useState<DeviceCategoryKey>('fire-tv');
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('firestick');

  useSectionReveal(prereqRef);
  useSectionReveal(playersRef);
  useSectionReveal(credentialsRef);
  useSectionReveal(problemsRef);
  useSectionReveal(faqRef);
  useSectionReveal(helpRef);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        el.querySelectorAll('[data-guide-hero-line]'),
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.09,
          clearProps: 'transform,opacity',
        },
        0.05
      ).fromTo(
        el.querySelectorAll('[data-guide-hero-fade]'),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.07,
          clearProps: 'transform,opacity',
        },
        0.3
      );
    });

    return () => mm.revert();
  }, []);

  const categoryGuides = deviceGuides.filter((g) => g.category === activeCategory);
  const activeGuide =
    deviceGuides.find((g) => g.id === selectedDeviceId) ??
    categoryGuides[0] ??
    deviceGuides[0];

  const handleSelectCategory = (catKey: DeviceCategoryKey) => {
    setActiveCategory(catKey);
    const firstInCat = deviceGuides.find((g) => g.category === catKey);
    if (firstInCat) {
      setSelectedDeviceId(firstInCat.id);
    }
  };

  const handleJumpToDevice = (guideId: string) => {
    const targetGuide = deviceGuides.find((g) => g.id === guideId);
    if (targetGuide) {
      setActiveCategory(targetGuide.category);
      setSelectedDeviceId(targetGuide.id);
    }
    requestAnimationFrame(() => {
      const el = document.getElementById('device-guides');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <>
      {/* =====================================================================
          HERO SECTION
          ===================================================================== */}
      <section
        id="top"
        ref={heroRef}
        data-ga-section="installation_guide_hero"
        className="relative pt-28 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[480px] opacity-60"
          style={{
            background:
              'radial-gradient(60% 55% at 18% 0%, rgba(254, 144, 36, 0.11) 0%, transparent 70%), radial-gradient(55% 55% at 82% 5%, rgba(75, 91, 255, 0.13) 0%, transparent 72%)',
          }}
        />

        <div className="site-container relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left 7 Columns: Verbatim Hero Copy */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div data-guide-hero-fade className="eyebrow-pill w-fit">
                <span className="h-2 w-2 rounded-full sky-gradient-bg" />
                <span>STEP-BY-STEP DEVICE SETUP</span>
              </div>

              <h1 className="font-display text-[1.6rem] sm:text-[2.15rem] md:text-[2.55rem] lg:text-[2.85rem] font-medium tracking-[-0.03em] leading-[1.12] text-text-primary">
                <span className="block overflow-hidden pb-1">
                  <span data-guide-hero-line className="block">
                    <span className="sky-gradient-text">Sky Glass IPTV</span> UK Installation &amp; Setup:
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span data-guide-hero-line className="block text-accent-text">
                    Sky Glass App Download
                  </span>
                </span>
              </h1>

              <p
                data-guide-hero-fade
                className="font-display text-lg sm:text-xl font-medium text-text-primary tracking-[-0.015em]"
              >
                Install Sky Glass IPTV on Your Favourite Device within Minutes
              </p>

              <p
                data-guide-hero-fade
                className="text-sm sm:text-[15.5px] text-text-secondary leading-relaxed measure-copy"
              >
                Want to install Sky Glass IPTV on your Firestick, Smart TV, Android device, iPhone, Windows PC or another compatible platform? This guide explains how to download a supported IPTV player, add your subscription details and start IPTV streaming.
              </p>

              <p
                data-guide-hero-fade
                className="text-[13.5px] sm:text-[15px] text-text-secondary leading-relaxed measure-copy"
              >
                Follow the instructions for your device to set up Sky Glass IPTV. You can use a compatible IPTV player such as TiviMate, IPTV Smarters Pro, IBO Player, XCIPTV or another supported application. The available options depend on your device, operating system and region.
              </p>

              <p
                data-guide-hero-fade
                className="text-[13.5px] sm:text-[15px] text-text-secondary leading-relaxed measure-copy"
              >
                Whether you are looking for a Sky Glass IPTV download, Sky Glass app download, or help with your username and password, you will find the relevant setup steps below.
              </p>

              <div
                data-guide-hero-fade
                className="pt-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
              >
                <Button
                  variant="primary"
                  href={getWhatsAppUrl(WA_MESSAGES.installSupportHero)}
                  external
                  className="min-h-[42px] sm:min-h-[48px] text-xs sm:text-sm px-3 sm:px-6 py-2.5 sm:py-3.5 whitespace-nowrap"
                >
                  Contact Support
                </Button>
                <Button
                  variant="secondary"
                  href="/#pricing"
                  className="min-h-[42px] sm:min-h-[48px] text-xs sm:text-sm px-3 sm:px-6 py-2.5 sm:py-3.5 whitespace-nowrap"
                >
                  View IPTV Subscription Plans
                </Button>
              </div>
            </div>

            {/* Right 5 Columns: Downloader Code Spotlight + Need Help Card */}
            <div data-guide-hero-fade className="lg:col-span-5 space-y-5">
              <div className="rounded-[32px] sky-frame-border-raised bg-bg-raised p-6 sm:p-8 shadow-glow space-y-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <RealisticIcon name="firestick" tone="amber-rose" size="md" />
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent-text font-medium">
                        FIRESTICK &amp; FIRE TV ROUTE
                      </div>
                      <div className="font-display text-lg font-medium text-text-primary">
                        Quick Downloader Code
                      </div>
                    </div>
                  </div>
                </div>

                <DownloaderCodeBadge code="9557305" />

                {/* Quick Jump Device Chips */}
                <div>
                  <div className="eyebrow-mono text-[11px] mb-2.5">
                    JUMP TO DEVICE GUIDE
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'firestick', label: 'Firestick' },
                      { id: 'samsung-smart-tv', label: 'Samsung TV' },
                      { id: 'lg-smart-tv', label: 'LG TV' },
                      { id: 'android-tv', label: 'Android TV' },
                      { id: 'iphone-ipad', label: 'iPhone & iPad' },
                      { id: 'windows-pc', label: 'Windows PC' },
                      { id: 'mag-box', label: 'MAG Box' },
                    ].map((chip) => (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => handleJumpToDevice(chip.id)}
                        className="inline-flex items-center rounded-full border border-border bg-bg-base px-3 py-1.5 text-xs font-medium text-text-primary shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent"
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Verbatim "Need help with installation?" box */}
                <div className="rounded-2xl border border-border bg-bg-base p-4 sm:p-5 flex items-start gap-3.5">
                  <RealisticIcon name="support" tone="rose-orchid" size="sm" />
                  <div className="space-y-1">
                    <div className="font-display text-base font-medium text-text-primary">
                      Need help with installation?
                    </div>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      Contact the Sky Glass IPTV support team and provide your device model and the name of your IPTV player.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          01. WHAT YOU NEED BEFORE INSTALLING
          ===================================================================== */}
      <section ref={prereqRef} className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-10 lg:mb-14 items-end">
            <div data-reveal className="lg:col-span-7">
              <SectionHeader
                index="01"
                eyebrow="CHECKLIST"
                title="What You Need Before Installing Sky Glass IPTV"
              />
            </div>
            <div data-reveal className="lg:col-span-5">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                Prepare these items before starting the installation:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {prerequisites.map((item, idx) => (
              <article
                key={item.label}
                data-reveal
                className="rounded-3xl border border-border bg-bg-base p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-card-hover flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <RealisticIcon name={item.icon} tone={item.tone} size="md" />
                  <span className="inline-flex rounded-full bg-bg-raised border border-border px-3 py-1 font-mono text-xs text-accent-text">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-[15px] text-text-secondary leading-relaxed">
                  <strong className="font-display font-medium text-text-primary mr-1.5">
                    {item.label}
                  </strong>
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. HOW TO INSTALL ON DIFFERENT DEVICES (SINGLE SELECTED DEVICE CARD)
          ===================================================================== */}
      <section ref={devicesRef} id="device-guides" className="scroll-mt-24 py-16 sm:py-24 lg:py-28">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-10 items-end">
            <div className="lg:col-span-7">
              <SectionHeader
                index="02"
                eyebrow="DEVICE SETUP SELECTOR"
                title="How to Install Sky Glass IPTV on Different Devices"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                Choose your device below and follow its installation instructions. App names and menus can change after software updates, so your screen may look slightly different.
              </p>
            </div>
          </div>

          {/* Step 1: Platform Category Tabs */}
          <div
            role="tablist"
            aria-label="Choose device platform category"
            className="flex flex-wrap items-center gap-2 mb-4"
          >
            {deviceCategories.map((cat) => {
              const isActive = activeCategory === cat.key;
              const count = deviceGuides.filter((g) => g.category === cat.key).length;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCategory(cat.key)}
                  className={`relative z-10 inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'border border-border bg-bg-raised text-text-secondary hover:text-text-primary hover:border-accent/50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="install-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full sky-gradient-bg shadow-glow"
                    />
                  )}
                  <span>{cat.label}</span>
                  <span
                    className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 font-mono text-[10px] ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-bg-base text-text-secondary border border-border'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Step 2: Specific Device Pills within Selected Category */}
          <div
            role="group"
            aria-label="Select your specific device"
            className="flex flex-wrap items-center gap-2.5 pb-7 mb-7 border-b border-border"
          >
            {categoryGuides.map((guide) => {
              const isSelected = activeGuide.id === guide.id;
              return (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => setSelectedDeviceId(guide.id)}
                  aria-pressed={isSelected}
                  className={`inline-flex min-h-[42px] items-center gap-2.5 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 ${
                    isSelected
                      ? 'sky-frame-border bg-bg-base text-text-primary shadow-card-hover -translate-y-0.5'
                      : 'border border-border bg-bg-base text-text-secondary shadow-soft hover:text-text-primary hover:border-accent/50'
                  }`}
                >
                  <RealisticIcon name={guide.icon} tone={guide.tone} size="xs" />
                  <span>{guide.shortName}</span>
                </button>
              );
            })}
          </div>

          {/* Active Single Device Tutorial Card */}
          <AnimatePresence mode="wait">
            <motion.article
              key={activeGuide.id}
              id={activeGuide.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.215, 0.61, 0.355, 1] }}
              className="rounded-[30px] sky-frame-border-raised bg-bg-raised p-6 sm:p-8 lg:p-10 shadow-glow"
            >
              {/* Card Top Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-border">
                <div className="flex items-start sm:items-center gap-4">
                  <RealisticIcon name={activeGuide.icon} tone={activeGuide.tone} size="lg" />
                  <div>
                    <span className="inline-flex rounded-full bg-bg-base border border-border px-3 py-0.5 font-mono text-[11px] font-medium text-accent-text mb-1.5">
                      {activeGuide.shortName.toUpperCase()} SETUP GUIDE
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl lg:text-[1.65rem] font-medium tracking-[-0.02em] text-text-primary">
                      {activeGuide.heading}
                    </h3>
                  </div>
                </div>

                {activeGuide.downloaderCode && (
                  <div className="flex-shrink-0">
                    <DownloaderCodeBadge code={activeGuide.downloaderCode} />
                  </div>
                )}
              </div>

              {/* Recommended Players / Setup Route Pill Box + Intro */}
              <div className="space-y-4 mb-7">
                <div className="rounded-2xl bg-bg-base border border-border px-4 sm:px-5 py-3.5 text-sm sm:text-[15px] text-text-secondary">
                  <strong className="font-display font-medium text-text-primary mr-1.5">
                    {activeGuide.metaLabel}
                  </strong>
                  {activeGuide.metaValue}
                </div>

                <p className="text-[15px] sm:text-base text-text-primary leading-relaxed measure-copy">
                  {activeGuide.intro}
                </p>
              </div>

              {/* Numbered Steps Grid */}
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 mb-7">
                {activeGuide.steps.map((step, sIdx) => (
                  <li
                    key={sIdx}
                    className="flex items-start gap-3.5 rounded-2xl border border-border bg-bg-base p-4 shadow-soft"
                  >
                    <span className="inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full sky-gradient-bg font-mono text-xs font-medium text-white shadow-sm mt-0.5">
                      {sIdx + 1}
                    </span>
                    <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                      {step.lead && (
                        <strong className="font-display font-medium text-text-primary mr-1.5">
                          {step.lead}
                        </strong>
                      )}
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>

              {/* Important / Tip / Advisory Callout */}
              <div className="rounded-2xl bg-bg-base border border-border px-5 py-4 flex items-start gap-3">
                <RealisticIcon name="shield-bolt" tone={activeGuide.tone} size="xs" className="mt-0.5" />
                <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                  {activeGuide.noteLabel && (
                    <strong className="font-display font-medium text-text-primary mr-1.5">
                      {activeGuide.noteLabel}
                    </strong>
                  )}
                  {activeGuide.noteText}
                </p>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </section>

      {/* =====================================================================
          03. RECOMMENDED IPTV PLAYERS TABLE
          ===================================================================== */}
      <section ref={playersRef} id="recommended-players" className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-10 items-end">
            <div data-reveal className="lg:col-span-6">
              <SectionHeader
                index="03"
                eyebrow="COMPATIBLE PLAYERS"
                title="Recommended IPTV Players for Sky Glass IPTV"
              />
            </div>
            <div data-reveal className="lg:col-span-6">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
                The best IPTV player depends on your device and the login method supplied with your account. The following applications are options to check for compatibility.
              </p>
            </div>
          </div>

          <div
            data-reveal
            className="hidden md:grid md:grid-cols-12 gap-6 rounded-full sky-gradient-soft border border-border px-6 py-3 mb-4"
          >
            <div className="md:col-span-5 eyebrow-mono font-medium text-text-primary">
              Platform
            </div>
            <div className="md:col-span-7 eyebrow-mono font-medium text-text-primary">
              Recommended IPTV players
            </div>
          </div>

          <div
            data-reveal
            className="flex md:hidden items-center justify-between rounded-full sky-gradient-soft border border-border px-4 py-2.5 mb-4"
          >
            <span className="eyebrow-mono font-medium text-text-primary">Platform</span>
            <span className="eyebrow-mono font-medium text-text-primary">Recommended IPTV players</span>
          </div>

          <div className="space-y-3.5 mb-8">
            {installPlayersTable.map((row) => (
              <DeviceRow
                key={row.platform}
                label={row.platform}
                detail={row.players}
                icon={row.icon}
                tone={row.tone}
              />
            ))}
          </div>

          <div
            data-reveal
            className="rounded-3xl sky-frame-border bg-bg-base p-5 sm:p-6 shadow-soft flex items-start gap-3.5"
          >
            <RealisticIcon name="shield-bolt" tone="amber-rose" size="sm" />
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              <strong className="font-display font-medium text-text-primary mr-1.5">
                Remember:
              </strong>
              These are third-party applications, not all official Sky Glass IPTV applications. Their availability, features, compatibility and any separate activation charges are controlled by their respective developers.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04. USERNAME AND PASSWORD GUIDE
          ===================================================================== */}
      <section ref={credentialsRef} id="credentials-guide" className="py-16 sm:py-24 lg:py-28">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div data-reveal className="lg:col-span-5 space-y-5">
              <SectionHeader
                index="04"
                eyebrow="ACCOUNT LOGIN"
                title="Sky Glass IPTV Username and Password Guide"
              />

              <p className="text-[15px] sm:text-base text-text-primary leading-relaxed measure-copy">
                After installing an IPTV player, you may need to enter your Sky Glass IPTV username and password. The exact login screen depends on the application you choose.
              </p>

              <div className="rounded-3xl border border-border bg-bg-raised p-6 space-y-3.5">
                <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                  Enter each detail exactly as supplied. Check capital letters, numbers, punctuation and unwanted spaces before saving.
                </p>
                <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                  Some applications use an Xtream Codes login, while others ask for an M3U playlist or portal address. Choose the correct login option for your account. If you are unsure, contact support with the application name and a description of the login screen. Do not post your password publicly.
                </p>
              </div>
            </div>

            <div data-reveal className="lg:col-span-7 space-y-4">
              <p className="font-display text-lg font-medium text-text-primary">
                Your account details may include:
              </p>

              {/* Desktop / Tablet Rounded Table */}
              <div className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="sky-gradient-soft border-b border-border">
                      <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                        Account detail
                      </th>
                      <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                        What it means
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {credentialRows.map((row) => (
                      <tr key={row.detail} className="hover:bg-bg-raised/70 transition-colors">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <RealisticIcon name={row.icon} tone={row.tone} size="sm" />
                            <span className="font-display font-medium text-text-primary">
                              {row.detail}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-[15px] text-text-secondary">
                          {row.meaning}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Cards */}
              <div className="sm:hidden space-y-3">
                {credentialRows.map((row) => (
                  <div
                    key={row.detail}
                    className="rounded-3xl border border-border bg-bg-base p-4 shadow-soft flex items-center gap-3.5"
                  >
                    <RealisticIcon name={row.icon} tone={row.tone} size="sm" />
                    <div>
                      <div className="font-display text-base font-medium text-text-primary">
                        {row.detail}
                      </div>
                      <div className="text-sm text-text-secondary leading-snug mt-0.5">
                        {row.meaning}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05. COMMON INSTALLATION PROBLEMS
          ===================================================================== */}
      <section ref={problemsRef} id="installation-problems" className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 items-end">
            <div data-reveal className="lg:col-span-7">
              <SectionHeader
                index="05"
                eyebrow="TROUBLESHOOTING"
                title="Common Sky Glass IPTV Installation Problems"
              />
            </div>
            <div data-reveal className="lg:col-span-5">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                Installation problems can happen when an application is incompatible, account details are incorrect or a device cannot connect to the playlist. Check these common issues first.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {installProblems.map((prob) => (
              <article
                key={prob.number}
                data-reveal
                className="rounded-3xl border border-border bg-bg-base p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-card-hover flex flex-col justify-between"
              >
                <div className="mb-6 flex items-center justify-between">
                  <RealisticIcon name={prob.icon} tone={prob.tone} size="md" />
                  <span className="inline-flex rounded-full bg-bg-raised border border-border px-3 py-1 font-mono text-xs font-medium text-accent-text">
                    {prob.number}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-medium tracking-[-0.018em] text-text-primary mb-2.5">
                    {prob.title}
                  </h3>
                  <p className="text-[15px] text-text-secondary leading-relaxed">
                    {prob.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          06. SKY GLASS IPTV FAQS (11 INSTALLATION Q&As)
          ===================================================================== */}
      <section ref={faqRef} id="installation-faqs" className="py-16 sm:py-24 lg:py-28 bg-bg-base">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div data-reveal className="lg:col-span-4 lg:sticky lg:top-24">
              <SectionHeader
                index="06"
                eyebrow="SETUP QUESTIONS"
                title="Sky Glass IPTV FAQs"
              />
            </div>

            <div data-reveal className="lg:col-span-8">
              <Accordion>
                {installationFaqs.map((item, idx) => (
                  <AccordionItem key={item.q} title={item.q} defaultOpen={idx === 0}>
                    <p>{item.a}</p>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          07. VERIFIED CLIENT WHATSAPP SETUPS
          ===================================================================== */}
      <Testimonials index="07" surface="raised" id="client-setups" />

      {/* =====================================================================
          08. NEED HELP & GET SETUP ASSISTANCE
          ===================================================================== */}
      <section ref={helpRef} id="setup-assistance" data-ga-section="installation_guide_support" className="py-16 sm:py-24 bg-bg-base">
        <div className="site-container">
          <div
            data-reveal
            className="rounded-[34px] sky-frame-border bg-bg-raised p-7 sm:p-10 lg:p-12 shadow-glow grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            {/* Left 7 Columns */}
            <div className="lg:col-span-7 space-y-5">
              <SectionHeader
                index="08"
                eyebrow="INSTALLATION HELP"
                title="Need Help with Your Sky Glass IPTV App Installation?"
              />

              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
                Having trouble installing Sky Glass IPTV or entering your username and password? The support team can help you identify a suitable player and follow the correct Skyglass app setup route for your device.
              </p>

              <div className="pt-2 space-y-3">
                <p className="font-display text-lg font-medium text-text-primary">
                  When contacting support, include:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {supportChecklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl bg-bg-raised border border-border p-4 text-sm text-text-secondary leading-snug"
                    >
                      <RealisticIcon name="check" tone="emerald" size="xs" className="mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right 5 Columns: Get Sky Glass IPTV Setup Assistance + 3 Verbatim CTAs */}
            <div className="lg:col-span-5 rounded-3xl sky-gradient-soft border border-border p-6 sm:p-8 space-y-5">
              <RealisticIcon name="whatsapp" tone="emerald" size="lg" />
              <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-text-primary">
                Get Sky Glass IPTV Setup Assistance
              </h3>
              <p className="text-[15px] text-text-secondary leading-relaxed">
                Contact the support team for help with compatible devices, app installation, playlist configuration and account login.
              </p>

              <div className="space-y-3 pt-2">
                <Button
                  variant="primary"
                  href={getWhatsAppUrl(WA_MESSAGES.installSetupAssistance)}
                  external
                  className="w-full"
                >
                  Get Setup Assistance
                </Button>
                <Button
                  variant="secondary"
                  href={getWhatsAppUrl(WA_MESSAGES.installSupportTeam)}
                  external
                  className="w-full"
                >
                  Contact Our Support Team
                </Button>
                <Button variant="text" href="/#contact" className="w-full">
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
