'use client';

import { ReactNode, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import Button from '@/components/Button';
import BlogCard from '@/components/BlogCard';
import RealisticIcon from '@/components/RealisticIcon';
import { blogPosts, type BlogPostSummary, type BlogTocItem } from '@/lib/blogData';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';
import { useSectionReveal } from '@/lib/motion';

interface BlogArticleLayoutProps {
  post: BlogPostSummary;
  toc: BlogTocItem[];
  leadParagraphs: string[];
  trialWhatsappMessage?: string;
  children: ReactNode;
}

export default function BlogArticleLayout({
  post,
  toc,
  leadParagraphs,
  trialWhatsappMessage = WA_MESSAGES.trialHero,
  children,
}: BlogArticleLayoutProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLElement>(null);
  const relatedRef = useRef<HTMLElement>(null);

  useSectionReveal(bodyRef);
  useSectionReveal(relatedRef);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el.querySelectorAll('[data-article-hero]'),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.58,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    });

    return () => mm.revert();
  }, []);

  const relatedPosts = blogPosts.filter((item) => item.slug !== post.slug);

  return (
    <>
      {/* =====================================================================
          ARTICLE EDITORIAL HERO
          ===================================================================== */}
      <section
        ref={heroRef}
        id="top"
        data-ga-section="blog_article_hero"
        className="relative pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 overflow-hidden border-b border-border"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-60"
          style={{
            background:
              'radial-gradient(60% 55% at 18% 0%, rgba(254, 144, 36, 0.11) 0%, transparent 70%), radial-gradient(55% 55% at 82% 5%, rgba(75, 91, 255, 0.13) 0%, transparent 72%)',
          }}
        />

        <div className="site-container relative">
          {/* Breadcrumbs */}
          <nav
            data-article-hero
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs sm:text-[13px] text-text-secondary"
          >
            <Link href="/" className="hover:text-accent-text transition-colors">
              Home
            </Link>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <Link href="/blog/" className="hover:text-accent-text transition-colors">
              Blog
            </Link>
            <span aria-hidden="true" className="text-border">
              /
            </span>
            <span className="text-text-primary font-medium truncate max-w-[260px] sm:max-w-md">
              {post.h1}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              {/* Category + Read time row */}
              <div data-article-hero className="flex flex-wrap items-center gap-2.5">
                <span className="eyebrow-pill">
                  <span className="h-2 w-2 rounded-full sky-gradient-bg" />
                  <span>{post.category}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-raised px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-text-secondary">
                  {post.publishedDate} • {post.readTime}
                </span>
              </div>

              {/* Verbatim H1 */}
              <h1
                data-article-hero
                className="font-display text-[1.75rem] sm:text-[2.25rem] md:text-[2.55rem] lg:text-[2.75rem] font-medium tracking-[-0.03em] leading-[1.12] text-text-primary"
              >
                {post.h1}
              </h1>

              {/* Verbatim Intro Paragraphs */}
              <div data-article-hero className="space-y-4 pt-1">
                {leadParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'text-[15.5px] sm:text-[16.5px] text-text-primary leading-relaxed measure-copy'
                        : 'text-[14.5px] sm:text-[15.5px] text-text-secondary leading-relaxed measure-copy'
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Right 5 Columns: Full-width Uncropped Featured Thumbnail */}
            <div data-article-hero className="lg:col-span-5">
              <figure className="overflow-hidden rounded-[28px] sky-frame-border bg-bg-base shadow-glow">
                {post.image ? (
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    width={post.imageWidth}
                    height={post.imageHeight}
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="block w-full h-auto object-contain"
                  />
                ) : (
                  <div className="aspect-[16/9] w-full sky-gradient-soft" aria-hidden="true" />
                )}
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          TWO-COLUMN STICKY TOC + RICH ARTICLE BODY
          ===================================================================== */}
      <section ref={bodyRef} data-ga-section="blog_article_body" className="py-14 sm:py-20 lg:py-24">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Sticky Left Sidebar: Table of Contents + Quick Help CTA */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6 order-2 lg:order-1">
              <div className="rounded-3xl border border-border bg-bg-raised p-5 sm:p-6 shadow-soft">
                <div className="flex items-center gap-2.5 pb-3.5 mb-4 border-b border-border">
                  <RealisticIcon name={post.icon} tone={post.tone} size="xs" />
                  <span className="font-mono text-xs uppercase tracking-[0.08em] font-medium text-text-primary">
                    On This Page
                  </span>
                </div>
                <nav aria-label="Table of contents">
                  <ol className="space-y-1.5 text-sm">
                    {toc.map((item, idx) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="group flex items-center gap-2.5 rounded-xl px-3 py-2 text-text-secondary transition-colors hover:bg-bg-base hover:text-accent-text"
                        >
                          <span className="font-mono text-[11px] text-text-secondary/70 group-hover:text-accent-text">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="leading-snug">{item.label}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>

              {/* Sticky Conversion & Support Box */}
              <div className="rounded-3xl sky-frame-border-raised bg-bg-raised p-5 sm:p-6 shadow-glow space-y-4">
                <div className="flex items-center gap-3">
                  <RealisticIcon name="crown" tone="sky-spectrum" size="sm" />
                  <div>
                    <div className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-accent-text font-medium">
                      UK STREAMING &amp; SUPPORT
                    </div>
                    <div className="font-display text-base font-medium text-text-primary">
                      Need Setup Help or a Trial?
                    </div>
                  </div>
                </div>
                <p className="text-xs sm:text-[13.5px] text-text-secondary leading-relaxed">
                  Compare UK IPTV plans from £8.50/month (15% off) or message our 24/7 team on WhatsApp for device guidance.
                </p>
                <div className="space-y-2.5">
                  <Button
                    variant="primary"
                    href={getWhatsAppUrl(trialWhatsappMessage)}
                    external
                    className="w-full min-h-[42px] text-xs px-4 py-2.5"
                  >
                    24-Hour Free Trial on WhatsApp
                  </Button>
                  <Button
                    variant="secondary"
                    href="/sky-glass-iptv-subscription/"
                    className="w-full min-h-[42px] text-xs px-4 py-2.5"
                  >
                    Compare Plans (15% Off)
                  </Button>
                </div>
              </div>
            </aside>

            {/* Main Rich Article Content */}
            <div className="lg:col-span-8 space-y-14 sm:space-y-16 order-1 lg:order-2 min-w-0">
              {children}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          MORE GUIDES FROM OUR BLOG (3-CARDS-PER-ROW GRID)
          ===================================================================== */}
      {relatedPosts.length > 0 && (
        <section
          ref={relatedRef}
          data-ga-section="blog_related"
          className="py-16 sm:py-20 bg-bg-raised border-t border-border"
        >
          <div className="site-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="eyebrow-mono mb-2">CONTINUE READING</div>
                <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
                  More Sky Glass IPTV Setup &amp; Streaming Guides
                </h2>
              </div>
              <Button variant="secondary" href="/blog/" className="min-h-[42px] text-xs px-5 py-2.5 w-fit">
                View All Blog Guides
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {relatedPosts.map((related) => (
                <BlogCard key={related.slug} post={related} headingLevel="h3" />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
