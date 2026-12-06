import RealisticIcon, { type IconTone, type RealisticIconName } from './RealisticIcon';

interface FeatureBlockProps {
  number: string;
  title: string;
  description: string;
  icon: RealisticIconName;
  tone?: IconTone;
  className?: string;
  featured?: boolean;
}

export default function FeatureBlock({
  number,
  title,
  description,
  icon,
  tone,
  className = '',
  featured = false,
}: FeatureBlockProps) {
  return (
    <article
      data-reveal
      className={`group flex flex-col justify-between rounded-3xl border p-6 sm:p-8 shadow-soft transition-all duration-300 ease-editorial hover:-translate-y-1.5 hover:shadow-card-hover ${
        featured
          ? 'sky-frame-border bg-bg-base md:p-9'
          : 'border-border bg-bg-base hover:border-accent/50'
      } ${className}`.trim()}
    >
      <div className="mb-7 flex items-center justify-between">
        <RealisticIcon name={icon} tone={tone} size="lg" />
        <span className="inline-flex items-center rounded-full bg-bg-raised px-3.5 py-1.5 font-mono text-xs font-medium text-accent-text border border-border">
          {number}
        </span>
      </div>
      <div>
        <h3
          className={`font-display font-medium tracking-[-0.02em] text-text-primary mb-3 ${
            featured ? 'text-2xl sm:text-[1.65rem]' : 'text-xl sm:text-[1.35rem]'
          }`}
        >
          {title}
        </h3>
        <p className="text-text-secondary text-[15px] leading-relaxed measure-copy">
          {description}
        </p>
      </div>
    </article>
  );
}
