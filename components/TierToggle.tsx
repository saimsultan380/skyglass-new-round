'use client';

import { createContext, ReactNode, useContext, useState } from 'react';
import { prices, type AccountCount } from '@/lib/pricingData';
import { motion } from 'framer-motion';

export type PlanTier = 'standard' | 'premium';

interface PricingTierContextValue {
  accounts: AccountCount;
  setAccounts: (value: AccountCount) => void;
  tier: PlanTier;
  setTier: (tier: PlanTier) => void;
}

const PricingTierContext = createContext<PricingTierContextValue | null>(null);

export function PricingTierProvider({ children }: { children: ReactNode }) {
  const [tier, setTier] = useState<PlanTier>('standard');
  const [accounts, setAccounts] = useState<AccountCount>(1);
  return (
    <PricingTierContext.Provider value={{ tier, setTier, accounts, setAccounts }}>
      {children}
    </PricingTierContext.Provider>
  );
}

export function usePricingTier(): PricingTierContextValue {
  const ctx = useContext(PricingTierContext);
  const [localTier, setLocalTier] = useState<PlanTier>('standard');
  const [accounts, setAccounts] = useState<AccountCount>(1);
  if (ctx) return ctx;
  return { tier: localTier, setTier: setLocalTier, accounts, setAccounts };
}

interface TierToggleProps {
  layoutId?: string;
}

/**
 * Charming rounded pill toggle to switch between Standard and Premium plans.
 */
export default function TierToggle({ layoutId = 'tier-pill-indicator' }: TierToggleProps) {
  const { tier, setTier, accounts, setAccounts } = usePricingTier();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <label className="inline-flex items-center gap-2 text-sm text-text-primary">
        Screens
        <select className="rounded-full border border-border bg-bg-base px-3 py-2" value={accounts}
          onChange={(event) => setAccounts(Number(event.target.value) as AccountCount)}>
          <option value={1}>1 account</option>
          <option value={2}>2 accounts</option>
          <option value={3}>3 accounts</option>
        </select>
      </label>
    <div
      role="group"
      aria-label="Subscription Tier"
      className="inline-flex w-fit self-start items-center rounded-full border border-border bg-bg-raised p-1.5 shadow-soft"
    >
      {(
        [
          { id: 'standard', label: 'Standard', hint: `From £${prices[accounts].standard[0]}` },
          { id: 'premium', label: 'Premium', hint: `From £${prices[accounts].premium[0]}` },
        ] as const
      ).map((option) => {
        const isActive = tier === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => setTier(option.id)}
            aria-pressed={isActive}
            className={`relative z-10 inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 sm:px-6 py-2 text-sm font-medium transition-colors duration-200 ${
              isActive
                ? 'text-white'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full sky-gradient-bg shadow-glow"
              />
            )}
            <span>{option.label}</span>
            <span
              className={`hidden sm:inline-flex rounded-full px-2 py-0.5 font-mono text-[10px] ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-bg-base text-text-secondary border border-border'
              }`}
            >
              {option.hint}
            </span>
          </button>
        );
      })}
    </div>
    </div>
  );
}
