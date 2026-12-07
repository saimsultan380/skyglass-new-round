'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeader from '@/components/SectionHeader';
import Button from '@/components/Button';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';
import { useSectionReveal } from '@/lib/motion';

interface TestimonialShot {
  id: string;
  src: string;
  tag: string;
  summary: string;
  alt: string;
}

const testimonials: TestimonialShot[] = [
  {
    id: 'chat-1',
    src: '/images/testimonials/client-chat-1.jpeg',
    tag: '1-Year Renewal',
    summary: '"All working, can you update my subscription — 1 year"',
    alt: 'WhatsApp chat screenshot of a client confirming login works and renewing for 1 year',
  },
  {
    id: 'chat-2',
    src: '/images/testimonials/client-chat-2.jpeg',
    tag: 'UK Football & 1-Year Plan',
    summary: '"Great service, Newcastle won the football — Great investment"',
    alt: 'WhatsApp chat screenshot of a UK customer praising the 1-year subscription during live football',
  },
  {
    id: 'chat-3',
    src: '/images/testimonials/client-chat-3.jpeg',
    tag: 'Smart TV Trial to Paid',
    summary: '"Fast 8K worked — Cool send me your details"',
    alt: 'WhatsApp chat screenshot showing a client TV photo and requesting payment details after testing',
  },
  {
    id: 'chat-4',
    src: '/images/testimonials/client-chat-4.jpeg',
    tag: 'Live UK Sports Setup',
    summary: '"It works now — Awesome, cheers mate" (£60 Yearly)',
    alt: 'WhatsApp chat screenshot of a client confirming live UK sports channels working on their Smart TV',
  },
  {
    id: 'chat-5',
    src: '/images/testimonials/client-chat-5.jpeg',
    tag: 'Hot Player Setup Help',
    summary: '"Playlist uploaded — Looks good yes"',
    alt: 'WhatsApp chat screenshot of support guiding a customer through Hot Player MAC playlist setup',
  },
  {
    id: 'chat-6',
    src: '/images/testimonials/client-chat-6.jpeg',
    tag: 'Repeat Monthly Renewal',
    summary: '"It’s loaded — Another month here please"',
    alt: 'WhatsApp chat screenshot showing TV playlist loaded and a returning client renewing for another month',
  },
];

interface TestimonialsProps {
  index?: string;
  surface?: 'base' | 'raised';
  id?: string;
}

