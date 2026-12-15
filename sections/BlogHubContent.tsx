'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import BlogCard from '@/components/BlogCard';
import Button from '@/components/Button';
import RealisticIcon from '@/components/RealisticIcon';
import { blogPosts, type BlogCategoryKey } from '@/lib/blogData';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';
import { useSectionReveal } from '@/lib/motion';

type FilterTab = 'all' | BlogCategoryKey;

const filterTabs: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All Guides' },
  { id: 'device-setup', label: 'Device & App Setup' },
  { id: 'troubleshooting', label: 'Playback & Buffering Fixes' },
];

export default function BlogHubContent() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const heroRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLElement>(null);
  const helpRef = useRef<HTMLElement>(null);

  useSectionReveal(gridRef);
  useSectionReveal(helpRef);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        el.querySelectorAll('[data-blog-hero-line]'),
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        },
        0.05
      ).fromTo(
        el.querySelectorAll('[data-blog-hero-fade]'),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.56,
          stagger: 0.07,
          clearProps: 'transform,opacity',
        },
        0.28
      );
    });

    return () => mm.revert();
  }, []);

  const filteredPosts =
    activeFilter === 'all'
      ? blogPosts
      : blogPosts.filter((p) => p.categoryKey === activeFilter);

  return (
    <>
      {/* =====================================================================
          UNIQUE EDITORIAL KNOWLEDGE HUB HERO
          ===================================================================== */}
      <section
        ref={heroRef}
        id="top"
        data-ga-section="blog_hero"
        className="relative pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[500px] opacity-65"
          style={{
            background:
              'radial-gradient(58% 55% at 15% 0%, rgba(254, 144, 36, 0.12) 0%, transparent 70%), radial-gradient(52% 55% at 85% 5%, rgba(75, 91, 255, 0.14) 0%, transparent 72%)',
          }}
        />

        <div className="site-container relative">
          <div className="rounded-[36px] sky-frame-border bg-bg-base/90 p-7 sm:p-10 lg:p-12 shadow-glow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-8 space-y-4 sm:space-y-5">
                <div data-blog-hero-fade className="eyebrow-pill w-fit">
                  <span className="h-2 w-2 rounded-full sky-gradient-bg" />
                  <span>SKY GLASS IPTV KNOWLEDGE HUB</span>
                </div>

                <h1 className="font-display text-[1.75rem] sm:text-[2.3rem] md:text-[2.7rem] lg:text-[3.05rem] font-medium tracking-[-0.03em] leading-[1.1] text-text-primary">
                  <span className="block overflow-hidden pb-1">
                    <span data-blog-hero-line className="block">
                      <span className="sky-gradient-text">Sky Glass IPTV</span> Blog,
                    </span>
                  </span>
                  <span className="block overflow-hidden pb-1">
                    <span data-blog-hero-line className="block text-accent-text">
                      Device Setup &amp; Troubleshooting Guides
                    </span>
                  </span>
                </h1>

                <p
                  data-blog-hero-fade
                  className="text-sm sm:text-[15.5px] text-text-secondary leading-relaxed measure-copy"
                >
                  Practical step-by-step tutorials for setting up compatible IPTV players on iPhone, Firestick, Android TV and Smart TVs, plus straightforward fixes for common streaming and buffering issues.
                </p>
              </div>

              {/* Right 4 Columns: Editorial Quick Highlights */}
              <div data-blog-hero-fade className="lg:col-span-4">
                <div className="rounded-3xl border border-border bg-bg-raised p-5 space-y-3.5 shadow-soft">
                  <div className="flex items-center gap-3">
                    <RealisticIcon name="rocket" tone="sky-spectrum" size="sm" />
                    <div>
                      <div className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-accent-text font-medium">
                        PRACTICAL TUTORIALS
                      </div>
                      <div className="font-display text-base font-medium text-text-primary">
                        Tested Device Walkthroughs
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <div className="rounded-2xl border border-border bg-bg-base px-3.5 py-2.5">
                      <div className="font-display text-xl font-medium text-text-primary">
                        {blogPosts.length}
                      </div>
                      <div className="text-[11px] text-text-secondary">In-Depth Guides</div>
                    </div>
                    <div className="rounded-2xl border border-border bg-bg-base px-3.5 py-2.5">
                      <div className="font-display text-xl font-medium text-text-primary">
                        24/7
                      </div>
                      <div className="text-[11px] text-text-secondary">UK Setup Help</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Category Filter Bar */}
            <div
              data-blog-hero-fade
              className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div
                role="tablist"
                aria-label="Filter blog guides by topic"
                className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-border bg-bg-raised p-1.5 shadow-soft"
              >
                {filterTabs.map((tab) => {
                  const isActive = activeFilter === tab.id;
                  const count =
                    tab.id === 'all'
                      ? blogPosts.length
                      : blogPosts.filter((p) => p.categoryKey === tab.id).length;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab.id)}
                      className={`relative z-10 inline-flex min-h-[38px] items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-[13px] font-medium transition-colors ${
                        isActive ? 'text-white' : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="blog-filter-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full sky-gradient-bg shadow-sm"
                        />
                      )}
                      <span>{tab.label}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-bg-base border border-border text-text-secondary'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-text-secondary">
                Showing {filteredPosts.length} of {blogPosts.length} published guides
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3-CARDS-PER-ROW BLOG GRID
          ===================================================================== */}
      <section ref={gridRef} id="articles" data-ga-section="blog_grid" className="pb-16 sm:pb-24">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filteredPosts.map((post) => (
              <BlogCard key={post.slug} post={post} headingLevel="h2" />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          QUICK SUPPORT & RESOURCES STRIP
          ===================================================================== */}
      <section
        ref={helpRef}
        data-ga-section="blog_cta"
        className="py-16 sm:py-20 bg-bg-raised border-t border-border"
      >
        <div className="site-container">
          <div
            data-reveal
            className="rounded-[34px] sky-frame-border bg-bg-base p-7 sm:p-10 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-3">
              <div className="eyebrow-pill w-fit">
                <span className="h-2 w-2 rounded-full sky-gradient-bg" />
                <span>NEED PERSONAL ASSISTANCE?</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
                Ready to Set Up Your Device or Test a 24-Hour Free Trial?
              </h2>
              <p className="text-sm sm:text-[15.5px] text-text-secondary leading-relaxed measure-copy">
                Explore our full multi-device installation hub, compare UK IPTV subscription packages with 15% off, or chat directly with our support team on WhatsApp.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end flex-wrap gap-3">
              <Button variant="primary" href={getWhatsAppUrl(WA_MESSAGES.trialHero)} external>
                Request 24-Hour Free Trial
              </Button>
              <Button variant="secondary" href="/installation-guide/">
                All Device Setup Guides
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
