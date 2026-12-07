import type { IconTone, RealisticIconName } from '@/components/RealisticIcon';

export interface ResellerGlanceRow {
  detail: string;
  info: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface ResellerPackageItem {
  id: '120' | '240' | '360';
  option: string;
  suitedFor: string;
  features: string[];
  ctaLabel: string;
  icon: RealisticIconName;
  tone: IconTone;
  featured?: boolean;
}

export interface CreditDurationRow {
  duration: string;
  credits: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface PanelCapabilityItem {
  lead: string;
  text: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface ResellerRequirementItem {
  lead: string;
  text: string;
}

export interface ResellerStepItem {
  stepLabel: string;
  title: string;
  description: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface PracticalTipItem {
  text: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface ComparisonVsRegularRow {
  feature: string;
  regular: string;
  reseller: string;
}

export interface ResellerFaqItem {
  q: string;
  a: string;
}

export const resellerGlanceRows: ResellerGlanceRow[] = [
  {
    detail: 'Reseller Panel',
    info: 'Private Sky Glass IPTV reseller panel',
    icon: 'reseller',
    tone: 'cobalt-violet',
  },
  {
    detail: 'Minimum Starting Balance',
    info: '120 credits',
    icon: 'crown',
    tone: 'amber-rose',
  },
  {
    detail: 'Credit Value',
    info: '1 credit represents 1 month of subscription time',
    icon: 'plans',
    tone: 'rose-orchid',
  },
  {
    detail: 'Credit Expiry',
    info: 'Unused credits do not expire',
    icon: 'shield-bolt',
    tone: 'emerald',
  },
  {
    detail: 'Customer Accounts',
    info: 'Create and manage eligible customer subscriptions',
    icon: 'devices',
    tone: 'sky-spectrum',
  },
  {
    detail: 'Renewals',
    info: 'Use available credits for eligible renewals',
    icon: 'epg-clock',
    tone: 'orchid-cobalt',
  },
  {
    detail: 'Account Management',
    info: 'Check credit balance and subscription expiry dates',
    icon: 'key',
    tone: 'amber-rose',
  },
  {
    detail: 'Retail Pricing',
    info: 'Set your own customer prices, where permitted by the reseller terms',
    icon: 'payment',
    tone: 'rose-orchid',
  },
];

export const resellerPackages: ResellerPackageItem[] = [
  {
    id: '120',
    option: '120 Credits',
    suitedFor: 'Beginners and small customer bases',
    features: [
      'Create eligible customer accounts',
      'Activate 1, 3, 6, or 12-month subscriptions',
      'Manage initial customer orders',
      'Track account status and expiry dates',
      'Organise upcoming renewals',
    ],
    ctaLabel: 'Enquire About 120 Credits',
    icon: 'play-live',
    tone: 'amber-rose',
  },
  {
    id: '240',
    option: '240 Credits',
    suitedFor: 'Resellers with regular customer enquiries',
    features: [
      'Manage a larger number of customer accounts',
      'Handle multiple subscription activations',
      'Allocate credits across different durations',
      'Organise customer renewals',
      'Monitor account activity and remaining credits',
    ],
    ctaLabel: 'Ask About 240 Credits',
    icon: 'reseller',
    tone: 'sky-spectrum',
    featured: true,
  },
  {
    id: '360',
    option: '360+ Credits',
    suitedFor: 'Established resellers with higher order volumes',
    features: [
      'Manage multiple customer subscriptions',
      'Handle ongoing activations and renewals',
      'Allocate credits across a wider customer base',
      'Track subscription expiry dates',
      'Organise customer records and account activity',
      'Plan credit usage around expected demand',
    ],
    ctaLabel: 'Discuss Larger Credit Options',
    icon: 'crown',
    tone: 'orchid-cobalt',
  },
];

export const creditDurationRows: CreditDurationRow[] = [
  {
    duration: '1 Month',
    credits: '1 Credit',
    icon: 'play-live',
    tone: 'amber-rose',
  },
  {
    duration: '3 Months',
    credits: '3 Credits',
    icon: 'plans',
    tone: 'rose-orchid',
  },
  {
    duration: '6 Months',
    credits: '6 Credits',
    icon: 'tv-4k',
    tone: 'orchid-cobalt',
  },
  {
    duration: '12 Months',
    credits: '12 Credits',
    icon: 'crown',
    tone: 'sky-spectrum',
  },
];

export const panelCapabilities: PanelCapabilityItem[] = [
  {
    lead: 'Create Customer Accounts:',
    text: 'Set up eligible customer subscriptions using your available credits.',
    icon: 'rocket',
    tone: 'amber-rose',
  },
  {
    lead: 'Check Your Credit Balance:',
    text: 'See how many credits remain in your reseller account.',
    icon: 'payment',
    tone: 'orchid-cobalt',
  },
  {
    lead: 'Monitor Subscription Status:',
    text: 'Review the current status of customer accounts.',
    icon: 'shield-bolt',
    tone: 'emerald',
  },
  {
    lead: 'Track Expiry Dates:',
    text: "Check when a customer's subscription is due to end.",
    icon: 'epg-clock',
    tone: 'rose-orchid',
  },
  {
    lead: 'Organise Renewals:',
    text: 'Use available credits to process eligible subscription renewals.',
    icon: 'plans',
    tone: 'cobalt-violet',
  },
  {
    lead: 'Manage Customer Records:',
    text: 'Keep track of the accounts you manage and the customers who use your service.',
    icon: 'reseller',
    tone: 'sky-spectrum',
  },
];

export const resellerRequirements: ResellerRequirementItem[] = [
  {
    lead: 'Meet the Minimum Requirement:',
    text: 'Prepare for the initial purchase of 120 credits.',
  },
  {
    lead: 'Understand Credit Usage:',
    text: 'Each credit represents one month of eligible subscription time.',
  },
  {
    lead: 'Plan Your Customer Base:',
    text: 'Consider how many customers you expect to manage and which subscription durations they may choose.',
  },
  {
    lead: 'Review the Panel Features:',
    text: 'Check which account-management tools and permissions your reseller access includes.',
  },
  {
    lead: 'Confirm the Terms:',
    text: 'Ask about current credit prices, payment methods, top-ups, and any reseller conditions before purchasing.',
  },
];

export const resellerSteps: ResellerStepItem[] = [
  {
    stepLabel: 'Step 1',
    title: 'Step 1: Review the Reseller Requirements',
    description:
      'Read the programme details and confirm that you understand the 120-credit minimum, credit usage rules, and reseller conditions.',
    icon: 'plans',
    tone: 'amber-rose',
  },
  {
    stepLabel: 'Step 2',
    title: 'Step 2: Confirm Current Credit Pricing',
    description:
      'Ask the reseller team for the latest credit prices and available payment methods. Confirm whether additional credit top-ups are available and what terms apply.',
    icon: 'payment',
    tone: 'rose-orchid',
  },
  {
    stepLabel: 'Step 3',
    title: 'Step 3: Request Your Reseller Access',
    description:
      'Submit your reseller request and provide the information needed to create your account. Confirm the expected setup and delivery process before completing your purchase.',
    icon: 'rocket',
    tone: 'orchid-cobalt',
  },
  {
    stepLabel: 'Step 4',
    title: 'Step 4: Access Your Reseller Portal',
    description:
      'Once your account has been approved and created, use the supplied access details to enter the reseller panel.',
    icon: 'key',
    tone: 'cobalt-violet',
  },
  {
    stepLabel: 'Step 5',
    title: 'Step 5: Add and Manage Customer Subscriptions',
    description:
      'Use your available credits to create eligible customer subscriptions. Check account details and expiry dates, then organise renewals when customers need them.',
    icon: 'reseller',
    tone: 'sky-spectrum',
  },
];

export const practicalTips: PracticalTipItem[] = [
  { text: 'Keep Customer Records Updated', icon: 'reseller', tone: 'cobalt-violet' },
  { text: 'Check Subscription Expiry Dates', icon: 'epg-clock', tone: 'amber-rose' },
  { text: 'Explain Subscription Durations Clearly', icon: 'plans', tone: 'rose-orchid' },
  { text: 'Verify Device Compatibility', icon: 'devices', tone: 'orchid-cobalt' },
  { text: 'Share Simple Setup Instructions', icon: 'rocket', tone: 'emerald' },
  { text: 'Monitor Your Reseller Credit Balance', icon: 'payment', tone: 'sky-spectrum' },
];

export const comparisonVsRegularRows: ComparisonVsRegularRow[] = [
  {
    feature: 'Main Purpose',
    regular: 'Personal viewing',
    reseller: 'Managing customer subscriptions',
  },
  {
    feature: 'Account Type',
    regular: 'Individual subscription',
    reseller: 'Reseller panel access',
  },
  {
    feature: 'Credit Balance',
    regular: 'Not normally required',
    reseller: 'Uses a credit-based system',
  },
  {
    feature: 'Customer Management',
    regular: 'Not included as a reseller function',
    reseller: 'Available through supported panel tools',
  },
  {
    feature: 'Subscription Renewals',
    regular: 'Renew your own subscription',
    reseller: 'Manage eligible customer renewals',
  },
  {
    feature: 'Expiry Tracking',
    regular: 'Check your own subscription period',
    reseller: 'Review customer account expiry dates',
  },
  {
    feature: 'Best Suited For',
    regular: 'People who want to watch content',
    reseller: 'Approved users who want to manage customer accounts',
  },
];

export const resellerSupportTopics: string[] = [
  'Opening a new reseller account.',
  'The minimum 120-credit requirement.',
  'Current credit prices and additional purchases.',
  'Credit deductions and subscription durations.',
  'Reseller panel access and login questions.',
  'Creating eligible customer accounts.',
  'Checking account status and expiry dates.',
  'Managing customer subscription renewals.',
  'Available reseller support arrangements.',
];

export const resellerFaqs: ResellerFaqItem[] = [
  {
    q: 'What is the Sky Glass IPTV reseller panel?',
    a: 'The Sky Glass IPTV reseller panel is an online management portal for approved resellers. It allows you to create eligible customer subscriptions, check your credit balance, review account information, and organise renewals.',
  },
  {
    q: 'How can I become a Sky Glass IPTV reseller?',
    a: 'Contact the reseller team, discuss your expected customer requirements, and review the available credit terms. The minimum starting purchase is 120 credits. Once your arrangement is confirmed, you can receive your panel access details.',
  },
  {
    q: 'What is the minimum credit requirement for a reseller panel?',
    a: 'The minimum purchase required to create a Sky Glass IPTV reseller panel is 120 credits. Contact the team to confirm the current price, payment arrangements, and purchase conditions.',
  },
  {
    q: 'How does the Sky Glass IPTV credit system work?',
    a: 'One credit represents one month of subscription time. A three-month subscription requires three credits, while a twelve-month subscription requires twelve credits. Check the applicable account requirements before activation.',
  },
  {
    q: 'Do unused Sky Glass IPTV reseller credits expire?',
    a: 'No. Under the current credit terms, unused credits have no time limit. However, once credits are used for a customer activation, that subscription has its own duration and expiry date.',
  },
  {
    q: 'How much does the Sky Glass IPTV reseller panel cost?',
    a: 'The cost depends on the current price of reseller credits and the selected credit balance. The minimum starting requirement is 120 credits. Contact the reseller team for an up-to-date price before purchasing.',
  },
  {
    q: 'Can I purchase more reseller credits later?',
    a: 'You can contact the reseller team to discuss additional credit purchases. They can confirm the current top-up options, available quantities, and applicable prices.',
  },
  {
    q: 'What can I manage through the Sky reseller portal?',
    a: 'Depending on your panel access, you can create eligible customer accounts, check your remaining credits, review account status, monitor expiry dates, and organise subscription renewals.',
  },
  {
    q: 'How many customer subscriptions can I create with 120 credits?',
    a: 'Under the one-credit-per-month structure, 120 credits represent 120 months of subscription time in total. For example, you could create 120 one-month subscriptions or ten twelve-month subscriptions, subject to the applicable account requirements.',
  },
  {
    q: 'Can I set my own prices as a Skyglass IPTV reseller?',
    a: 'You manage your customer-facing prices and payments under the reseller arrangement. Consider your credit costs and other business expenses when deciding what to charge. Your actual earnings depend on your pricing and customer demand.',
  },
  {
    q: 'Do I need technical experience to use the reseller panel?',
    a: 'You should understand basic IPTV setup, supported devices, login details, and subscription periods. You do not necessarily need advanced technical skills, but you should be comfortable helping customers follow the correct installation instructions.',
  },
  {
    q: 'What is the difference between an IPTV reseller panel and a normal subscription?',
    a: 'A regular IPTV subscription is for personal viewing. A reseller panel is a management tool for approved resellers who want to create and manage eligible customer subscriptions using prepaid credits.',
  },
];