export default function Testimonials({
  index = '12',
  surface = 'base',
  id = 'testimonials',
}: TestimonialsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeShotIndex, setActiveShotIndex] = useState<number | null>(null);

  useSectionReveal(sectionRef);

  useEffect(() => {
    if (activeShotIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveShotIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveShotIndex((prev) =>
          prev === null ? null : (prev + 1) % testimonials.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveShotIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + testimonials.length) % testimonials.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeShotIndex]);

  const activeShot =
    activeShotIndex !== null ? testimonials[activeShotIndex] : null;

  return (
    <section
      ref={sectionRef}
      id={id}
      data-ga-section="testimonials"
      className={`py-16 sm:py-24 lg:py-28 ${
        surface === 'raised' ? 'bg-bg-raised' : 'bg-bg-base'
      }`}
    >
      <div className="site-container">
        {/* Asymmetric Header Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-10 lg:mb-14 items-end">
          <div data-reveal className="lg:col-span-7">
            <SectionHeader
              index={index}
              eyebrow="VERIFIED WHATSAPP FEEDBACK"
              title="Real Customer Setups & Renewals on WhatsApp"
            />
          </div>
          <div data-reveal className="lg:col-span-5 space-y-2">
            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
              Unedited WhatsApp conversations showing real device activations, live UK sports setups, and returning customer renewals. Tap any screenshot to view the full chat.
            </p>
          </div>
        </div>

        {/* Mobile Horizontal Snap Carousel + Desktop 3-Column Grid */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 pb-4 md:pb-0 mb-10">
          {testimonials.map((item, idx) => (
            <article
              key={item.id}
              data-reveal
              className="w-[78vw] max-w-[310px] md:w-auto md:max-w-none flex-shrink-0 snap-center group rounded-3xl border border-border bg-bg-raised p-4 sm:p-5 shadow-soft transition-all duration-300 ease-editorial hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-card-hover flex flex-col justify-between gap-4"
            >
              {/* Card Top Meta Row */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/12 border border-[#25D366]/30 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#15803D] dark:text-[#4ADE80]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" aria-hidden="true" />
                  Verified Chat
                </span>
                <span className="inline-flex rounded-full bg-bg-base border border-border px-3 py-1 font-mono text-[10px] text-text-secondary truncate">
                  {item.tag}
                </span>
              </div>

              {/* Portrait WhatsApp Screenshot Viewport */}
              <button
                type="button"
                onClick={() => setActiveShotIndex(idx)}
                aria-label={`Open full WhatsApp chat screenshot: ${item.tag}`}
                className="relative aspect-[9/14] w-full overflow-hidden rounded-2xl border border-border bg-[#0B141A] text-left focus-visible:outline-offset-2"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={722}
                  height={1600}
                  sizes="(max-width: 768px) 78vw, (max-width: 1024px) 46vw, 30vw"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-editorial group-hover:scale-[1.025]"
                />

                {/* Subtle bottom scrim & expand pill */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-end justify-end p-3"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-[#0A115E] shadow-sm">
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M9.5 2.5H13.5V6.5M6.5 13.5H2.5V9.5M13.5 2.5L9 7M2.5 13.5L7 9"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>View full chat</span>
                  </span>
                </div>
              </button>

              {/* Quote Summary Line */}
              <p className="text-xs sm:text-sm text-text-primary font-medium leading-snug px-1">
                {item.summary}
              </p>
            </article>
          ))}
        </div>

        {/* Bottom Trust Callout Strip */}
        <div
          data-reveal
          className="rounded-3xl sky-frame-border bg-bg-raised px-6 py-5 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="font-display text-lg font-medium text-text-primary">
              Want to test streaming quality on your own device first?
            </div>
            <p className="text-sm text-text-secondary">
              Message us on WhatsApp for a quick 24-hour trial and guided setup.
            </p>
          </div>
          <Button
            variant="primary"
            href={getWhatsAppUrl(WA_MESSAGES.trialContact)}
            external
            className="flex-shrink-0"
          >
            Get a 24-hour Free Trial
          </Button>
        </div>
      </div>

      {/* Lightbox Modal for Full-Resolution WhatsApp Screenshot */}
      <AnimatePresence>
        {activeShot && activeShotIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`WhatsApp testimonial: ${activeShot.tag}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveShotIndex(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.215, 0.61, 0.355, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col items-center max-w-md w-full max-h-[92vh]"
            >
              {/* Top Controls */}
              <div className="w-full flex items-center justify-between gap-3 mb-3 text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-medium backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#25D366]" />
                  <span>{activeShot.tag}</span>
                  <span className="text-white/70 font-mono">
                    {activeShotIndex + 1}/{testimonials.length}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => setActiveShotIndex(null)}
                  aria-label="Close full chat preview"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Full Uncropped Screenshot */}
              <div className="relative w-full overflow-hidden rounded-3xl border border-white/20 bg-[#0B141A] shadow-2xl">
                <Image
                  src={activeShot.src}
                  alt={activeShot.alt}
                  width={722}
                  height={1600}
                  priority
                  className="max-h-[72vh] w-full object-contain mx-auto"
                />
              </div>

              {/* Prev / Next Controls */}
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveShotIndex(
                      (activeShotIndex - 1 + testimonials.length) %
                        testimonials.length
                    )
                  }
                  aria-label="Previous WhatsApp screenshot"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-xs font-medium text-white hover:bg-white/25 transition-colors"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveShotIndex(
                      (activeShotIndex + 1) % testimonials.length
                    )
                  }
                  aria-label="Next WhatsApp screenshot"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-xs font-medium text-white hover:bg-white/25 transition-colors"
                >
                  Next →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
