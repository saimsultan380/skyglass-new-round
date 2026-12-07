'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import SectionHeader from '@/components/SectionHeader';
import Button from '@/components/Button';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';
import { useSectionReveal } from '@/lib/motion';

interface TestimonialShot {
  id: string;
  src: string;
  alt: string;
}

const testimonials: TestimonialShot[] = [
  {
    id: 'chat-1',
    src: '/images/testimonials/client-chat-1.jpeg',
    alt: 'WhatsApp chat screenshot of a client confirming login works and renewing for 1 year',
  },
  {
    id: 'chat-2',
    src: '/images/testimonials/client-chat-2.jpeg',
    alt: 'WhatsApp chat screenshot of a UK customer praising the 1-year subscription during live football',
  },
  {
    id: 'chat-3',
    src: '/images/testimonials/client-chat-3.jpeg',
    alt: 'WhatsApp chat screenshot showing a client TV photo and requesting payment details after testing',
  },
  {
    id: 'chat-4',
    src: '/images/testimonials/client-chat-4.jpeg',
    alt: 'WhatsApp chat screenshot of a client confirming live UK sports channels working on their Smart TV',
  },
  {
    id: 'chat-5',
    src: '/images/testimonials/client-chat-5.jpeg',
    alt: 'WhatsApp chat screenshot of support guiding a customer through Hot Player MAC playlist setup',
  },
  {
    id: 'chat-6',
    src: '/images/testimonials/client-chat-6.jpeg',
    alt: 'WhatsApp chat screenshot showing TV playlist loaded and a returning client renewing for another month',
  },
];

