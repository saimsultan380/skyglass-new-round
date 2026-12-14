import Image from 'next/image';
import Link from 'next/link';
import RealisticIcon from '@/components/RealisticIcon';
import type { BlogPostSummary } from '@/lib/blogData';

interface BlogCardProps {
  post: BlogPostSummary;
  headingLevel?: 'h2' | 'h3';
}

export default function BlogCard({ post, headingLevel = 'h2' }: BlogCardProps) {
  const HeadingTag = headingLevel;

  return (
    <article
      data-reveal
      className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-border bg-bg-base shadow-soft transition-all duration-300 ease-editorial hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-card-hover"
    >
      <div>
        {/* Edge-to-edge full-width thumbnail with natural aspect ratio (never cropped or cut) */}
        <Link
          href={post.href}
          aria-label={post.h1}
          className="block w-full border-b border-border/70 bg-bg-raised"
        >
          {post.image ? (
            <Image
              src={post.image}
              alt={post.imageAlt}
              width={post.imageWidth}
              height={post.imageHeight}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="block w-full h-auto object-contain"
            />
          ) : (
            <div className="aspect-[16/9] w-full sky-gradient-soft" aria-hidden="true" />
          )}
        </Link>

        {/* Card Text Body */}
        <div className="p-5 sm:p-6 pb-4">
          {/* Meta strip */}
          <div className="mb-3 flex items-center justify-between gap-2 text-xs text-text-secondary">
            <div className="inline-flex items-center gap-2">
              <RealisticIcon name={post.icon} tone={post.tone} size="xs" />
              <span className="font-mono text-[11px] uppercase tracking-[0.06em]">
                {post.publishedDate}
              </span>
            </div>
            <span className="rounded-full bg-bg-raised border border-border px-2.5 py-0.5 font-mono text-[10.5px] text-text-secondary">
              {post.readTime}
            </span>
          </div>

          {/* Title */}
          <HeadingTag className="font-display text-xl sm:text-[1.28rem] font-medium tracking-[-0.022em] leading-[1.24] text-text-primary transition-colors group-hover:text-accent-text mb-3">
            <Link href={post.href} className="focus:outline-none">
              {post.h1}
            </Link>
          </HeadingTag>

          {/* Description */}
          <p className="text-sm text-text-secondary leading-relaxed">
            {post.metaDescription}
          </p>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-4 border-t border-border space-y-4">
        {/* Topic Tags */}
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full bg-bg-raised border border-border px-2.5 py-1 text-[11px] font-medium text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer CTA link */}
        <div className="flex items-center justify-between">
          <Link
            href={post.href}
            className="inline-flex items-center gap-2 font-display text-sm font-medium text-accent-text group-hover:gap-2.5 transition-all"
          >
            <span>Read Full Guide</span>
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full sky-gradient-soft border border-border text-text-primary transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
