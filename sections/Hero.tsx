'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import Button from '@/components/Button';
import RealisticIcon from '@/components/RealisticIcon';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        el.querySelectorAll('[data-hero-line]'),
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
        el.querySelectorAll('[data-hero-fade]'),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.07,
          clearProps: 'transform,opacity',
        },
        0.32
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-24 overflow-hidden"
    >
      {/* Subtle ambient warm-to-cool top wash derived from logo palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] opacity-60"
        style={{
          background:
            'radial-gradient(60% 55% at 20% 0%, rgba(254, 144, 36, 0.10) 0%, transparent 70%), radial-gradient(55% 55% at 80% 5%, rgba(75, 91, 255, 0.12) 0%, transparent 72%)',
        }}
      />

      <div className="site-container relative">
        {/* Reduced, well-proportioned Display Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 lg:mb-10">
          <div className="lg:col-span-10">
            <h1 className="font-display text-[1.55rem] sm:text-[1.95rem] md:text-[2.35rem] lg:text-[2.65rem] xl:text-[2.95rem] font-medium tracking-[-0.028em] leading-[1.12] text-text-primary">
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block">
                  <span className="sky-gradient-text">Sky Glass IPTV</span>{' '}
                  <span className="text-border font-normal">|</span>{' '}
                  <span>Download Sky Glass App IPTV</span>
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span data-hero-line className="block text-accent-text">
                  Buy IPTV UK Subscription
                </span>
              </span>
            </h1>
          </div>
        </div>

        {/* Asymmetric 12-column editorial body + Relevant Smart TV Photo with real Logo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            <p
              data-hero-fade
              className="text-base sm:text-[17px] text-text-primary leading-relaxed measure-copy"
            >
              Discover Sky Glass IPTV and explore a convenient way to enjoy 4K IPTV UK streaming on compatible devices. Watch television, channels (BBC, Sky, ITV, and more), movies, all sports, news, web series, and more on Sky Glass IPTV.
            </p>

            <p
              data-hero-fade
              className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy"
            >
              The Sky Glass app brings together an easy-to-navigate viewing experience, while Skyglass IPTV helps users explore available entertainment options, installation guidance, and subscription information.
            </p>

            <p
              data-hero-fade
              className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy"
            >
              Viewers can use Skyglass IPTV on Smart TV, Firestick, Android, iOS, iPhone, Windows, MAG Box, Enigma2 &amp; many more. Get started with clear Sky Glass IPTV setup instructions, explore IPTV Skyglass available plans, and find the right guidance for your device.
            </p>

            {/* Realistic Mini Platform Pills — single row on mobile */}
            <div
              data-hero-fade
              className="grid grid-cols-5 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5 pt-1"
            >
              {[
                { icon: 'smart-tv' as const, tone: 'sky-spectrum' as const, name: 'Smart TV' },
                { icon: 'firestick' as const, tone: 'amber-rose' as const, name: 'Firestick' },
                { icon: 'android' as const, tone: 'emerald' as const, name: 'Android' },
                { icon: 'apple' as const, tone: 'rose-orchid' as const, name: 'iOS' },
                { icon: 'laptop' as const, tone: 'cobalt-violet' as const, name: 'Windows' },
              ].map((d) => (
                <span
                  key={d.name}
                  className="inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-2xl sm:rounded-full border border-border bg-bg-raised px-1 py-2 sm:px-3.5 sm:py-1.5 text-[10px] sm:text-xs font-medium text-text-primary shadow-soft text-center leading-tight"
                >
                  <RealisticIcon name={d.icon} tone={d.tone} size="xs" />
                  <span className="truncate max-w-full">{d.name}</span>
                </span>
              ))}
            </div>

            {/* All 3 verbatim CTAs — primary & secondary on same row on mobile with slightly smaller text */}
            <div data-hero-fade className="pt-2 space-y-2 sm:space-y-0 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
              <div className="grid grid-cols-2 gap-2 sm:contents">
                <Button
                  variant="primary"
                  href="#pricing"
                  className="min-h-[42px] sm:min-h-[48px] text-[10.5px] sm:text-sm px-2 sm:px-6 py-2.5 sm:py-3.5 text-center leading-tight sm:whitespace-nowrap"
                >
                  View IPTV Subscription Plans
                </Button>
                <Button
                  variant="secondary"
                  href={getWhatsAppUrl(WA_MESSAGES.trialHero)}
                  external
                  className="min-h-[42px] sm:min-h-[48px] text-[10.5px] sm:text-sm px-2 sm:px-6 py-2.5 sm:py-3.5 text-center leading-tight sm:whitespace-nowrap"
                >
                  Get Sky Glass IPTV Free Trial
                </Button>
              </div>
              <Button variant="text" href="#contact" className="text-xs sm:text-sm">
                Contact Us
              </Button>
            </div>
          </div>

          {/* Real Smart TV Living Room Photo with Crisp Sky Glass IPTV Logo on Screen */}
          <div data-hero-fade className="lg:col-span-7">
            <figure className="relative overflow-hidden rounded-[32px] sky-frame-border-raised shadow-glow">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/hero-tv-showcase.jpg"
                  alt="Sky Glass IPTV 4K Smart TV streaming setup in a modern living room"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center"
                />

                {/* Perspective-matched Sky Glass IPTV Logo displayed cleanly on the TV screen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[29.5%] top-[21%] w-[31.5%] h-[34%] flex flex-col items-center justify-center gap-2 sm:gap-3"
                  style={{
                    transform: 'perspective(650px) rotateY(-18deg) rotateX(1.5deg) skewY(1.2deg)',
                  }}
                >
                  <Image
                    src="/images/logo-dark.png"
                    alt=""
                    width={320}
                    height={90}
                    priority
                    className="w-[82%] h-auto object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.6)]"
                  />
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-2.5 py-0.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.08em] text-white/90 backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" />
                    4K UK STREAMING
                  </span>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
