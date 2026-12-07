'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Button from '@/components/Button';
import HeroArtwork from '@/components/HeroArtwork';
import SectionHeader from '@/components/SectionHeader';
import RealisticIcon from '@/components/RealisticIcon';
import PlanCard from '@/components/PlanCard';
import TierToggle, {
  PricingTierProvider,
  usePricingTier,
} from '@/components/TierToggle';
import DeviceRow from '@/components/DeviceRow';
import Accordion, { AccordionItem } from '@/components/Accordion';
import Testimonials from '@/sections/Testimonials';
import { plansByTier } from '@/lib/pricingData';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';
import {
  annualBenefits,
  beforeBuyingChecks,
  compatibleDevicesList,
  orderSteps,
  standardCostRows,
  standardVsPremiumRows,
  subscriptionFaqs,
  trialChecks,
  watchCategories,
  whichPlanRows,
  whyRightPlanItems,
} from '@/lib/subscriptionData';
import { useSectionReveal } from '@/lib/motion';

function InteractivePricingPlansBlock() {
  const sectionRef = useRef<HTMLElement>(null);
  const { tier } = usePricingTier();
  useSectionReveal(sectionRef);

  const [oneMonth, threeMonths, sixMonths, twelveMonths] = plansByTier[tier];

  return (
    <section
      ref={sectionRef}
      id="plans"
      data-ga-section="pricing"
      className="py-16 sm:py-24 bg-bg-raised"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-10 items-end">
          <div data-reveal className="lg:col-span-7">
            <SectionHeader
              index="01"
              eyebrow="PLANS & PRICING"
              title="Sky Glass IPTV Subscription Plans and Pricing"
            />
          </div>
          <div data-reveal className="lg:col-span-5">
            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
              Find a subscription period that matches how long you want access. Compare the available plans, check the full price, and choose between shorter and longer commitments.
            </p>
          </div>
        </div>

        <div
          data-reveal
          className="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-4 mb-8 lg:mb-10"
        >
          <TierToggle layoutId="sub-page-tier-pill" />
          <span className="inline-flex items-center gap-2 rounded-full bg-bg-base border border-border px-4 py-2 text-xs text-text-secondary">
            <span className="h-2 w-2 rounded-full sky-gradient-bg" aria-hidden="true" />
            <span>
              15% Off Applied • Showing <strong className="font-medium text-text-primary capitalize">{tier}</strong>{' '}
              packages — tap any plan to order on WhatsApp
            </span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 mb-6">
          <PlanCard plan={oneMonth} />
          <PlanCard plan={threeMonths} />
          <PlanCard plan={sixMonths} />
        </div>

        <div className="mb-10">
          <PlanCard plan={twelveMonths} featured />
        </div>

        <div data-reveal>
          <Button variant="primary" href="#compare-costs">
            View Available Subscription Plans
          </Button>
        </div>
      </div>
    </section>
  );
}

