'use client';

import { useRef } from 'react';
import Button from '@/components/Button';
import RealisticIcon, { type IconTone, type RealisticIconName } from '@/components/RealisticIcon';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';
import { useSectionReveal } from '@/lib/motion';

const durationNotes: {
  num: string;
  term: string;
  body: string;
  icon: RealisticIconName;
  tone: IconTone;
  accent?: boolean;
}[] = [
  {
    num: '01',
    term: '1 Month:',
    body: 'A flexible option for new users who prefer a shorter commitment.',
    icon: 'play-live',
    tone: 'amber-rose',
  },
  {
    num: '02',
    term: '3 Months:',
    body: 'A suitable choice for regular viewers who want access for a few months.',
    icon: 'plans',
    tone: 'rose-orchid',
  },
  {
    num: '03',
    term: '6 Months:',
    body: 'A longer option for users who prefer fewer renewal periods.',
    icon: 'epg-clock',
    tone: 'orchid-cobalt',
  },
  {
    num: '04',
    term: '12 Months:',
    body: 'The best value option, offering the lowest equivalent monthly cost of just £3.54 (15% off) compared with the shorter plans.',
    icon: 'crown',
    tone: 'sky-spectrum',
    accent: true,
  },
];

export default function ValueExplainer() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} id="trial" data-ga-section="value_explainer" className="py-16 sm:py-24 lg:py-28">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Columns */}
          <div data-reveal className="lg:col-span-5 space-y-5">
            <div className="eyebrow-pill">
              <span className="h-2 w-2 rounded-full bg-[#FE9024]" />
              <span>LONG-TERM SAVINGS</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.028em] leading-[1.1] text-text-primary">
              Get More Value With a Longer Subscription
            </h2>

            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
              If you plan to use Sky Glass IPTV regularly, a longer subscription can offer better value over time.
            </p>

            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
              With the 12-month subscription, you can enjoy a full year of access while paying less per month than you would with shorter subscription options.
            </p>

            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
              Compare the available plans and choose the duration that suits your needs.
            </p>

            <div className="pt-3 flex flex-col sm:flex-row flex-wrap gap-3.5">
              <Button variant="primary" href="#pricing">
                View Subscription Plans
              </Button>
              <Button variant="secondary" href={getWhatsAppUrl(WA_MESSAGES.trialValue)} external>
                Get a 24-hour Free Trial
              </Button>
            </div>
          </div>

          {/* Right 7 Columns: 4 Soft Rounded Value Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {durationNotes.map((item) => (
              <article
                key={item.num}
                data-reveal
                className={`rounded-3xl p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover ${
                  item.accent
                    ? 'sky-frame-border-raised shadow-glow sm:col-span-2'
                    : 'border border-border bg-bg-base'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <RealisticIcon name={item.icon} tone={item.tone} size="md" />
                  <span className="inline-flex rounded-full bg-bg-raised border border-border px-3 py-1 font-mono text-xs text-accent-text">
                    {item.num}
                  </span>
                </div>
                <p className="text-[15px] sm:text-base leading-relaxed text-text-secondary">
                  <strong className="font-display font-medium text-text-primary mr-1.5">
                    {item.term}
                  </strong>
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
