'use client';

import { useRef } from 'react';
import SectionHeader from '@/components/SectionHeader';
import RealisticIcon, { type IconTone, type RealisticIconName } from '@/components/RealisticIcon';
import { useSectionReveal } from '@/lib/motion';

const servicePillars: {
  text: string;
  icon: RealisticIconName;
  tone: IconTone;
}[] = [
  { text: 'Quick IPTV Subscription Activation', icon: 'rocket', tone: 'amber-rose' },
  { text: 'Secure Payment Options', icon: 'payment', tone: 'rose-orchid' },
  { text: 'Flexible Subscription Plans', icon: 'plans', tone: 'orchid-cobalt' },
  { text: 'Free IPTV Trial Available', icon: 'play-live', tone: 'sky-spectrum' },
];

const keyMetrics: {
  figure: string;
  label: string;
  full: string;
  icon: RealisticIconName;
  tone: IconTone;
  featured?: boolean;
}[] = [
  {
    figure: '20K+',
    label: 'Live TV Channels',
    full: '20K+ Live TV Channels',
    icon: 'tv-4k',
    tone: 'amber-rose',
  },
  {
    figure: '100K+',
    label: 'Movies & TV Series',
    full: '100K+ Movies & TV Series',
    icon: 'cinema',
    tone: 'rose-orchid',
  },
  {
    figure: '4K',
    label: 'Ultra HD Streaming',
    full: '4K Ultra HD Streaming',
    icon: 'uhd-4k',
    tone: 'orchid-cobalt',
  },
  {
    figure: '99.9%',
    label: 'Service Uptime',
    full: '99.9% Service Uptime',
    icon: 'shield-bolt',
    tone: 'sky-spectrum',
    featured: true,
  },
  {
    figure: '5',
    label: 'Supported Connections',
    full: '5 Supported Connections',
    icon: 'devices',
    tone: 'cobalt-violet',
  },
  {
    figure: '24/7',
    label: 'Customer Support',
    full: '24/7 Customer Support',
    icon: 'support',
    tone: 'rose-orchid',
  },
];

export default function BenefitsGlance() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 lg:py-28 bg-bg-raised">
      <div className="site-container">
        <div data-reveal className="mb-12 lg:mb-14 max-w-3xl">
          <SectionHeader
            index="11"
            eyebrow="AT A GLANCE"
            title="Sky Glass IPTV Benefits and Features at a Glance"
          />
        </div>

        {/* 6 Charming Soft Rounded Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {keyMetrics.map((metric) => (
            <div
              key={metric.full}
              data-reveal
              className={`rounded-3xl p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover flex items-center justify-between gap-4 ${
                metric.featured
                  ? 'sky-frame-border bg-bg-base'
                  : 'border border-border bg-bg-base'
              }`}
            >
              <div>
                <span
                  className={`block font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.04em] leading-none mb-2 ${
                    metric.featured ? 'sky-gradient-text' : 'text-text-primary'
                  }`}
                >
                  {metric.figure}
                </span>
                <span className="text-[15px] text-text-secondary font-medium">
                  {metric.label}
                </span>
              </div>
              <RealisticIcon name={metric.icon} tone={metric.tone} size="lg" />
            </div>
          ))}
        </div>

        {/* 4 Rounded Service Pillar Capsules */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {servicePillars.map((pillar) => (
            <div
              key={pillar.text}
              data-reveal
              className="flex items-center gap-3.5 rounded-full border border-border bg-bg-base px-4 py-3 shadow-soft transition-transform duration-200 hover:-translate-y-0.5"
            >
              <RealisticIcon name={pillar.icon} tone={pillar.tone} size="sm" />
              <span className="text-[14px] sm:text-[15px] font-medium text-text-primary leading-snug pr-2">
                {pillar.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
