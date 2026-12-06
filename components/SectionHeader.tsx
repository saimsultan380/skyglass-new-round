interface SectionHeaderProps {
  index?: string;
  eyebrow?: string;
  title: string;
  className?: string;
}

export default function SectionHeader({
  index,
  eyebrow,
  title,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`flex flex-col items-start gap-3.5 ${className}`.trim()}>
      {(index || eyebrow) && (
        <div className="eyebrow-pill">
          {index && (
            <span className="inline-flex h-5 px-2 items-center justify-center rounded-full sky-gradient-bg text-[11px] font-medium text-white">
              {index}
            </span>
          )}
          {eyebrow && <span>{eyebrow}</span>}
        </div>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.15rem] font-medium tracking-[-0.028em] leading-[1.1] text-text-primary">
        {title}
      </h2>
    </div>
  );
}