export default function SubscriptionPageContent() {
  const heroRef = useRef<HTMLElement>(null);
  const whichRef = useRef<HTMLElement>(null);
  const annualRef = useRef<HTMLElement>(null);
  const watchRef = useRef<HTMLElement>(null);
  const vsRef = useRef<HTMLElement>(null);
  const devicesRef = useRef<HTMLElement>(null);
  const whyRef = useRef<HTMLElement>(null);
  const beforeRef = useRef<HTMLElement>(null);
  const faqRef = useRef<HTMLElement>(null);
  const closingRef = useRef<HTMLElement>(null);

  useSectionReveal(whichRef);
  useSectionReveal(annualRef);
  useSectionReveal(watchRef);
  useSectionReveal(vsRef);
  useSectionReveal(devicesRef);
  useSectionReveal(whyRef);
  useSectionReveal(beforeRef);
  useSectionReveal(faqRef);
  useSectionReveal(closingRef);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        el.querySelectorAll('[data-sub-hero-line]'),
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
        el.querySelectorAll('[data-sub-hero-fade]'),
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

  return (
    <PricingTierProvider>
      {/* =====================================================================
          HERO SECTION
          ===================================================================== */}
      <section
        id="top"
        ref={heroRef}
        data-ga-section="hero"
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div data-sub-hero-fade className="eyebrow-pill w-fit">
                <span className="h-2 w-2 rounded-full sky-gradient-bg" />
                <span>UK IPTV SUBSCRIPTION PLANS</span>
              </div>

              <h1 className="font-display text-[1.55rem] sm:text-[2.1rem] md:text-[2.5rem] lg:text-[2.85rem] font-medium tracking-[-0.03em] leading-[1.12] text-text-primary">
                <span className="block overflow-hidden pb-1">
                  <span data-sub-hero-line className="block">
                    <span className="sky-gradient-text">Sky Glass IPTV Subscription</span>: Buy UK IPTV Subscription{' '}
                    <span className="text-border font-normal">|</span>
                  </span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span data-sub-hero-line className="block text-accent-text">
                    Get Skyglass IPTV UK Free Trial
                  </span>
                </span>
              </h1>

              <p
                data-sub-hero-fade
                className="text-sm sm:text-[15.5px] text-text-primary leading-relaxed measure-copy"
              >
                Enjoy a flexible Sky Glass IPTV subscription with options designed around your viewing needs and preferred subscription period. Compare available packages, explore different durations, and choose an IPTV UK subscription that suits your budget and compatible devices.
              </p>

              <p
                data-sub-hero-fade
                className="text-[13.5px] sm:text-[15px] text-text-secondary leading-relaxed measure-copy"
              >
                From a one-month IPTV subscription to a full-year package, find the right way to access available live TV and on-demand entertainment. Review the features, check the connection allowance, and explore the available Skyglass IPTV subscription options before placing your order.
              </p>

              <div
                data-sub-hero-fade
                className="pt-2 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
              >
                <Button
                  variant="primary"
                  href="#plans"
                  className="min-h-[44px] sm:min-h-[48px] text-[11px] sm:text-sm px-2.5 sm:px-6 py-2.5 sm:py-3.5 whitespace-nowrap"
                >
                  Compare Plans
                </Button>
                <Button
                  variant="secondary"
                  href={getWhatsAppUrl(WA_MESSAGES.trialContact)}
                  external
                  className="min-h-[44px] sm:min-h-[48px] text-[11px] sm:text-sm px-2.5 sm:px-6 py-2.5 sm:py-3.5 whitespace-nowrap"
                >
                  Ask Free Trial UK
                </Button>
              </div>
            </div>

            {/* Right 6 Columns: Floating Liquid Glass Subscription Hero Graphic */}
            <div data-sub-hero-fade className="lg:col-span-6">
              <HeroArtwork
                src="/images/skyglass-subscription-liquid-glass-hero.webp"
                alt="Sky Glass IPTV subscription plans featuring 1 month, 3 months, 6 months, and 12 months best value UK IPTV packages"
                width={1440}
                height={960}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          01. SUBSCRIPTION PLANS & PRICING (INTERACTIVE STANDARD/PREMIUM TOGGLE)
          ===================================================================== */}
      <InteractivePricingPlansBlock />

      {/* =====================================================================
          02. WHICH PLAN SHOULD YOU CHOOSE? + COMPARE COSTS
          ===================================================================== */}
      <section ref={whichRef} id="compare-costs" data-ga-section="pricing" className="py-16 sm:py-24 lg:py-28">
        <div className="site-container space-y-16">
          {/* Part A */}
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-10 items-end">
              <div data-reveal className="lg:col-span-7">
                <SectionHeader
                  index="02"
                  eyebrow="DURATION GUIDE"
                  title="Which Sky Glass IPTV Plan Should You Choose?"
                />
              </div>
              <div data-reveal className="lg:col-span-5">
                <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                  Not sure which duration to select? Consider how often you watch, how long you want access, and how much you prefer to pay upfront.
                </p>
              </div>
            </div>

            <div
              data-reveal
              className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden mb-7"
            >
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="sky-gradient-soft border-b border-border">
                    <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                      Subscription Duration
                    </th>
                    <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                      Best Suited For
                    </th>
                    <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                      Why Choose It?
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {whichPlanRows.map((row) => (
                    <tr key={row.duration} className="hover:bg-bg-raised/70 transition-colors">
                      <td className="py-4 px-6 font-display font-medium text-text-primary">
                        {row.duration}
                      </td>
                      <td className="py-4 px-6 text-sm font-medium text-accent-text">
                        {row.suitedFor}
                      </td>
                      <td className="py-4 px-6 text-[15px] text-text-secondary">
                        {row.whyChoose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div data-reveal className="sm:hidden space-y-3 mb-7">
              {whichPlanRows.map((row) => (
                <div
                  key={row.duration}
                  className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft space-y-2"
                >
                  <div className="flex items-center justify-between border-b border-border pb-2.5">
                    <span className="font-display text-lg font-medium text-text-primary">
                      {row.duration}
                    </span>
                    <span className="rounded-full sky-gradient-soft border border-border px-3 py-0.5 text-xs font-medium text-accent-text">
                      {row.suitedFor}
                    </span>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {row.whyChoose}
                  </p>
                </div>
              ))}
            </div>

            <div data-reveal>
              <Button variant="primary" href="#plans">
                Find Your Subscription Plan
              </Button>
            </div>
          </div>

          {/* Part B: Monthly Equivalents Table */}
          <div className="pt-12 border-t border-border">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-8 items-end">
              <div data-reveal className="lg:col-span-7">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.025em] text-text-primary">
                  Compare UK IPTV Subscription Costs and Monthly Equivalents
                </h2>
              </div>
              <div data-reveal className="lg:col-span-5">
                <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                  Use this quick comparison to understand the full payment and estimated monthly cost of each Standard subscription.
                </p>
              </div>
            </div>

            <div
              data-reveal
              className="rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden mb-5"
            >
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="sky-gradient-soft border-b border-border">
                    <th scope="col" className="py-4 px-5 sm:px-6 eyebrow-mono font-medium text-text-primary">
                      Subscription
                    </th>
                    <th scope="col" className="py-4 px-5 sm:px-6 eyebrow-mono font-medium text-text-primary">
                      Price
                    </th>
                    <th scope="col" className="py-4 px-5 sm:px-6 eyebrow-mono font-medium text-text-primary">
                      Monthly Equivalent
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {standardCostRows.map((row) => (
                    <tr
                      key={row.subscription}
                      className={row.highlight ? 'sky-gradient-soft' : 'hover:bg-bg-raised/70 transition-colors'}
                    >
                      <td className="py-4 px-5 sm:px-6 font-display font-medium text-text-primary">
                        {row.subscription}
                      </td>
                      <td className="py-4 px-5 sm:px-6 font-display text-lg font-medium text-text-primary">
                        {row.price}
                      </td>
                      <td className="py-4 px-5 sm:px-6">
                        <span
                          className={`inline-flex rounded-full px-3.5 py-1 font-mono text-xs font-medium ${
                            row.highlight
                              ? 'sky-gradient-bg text-white shadow-sm'
                              : 'bg-bg-raised border border-border text-text-primary'
                          }`}
                        >
                          {row.monthly}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p data-reveal className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              Monthly equivalents are calculated by dividing the full subscription price by the number of months. They are for comparison only, not monthly instalments. Confirm the current price at checkout before paying.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. BUY 12-MONTH SUBSCRIPTION AT £3.54/MONTH (15% OFF)
          ===================================================================== */}
      <section ref={annualRef} data-ga-section="pricing" className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div
            data-reveal
            className="rounded-[34px] sky-frame-border bg-bg-base p-7 sm:p-10 lg:p-12 shadow-glow"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-10 items-start">
              <div className="lg:col-span-6 space-y-4">
                <SectionHeader
                  index="03"
                  eyebrow="BEST VALUE ANNUAL PLAN"
                  title="Buy a 12-Month Sky Glass IPTV Subscription at just £3.54/ Month"
                />
                <p className="text-[15px] sm:text-base text-text-primary leading-relaxed">
                  Choose the 12-month Sky Glass IPTV subscription for £42.50 (15% off £50) and enjoy a full year of entertainment access with one upfront payment.
                </p>
                <div className="rounded-2xl sky-gradient-soft border border-border px-4 py-3 text-sm text-text-secondary">
                  <strong className="font-display font-medium text-text-primary mr-1.5">
                    Ideal for:
                  </strong>
                  Long-term viewers looking for a convenient annual IPTV UK subscription.
                </div>
                <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                  If you regularly use IPTV, the annual plan offers a convenient way to arrange your viewing access for the year.
                </p>
                <div className="pt-2">
                  <Button
                    variant="primary"
                    href={getWhatsAppUrl(WA_MESSAGES.plans.standard['12m'])}
                    external
                  >
                    Choose the 12-Month Plan
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3">
                <p className="font-display text-lg font-medium text-text-primary mb-2">
                  Benefits of choosing the 12-month plan:
                </p>
                {annualBenefits.map((b) => (
                  <div
                    key={b.lead}
                    className="flex items-start gap-3.5 rounded-2xl bg-bg-raised border border-border p-4"
                  >
                    <RealisticIcon name={b.icon} tone={b.tone} size="sm" />
                    <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                      <strong className="font-display font-medium text-text-primary mr-1.5">
                        {b.lead}
                      </strong>
                      {b.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04. WHAT CAN YOU WATCH WITH A SKY GLASS IPTV SUBSCRIPTION?
          ===================================================================== */}
      <section ref={watchRef} className="py-16 sm:py-24 lg:py-28">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 items-end">
            <div data-reveal className="lg:col-span-7">
              <SectionHeader
                index="04"
                eyebrow="ENTERTAINMENT CATEGORIES AVAILABLE"
                title="What Can You Watch with a Sky Glass IPTV Subscription?"
              />
            </div>
            <div data-reveal className="lg:col-span-5">
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                Explore a range of entertainment categories through your Sky Glass IPTV subscription, with available content depending on your selected package.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
            {watchCategories.map((cat) => (
              <article
                key={cat.title}
                data-reveal
                className="rounded-3xl border border-border bg-bg-base p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-card-hover space-y-4"
              >
                <RealisticIcon name={cat.icon} tone={cat.tone} size="md" />
                <div>
                  <h3 className="font-display text-xl font-medium text-text-primary mb-2">
                    {cat.title}
                  </h3>
                  <p className="text-[15px] text-text-secondary leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p data-reveal className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            Channel availability, sports coverage, on-demand titles, and catch-up features depend on the package and content rights.
          </p>
        </div>
      </section>

      {/* =====================================================================
          05. STANDARD VS PREMIUM FEATURE COMPARISON
          ===================================================================== */}
      <section ref={vsRef} data-ga-section="pricing" className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div data-reveal className="max-w-3xl mb-10">
            <SectionHeader
              index="05"
              eyebrow="TIER COMPARISON"
              title="Standard vs Premium Sky Glass IPTV: Feature Comparison"
            />
          </div>

          <div
            data-reveal
            className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden mb-8"
          >
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="sky-gradient-soft border-b border-border">
                  <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                    Features
                  </th>
                  <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                    Standard Plan
                  </th>
                  <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-accent-text">
                    Premium Plan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {standardVsPremiumRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-bg-raised/70 transition-colors">
                    <td className="py-4 px-6 font-display font-medium text-text-primary">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 text-[15px] text-text-secondary">
                      {row.standard}
                    </td>
                    <td className="py-4 px-6 text-[15px] font-medium text-text-primary">
                      {row.premium}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div data-reveal className="sm:hidden space-y-3 mb-8">
            {standardVsPremiumRows.map((row) => (
              <div
                key={row.feature}
                className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft space-y-2.5"
              >
                <div className="font-display text-lg font-medium text-text-primary border-b border-border pb-2">
                  {row.feature}
                </div>
                <div className="text-sm text-text-secondary">
                  <span className="eyebrow-mono text-[10px] block mb-0.5">Standard Plan</span>
                  {row.standard}
                </div>
                <div className="text-sm font-medium text-text-primary">
                  <span className="eyebrow-mono text-[10px] text-accent-text block mb-0.5">
                    Premium Plan
                  </span>
                  {row.premium}
                </div>
              </div>
            ))}
          </div>

          <div data-reveal className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="rounded-3xl border border-border bg-bg-base p-6 shadow-soft">
              <p className="text-[15px] text-text-primary leading-relaxed">
                Choose Standard if you want an affordable subscription with the essential content included in the package.
              </p>
            </div>
            <div className="rounded-3xl sky-frame-border bg-bg-base p-6 shadow-soft">
              <p className="text-[15px] text-text-primary leading-relaxed">
                Choose Premium if you prefer a wider content selection and the additional features included in the Premium package.
              </p>
            </div>
          </div>

          <div data-reveal className="flex flex-col sm:flex-row gap-3.5">
            <Button variant="primary" href={getWhatsAppUrl(WA_MESSAGES.subPageEnquire)} external>
              WhatsApp Us
            </Button>
            <Button variant="secondary" href="/contact/">
              Contact Support
            </Button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          06. COMPATIBLE DEVICE ACCESS
          ===================================================================== */}
      <section ref={devicesRef} data-ga-section="devices" className="py-16 sm:py-24 lg:py-28">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div data-reveal className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <SectionHeader
                index="06"
                eyebrow="MULTI-DEVICE"
                title="IPTV Sky Glass Compatible Device Access"
              />
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                Use a supported IPTV player and compatible device to access your subscription. Check the recommended application and login method before ordering.
              </p>
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                The following table provides a general compatibility overview. Confirm the exact supported models before installation.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Button variant="primary" href="/installation-guide/">
                  View Installation Guide
                </Button>
                <Button variant="secondary" href="/contact/">
                  24/7 Customer Support
                </Button>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {compatibleDevicesList.map((d, idx) => (
                <DeviceRow
                  key={d.category}
                  index={String(idx + 1).padStart(2, '0')}
                  label={d.category}
                  detail={d.models}
                  icon={d.icon}
                  tone={d.tone}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          07. WHY CHOOSE THE RIGHT SUBSCRIPTION + FREE TRIAL
          ===================================================================== */}
      <section ref={whyRef} data-ga-section="value_explainer" className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container space-y-14">
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 items-end">
              <div data-reveal className="lg:col-span-7">
                <SectionHeader
                  index="07"
                  eyebrow="SMART SELECTION"
                  title="Why Choose the Right Sky Glass IPTV Subscription?"
                />
              </div>
              <div data-reveal className="lg:col-span-5">
                <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                  A suitable subscription should match your viewing requirements rather than simply offer the longest duration. Compare the available options and check the details that matter before making a decision.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {whyRightPlanItems.map((item) => (
                <article
                  key={item.title}
                  data-reveal
                  className="rounded-3xl border border-border bg-bg-base p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-card-hover space-y-4"
                >
                  <RealisticIcon name={item.icon} tone={item.tone} size="md" />
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[15px] text-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div data-reveal>
              <Button variant="secondary" href="#plans">
                Explore Available IPTV UK Subscription Options
              </Button>
            </div>
          </div>

          {/* Free Trial Callout Card */}
          <div
            data-reveal
            className="rounded-[34px] sky-frame-border bg-bg-base p-7 sm:p-10 lg:p-12 shadow-glow grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
            <div className="lg:col-span-6 space-y-4">
              <RealisticIcon name="play-live" tone="sky-spectrum" size="lg" />
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
                Want to Try the IPTV Service Before Paying?
              </h2>
              <p className="text-[15px] sm:text-base font-medium text-text-primary">
                Get Sky Glass IPTV UK Free Trial by contacting our support team.
              </p>
              <p className="text-[15px] text-text-secondary leading-relaxed">
                Choosing a subscription is easier when you can check how the service works on your own device. Ask about a Sky Glass IPTV free trial to find out whether a trial is currently available and what access it includes.
              </p>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                A trial may have different access, duration, or content from a paid subscription. Confirm these details before requesting one.
              </p>
              <div className="pt-2">
                <Button
                  variant="primary"
                  href={getWhatsAppUrl(WA_MESSAGES.trialContact)}
                  external
                >
                  Request a Sky Glass IPTV Free Trial
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl bg-bg-raised border border-border p-6 sm:p-7 space-y-4">
              <p className="font-display text-lg font-medium text-text-primary">
                If offered, use the trial to check:
              </p>
              <ul className="space-y-3">
                {trialChecks.map((chk) => (
                  <li
                    key={chk}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-text-secondary leading-snug"
                  >
                    <RealisticIcon name="check" tone="emerald" size="xs" className="mt-0.5" />
                    <span>{chk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          08. WHAT TO CHECK BEFORE BUYING + HOW TO ORDER (5 STEPS)
          ===================================================================== */}
      <section ref={beforeRef} data-ga-section="pricing" className="py-16 sm:py-24 lg:py-28">
        <div className="site-container space-y-20">
          {/* Part A: 7 Checks Before Buying */}
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 items-end">
              <div data-reveal className="lg:col-span-7">
                <SectionHeader
                  index="08"
                  eyebrow="BUYER CHECKLIST"
                  title="What to Check Before Buying an IPTV Subscription in the UK"
                />
              </div>
              <div data-reveal className="lg:col-span-5">
                <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                  Take a few moments to review the important details before completing your order. This helps you select a package that works with your device and viewing requirements.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {beforeBuyingChecks.map((item, idx) => (
                <article
                  key={item.number}
                  data-reveal
                  className={`rounded-3xl border border-border bg-bg-base p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-card-hover flex flex-col justify-between gap-4 ${
                    idx === 6 ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <RealisticIcon name={item.icon} tone={item.tone} size="md" />
                    <span className="inline-flex rounded-full bg-bg-raised border border-border px-3 py-1 font-mono text-xs font-medium text-accent-text">
                      {item.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary mb-2">
                      {item.number} {item.title}
                    </h3>
                    <p className="text-[15px] text-text-secondary leading-relaxed measure-copy">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div data-reveal>
              <Button
                variant="secondary"
                href={getWhatsAppUrl(WA_MESSAGES.subPageOrderQuestion)}
                external
              >
                Ask a Question Before Ordering
              </Button>
            </div>
          </div>

          {/* Part B: How to Order (5 Steps) */}
          <div className="pt-14 border-t border-border">
            <div data-reveal className="max-w-3xl mb-10">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.025em] text-text-primary mb-3">
                How to Order Your Sky Glass IPTV Subscription?
              </h2>
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
                Follow these simple steps to select and set up your chosen package.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {orderSteps.map((st, idx) => (
                <article
                  key={st.step}
                  data-reveal
                  className={`rounded-3xl border border-border bg-bg-raised p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-card-hover flex flex-col justify-between gap-4 ${
                    idx === 4 ? 'md:col-span-2 lg:col-span-2 sky-frame-border bg-bg-base' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <RealisticIcon name={st.icon} tone={st.tone} size="md" />
                    <span className="inline-flex rounded-full sky-gradient-soft border border-border px-3.5 py-1 font-mono text-xs font-medium text-accent-text">
                      {st.step}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary mb-2">
                      {st.title}
                    </h3>
                    <p className="text-[15px] text-text-secondary leading-relaxed">
                      {st.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div data-reveal>
              <Button
                variant="primary"
                href={getWhatsAppUrl(WA_MESSAGES.subPageEnquire)}
                external
              >
                Enquire About Your Subscription
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          09. VERIFIED CLIENT FEEDBACK
          ===================================================================== */}
      <Testimonials index="09" surface="raised" id="subscription-reviews" />

      {/* =====================================================================
          10. FREQUENTLY ASKED QUESTIONS (14 SUBSCRIPTION FAQS)
          ===================================================================== */}
      <section ref={faqRef} id="subscription-faq" className="py-16 sm:py-24 lg:py-28 bg-bg-base border-t border-border">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div data-reveal className="lg:col-span-4 lg:sticky lg:top-24">
              <SectionHeader
                index="10"
                eyebrow="SUBSCRIPTION FAQ"
                title="Frequently Asked Questions About Sky Glass IPTV Subscriptions"
              />
            </div>

            <div data-reveal className="lg:col-span-8">
              <Accordion>
                {subscriptionFaqs.map((item, idx) => (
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
          11. CLOSING SUBSCRIPTION BANNER
          ===================================================================== */}
      <section ref={closingRef} data-ga-section="pricing" className="py-16 sm:py-24 bg-bg-raised">
        <div className="site-container">
          <div
            data-reveal
            className="rounded-[34px] sky-frame-border bg-bg-base p-7 sm:p-10 lg:p-14 shadow-glow grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <RealisticIcon name="crown" tone="sky-spectrum" size="md" />
                <span className="eyebrow-pill">FLEXIBLE UK PLANS</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium tracking-[-0.028em] text-text-primary">
                Choose a Sky Glass IPTV Subscription That Suits Your Viewing Needs
              </h2>
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
                Compare the available subscription periods, check the package details, and choose an option that fits your budget and compatible device. Whether you prefer a short-term plan or a full-year subscription, review the conditions before placing your order.
              </p>
              <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed measure-copy">
                Explore the available Sky Glass IPTV subscription plans, ask about a free trial, and get the information you need to make a confident choice.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3.5">
              <Button variant="primary" href="#plans" className="w-full">
                Compare Subscription Plans
              </Button>
              <Button
                variant="secondary"
                href={getWhatsAppUrl(WA_MESSAGES.subPageTrialAvailability)}
                external
                className="w-full"
              >
                Request Trial Availability
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PricingTierProvider>
  );
}
