'use client';

import { useRef } from 'react';
import Button from '@/components/Button';
import SectionHeader from '@/components/SectionHeader';
import RealisticIcon, { type IconTone, type RealisticIconName } from '@/components/RealisticIcon';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';
import { useSectionReveal } from '@/lib/motion';

const steps: {
  stepTag: string;
  numeral: string;
  kicker: string | null;
  title: string;
  description: string;
  icon: RealisticIconName;
  tone: IconTone;
}[] = [
  {
    stepTag: 'STEP 01',
    numeral: '01',
    kicker: null,
    title: 'CHOOSE YOUR PLAN',
    description:
      'Select your preferred Sky Glass IPTV subscription plan from the available 1, 3, 6, or 12-month options. Choose the connection option that suits your viewing needs.',
    icon: 'plans',
    tone: 'amber-rose',
  },
  {
    stepTag: 'STEP 02',
    numeral: '02',
    kicker: null,
    title: 'COMPLETE YOUR PAYMENT',
    description:
      'Complete your order using one of the payment methods available. Follow the payment instructions to ensure your subscription request is processed successfully.',
    icon: 'payment',
    tone: 'rose-orchid',
  },
  {
    stepTag: 'STEP 03',
    numeral: '03',
    kicker: 'RECEIVE YOUR SKY GLASS IPTV LOGIN',
    title: 'GET YOUR LOGIN DETAILS',
    description:
      'Once your payment is confirmed, receive your Skyglass IPTV login credentials and installation instructions through your registered email or WhatsApp, depending on the delivery method offered.',
    icon: 'key',
    tone: 'orchid-cobalt',
  },
  {
    stepTag: 'STEP 04',
    numeral: '04',
    kicker: 'START WATCHING IPTV',
    title: 'CONNECT AND ENJOY',
    description:
      'Open a compatible IPTV player on your supported device, enter your Sky Glass IPTV login details, and follow the setup instructions to access available live TV, movies, series, and on-demand entertainment.',
    icon: 'play-live',
    tone: 'sky-spectrum',
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} id="guide" className="py-16 sm:py-24 lg:py-28">
      <div className="site-container">
        <div data-reveal className="max-w-4xl mb-12 lg:mb-16">
          <SectionHeader
            index="08"
            eyebrow="HOW IT WORKS - 4 EASY STEPS to Get IPTV Skyglass"
            title="START STREAMING WITH SKY GLASS IPTV IN FOUR SIMPLE STEPS"
          />
        </div>

        {/* 4 Charming Soft Rounded Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 mb-12">
          {steps.map((step) => (
            <article
              key={step.stepTag}
              data-reveal
              className="group flex flex-col justify-between rounded-3xl border border-border bg-bg-base p-6 sm:p-7 shadow-soft transition-all duration-300 ease-editorial hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-card-hover"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <RealisticIcon name={step.icon} tone={step.tone} size="lg" />
                  <span className="inline-flex rounded-full sky-gradient-soft border border-border px-3.5 py-1 font-mono text-xs font-medium text-text-primary">
                    {step.stepTag}
                  </span>
                </div>

                {step.kicker && (
                  <div className="eyebrow-mono text-[11px] mb-2 text-accent-text font-medium">
                    {step.kicker}
                  </div>
                )}

                <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-text-primary mb-3">
                  {step.title}
                </h3>
              </div>

              <p className="text-[15px] text-text-secondary leading-relaxed pt-2">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        <div
          data-reveal
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
        >
          <Button variant="primary" href="#contact">
            Contact Us
          </Button>
          <Button variant="secondary" href={getWhatsAppUrl(WA_MESSAGES.generalHowItWorks)} external>
            WhatsApp Us
          </Button>
        </div>
      </div>
    </section>
  );
}
