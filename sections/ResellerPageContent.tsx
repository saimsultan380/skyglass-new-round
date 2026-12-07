'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import Button from '@/components/Button';
import SectionHeader from '@/components/SectionHeader';
import RealisticIcon from '@/components/RealisticIcon';
import Accordion, { AccordionItem } from '@/components/Accordion';
import Testimonials from '@/sections/Testimonials';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';
import {
  comparisonVsRegularRows,
  creditDurationRows,
  panelCapabilities,
  practicalTips,
  resellerFaqs,
  resellerGlanceRows,
  resellerPackages,
  resellerRequirements,
  resellerSteps,
  resellerSupportTopics,
} from '@/lib/resellerData';
import { useSectionReveal } from '@/lib/motion';

const previewBalances = [120, 240, 360] as const;

export default function ResellerPageContent() {
  const heroRef = useRef<HTMLElement>(null);
  const glanceRef = useRef<HTMLElement>(null);
  const packagesRef = useRef<HTMLElement>(null);
  const creditRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const reqRef = useRef<HTMLElement>(null);
  const stepsRef = useRef<HTMLElement>(null);
  const vsRef = useRef<HTMLElement>(null);
  const supportRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const closingRef = useRef<HTMLElement>(null);

  const [selectedCredits, setSelectedCredits] = useState<(typeof previewBalances)[number]>(120);

  useSectionReveal(glanceRef);
  useSectionReveal(packagesRef);
  useSectionReveal(creditRef);
  useSectionReveal(panelRef);
  useSectionReveal(reqRef);
  useSectionReveal(stepsRef);
  useSectionReveal(vsRef);
  useSectionReveal(supportRef);
  useSectionReveal(faqRef);
  useSectionReveal(closingRef);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        el.querySelectorAll('[data-reseller-hero-line]'),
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
        el.querySelectorAll('[data-reseller-hero-fade]'),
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

  const packageWaUrl = (id: '120' | '240' | '360') => {
    if (id === '120') return getWhatsAppUrl(WA_MESSAGES.resellerCredits120);
    if (id === '240') return getWhatsAppUrl(WA_MESSAGES.resellerCredits240);
    return getWhatsAppUrl(WA_MESSAGES.resellerCredits360);
  };

  return (
    <>
      {/* =====================================================================
          HERO SECTION
          ===================================================================== */}
      <section
        id="top"
        ref={heroRef}
        data-ga-section="reseller_hero"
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left 7 Columns: Verbatim Hero Copy */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div data-reseller-hero-fade className="eyebrow-pill w-fit">
                <span className="h-2 w-2 rounded-full sky-gradient-bg" />
                <span>UK IPTV RESELLER PROGRAMME</span>
              </div>

              <h1 className="font-display text-[1.6rem] sm:text-[2.15rem] md:text-[2.55rem] lg:text-[2.85rem] font-medium tracking-[-0.03em] leading-[1.12] text-text-primary">
                <span className="block overflow-hidden pb-1">
                  <span data-reseller-hero-line className="block">
                    <span className="sky-gradient-text">Sky Glass IPTV</span> Reseller Panel UK{' '}
                    <span className="text-border font-normal">|</span>
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span data-reseller-hero-line className="block text-accent-text">
                    Start IPTV Reseller Business in UK
                  </span>
                </span>
              </h1>

              <p
                data-reseller-hero-fade
                className="text-sm sm:text-[15.5px] text-text-primary leading-relaxed measure-copy"
              >
                Build your own customer base with the Sky Glass IPTV reseller programme. Get access to a private reseller panel, purchase credits, and use them to manage eligible customer subscriptions and renewals. The IPTV reseller panel gives you a central place to check your credit balance, create customer accounts, and monitor subscription expiry dates.
              </p>

              <p
                data-reseller-hero-fade
                className="text-[13.5px] sm:text-[15px] text-text-secondary leading-relaxed measure-copy"
              >
                Whether you want to start with a small customer base or expand an existing business, the Sky Glass IPTV reseller panel gives you a credit-based way to organise your reseller activities.
              </p>

              <p
                data-reseller-hero-fade
                className="text-[13.5px] sm:text-[15px] text-text-secondary leading-relaxed measure-copy"
              >
                Explore the IPTV Skyglass reseller requirements and find out how the Sky IPTV reseller portal works.
              </p>

              <div
                data-reseller-hero-fade
                className="pt-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
              >
                <Button
                  variant="primary"
                  href={getWhatsAppUrl(WA_MESSAGES.resellerApplyHero)}
                  external
                  className="min-h-[42px] sm:min-h-[48px] text-[11px] sm:text-sm px-2.5 sm:px-6 py-2.5 sm:py-3.5 whitespace-nowrap"
                >
                  Apply for a Reseller Panel
                </Button>
                <Button
                  variant="secondary"
                  href="#credit-system"
                  className="min-h-[42px] sm:min-h-[48px] text-[11px] sm:text-sm px-2.5 sm:px-6 py-2.5 sm:py-3.5 whitespace-nowrap"
                >
                  Explore the Credit System
                </Button>
              </div>
            </div>

            {/* Right 5 Columns: Interactive Reseller Credit Allocation Visualizer */}
            <div data-reseller-hero-fade className="lg:col-span-5">
              <div className="rounded-[32px] sky-frame-border-raised bg-bg-raised p-6 sm:p-8 shadow-glow space-y-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <RealisticIcon name="reseller" tone="sky-spectrum" size="md" />
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent-text font-medium">
                        CREDIT ALLOCATION PREVIEW
                      </div>
                      <div className="font-display text-lg font-medium text-text-primary">
                        1 Credit = 1 Month
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex rounded-full bg-bg-base border border-border px-3 py-1 font-mono text-[11px] text-text-primary">
                    No Expiry
                  </span>
                </div>

                {/* Balance Selector Pill */}
                <div>
                  <div className="eyebrow-mono text-[11px] mb-2">
                    SELECT CREDIT BALANCE
                  </div>
                  <div
                    role="group"
                    aria-label="Preview credit balance"
                    className="inline-flex w-fit items-center rounded-full border border-border bg-bg-base p-1 shadow-soft"
                  >
                    {previewBalances.map((bal) => {
                      const active = selectedCredits === bal;
                      return (
                        <button
                          key={bal}
                          type="button"
                          onClick={() => setSelectedCredits(bal)}
                          aria-pressed={active}
                          className={`relative z-10 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                            active ? 'text-white' : 'text-text-secondary hover:text-text-primary'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="reseller-credit-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 -z-10 rounded-full sky-gradient-bg shadow-sm"
                            />
                          )}
                          <span>{bal} Credits</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Equivalent Subscriptions Breakdown */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { months: 1, label: '1-Month Accounts' },
                    { months: 3, label: '3-Month Accounts' },
                    { months: 6, label: '6-Month Accounts' },
                    { months: 12, label: '12-Month Accounts' },
                  ].map((tier) => (
                    <div
                      key={tier.months}
                      className="rounded-2xl border border-border bg-bg-base p-3.5 shadow-soft"
                    >
                      <span className="block font-display text-2xl font-medium tracking-[-0.03em] text-text-primary">
                        {selectedCredits / tier.months}
                      </span>
                      <span className="text-xs text-text-secondary">{tier.label}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl sky-gradient-soft border border-border px-4 py-3 text-xs text-text-secondary leading-relaxed">
                  Minimum starting balance: <strong className="font-medium text-text-primary">120 credits</strong>. Unused credits do not expire.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          01. THE MAIN DETAILS AT A GLANCE
          ===================================================================== */}
      <section ref={glanceRef} className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-10 items-end">
            <div data-reveal className="lg:col-span-7">
              <SectionHeader
                index="01"
                eyebrow="OVERVIEW"
                title="Sky Glass IPTV Reselling: The Main Details at a Glance"
              />
            </div>
            <div data-reveal className="lg:col-span-5">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                Before you join, understand the basic requirements and how the credit system works.
              </p>
            </div>
          </div>

          {/* Rounded Table on sm+ */}
          <div
            data-reveal
            className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden mb-8"
          >
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="sky-gradient-soft border-b border-border">
                  <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary w-2/5">
                    Reseller Detail
                  </th>
                  <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                    Information
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {resellerGlanceRows.map((row) => (
                  <tr key={row.detail} className="hover:bg-bg-raised/70 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3.5">
                        <RealisticIcon name={row.icon} tone={row.tone} size="sm" />
                        <span className="font-display font-medium text-text-primary">
                          {row.detail}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-[15px] text-text-secondary">
                      {row.info}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards */}
          <div data-reveal className="sm:hidden space-y-3 mb-8">
            {resellerGlanceRows.map((row) => (
              <div
                key={row.detail}
                className="rounded-3xl border border-border bg-bg-base p-4 shadow-soft flex items-start gap-3.5"
              >
                <RealisticIcon name={row.icon} tone={row.tone} size="sm" />
                <div>
                  <div className="font-display text-base font-medium text-text-primary">
                    {row.detail}
                  </div>
                  <div className="text-sm text-text-secondary leading-snug mt-0.5">
                    {row.info}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Interested in becoming a reseller? Callout */}
          <div
            data-reveal
            className="rounded-3xl border border-border bg-bg-base px-6 py-5 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <div className="font-display text-lg font-medium text-text-primary">
                Interested in becoming a reseller?
              </div>
              <p className="text-sm sm:text-[15px] text-text-secondary">
                Review the requirements before requesting your panel.
              </p>
            </div>
            <Button variant="secondary" href="#requirements" className="w-fit">
              Review Requirements
            </Button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. CHOOSE YOUR STARTING PACKAGE (120 / 240 / 360+ CREDITS)
          ===================================================================== */}
      <section ref={packagesRef} id="packages" data-ga-section="reseller_packages" className="py-16 sm:py-24 lg:py-28">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 items-end">
            <div data-reveal className="lg:col-span-7">
              <SectionHeader
                index="02"
                eyebrow="RESELLER CREDIT OPTIONS"
                title="Choose Your Sky Glass IPTV Reseller Starting Package"
              />
            </div>
            <div data-reveal className="lg:col-span-5">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                Choose a credit balance that suits your expected customer demand. The minimum requirement to create a Sky Glass IPTV reseller panel is 120 credits. Larger balances may offer more flexibility when managing customer activations and subscription renewals.
              </p>
            </div>
          </div>

          {/* 3 Rounded Credit Option Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {resellerPackages.map((pkg) => (
              <article
                key={pkg.id}
                data-reveal
                className={`flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-all duration-300 ease-editorial hover:-translate-y-1.5 hover:shadow-card-hover ${
                  pkg.featured
                    ? 'sky-frame-border-raised bg-bg-raised shadow-glow'
                    : 'border border-border bg-bg-base shadow-soft hover:border-accent/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-5 mb-5 border-b border-border">
                    <div className="flex items-center gap-3.5">
                      <RealisticIcon name={pkg.icon} tone={pkg.tone} size="md" />
                      <div>
                        <span className="eyebrow-mono text-[10px] block">
                          Reseller Credit Option
                        </span>
                        <h3
                          className={`font-display text-2xl sm:text-3xl font-medium tracking-[-0.03em] ${
                            pkg.featured ? 'sky-gradient-text' : 'text-text-primary'
                          }`}
                        >
                          {pkg.option}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-bg-raised border border-border px-4 py-3 mb-5">
                    <span className="eyebrow-mono text-[10px] block mb-0.5">
                      Best Suited For
                    </span>
                    <p className="text-sm font-medium text-text-primary">
                      {pkg.suitedFor}
                    </p>
                  </div>

                  <div>
                    <div className="eyebrow-mono text-[11px] mb-3">
                      What You Can Manage
                    </div>
                    <ul className="space-y-2.5">
                      {pkg.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-3 text-[15px] text-text-secondary leading-snug"
                        >
                          <RealisticIcon name="check" tone={pkg.tone} size="xs" className="mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-border">
                  <span className="eyebrow-mono text-[10px] block mb-2.5">
                    Get Started
                  </span>
                  <Button
                    variant={pkg.featured ? 'primary' : 'secondary'}
                    href={packageWaUrl(pkg.id)}
                    external
                    className="w-full"
                  >
                    {pkg.ctaLabel}
                  </Button>
                </div>
              </article>
            ))}
          </div>

          {/* Verbatim Note Box */}
          <div
            data-reveal
            className="rounded-3xl sky-frame-border bg-bg-base p-5 sm:p-6 shadow-soft flex items-start gap-3.5"
          >
            <RealisticIcon name="shield-bolt" tone="amber-rose" size="sm" />
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              <strong className="font-display font-medium text-text-primary mr-1.5">
                Note:
              </strong>
              The 120-credit balance is the stated minimum requirement. The 240 and 360+ credit levels are suggested options, not confirmed fixed-price packages. Contact the reseller team to check current prices and availability. Unused credits do not expire under the stated credit policy.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. HOW THE CREDIT SYSTEM WORKS & DO CREDITS EXPIRE?
          ===================================================================== */}
      <section ref={creditRef} id="credit-system" data-ga-section="reseller_credits" className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 items-end">
            <div data-reveal className="lg:col-span-7">
              <SectionHeader
                index="03"
                eyebrow="1 CREDIT = 1 MONTH"
                title="How the Sky Glass IPTV Credit System Works"
              />
            </div>
            <div data-reveal className="lg:col-span-5 space-y-3">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                The credit system gives resellers a straightforward way to manage subscription periods. Instead of purchasing a separate package for every customer, you use credits to activate eligible subscription durations.
              </p>
              <p className="text-[15px] sm:text-base font-medium text-text-primary leading-relaxed">
                The basic rule is simple: one credit represents one month of subscription time.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Columns: Duration & Credit Requirements Table */}
            <div data-reveal className="lg:col-span-7 space-y-4">
              <h3 className="font-display text-xl sm:text-2xl font-medium text-text-primary">
                Subscription Duration and Credit Requirements
              </h3>

              <div className="rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="sky-gradient-soft border-b border-border">
                      <th scope="col" className="py-4 px-5 sm:px-6 eyebrow-mono font-medium text-text-primary">
                        Customer Subscription
                      </th>
                      <th scope="col" className="py-4 px-5 sm:px-6 eyebrow-mono font-medium text-text-primary">
                        Credits Required
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {creditDurationRows.map((row) => (
                      <tr key={row.duration} className="hover:bg-bg-raised/70 transition-colors">
                        <td className="py-4 px-5 sm:px-6">
                          <div className="flex items-center gap-3">
                            <RealisticIcon name={row.icon} tone={row.tone} size="sm" />
                            <span className="font-display font-medium text-text-primary">
                              {row.duration}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-5 sm:px-6">
                          <span className="inline-flex rounded-full sky-gradient-soft border border-border px-3.5 py-1 font-mono text-xs font-medium text-accent-text">
                            {row.credits}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed pt-1">
                For example, a 12-month customer subscription uses 12 credits. A three-month subscription uses three credits.
              </p>
            </div>

            {/* Right 5 Columns: Do Reseller Credits Expire? Card */}
            <div data-reveal className="lg:col-span-5">
              <div className="rounded-[30px] sky-frame-border bg-bg-base p-6 sm:p-8 shadow-glow space-y-4">
                <RealisticIcon name="shield-bolt" tone="emerald" size="lg" />
                <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-text-primary">
                  Do Sky Glass IPTV Reseller Credits Expire?
                </h3>
                <p className="text-[15px] text-text-secondary leading-relaxed">
                  No. Under the stated reseller credit policy, unused credits have no time limit. You can keep your remaining balance and use it when you need to create eligible subscriptions or process renewals.
                </p>
                <p className="text-[15px] text-text-secondary leading-relaxed">
                  This gives you more flexibility when your customer numbers change from month to month. You do not have to use every purchased credit immediately.
                </p>

                <div className="pt-3 border-t border-border space-y-3">
                  <div>
                    <div className="font-display text-base font-medium text-text-primary">
                      Want to understand the starting requirement?
                    </div>
                    <p className="text-sm text-text-secondary mt-0.5">
                      Contact the reseller team to confirm the current credit purchase terms.
                    </p>
                  </div>
                  <Button
                    variant="primary"
                    href={getWhatsAppUrl(WA_MESSAGES.resellerConfirmTerms)}
                    external
                    className="w-full"
                  >
                    Confirm Credit Terms on WhatsApp
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04. MANAGE YOUR CUSTOMERS THROUGH ONE IPTV RESELLER PANEL
          ===================================================================== */}
      <section ref={panelRef} id="panel-features" data-ga-section="reseller_panel" className="py-16 sm:py-24 lg:py-28">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 items-end">
            <div data-reveal className="lg:col-span-7">
              <SectionHeader
                index="04"
                eyebrow="CENTRAL PORTAL"
                title="Manage Your Customers Through One IPTV Reseller Panel"
              />
            </div>
            <div data-reveal className="lg:col-span-5 space-y-2.5">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                The Sky Glass IPTV reseller panel gives you a central place to organise your customer accounts and subscription activity. Instead of tracking every detail separately, you can use the available panel tools to manage important account information.
              </p>
              <p className="text-sm sm:text-[15px] font-medium text-text-primary">
                Depending on the panel permissions and features provided, you can:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {panelCapabilities.map((cap, idx) => (
              <article
                key={cap.lead}
                data-reveal
                className="rounded-3xl border border-border bg-bg-base p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-card-hover flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <RealisticIcon name={cap.icon} tone={cap.tone} size="md" />
                  <span className="inline-flex rounded-full bg-bg-raised border border-border px-3 py-1 font-mono text-xs text-accent-text">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-[15px] text-text-secondary leading-relaxed">
                  <strong className="font-display font-medium text-text-primary block text-lg mb-1">
                    {cap.lead.replace(/:$/, '')}
                  </strong>
                  {cap.text}
                </p>
              </article>
            ))}
          </div>

          <div
            data-reveal
            className="rounded-3xl sky-frame-border-raised bg-bg-raised p-6 sm:p-8 shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-sm sm:text-[15px] text-text-secondary">
                The panel helps you organise routine reseller tasks and keep customer subscription information in one place.
              </p>
              <div className="font-display text-xl font-medium text-text-primary pt-1">
                Looking for a simpler way to manage customer accounts?
              </div>
              <p className="text-sm sm:text-[15px] text-text-secondary">
                Ask about access to the Sky Glass IPTV reseller panel.
              </p>
            </div>
            <Button
              variant="primary"
              href={getWhatsAppUrl(WA_MESSAGES.resellerPanelAccess)}
              external
              className="flex-shrink-0"
            >
              Ask About Panel Access
            </Button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05. WHAT DO YOU NEED TO BECOME A RESELLER?
          ===================================================================== */}
      <section ref={reqRef} id="requirements" className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div data-reveal className="lg:col-span-5 space-y-5">
              <SectionHeader
                index="05"
                eyebrow="REQUIREMENTS"
                title="What Do You Need to Become a Sky Glass IPTV Reseller?"
              />

              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                You do not need to purchase hundreds of credits before understanding how the reseller programme works. Start by reviewing the minimum requirement, the credit rules, and the responsibilities involved.
              </p>

              <div className="rounded-2xl sky-gradient-soft border border-border px-5 py-4 font-display text-base sm:text-lg font-medium text-text-primary">
                The stated minimum purchase for creating a reseller panel is 120 credits.
              </div>

              <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                The 120-credit requirement gives you a clear starting point. Your actual business needs will depend on customer demand and the subscription durations you offer.
              </p>
            </div>

            <div data-reveal className="lg:col-span-7 space-y-4">
              <p className="font-display text-lg font-medium text-text-primary">
                Before you apply, make sure you understand these points:
              </p>
              <ul className="space-y-3.5">
                {resellerRequirements.map((req, idx) => (
                  <li
                    key={req.lead}
                    className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft flex items-start gap-4"
                  >
                    <span className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full sky-gradient-bg font-mono text-xs font-medium text-white shadow-sm">
                      0{idx + 1}
                    </span>
                    <p className="text-[15px] text-text-secondary leading-relaxed">
                      <strong className="font-display font-medium text-text-primary mr-1.5">
                        {req.lead}
                      </strong>
                      {req.text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          06. HOW TO GET YOUR RESELLER PANEL (5 STEPS) + PRACTICAL TIPS
          ===================================================================== */}
      <section ref={stepsRef} id="how-to-apply" className="py-16 sm:py-24 lg:py-28">
        <div className="site-container">
          <div data-reveal className="max-w-3xl mb-12">
            <SectionHeader
              index="06"
              eyebrow="5-STEP APPLICATION"
              title="How to Get Your Sky Glass IPTV Reseller Panel"
            />
            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed mt-3">
              Follow these steps to understand the application and setup process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {resellerSteps.map((st, idx) => (
              <article
                key={st.stepLabel}
                data-reveal
                className={`rounded-3xl border border-border bg-bg-base p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-card-hover flex flex-col justify-between gap-4 ${
                  idx === 4 ? 'md:col-span-2 lg:col-span-2 sky-frame-border' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <RealisticIcon name={st.icon} tone={st.tone} size="md" />
                  <span className="inline-flex rounded-full sky-gradient-soft border border-border px-3.5 py-1 font-mono text-xs font-medium text-accent-text">
                    {st.stepLabel}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-medium tracking-[-0.018em] text-text-primary mb-2">
                    {st.title}
                  </h3>
                  <p className="text-[15px] text-text-secondary leading-relaxed">
                    {st.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div data-reveal className="mb-16 sm:mb-20">
            <Button variant="primary" href="/#contact">
              Contact Us
            </Button>
          </div>

          {/* Practical Tips Sub-band */}
          <div
            data-reveal
            className="rounded-[32px] border border-border bg-bg-raised p-7 sm:p-10 shadow-soft"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary mb-7">
              Practical Tips for Managing Your UK IPTV Reseller Customers
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {practicalTips.map((tip) => (
                <div
                  key={tip.text}
                  className="flex items-center gap-3.5 rounded-full border border-border bg-bg-base px-4 py-3 shadow-soft"
                >
                  <RealisticIcon name={tip.icon} tone={tip.tone} size="sm" />
                  <span className="text-sm sm:text-[15px] font-medium text-text-primary leading-snug pr-2">
                    {tip.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          07. RESELLER PANEL VS REGULAR IPTV SUBSCRIPTION
          ===================================================================== */}
      <section ref={vsRef} className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-10 items-end">
            <div data-reveal className="lg:col-span-7">
              <SectionHeader
                index="07"
                eyebrow="ACCOUNT COMPARISON"
                title="Sky Glass IPTV Reseller Panel vs a Regular IPTV Subscription"
              />
            </div>
            <div data-reveal className="lg:col-span-5">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                A regular subscription and a reseller account serve different purposes. Choose the option that matches what you want to do.
              </p>
            </div>
          </div>

          {/* Desktop / Tablet 3-Column Rounded Table */}
          <div
            data-reveal
            className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden mb-8"
          >
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="sky-gradient-soft border-b border-border">
                  <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                    Feature
                  </th>
                  <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                    Regular IPTV Subscription
                  </th>
                  <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-accent-text">
                    Reseller Account
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparisonVsRegularRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-bg-raised/70 transition-colors">
                    <td className="py-4 px-6 font-display font-medium text-text-primary">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-[15px] text-text-secondary">
                      {row.regular}
                    </td>
                    <td className="py-4 px-6 text-[15px] font-medium text-text-primary">
                      {row.reseller}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Comparison Cards */}
          <div data-reveal className="sm:hidden space-y-3.5 mb-8">
            {comparisonVsRegularRows.map((row) => (
              <div
                key={row.feature}
                className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft space-y-2.5"
              >
                <div className="font-display text-lg font-medium text-text-primary border-b border-border pb-2">
                  {row.feature}
                </div>
                <div className="text-sm text-text-secondary">
                  <span className="eyebrow-mono text-[10px] block mb-0.5">
                    Regular IPTV Subscription
                  </span>
                  {row.regular}
                </div>
                <div className="text-sm font-medium text-text-primary pt-1">
                  <span className="eyebrow-mono text-[10px] text-accent-text block mb-0.5">
                    Reseller Account
                  </span>
                  {row.reseller}
                </div>
              </div>
            ))}
          </div>

          <p data-reveal className="text-[15px] sm:text-base text-text-secondary leading-relaxed max-w-4xl">
            If you only want IPTV access for personal use, a regular subscription may be more suitable. If you want to manage subscriptions for customers, explore the IPTV Sky Glass reseller option and confirm its requirements.
          </p>
        </div>
      </section>

      {/* =====================================================================
          08. RESELLER SUPPORT AND ASSISTANCE
          ===================================================================== */}
      <section ref={supportRef} data-ga-section="reseller_support" className="py-16 sm:py-24 lg:py-28">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div data-reveal className="lg:col-span-5 space-y-5">
              <SectionHeader
                index="08"
                eyebrow="PARTNER DESK"
                title="Sky Glass IPTV Reseller Support and Assistance"
              />

              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                Whether you are opening your first reseller panel or already managing customer subscriptions, understanding the available support process is important.
              </p>

              <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                Before purchasing, confirm the support channels, operating hours, and assistance included with your reseller arrangement.
              </p>

              <div className="pt-2">
                <Button
                  variant="primary"
                  href={getWhatsAppUrl(WA_MESSAGES.resellerTeamSupport)}
                  external
                >
                  Contact the Reseller Team
                </Button>
              </div>
            </div>

            <div
              data-reveal
              className="lg:col-span-7 rounded-3xl sky-frame-border bg-bg-base p-6 sm:p-8 shadow-soft"
            >
              <p className="font-display text-lg sm:text-xl font-medium text-text-primary mb-5">
                You can contact the reseller team to discuss:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {resellerSupportTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-3 rounded-2xl bg-bg-raised border border-border p-3.5 text-sm text-text-secondary leading-snug"
                  >
                    <RealisticIcon name="check" tone="emerald" size="xs" className="mt-0.5" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          09. FREQUENTLY ASKED QUESTIONS (12 RESELLER Q&As)
          ===================================================================== */}
      <section ref={faqRef} id="reseller-faq" className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div data-reveal className="lg:col-span-4 lg:sticky lg:top-24">
              <SectionHeader
                index="09"
                eyebrow="RESELLER FAQ"
                title="Frequently Asked Questions"
              />
            </div>

            <div data-reveal className="lg:col-span-8">
              <Accordion>
                {resellerFaqs.map((item, idx) => (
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
          10. VERIFIED CLIENT WHATSAPP FEEDBACK
          ===================================================================== */}
      <Testimonials index="10" surface="base" id="reseller-reviews" />

      {/* =====================================================================
          11. CLOSING UK RESELLER BANNER
          ===================================================================== */}
      <section ref={closingRef} data-ga-section="reseller_cta" className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div
            data-reveal
            className="rounded-[34px] sky-frame-border bg-bg-base p-7 sm:p-10 lg:p-14 shadow-glow grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <RealisticIcon name="crown" tone="sky-spectrum" size="md" />
                <span className="eyebrow-pill">120 CREDITS STARTING MINIMUM</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.028em] text-text-primary">
                Build Your Customer Base with a Sky Glass IPTV Reseller Panel in the UK
              </h2>
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
                Build your customer base with a clear credit structure and a dedicated reseller management portal. Start with the minimum 120-credit requirement, learn how the panel works, and organise customer subscriptions and renewals through one convenient dashboard.
              </p>
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
                Whether you are exploring IPTV reselling for the first time or managing an existing customer base, contact our team to understand the current credit prices and reseller conditions.
              </p>
              <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed measure-copy">
                Review the credit policy, confirm the current reseller terms, and make sure the programme fits your business plans before you join.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3.5">
              <Button
                variant="primary"
                href={getWhatsAppUrl(WA_MESSAGES.resellerBecomeBottom)}
                external
                className="w-full"
              >
                Become a Sky Glass IPTV Reseller
              </Button>
              <Button
                variant="secondary"
                href={getWhatsAppUrl(WA_MESSAGES.resellerAskBottom)}
                external
                className="w-full"
              >
                Ask About the Reseller Panel
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
