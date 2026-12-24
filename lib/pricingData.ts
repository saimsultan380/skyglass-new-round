import { type PlanData } from '@/components/PlanCard';
import { type PlanTier } from '@/components/TierToggle';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export const catalogueItems = [
  '22,000+ Live TV Channels',
  '100,000+ Movies & TV Series',
  'HD, Full HD & 4K Streaming',
  'EPG & Catch-Up TV',
  'Compatible with All Devices',
  '24/7 Customer Support',
];

export type AccountCount = 1 | 2 | 3;

export const prices = {
  1: { standard: [12, 20, 30, 45], premium: [15, 25, 40, 60] },
  2: { standard: [18, 33, 42, 72], premium: [23, 38, 67, 97] },
  3: { standard: [23, 43, 67, 107], premium: [33, 58, 87, 137] },
} as const;

const terms = [
  { months: 1, icon: 'play-live', tone: 'amber-rose' },
  { months: 3, icon: 'plans', tone: 'rose-orchid' },
  { months: 6, icon: 'tv-4k', tone: 'orchid-cobalt' },
  { months: 12, icon: 'crown', tone: 'sky-spectrum' },
] as const;

export function getPlans(tier: PlanTier, accounts: AccountCount) {
  const accountLabel = accounts === 1 ? '1 account' : `${accounts} accounts`;
  const tierLabel = tier === 'standard' ? 'Standard' : 'Premium';
  return terms.map(({ months, icon, tone }, index) => {
    const total = prices[accounts][tier][index];
    const price = `£${total}`;
    const term = months === 1 ? '1 Month' : `${months} Months`;
    const plan: PlanData = {
      duration: term.toUpperCase(),
      periodLine: `${accountLabel} · ${accounts} simultaneous ${accounts === 1 ? 'stream' : 'streams'}`,
      tier: tierLabel.toUpperCase(),
      price,
      icon,
      tone,
      badge: months === 12 ? 'BEST VALUE' : undefined,
      catalogueHeading: 'CATALOGUE CATEGORIES',
      features: catalogueItems,
      whatsappUrl: getWhatsAppUrl(`Hi Sky Glass IPTV, I want to order the ${term} ${tierLabel} Plan for ${accountLabel} (${price} total).`),
      ctaLabel: `Order ${tierLabel} ${term} — ${price}`,
    };
    return { ...plan, term, monthly: `£${(total / months).toFixed(2)}/month` };
  });
}