const TOTAL = testimonials.length;
// 3x cloned track enables seamless infinite looping in both directions
const loopedSlides = [...testimonials, ...testimonials, ...testimonials];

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
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSlideRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const [slideIndex, setSlideIndex] = useState(TOTAL);
  const [isAnimating, setIsAnimating] = useState(true);
  const [stepPx, setStepPx] = useState(320);
  const [isPaused, setIsPaused] = useState(false);
  const [activeShotIndex, setActiveShotIndex] = useState<number | null>(null);

  useSectionReveal(sectionRef);

  // Measure exact slide width + gap dynamically across all breakpoints
  const measureStep = useCallback(() => {
    const track = trackRef.current;
    const slide = firstSlideRef.current;
    if (!track || !slide) return;

    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || '16') || 16;
    setStepPx(slide.offsetWidth + gap);
  }, []);

  useEffect(() => {
    measureStep();
    const observer = new ResizeObserver(measureStep);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener('resize', measureStep);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measureStep);
    };
  }, [measureStep]);

  const goNext = useCallback(() => {
    setIsAnimating(true);
    setSlideIndex((prev) => (prev >= TOTAL * 2 + 2 ? TOTAL : prev + 1));
  }, []);

  const goPrev = useCallback(() => {
    setIsAnimating(true);
    setSlideIndex((prev) => (prev <= 1 ? TOTAL : prev - 1));
  }, []);

  // Silently snap back into the middle set after transition finishes
  const handleTransitionEnd = () => {
    if (slideIndex >= TOTAL * 2) {
      setIsAnimating(false);
      setSlideIndex((prev) => prev - TOTAL);
    } else if (slideIndex < TOTAL) {
      setIsAnimating(false);
      setSlideIndex((prev) => prev + TOTAL);
    }
  };

  // Re-enable smooth transition on the next frame after an instant reset
  useEffect(() => {
    if (isAnimating) return;
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsAnimating(true));
    });
    return () => cancelAnimationFrame(raf);
  }, [isAnimating]);

  // Auto-slide on mobile viewports (< 768px)
  useEffect(() => {
    if (isPaused || activeShotIndex !== null) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const mobileQuery = window.matchMedia('(max-width: 767px)');
    let timer: number | null = null;

    const startIfMobile = () => {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
      if (mobileQuery.matches) {
        timer = window.setInterval(() => {
          goNext();
        }, 3200);
      }
    };

    startIfMobile();
    mobileQuery.addEventListener('change', startIfMobile);

    return () => {
      if (timer !== null) window.clearInterval(timer);
      mobileQuery.removeEventListener('change', startIfMobile);
    };
  }, [goNext, isPaused, activeShotIndex]);

  // Lightbox keyboard handling
  useEffect(() => {
    if (activeShotIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveShotIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveShotIndex((prev) =>
          prev === null ? null : (prev + 1) % TOTAL
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveShotIndex((prev) =>
          prev === null ? null : (prev - 1 + TOTAL) % TOTAL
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

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 36) {
        if (diff > 0) goNext();
        else goPrev();
      }
    }
    touchStartX.current = null;
    window.setTimeout(() => setIsPaused(false), 2500);
  };

  const activeShot =
    activeShotIndex !== null ? testimonials[activeShotIndex] : null;

  return (
    <section
      ref={sectionRef}
      id={id}
      data-ga-section="testimonials"
      className={`py-16 sm:py-24 lg:py-28 overflow-hidden ${
        surface === 'raised' ? 'bg-bg-raised' : 'bg-bg-base'
      }`}
    >
      <div className="site-container">
        {/* Header with Top-Right Slider Navigation Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div data-reveal className="max-w-2xl">
            <SectionHeader
              index={index}
              eyebrow="VERIFIED WHATSAPP FEEDBACK"
              title="Real Customer Setups & Renewals on WhatsApp"
            />
          </div>

          {/* Top-Right Navigation Controls */}
          <div data-reveal className="flex items-center justify-end gap-2.5 flex-shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous WhatsApp testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-bg-raised text-text-primary shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent-text"
            >
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10.5 3.5L6 8L10.5 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next WhatsApp testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full sky-gradient-bg text-white shadow-glow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
            >
              <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M5.5 3.5L10 8L5.5 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Infinite Look Simple-Image Slider Viewport */}
        <div
          data-reveal
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative overflow-hidden mb-10"
        >
          <div
            ref={trackRef}
            onTransitionEnd={handleTransitionEnd}
            className="flex gap-4 sm:gap-5 will-change-transform"
            style={{
              transform: `translate3d(-${slideIndex * stepPx}px, 0, 0)`,
              transition: isAnimating
                ? 'transform 520ms cubic-bezier(0.215, 0.61, 0.355, 1)'
                : 'none',
            }}
          >
            {loopedSlides.map((item, idx) => {
              const realIdx = idx % TOTAL;
              return (
                <div
                  key={`${item.id}-${idx}`}
                  ref={idx === 0 ? firstSlideRef : undefined}
                  className="w-[74%] sm:w-[46%] lg:w-[31.2%] xl:w-[23.6%] flex-shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => setActiveShotIndex(realIdx)}
                    aria-label={item.alt}
                    className="group block w-full overflow-hidden rounded-3xl border border-border bg-[#0B141A] shadow-soft transition-all duration-300 ease-editorial hover:-translate-y-1 hover:border-accent/60 hover:shadow-card-hover focus-visible:outline-offset-2"
                  >
                    <div className="relative aspect-[9/16] w-full overflow-hidden">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={722}
                        height={1600}
                        sizes="(max-width: 640px) 74vw, (max-width: 1024px) 46vw, (max-width: 1280px) 31vw, 24vw"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-editorial group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Trial CTA Strip */}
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
            aria-label="WhatsApp client screenshot"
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
              <div className="w-full flex items-center justify-between gap-3 mb-3 text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-mono backdrop-blur-md">
                  {activeShotIndex + 1} / {TOTAL}
                </span>

                <button
                  type="button"
                  onClick={() => setActiveShotIndex(null)}
                  aria-label="Close screenshot preview"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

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

              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveShotIndex((activeShotIndex - 1 + TOTAL) % TOTAL)
                  }
                  aria-label="Previous WhatsApp screenshot"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-xs font-medium text-white hover:bg-white/25 transition-colors"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveShotIndex((activeShotIndex + 1) % TOTAL)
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
