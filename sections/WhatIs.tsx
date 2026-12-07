'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '@/components/Button';
import SectionHeader from '@/components/SectionHeader';
import DeviceFrame from '@/components/DeviceFrame';
import RealisticIcon, { type IconTone, type RealisticIconName } from '@/components/RealisticIcon';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const paragraphs: {
  step: string;
  label: string;
  shortTitle: string;
  icon: RealisticIconName;
  tone: IconTone;
  text: string;
}[] = [
  {
    step: '01',
    label: 'STREAMING SOLUTION',
    shortTitle: 'Compatible Device',
    icon: 'tv-4k',
    tone: 'amber-rose',
    text: 'Sky Glass IPTV is an internet-based streaming solution that allows users to access available television content through compatible devices and IPTV applications.',
  },
  {
    step: '02',
    label: 'INTERNET DELIVERY',
    shortTitle: 'IPTV Player App',
    icon: 'player',
    tone: 'rose-orchid',
    text: 'Unlike traditional cable or satellite TV, IPTV delivers content over an internet connection. Users need a compatible IPTV player and valid subscription details to access the available content.',
  },
  {
    step: '03',
    label: 'APP VS. SUBSCRIPTION',
    shortTitle: 'Active Login',
    icon: 'key',
    tone: 'orchid-cobalt',
    text: 'If you are exploring Sky Glass IPTV or Skyglass IPTV, remember that an IPTV app and a subscription are different. Installing an app alone does not provide access to channels or on-demand entertainment.',
  },
];

export default function WhatIs() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pinWrap = pinWrapRef.current;
    if (!section || !pinWrap) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const blocks = gsap.utils.toArray<HTMLElement>(
        section.querySelectorAll('[data-whatis-step]')
      );

      ScrollTrigger.create({
        trigger: section,
        start: 'top 14%',
        end: 'bottom 82%',
        pin: pinWrap,
        pinSpacing: false,
      });

      blocks.forEach((block, idx) => {
        ScrollTrigger.create({
          trigger: block,
          start: 'top 55%',
          end: 'bottom 55%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        section.querySelectorAll('[data-whatis-reveal]'),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} data-ga-section="what_is" className="py-16 sm:py-24 lg:py-28 bg-bg-raised">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-8 lg:space-y-12">
            <div data-whatis-reveal>
              <SectionHeader
                index="03"
                eyebrow="HOW IPTV WORKS"
                title="What Is Sky Glass IPTV?"
              />
            </div>

            <div className="space-y-6 lg:space-y-12">
              {paragraphs.map((item, idx) => (
                <div
                  key={item.step}
                  data-whatis-step
                  data-whatis-reveal
                  className={`rounded-3xl p-6 sm:p-8 transition-all duration-300 ${
                    activeIndex === idx
                      ? 'sky-frame-border bg-bg-base shadow-card-hover'
                      : 'border border-border bg-bg-base/85 shadow-soft'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <RealisticIcon name={item.icon} tone={item.tone} size="md" />
                      <span className="eyebrow-mono text-text-primary font-medium">
                        {item.label}
                      </span>
                    </div>
                    <span className="inline-flex rounded-full sky-gradient-soft border border-border px-3 py-1 font-mono text-xs text-accent-text">
                      {item.step}
                    </span>
                  </div>
                  <p className="text-base sm:text-lg text-text-primary leading-relaxed measure-copy">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div
              data-whatis-reveal
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
            >
              <Button variant="primary" href="#pricing">
                View Subscription Plans
              </Button>
              <Button variant="secondary" href="/installation-guide/">
                Check Installation Guide
              </Button>
            </div>
          </div>

          {/* Right Column: Pinned Curved Laptop Frame */}
          <div className="lg:col-span-6">
            <div ref={pinWrapRef} data-whatis-reveal className="pt-2">
              <DeviceFrame
                variant="laptop"
                caption="IPTV Player + Subscription Architecture"
                placeholderPath="/public/images/player-overview.webp"
                aspectLabel={`STAGE ${paragraphs[activeIndex].step} / 03`}
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-border">
                  <span className="inline-flex items-center gap-2 rounded-full sky-gradient-soft px-3 py-1 font-mono text-[10px] font-medium text-text-primary border border-border">
                    {paragraphs[activeIndex].step} — {paragraphs[activeIndex].label}
                  </span>
                  <span className="font-mono text-[10px] text-accent-text">16 : 10</span>
                </div>

                <div className="my-auto py-4 grid grid-cols-3 gap-2.5 sm:gap-3">
                  {paragraphs.map((p, idx) => (
                    <div
                      key={p.step}
                      className={`rounded-2xl p-3 sm:p-3.5 transition-all duration-300 flex flex-col items-center text-center gap-2 ${
                        activeIndex === idx
                          ? 'sky-frame-border bg-bg-raised shadow-soft scale-[1.03]'
                          : 'border border-border bg-bg-raised/60 opacity-65'
                      }`}
                    >
                      <RealisticIcon name={p.icon} tone={p.tone} size="sm" />
                      <div className="font-display text-xs sm:text-sm font-medium text-text-primary leading-snug">
                        {p.shortTitle}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-dashed border-border bg-bg-raised/70 px-3 py-2.5 text-center">
                  <span className="font-mono text-[10px] text-text-secondary">
                    Optional custom screenshot: /public/images/player-overview.webp
                  </span>
                </div>
              </DeviceFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
