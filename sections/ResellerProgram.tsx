'use client';

import { useRef } from 'react';
import Button from '@/components/Button';
import SectionHeader from '@/components/SectionHeader';
import RealisticIcon, { type IconTone, type RealisticIconName } from '@/components/RealisticIcon';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';
import { useSectionReveal } from '@/lib/motion';

const benefits: {
  title: string;
  description: string;
  icon: RealisticIconName;
  tone: IconTone;
}[] = [
  {
    title: 'Wholesale Credit Options',
    description:
      'Access reseller credits at competitive rates and set your earnings based on your chosen selling prices.',
    icon: 'payment',
    tone: 'amber-rose',
  },
  {
    title: 'Dedicated Reseller Panel',
    description:
      'Manage customer accounts, subscription details, and available credits from one convenient dashboard.',
    icon: 'reseller',
    tone: 'cobalt-violet',
  },
  {
    title: 'Simple Subscription Activation',
    description:
      'Create and manage customer subscriptions using the tools available in your reseller panel.',
    icon: 'rocket',
    tone: 'rose-orchid',
  },
  {
    title: 'Reseller Support',
    description:
      'Get assistance with account management, setup questions, and common technical issues.',
    icon: 'support',
    tone: 'orchid-cobalt',
  },
  {
    title: 'Marketing Assistance',
    description:
      'Use available promotional materials to introduce your Sky Glass IPTV reseller service to potential customers.',
    icon: 'megaphone',
    tone: 'amber-rose',
  },
  {
    title: 'Business Flexibility',
    description:
      'Grow your customer base at your own pace and manage your reseller activities from a convenient online platform.',
    icon: 'crown',
    tone: 'sky-spectrum',
  },
];

export default function ResellerProgram() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} id="reseller" className="py-16 sm:py-24 lg:py-28 bg-bg-alternate">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 5 Columns */}
          <div data-reveal className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <SectionHeader
              index="09"
              eyebrow="BECOME OUR PARTNER"
              title="Start Your Sky Glass IPTV Reseller Business"
            />

            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
              Grow your business with the Sky Glass IPTV reseller programme. Offer IPTV subscription plans to your customers, manage accounts through a dedicated reseller panel, and build your own customer base. Get the tools and guidance you need to manage your reseller activities without handling the technical infrastructure yourself.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
              <Button variant="primary" href={getWhatsAppUrl(WA_MESSAGES.reseller)} external>
                Get Skyglass IPTV Reseller Panel
              </Button>
              <Button variant="secondary" href="/reseller/">
                Explore Reseller Programme
              </Button>
            </div>
          </div>

          {/* Right 7 Columns */}
          <div className="lg:col-span-7">
            <div
              data-reveal
              className="inline-flex items-center gap-3 rounded-full bg-bg-base border border-border px-5 py-2.5 shadow-soft mb-6"
            >
              <RealisticIcon name="reseller" tone="sky-spectrum" size="xs" />
              <h3 className="font-display text-base sm:text-lg font-medium text-text-primary">
                Sky Glass IPTV Reseller Panel Benefits
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {benefits.map((benefit, idx) => (
                <article
                  key={benefit.title}
                  data-reveal
                  className="rounded-3xl border border-border bg-bg-base p-6 shadow-soft transition-all duration-300 ease-editorial hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-card-hover"
                >
                  <div className="flex items-center justify-between mb-4">
                    <RealisticIcon name={benefit.icon} tone={benefit.tone} size="md" />
                    <span className="inline-flex rounded-full bg-bg-raised border border-border px-3 py-1 font-mono text-xs text-accent-text">
                      0{idx + 1}
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-medium text-text-primary mb-2 tracking-[-0.015em]">
                    {benefit.title}
                  </h4>
                  <p className="text-[15px] text-text-secondary leading-relaxed">
                    {benefit.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
