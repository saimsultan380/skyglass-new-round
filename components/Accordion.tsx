'use client';

import { ReactNode, useId, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RealisticIcon, { type IconTone, type RealisticIconName } from './RealisticIcon';

interface AccordionItemProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  icon?: RealisticIconName;
  tone?: IconTone;
}

export function AccordionItem({
  title,
  children,
  defaultOpen = false,
  icon,
  tone,
}: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const uid = useId();
  const triggerId = `acc-btn-${uid}`;
  const panelId = `acc-panel-${uid}`;

  return (
    <div
      className={`rounded-3xl border transition-all duration-200 ${
        isOpen
          ? 'sky-frame-border bg-bg-base shadow-card-hover'
          : 'border-border bg-bg-base shadow-soft hover:border-accent/50'
      }`}
    >
      <h3>
        <button
          id={triggerId}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="group flex min-h-[60px] w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
        >
          <span className="flex items-center gap-3.5 min-w-0">
            {icon && <RealisticIcon name={icon} tone={tone} size="sm" />}
            <span className="font-display text-base sm:text-lg font-medium tracking-[-0.015em] text-text-primary group-hover:text-accent-text transition-colors">
              {title}
            </span>
          </span>

          <span
            className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
              isOpen
                ? 'sky-gradient-bg border-transparent text-white rotate-180 shadow-sm'
                : 'border-border bg-bg-raised text-text-secondary group-hover:border-accent group-hover:text-accent-text'
            }`}
            aria-hidden="true"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M4 6.2L8 10.2L12 6.2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </h3>

      <AnimatePresence
        initial={false}
        onExitComplete={() => {
          if (typeof window !== 'undefined') ScrollTrigger.refresh();
        }}
      >
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.215, 0.61, 0.355, 1] }}
            onAnimationComplete={() => {
              if (typeof window !== 'undefined') ScrollTrigger.refresh();
            }}
            className="overflow-hidden"
          >
            <div
              className={`px-5 sm:px-6 pb-6 text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy ${
                icon ? 'sm:pl-[74px]' : ''
              }`}
            >
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface AccordionProps {
  children: ReactNode;
  className?: string;
}

export default function Accordion({ children, className = '' }: AccordionProps) {
  return <div className={`space-y-3.5 ${className}`.trim()}>{children}</div>;
}
