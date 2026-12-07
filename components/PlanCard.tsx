import RealisticIcon, { type IconTone, type RealisticIconName } from './RealisticIcon';
import Button from './Button';

export interface PlanData {
  duration: string;
  periodLine: string;
  tier: string;
  originalPrice?: string;
  price: string;
  discountBadge?: string;
  badge?: string;
  icon: RealisticIconName;
  tone: IconTone;
  catalogueHeading: string;
  features: string[];
  whatsappUrl: string;
  ctaLabel: string;
}

interface PlanCardProps {
  plan: PlanData;
  featured?: boolean;
  className?: string;
}

export default function PlanCard({
  plan,
  featured = false,
  className = '',
}: PlanCardProps) {
  return (
    <article
      data-reveal
      className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-all duration-300 ease-editorial hover:-translate-y-1.5 hover:shadow-card-hover ${
        featured
          ? 'sky-frame-border-raised shadow-glow sm:p-9'
          : 'border border-border bg-bg-base shadow-soft hover:border-accent/50'
      } ${className}`.trim()}
    >
      <div>
        <div
          className={`flex items-start justify-between gap-2.5 pb-5 mb-6 border-b border-border ${
            featured ? 'flex-wrap' : 'flex-nowrap'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <RealisticIcon name={plan.icon} tone={plan.tone} size="md" />
            <div className="min-w-0">
              <div className="font-mono text-xs uppercase tracking-[0.07em] text-text-primary font-medium">
                {plan.duration}
              </div>
              <div className="text-[13px] text-text-secondary mt-0.5 leading-snug">
                {plan.periodLine}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-1.5 shrink-0">
            <span className="inline-flex items-center rounded-full border border-border bg-bg-raised px-2.5 sm:px-3 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.06em] text-text-secondary whitespace-nowrap">
              {plan.tier}
            </span>
            {plan.badge && (
              <span className="inline-flex items-center rounded-full sky-gradient-bg px-3 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.07em] text-white font-medium shadow-sm whitespace-nowrap">
                {plan.badge}
              </span>
            )}
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-baseline gap-3">
          {plan.originalPrice && (
            <span className="font-display text-xl sm:text-2xl text-text-secondary line-through decoration-text-secondary/60">
              {plan.originalPrice}
            </span>
          )}
          <span
            className={`font-display font-medium tracking-[-0.04em] leading-none ${
              featured
                ? 'sky-gradient-text text-5xl sm:text-6xl'
                : 'text-text-primary text-4xl sm:text-5xl'
            }`}
          >
            {plan.price}
          </span>
          {plan.discountBadge && (
            <span className="inline-flex items-center rounded-full bg-emerald-500/12 border border-emerald-500/25 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-emerald-700 dark:text-emerald-300">
              {plan.discountBadge}
            </span>
          )}
        </div>

        <div className="pt-5 border-t border-border">
          <div className="eyebrow-mono mb-4">{plan.catalogueHeading}</div>
          <ul
            className={`grid gap-3 ${
              featured ? 'sm:grid-cols-2 lg:grid-cols-3 gap-x-6' : 'grid-cols-1'
            }`}
          >
            {plan.features.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-[15px] text-text-secondary leading-snug"
              >
                <RealisticIcon name="check" tone={plan.tone} size="xs" />
                <span>
                  <span className="sr-only">✓ </span>
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Package Pre-built WhatsApp Order CTA */}
      <div className="mt-7 pt-5 border-t border-border">
        <Button
          variant={featured ? 'primary' : 'secondary'}
          href={plan.whatsappUrl}
          external
          className="w-full px-4 text-[13px] sm:text-[13.5px] whitespace-nowrap"
        >
          <span className="inline-flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M16.004 3.2C8.94 3.2 3.2 8.936 3.2 16c0 2.256.59 4.46 1.71 6.4L3.08 29.08l6.85-1.796A12.75 12.75 0 0 0 16.004 28.8C23.066 28.8 28.8 23.064 28.8 16c0-7.064-5.734-12.8-12.796-12.8Zm5.834 15.47c-.32-.16-1.894-.934-2.186-1.04-.294-.108-.508-.16-.722.16-.214.32-.826 1.04-1.012 1.254-.186.214-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.896-1.778-2.216-.186-.32-.02-.492.14-.652.144-.144.32-.374.48-.56.16-.188.214-.32.32-.534.108-.214.054-.4-.026-.56-.08-.16-.722-1.738-.988-2.378-.26-.624-.524-.54-.722-.55h-.614c-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668 0 1.574 1.146 3.094 1.306 3.308.16.214 2.256 3.446 5.466 4.832.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.126.614-.092 1.894-.774 2.16-1.522.268-.748.268-1.388.188-1.522-.08-.132-.294-.212-.614-.372Z"
                fill="currentColor"
              />
            </svg>
            <span>{plan.ctaLabel}</span>
          </span>
        </Button>
      </div>
    </article>
  );
}
