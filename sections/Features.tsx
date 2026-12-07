'use client';

import { useRef } from 'react';
import SectionHeader from '@/components/SectionHeader';
import FeatureBlock from '@/components/FeatureBlock';
import Button from '@/components/Button';
import RealisticIcon, { type IconTone, type RealisticIconName } from '@/components/RealisticIcon';
import { useSectionReveal } from '@/lib/motion';

const features: {
  number: string;
  title: string;
  description: string;
  icon: RealisticIconName;
  tone: IconTone;
  span: string;
  featured?: boolean;
}[] = [
  {
    number: '1.',
    title: 'Extensive Entertainment Library',
    description:
      'Explore a wide selection of live TV channels, movies, and TV series, bringing different entertainment categories together through your Sky Glass IPTV experience.',
    icon: 'cinema',
    tone: 'amber-rose',
    span: 'lg:col-span-7',
    featured: true,
  },
  {
    number: '2.',
    title: 'HD, Full HD & 4K Streaming',
    description:
      'Enjoy available streaming quality options, including HD, Full HD, and 4K, depending on your device, internet connection, and content availability.',
    icon: 'uhd-4k',
    tone: 'orchid-cobalt',
    span: 'lg:col-span-5',
  },
  {
    number: '3.',
    title: 'Anti-Freeze Technology',
    description:
      'Experience smoother IPTV streaming with anti-freeze technology designed to help reduce interruptions and buffering during supported live TV and on-demand playback.',
    icon: 'shield-bolt',
    tone: 'cobalt-violet',
    span: 'lg:col-span-4',
  },
  {
    number: '4.',
    title: 'EPG & 7-Day Catch-Up',
    description:
      'Stay informed with an Electronic Programme Guide (EPG) and access supported catch-up content, making it easier to follow programmes and revisit recent broadcasts.',
    icon: 'epg-clock',
    tone: 'rose-orchid',
    span: 'lg:col-span-4',
  },
  {
    number: '5.',
    title: 'Easy Installation & Setup',
    description:
      'Get started with easy IPTV Sky Glass app installation guidance, helping you configure compatible devices without unnecessary technical complications or confusing instructions.',
    icon: 'rocket',
    tone: 'amber-rose',
    span: 'lg:col-span-4',
  },
  {
    number: '6.',
    title: 'Flexible IPTV Subscription Plans',
    description:
      'Choose from 1, 3, 6, and 12-month Sky Glass IPTV subscription plans to find an option that matches your viewing preferences and budget.',
    icon: 'plans',
    tone: 'orchid-cobalt',
    span: 'lg:col-span-5',
  },
  {
    number: '7.',
    title: 'Multi-Device Compatibility',
    description:
      'Access your IPTV experience on supported Firestick, Android, and other compatible devices, with connection limits depending on your selected subscription plan.',
    icon: 'devices',
    tone: 'sky-spectrum',
    span: 'lg:col-span-7',
    featured: true,
  },
  {
    number: '8.',
    title: 'Helpful Customer Support',
    description:
      'Get assistance with installation, account access, and common technical issues so you can find clear answers whenever you need help.',
    icon: 'support',
    tone: 'rose-orchid',
    span: 'lg:col-span-12',
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} id="features" className="py-16 sm:py-24 lg:py-28">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 lg:mb-16 items-end">
          <div data-reveal className="lg:col-span-7">
            <SectionHeader
              index="04"
              eyebrow="WHY UK VIEWERS CHOOSE US"
              title="Why Do Millions of Users Trust Our IPTV Service in the UK?"
            />
          </div>
          <div data-reveal className="lg:col-span-5">
            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
              Discover what makes Sky Glass IPTV worth exploring. From an easy-to-use Sky Glass app to flexible subscription options, we focus on making your IPTV streaming experience simple and convenient.
            </p>
          </div>
        </div>

        {/* Varied Soft Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 mb-12 lg:mb-14">
          {features.map((item) => (
            <FeatureBlock
              key={item.number}
              number={item.number}
              title={item.title}
              description={item.description}
              icon={item.icon}
              tone={item.tone}
              featured={item.featured}
              className={item.span}
            />
          ))}
        </div>

        {/* Charming Rounded Callout Banner */}
        <div
          data-reveal
          className="rounded-[32px] sky-frame-border-raised bg-bg-raised p-7 sm:p-10 lg:p-12 shadow-glow grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
        >
          <div className="lg:col-span-7 flex flex-col sm:flex-row items-start gap-5">
            <RealisticIcon name="play-live" tone="sky-spectrum" size="lg" />
            <div className="space-y-2">
              <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
                Ready to Explore Sky Glass IPTV?
              </h3>
              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
                Choose your preferred subscription, explore the available features, and get started with a plan that suits your entertainment needs.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3.5">
            <Button variant="primary" href="/installation-guide/">
              View Skyglass IPTV Installation Guide
            </Button>
            <Button variant="secondary" href="#pricing">
              Get Started Today
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
