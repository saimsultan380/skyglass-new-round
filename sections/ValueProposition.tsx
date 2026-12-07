'use client';

import { useRef } from 'react';
import Button from '@/components/Button';
import RealisticIcon from '@/components/RealisticIcon';
import { useSectionReveal } from '@/lib/motion';

export default function ValueProposition() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} data-ga-section="value_proposition" className="py-12 sm:py-16 lg:py-20">
      <div className="site-container">
        <div className="rounded-[32px] sky-frame-border-raised bg-bg-raised p-7 sm:p-10 lg:p-14 shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left column */}
            <div data-reveal className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <RealisticIcon name="tv-4k" tone="sky-spectrum" size="md" />
                <RealisticIcon name="rocket" tone="amber-rose" size="md" />
                <RealisticIcon name="support" tone="rose-orchid" size="md" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.35rem] font-medium tracking-[-0.026em] leading-[1.12] text-text-primary">
                Best Skyglass IPTV Provider in the UK to Get Premium IPTV Streaming
              </h2>
            </div>

            {/* Right column */}
            <div className="lg:col-span-7 space-y-5">
              <p
                data-reveal
                className="text-base sm:text-lg text-text-primary font-medium leading-relaxed measure-copy"
              >
                Sky Glass IPTV and Skyglass IPTV: Explore premium streaming options, flexible subscriptions, and easy setup guidance across the UK.
              </p>

              <p
                data-reveal
                className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy"
              >
                Enjoy a simple Sky Glass IPTV experience with quick activation, easy setup, and helpful support. Access available British live TV, sports, movies, and on-demand entertainment through compatible devices. Choose a flexible IPTV UK subscription, explore HD and 4K content, and start streaming with your Skyglass IPTV login.
              </p>

              <div data-reveal className="pt-2">
                <Button variant="primary" href="#contact">
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
