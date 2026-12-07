'use client';

import { useRef } from 'react';
import Button from '@/components/Button';
import SectionHeader from '@/components/SectionHeader';
import RealisticIcon, { type IconTone, type RealisticIconName } from '@/components/RealisticIcon';
import TierToggle, { usePricingTier, type PlanTier } from '@/components/TierToggle';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';
import { useSectionReveal } from '@/lib/motion';

interface ComparisonRow {
  subscription: string;
  originalPrice: string;
  price: string;
  monthly: string;
  suitable: string;
  icon: RealisticIconName;
  tone: IconTone;
  highlight?: boolean;
}

const comparisonByTier: Record<PlanTier, ComparisonRow[]> = {
  standard: [
    {
      subscription: '1 Month',
      originalPrice: '£10',
      price: '£8.50',
      monthly: '£8.50/month',
      suitable: 'New users looking for a flexible starting option.',
      icon: 'play-live',
      tone: 'amber-rose',
    },
    {
      subscription: '3 Months',
      originalPrice: '£20',
      price: '£17',
      monthly: '£5.67/month',
      suitable: 'Regular viewers looking for better monthly value.',
      icon: 'plans',
      tone: 'rose-orchid',
    },
    {
      subscription: '6 Months',
      originalPrice: '£30',
      price: '£25.50',
      monthly: '£4.25/month',
      suitable: 'Users who prefer extended access.',
      icon: 'tv-4k',
      tone: 'orchid-cobalt',
    },
    {
      subscription: '12 Months',
      originalPrice: '£50',
      price: '£42.50',
      monthly: '£3.54/month',
      suitable: 'Long-term users looking for the lowest monthly cost.',
      icon: 'crown',
      tone: 'sky-spectrum',
      highlight: true,
    },
  ],
  premium: [
    {
      subscription: '1 Month',
      originalPrice: '£15',
      price: '£12.75',
      monthly: '£12.75/month',
      suitable: 'New users looking for a flexible starting option.',
      icon: 'play-live',
      tone: 'amber-rose',
    },
    {
      subscription: '3 Months',
      originalPrice: '£30',
      price: '£25.50',
      monthly: '£8.50/month',
      suitable: 'Regular viewers looking for better monthly value.',
      icon: 'plans',
      tone: 'rose-orchid',
    },
    {
      subscription: '6 Months',
      originalPrice: '£50',
      price: '£42.50',
      monthly: '£7.08/month',
      suitable: 'Users who prefer extended access.',
      icon: 'tv-4k',
      tone: 'orchid-cobalt',
    },
    {
      subscription: '12 Months',
      originalPrice: '£80',
      price: '£68',
      monthly: '£5.67/month',
      suitable: 'Long-term users looking for the lowest monthly cost.',
      icon: 'crown',
      tone: 'sky-spectrum',
      highlight: true,
    },
  ],
};

export default function PriceComparison() {
  const sectionRef = useRef<HTMLElement>(null);
  const { tier } = usePricingTier();
  useSectionReveal(sectionRef);

  const comparisonRows = comparisonByTier[tier];

  return (
    <section ref={sectionRef} id="compare" className="py-16 sm:py-24 bg-bg-raised">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-8 items-end">
          <div data-reveal className="lg:col-span-7">
            <SectionHeader
              index="02"
              eyebrow="PRICE COMPARISON"
              title="Compare Skyglass IPTV Subscription Prices"
            />
          </div>
          <div data-reveal className="lg:col-span-5">
            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
              Choose the Sky Glass IPTV subscription that suits your viewing needs and budget. Whether you want a short-term option or a full year of access, compare the available plans and find the right option.
            </p>
          </div>
        </div>

        {/* Synchronized Round Tier Toggle */}
        <div data-reveal className="mb-8">
          <TierToggle layoutId="compare-tier-pill" />
        </div>

        {/* Soft Curved Table Container on sm+ */}
        <div
          data-reveal
          className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden mb-9"
        >
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="sky-gradient-soft border-b border-border">
                <th scope="col" className="py-4 px-6 eyebrow-mono">
                  Subscription
                </th>
                <th scope="col" className="py-4 px-6 eyebrow-mono">
                  Price
                </th>
                <th scope="col" className="py-4 px-6 eyebrow-mono">
                  Monthly Equivalent
                </th>
                <th scope="col" className="py-4 px-6 eyebrow-mono">
                  Suitable For
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {comparisonRows.map((row) => (
                <tr
                  key={row.subscription}
                  className={`transition-colors ${
                    row.highlight ? 'sky-gradient-soft' : 'hover:bg-bg-raised/70'
                  }`}
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <RealisticIcon name={row.icon} tone={row.tone} size="sm" />
                      <span className="font-display font-medium text-text-primary">
                        {row.subscription}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm text-text-secondary line-through">
                        {row.originalPrice}
                      </span>
                      <span className="font-display text-xl font-medium text-text-primary">
                        {row.price}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center rounded-full px-3.5 py-1 font-mono text-xs font-medium ${
                        row.highlight
                          ? 'sky-gradient-bg text-white shadow-sm'
                          : 'bg-bg-raised text-text-primary border border-border'
                      }`}
                    >
                      {row.monthly}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-[15px] text-text-secondary">
                    {row.suitable}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile (<640px) Soft Rounded Cards */}
        <div data-reveal className="sm:hidden space-y-4 mb-8">
          {comparisonRows.map((row) => (
            <div
              key={row.subscription}
              className={`rounded-3xl p-5 shadow-soft ${
                row.highlight
                  ? 'sky-frame-border bg-bg-base shadow-glow'
                  : 'border border-border bg-bg-base'
              }`}
            >
              <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-border">
                <div className="flex items-center gap-3">
                  <RealisticIcon name={row.icon} tone={row.tone} size="sm" />
                  <span className="font-display text-lg font-medium text-text-primary">
                    {row.subscription}
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-sm text-text-secondary line-through">
                    {row.originalPrice}
                  </span>
                  <span className="font-display text-2xl font-medium text-text-primary">
                    {row.price}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="eyebrow-mono">Monthly Equivalent</span>
                <span
                  className={`inline-flex rounded-full px-3 py-1 font-mono ${
                    row.highlight
                      ? 'sky-gradient-bg text-white font-medium'
                      : 'bg-bg-raised text-text-primary border border-border'
                  }`}
                >
                  {row.monthly}
                </span>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                <span className="eyebrow-mono block text-[10px] mb-1">Suitable For</span>
                {row.suitable}
              </p>
            </div>
          ))}
        </div>

        <div data-reveal className="flex items-center">
          <Button variant="primary" href={getWhatsAppUrl(WA_MESSAGES.subscriptionCompare(tier))} external>
            WhatsApp Us for Subscription
          </Button>
        </div>
      </div>
    </section>
  );
}
