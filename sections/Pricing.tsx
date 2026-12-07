'use client';

import { useRef } from 'react';
import Button from '@/components/Button';
import SectionHeader from '@/components/SectionHeader';
import PlanCard from '@/components/PlanCard';
import TierToggle, { usePricingTier } from '@/components/TierToggle';
import { plansByTier } from '@/lib/pricingData';
import { useSectionReveal } from '@/lib/motion';

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const { tier } = usePricingTier();
  useSectionReveal(sectionRef);

  const [oneMonth, threeMonths, sixMonths, twelveMonths] = plansByTier[tier];

  return (
    <section ref={sectionRef} id="pricing" className="py-16 sm:py-24 lg:py-28">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-10 lg:mb-12 items-end">
          <div data-reveal className="lg:col-span-7">
            <SectionHeader
              index="01"
              eyebrow="SUBSCRIPTION PLANS"
              title="Choose the Best Sky Glass IPTV Subscription Plan"
            />
          </div>
          <div data-reveal className="lg:col-span-5 space-y-3">
            <p className="text-[15px] sm:text-base text-text-primary font-medium leading-relaxed">
              Find the best deals on IPTV Sky Glass - #1 HD Premium IPTV UK Streaming Services at the best discounted rates.
            </p>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              Starting from £8.50 per month (15% off) &amp; get the best value at £3.54/month when you choose a yearly 12-month IPTV plan.
            </p>
          </div>
        </div>

        {/* Charming Round Pill Toggle: Standard <-> Premium */}
        <div
          data-reveal
          className="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-4 mb-8 lg:mb-10"
        >
          <TierToggle layoutId="pricing-tier-pill" />
          <span className="inline-flex items-center gap-2 rounded-full bg-bg-raised border border-border px-4 py-2 text-xs text-text-secondary">
            <span className="h-2 w-2 rounded-full sky-gradient-bg" aria-hidden="true" />
            <span>
              15% Off Applied • Showing <strong className="font-medium text-text-primary capitalize">{tier}</strong>{' '}
              packages — tap any plan to order on WhatsApp
            </span>
          </span>
        </div>

        {/* 3 Standard / Premium Rounded Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 mb-6">
          <PlanCard plan={oneMonth} />
          <PlanCard plan={threeMonths} />
          <PlanCard plan={sixMonths} />
        </div>

        {/* Featured 12-Month Best Value Showcase Card */}
        <div className="mb-10 lg:mb-12">
          <PlanCard plan={twelveMonths} featured />
        </div>

        <div
          data-reveal
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
        >
          <Button variant="primary" href="#compare">
            View Skyglass IPTV Pricing
          </Button>
          <Button variant="secondary" href="#contact">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
