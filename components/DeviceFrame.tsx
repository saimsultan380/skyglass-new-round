import { ReactNode } from 'react';
import RealisticIcon from './RealisticIcon';

interface DeviceFrameProps {
  variant: 'tv' | 'laptop' | 'phone';
  caption: string;
  placeholderPath: string;
  aspectLabel: string;
  children?: ReactNode;
  className?: string;
}

/**
 * Charming curved hardware bezels (Smart TV, Laptop, Smartphone) in the Sky Glass
 * logo color scheme with realistic live-UI cards and replaceable image slots.
 */
export default function DeviceFrame({
  variant,
  caption,
  placeholderPath,
  aspectLabel,
  children,
  className = '',
}: DeviceFrameProps) {
  if (variant === 'phone') {
    return (
      <figure className={`flex flex-col ${className}`.trim()}>
        <div className="mx-auto w-full max-w-[288px] rounded-[40px] sky-frame-border-raised p-3 shadow-glow">
          {/* Dynamic island pill */}
          <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-border" aria-hidden="true" />
          {/* Smooth Curved 9:18 Screen */}
          <div className="relative aspect-[9/18] w-full overflow-hidden rounded-[30px] border border-border bg-bg-base flex flex-col justify-between p-4">
            {children ?? (
              <>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-bg-raised px-2.5 py-1 font-mono text-[10px] text-text-primary border border-border">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    ANDROID APK
                  </span>
                  <span className="font-mono text-[10px] text-accent-text">{aspectLabel}</span>
                </div>

                <div className="my-auto space-y-3 py-3 text-center">
                  <div className="mx-auto flex justify-center">
                    <RealisticIcon name="android" tone="emerald" size="lg" />
                  </div>
                  <div className="rounded-2xl sky-gradient-soft border border-border p-3.5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent-text mb-1">
                      Sky Glass Mobile UI
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      Replaceable preview slot:{' '}
                      <code className="font-mono text-[10px] text-text-primary">{placeholderPath}</code>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="h-9 rounded-2xl bg-bg-raised border border-border flex items-center justify-center text-[10px] font-medium text-text-primary">
                    Live
                  </div>
                  <div className="h-9 rounded-2xl sky-gradient-bg flex items-center justify-center text-[10px] font-medium text-white shadow-sm">
                    4K VOD
                  </div>
                  <div className="h-9 rounded-2xl bg-bg-raised border border-border flex items-center justify-center text-[10px] font-medium text-text-primary">
                    EPG
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
        <figcaption className="mt-4 text-center font-mono text-[11px] text-text-secondary">
          {caption}
        </figcaption>
      </figure>
    );
  }

  if (variant === 'laptop') {
    return (
      <figure className={`w-full ${className}`.trim()}>
        <div className="rounded-t-[30px] rounded-b-2xl sky-frame-border-raised p-3 sm:p-4 shadow-glow">
          <div className="mx-auto mb-2.5 h-1.5 w-8 rounded-full bg-border" aria-hidden="true" />
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-border bg-bg-base p-4 sm:p-6 flex flex-col justify-between">
            {children ?? (
              <>
                <div className="flex items-center justify-between pb-3 border-b border-border">
                  <span className="eyebrow-mono">PLAYER INTERFACE</span>
                  <span className="eyebrow-mono text-accent-text">{aspectLabel}</span>
                </div>
                <div className="my-auto text-center px-4">
                  <p className="text-xs sm:text-sm text-text-secondary mx-auto max-w-sm">
                    Replace with player screenshot ({placeholderPath})
                  </p>
                </div>
                <div className="h-1.5 w-full bg-bg-alternate rounded-full overflow-hidden" aria-hidden="true">
                  <div className="h-full w-1/2 sky-gradient-bg rounded-full" />
                </div>
              </>
            )}
          </div>
        </div>
        {/* Curved ergonomic laptop base */}
        <div
          className="mx-auto -mt-0.5 h-3.5 w-[96%] rounded-b-full border-x border-b border-border bg-bg-alternate flex items-center justify-center shadow-soft"
          aria-hidden="true"
        >
          <div className="h-1 w-16 rounded-full bg-border" />
        </div>
        <figcaption className="mt-3.5 flex items-center justify-between px-2 font-mono text-[11px] text-text-secondary">
          <span>{caption}</span>
          <span>{aspectLabel}</span>
        </figcaption>
      </figure>
    );
  }

  // Default: 'tv' — Sky Glass Curved Smart TV Showcase Frame
  return (
    <figure className={`w-full ${className}`.trim()}>
      <div className="rounded-[32px] sky-frame-border-raised p-2.5 sm:p-4 shadow-glow">
        <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-[24px] border border-border bg-bg-base p-4 sm:p-6 flex flex-col justify-between">
          {children ?? (
            <>
              {/* Top Glass Status Pill Row */}
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 rounded-full sky-gradient-soft border border-border px-3 py-1">
                  <span className="h-2 w-2 rounded-full bg-[#FD297B]" aria-hidden="true" />
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-text-primary">
                    SKY GLASS 4K STREAMING HUB
                  </span>
                </div>
                <span className="inline-flex items-center rounded-full bg-bg-raised border border-border px-2.5 py-1 font-mono text-[10px] text-accent-text">
                  UHD • {aspectLabel}
                </span>
              </div>

              {/* Realistic Channel & Cinema Tiles */}
              <div className="grid grid-cols-12 gap-3 my-auto py-3">
                <div className="col-span-5 rounded-2xl sky-gradient-bg p-3.5 sm:p-4 text-white flex flex-col justify-between shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[10px] backdrop-blur-sm">
                      LIVE 4K
                    </span>
                    <span className="h-2 w-2 rounded-full bg-white" />
                  </div>
                  <div className="mt-4">
                    <div className="font-display text-sm sm:text-base font-medium leading-tight">
                      UK Live TV, Sports &amp; Cinema
                    </div>
                    <div className="text-[11px] text-white/85 mt-1">
                      BBC • Sky • ITV • Movies
                    </div>
                  </div>
                </div>

                <div className="col-span-7 flex flex-col justify-between gap-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-2xl border border-border bg-bg-raised p-3 flex items-center gap-2.5">
                      <RealisticIcon name="tv-4k" size="xs" tone="amber-rose" />
                      <div className="min-w-0">
                        <div className="font-display text-xs font-medium text-text-primary truncate">
                          22,000+ Live
                        </div>
                        <div className="text-[10px] text-text-secondary truncate">TV Channels</div>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-border bg-bg-raised p-3 flex items-center gap-2.5">
                      <RealisticIcon name="cinema" size="xs" tone="orchid-cobalt" />
                      <div className="min-w-0">
                        <div className="font-display text-xs font-medium text-text-primary truncate">
                          100,000+ VOD
                        </div>
                        <div className="text-[10px] text-text-secondary truncate">Movies &amp; Series</div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-dashed border-border bg-bg-raised/70 px-3.5 py-2.5 text-center">
                    <p className="text-[11px] text-text-secondary leading-snug">
                      Optional custom screenshot:{' '}
                      <code className="font-mono text-[10px] text-accent-text">{placeholderPath}</code>
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Smooth Progress Pill */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.07em] text-text-secondary">
                  EPG &amp; 7-DAY CATCH-UP
                </span>
                <div className="h-1.5 w-24 rounded-full bg-bg-alternate overflow-hidden" aria-hidden="true">
                  <div className="h-full w-2/3 sky-gradient-bg rounded-full" />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      {/* Soft Pill Pedestal Stand */}
      <div className="mx-auto h-2.5 w-14 bg-bg-alternate border-x border-border" aria-hidden="true" />
      <div className="mx-auto h-2 w-40 rounded-full border border-border bg-bg-raised shadow-soft" aria-hidden="true" />
      <figcaption className="mt-3 flex items-center justify-between px-2 font-mono text-[11px] text-text-secondary">
        <span>{caption}</span>
        <span>{aspectLabel}</span>
      </figcaption>
    </figure>
  );
}
