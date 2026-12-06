import RealisticIcon, { type IconTone, type RealisticIconName } from './RealisticIcon';

interface DeviceRowProps {
  label: string;
  detail: string;
  icon?: RealisticIconName;
  tone?: IconTone;
  index?: string;
}

export default function DeviceRow({
  label,
  detail,
  icon = 'player',
  tone,
  index,
}: DeviceRowProps) {
  return (
    <div
      data-reveal
      className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center rounded-3xl border border-border bg-bg-base p-4 sm:p-5 shadow-soft transition-all duration-200 ease-editorial hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-card-hover"
    >
      <div className="md:col-span-5 flex items-center gap-3.5">
        <RealisticIcon name={icon} tone={tone} size="sm" />
        <div className="min-w-0">
          {index && (
            <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-accent-text">
              {index}
            </span>
          )}
          <h3 className="font-display text-base sm:text-lg font-medium text-text-primary tracking-[-0.015em]">
            {label}
          </h3>
        </div>
      </div>
      <div className="md:col-span-7 text-text-secondary text-[15px] leading-relaxed pl-[54px] md:pl-0">
        {detail}
      </div>
    </div>
  );
}
