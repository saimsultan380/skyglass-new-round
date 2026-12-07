'use client';

import { useRef } from 'react';
import Button from '@/components/Button';
import SectionHeader from '@/components/SectionHeader';
import RealisticIcon from '@/components/RealisticIcon';
import { getWhatsAppUrl, WA_MESSAGES, WHATSAPP_NUMBER_DISPLAY } from '@/lib/whatsapp';
import { useSectionReveal } from '@/lib/motion';

const contactChannels = [
  {
    icon: 'whatsapp' as const,
    tone: 'emerald' as const,
    tag: WHATSAPP_NUMBER_DISPLAY,
    title: 'WhatsApp Subscription & Setup',
    description:
      'Message our team directly on WhatsApp for quick plan activation, login delivery, and step-by-step device assistance.',
    ctaLabel: 'WhatsApp Us for Subscription',
    href: getWhatsAppUrl(WA_MESSAGES.subscriptionContact),
    primary: true,
  },
  {
    icon: 'play-live' as const,
    tone: 'sky-spectrum' as const,
    tag: 'TEST YOUR DEVICE FIRST',
    title: 'Request a 24-Hour Free Trial',
    description:
      'Test streaming quality, channel stability, and player compatibility on your Smart TV, Firestick, or Android device before choosing a plan.',
    ctaLabel: 'Get a 24-hour Free Trial',
    href: getWhatsAppUrl(WA_MESSAGES.trialContact),
    primary: false,
  },
  {
    icon: 'support' as const,
    tone: 'rose-orchid' as const,
    tag: '24/7 CUSTOMER SUPPORT',
    title: 'Technical & Account Help Desk',
    description:
      'Get assistance with installation, account access, reseller enquiries, and common technical issues whenever you need clear answers.',
    ctaLabel: 'Contact Customer Support',
    href: getWhatsAppUrl(WA_MESSAGES.support),
    primary: false,
  },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-20 sm:py-24 lg:py-32 bg-bg-raised overflow-hidden"
    >
      {/* Ambient soft logo-palette glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] opacity-60"
        style={{
          background:
            'radial-gradient(50% 60% at 15% 100%, rgba(253, 41, 123, 0.10) 0%, transparent 70%), radial-gradient(50% 60% at 85% 100%, rgba(75, 91, 255, 0.12) 0%, transparent 70%)',
        }}
      />

      <div className="site-container relative">
        {/* Header Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 lg:mb-14 items-end">
          <div data-reveal className="lg:col-span-7">
            <SectionHeader
              index="14"
              eyebrow="GET IN TOUCH"
              title="Contact Us & Start Streaming With Sky Glass IPTV"
            />
          </div>
          <div data-reveal className="lg:col-span-5">
            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
              Enjoy a simple Sky Glass IPTV experience with quick activation, easy setup, and helpful support across compatible UK devices.
            </p>
          </div>
        </div>

        {/* 3 Charming Contact Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 mb-8">
          {contactChannels.map((channel) => (
            <article
              key={channel.title}
              data-reveal
              className={`flex flex-col justify-between rounded-3xl p-7 sm:p-8 transition-all duration-300 ease-editorial hover:-translate-y-1.5 hover:shadow-card-hover ${
                channel.primary
                  ? 'sky-frame-border bg-bg-base shadow-glow'
                  : 'border border-border bg-bg-base shadow-soft hover:border-accent/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <RealisticIcon name={channel.icon} tone={channel.tone} size="lg" />
                  <span className="inline-flex rounded-full sky-gradient-soft border border-border px-3.5 py-1 font-mono text-[11px] font-medium text-text-primary">
                    {channel.tag}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-text-primary mb-3">
                  {channel.title}
                </h3>

                <p className="text-[15px] text-text-secondary leading-relaxed mb-7">
                  {channel.description}
                </p>
              </div>

              <Button
                variant={channel.primary ? 'primary' : 'secondary'}
                href={channel.href}
                external
                className="w-full"
              >
                {channel.ctaLabel}
              </Button>
            </article>
          ))}
        </div>

        {/* Bottom Reassurance Pill Strip */}
        <div
          data-reveal
          className="rounded-3xl border border-border bg-bg-base px-6 py-5 shadow-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-sm text-text-secondary">
            <span className="inline-flex items-center gap-2 font-medium text-text-primary">
              <RealisticIcon name="check" tone="emerald" size="xs" />
              Quick IPTV Subscription Activation
            </span>
            <span className="inline-flex items-center gap-2 font-medium text-text-primary">
              <RealisticIcon name="check" tone="amber-rose" size="xs" />
              Email &amp; WhatsApp Credential Delivery
            </span>
            <span className="inline-flex items-center gap-2 font-medium text-text-primary">
              <RealisticIcon name="check" tone="orchid-cobalt" size="xs" />
              24/7 Setup &amp; Login Guidance
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
            <Button variant="secondary" href="/contact/">
              Open Enquiry Form
            </Button>
            <Button variant="text" href="#pricing">
              Compare Plans First
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
