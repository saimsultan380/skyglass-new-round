import type { IconTone, RealisticIconName } from '@/components/RealisticIcon';

export interface WhichPlanRow {
  duration: string;
  suitedFor: string;
  whyChoose: string;
}

export interface MonthlyCostRow {
  subscription: string;
  price: string;
  monthly: string;
  highlight?: boolean;
}

export interface AnnualBenefitItem {
  lead: string;
  text: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface WatchCategoryItem {
  title: string;
  description: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface StandardVsPremiumRow {
  feature: string;
  standard: string;
  premium: string;
}

export interface CompatibleDeviceItem {
  category: string;
  models: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface WhyRightPlanItem {
  title: string;
  description: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface BeforeBuyingItem {
  number: string;
  title: string;
  description: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface OrderStepItem {
  step: string;
  title: string;
  description: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface SubscriptionFaqItem {
  q: string;
  a: string;
}

export const whichPlanRows: WhichPlanRow[] = [
  {
    duration: '1 Month',
    suitedFor: 'First-time users',
    whyChoose:
      'A shorter commitment to check device compatibility and explore the available service',
  },
  {
    duration: '3 Months',
    suitedFor: 'Regular viewers',
    whyChoose: 'A middle-ground option without committing to a full year',
  },
  {
    duration: '6 Months',
    suitedFor: 'Consistent viewers',
    whyChoose:
      'Longer access with a lower monthly equivalent than shorter options',
  },
  {
    duration: '12 Months',
    suitedFor: 'Long-term viewers',
    whyChoose:
      'A full year of access and the lowest monthly equivalent among the listed Standard options',
  },
];

export const standardCostRows: MonthlyCostRow[] = [
  { subscription: '1 Month', price: '£8.50 (was £10)', monthly: '£8.50/month' },
  { subscription: '3 Months', price: '£17 (was £20)', monthly: '£5.67/month' },
  { subscription: '6 Months', price: '£25.50 (was £30)', monthly: '£4.25/month' },
  {
    subscription: '12 Months',
    price: '£42.50 (was £50)',
    monthly: '£3.54/month',
    highlight: true,
  },
];

export const annualBenefits: AnnualBenefitItem[] = [
  {
    lead: 'Affordable Monthly Equivalent:',
    text: 'Pay approximately £3.54 per month across the full year (with 15% off).',
    icon: 'payment',
    tone: 'amber-rose',
  },
  {
    lead: '12 Months of Access:',
    text: 'Enjoy your subscription over a complete year.',
    icon: 'plans',
    tone: 'rose-orchid',
  },
  {
    lead: 'Fewer Renewal Reminders:',
    text: 'Avoid arranging a new subscription every few months.',
    icon: 'epg-clock',
    tone: 'orchid-cobalt',
  },
  {
    lead: 'One Upfront Payment:',
    text: 'Manage your annual subscription with a single payment.',
    icon: 'shield-bolt',
    tone: 'emerald',
  },
  {
    lead: 'Better Long-Term Value:',
    text: 'Pay less per month than with the shorter Standard options.',
    icon: 'crown',
    tone: 'sky-spectrum',
  },
  {
    lead: 'Convenient Planning:',
    text: 'Choose your subscription duration in advance.',
    icon: 'rocket',
    tone: 'cobalt-violet',
  },
  {
    lead: 'More Time to Enjoy:',
    text: 'Spend less time managing renewals and more time exploring available entertainment.',
    icon: 'play-live',
    tone: 'amber-rose',
  },
];

export const watchCategories: WatchCategoryItem[] = [
  {
    title: 'Live TV',
    description:
      "News, documentaries, lifestyle, children's programmes, and general entertainment.",
    icon: 'tv-4k',
    tone: 'sky-spectrum',
  },
  {
    title: 'Sports',
    description:
      'Football, cricket, rugby, tennis, basketball, boxing, motorsports, and other available sporting events.',
    icon: 'play-live',
    tone: 'amber-rose',
  },
  {
    title: 'Movies',
    description:
      'Action, comedy, drama, thriller, romance, horror, and family films.',
    icon: 'cinema',
    tone: 'rose-orchid',
  },
  {
    title: 'TV Series',
    description:
      'Drama, comedy, crime, documentaries, and popular series.',
    icon: 'player',
    tone: 'orchid-cobalt',
  },
  {
    title: 'International Channels',
    description:
      'Available UK, US, European, and international programming.',
    icon: 'satellite',
    tone: 'cobalt-violet',
  },
  {
    title: 'On-Demand Content',
    description:
      'Available films, series, and catch-up programmes where supported.',
    icon: 'uhd-4k',
    tone: 'emerald',
  },
];

export const standardVsPremiumRows: StandardVsPremiumRow[] = [
  {
    feature: 'Content Access',
    standard: 'Access to the standard available content library',
    premium: 'Access to an expanded content library, where included',
  },
  {
    feature: 'Live TV Channels',
    standard: 'Available live TV channels included in the Standard package',
    premium: 'Wider channel selection, if provided with Premium',
  },
  {
    feature: 'Sports Content',
    standard: 'Access to included sports programming',
    premium: 'Additional sports content, where available',
  },
  {
    feature: 'Movies & TV Series',
    standard: 'Available movies and series',
    premium: 'Expanded on-demand selection, if included',
  },
  {
    feature: 'Entertainment Categories',
    standard: 'General entertainment, news and documentaries',
    premium: 'Broader entertainment selection, depending on the package',
  },
  {
    feature: 'Streaming Quality',
    standard: 'Available picture quality supported by the stream',
    premium: 'Higher-quality options, such as 4K, if supported and included',
  },
  {
    feature: 'Electronic Programme Guide (EPG)',
    standard: 'Available programme information where supported',
    premium: 'EPG access, with any additional features confirmed before purchase',
  },
  {
    feature: 'Device Compatibility',
    standard: 'Compatible supported devices',
    premium: 'Compatible supported devices',
  },
  {
    feature: 'Best For',
    standard: 'Viewers looking for a standard entertainment package',
    premium: 'Viewers who want a wider selection or additional package features',
  },
];

export const compatibleDevicesList: CompatibleDeviceItem[] = [
  {
    category: 'Firestick / Fire TV',
    models:
      'Amazon Fire TV Stick, Fire TV Stick 4K, Fire TV Stick 4K Max, Fire TV Cube',
    icon: 'firestick',
    tone: 'amber-rose',
  },
  {
    category: 'Android Devices',
    models:
      'Samsung Galaxy, OnePlus, Xiaomi, Oppo, Huawei, Android smartphones and tablets',
    icon: 'android',
    tone: 'emerald',
  },
  {
    category: 'Android Box',
    models:
      'NVIDIA Shield TV, Xiaomi Mi Box, Google TV devices, H96 Max, X96 Mini',
    icon: 'tv-box',
    tone: 'cobalt-violet',
  },
  {
    category: 'Smart TV',
    models:
      'Samsung, LG, Sony, Hisense, Philips, TCL and other supported Smart TV models',
    icon: 'smart-tv',
    tone: 'sky-spectrum',
  },
  {
    category: 'Roku Devices',
    models:
      'Roku Express, Roku Streaming Stick, Roku Ultra and Roku TV, subject to available Roku apps or supported casting options',
    icon: 'roku',
    tone: 'orchid-cobalt',
  },
  {
    category: 'iPhone / iOS Devices',
    models:
      'iPhone, iPad, iPod touch and Apple TV, where a compatible player is available',
    icon: 'apple',
    tone: 'rose-orchid',
  },
  {
    category: 'macOS / Windows',
    models: 'Windows 10, Windows 11, Microsoft Surface, MacBook and iMac',
    icon: 'laptop',
    tone: 'cobalt-violet',
  },
  {
    category: 'STB / MAG Box',
    models: 'MAG 322, MAG 420, MAG 524, Formuler Z8, Formuler Z10',
    icon: 'tv-box',
    tone: 'amber-rose',
  },
  {
    category: 'Enigma2',
    models: 'Dreambox, Vu+ Duo, Zgemma, Octagon, Gigablue',
    icon: 'satellite',
    tone: 'rose-orchid',
  },
];

export const whyRightPlanItems: WhyRightPlanItem[] = [
  {
    title: 'Flexible Subscription Durations',
    description:
      'Choose from the listed 1, 3, 6, and 12-month Standard options according to your preferred commitment.',
    icon: 'plans',
    tone: 'amber-rose',
  },
  {
    title: 'Options for Different Budgets',
    description:
      'Compare the full subscription prices and monthly equivalents to understand which duration fits your budget.',
    icon: 'payment',
    tone: 'rose-orchid',
  },
  {
    title: 'Entertainment Categories in One Place',
    description:
      'Explore available live TV, sports, films, series, news, and other entertainment categories.',
    icon: 'cinema',
    tone: 'orchid-cobalt',
  },
  {
    title: 'Clear Connection Allowance',
    description:
      'Check how many accounts or simultaneous streams your selected package supports before purchasing.',
    icon: 'devices',
    tone: 'cobalt-violet',
  },
  {
    title: 'Compatible Player Setup',
    description:
      'Use a supported IPTV application and follow the correct setup instructions for your device.',
    icon: 'player',
    tone: 'emerald',
  },
  {
    title: 'Informed Subscription Choices',
    description:
      'Review the package details, trial availability, renewal conditions, and payment terms before confirming your order.',
    icon: 'shield-bolt',
    tone: 'sky-spectrum',
  },
];

export const trialChecks: string[] = [
  'Whether your device supports the recommended IPTV player.',
  'Whether the login details work correctly.',
  'Whether the available channels meet your viewing needs.',
  'How the programme guide appears on your device.',
  'Whether playback works reliably on your internet connection.',
  'Whether the available content suits your preferences.',
];

export const beforeBuyingChecks: BeforeBuyingItem[] = [
  {
    number: '1.',
    title: 'Subscription Duration and Full Price',
    description:
      'Check the total amount payable for the selected period. A monthly equivalent is a comparison figure, not necessarily an instalment option.',
    icon: 'plans',
    tone: 'amber-rose',
  },
  {
    number: '2.',
    title: 'Device Compatibility',
    description:
      'Confirm that your Smart TV, Fire TV device, Android box, mobile, or other equipment supports the recommended IPTV application.',
    icon: 'devices',
    tone: 'sky-spectrum',
  },
  {
    number: '3.',
    title: 'Number of Connections',
    description:
      'Check whether your subscription allows one account or multiple simultaneous streams. Do not assume that one login automatically supports several screens at once.',
    icon: 'tv-box',
    tone: 'cobalt-violet',
  },
  {
    number: '4.',
    title: 'Available Channels and Content',
    description:
      'Ask about specific channels, sports coverage, films, or series that matter to you. General category descriptions do not guarantee that every programme or channel is available.',
    icon: 'tv-4k',
    tone: 'rose-orchid',
  },
  {
    number: '5.',
    title: 'IPTV Player and Application Fees',
    description:
      'An IPTV subscription and an IPTV player are different things. Check whether the recommended application is free or requires a separate activation or licence fee.',
    icon: 'player',
    tone: 'orchid-cobalt',
  },
  {
    number: '6.',
    title: 'Trial, Renewal, and Refund Terms',
    description:
      'Confirm whether a free trial is available, when your subscription ends, whether renewal is automatic, and which cancellation or refund conditions apply.',
    icon: 'shield-bolt',
    tone: 'emerald',
  },
  {
    number: '7.',
    title: 'Payment and Account Delivery',
    description:
      'Check the accepted payment methods and how you will receive your account details and installation instructions after payment.',
    icon: 'payment',
    tone: 'amber-rose',
  },
];

export const orderSteps: OrderStepItem[] = [
  {
    step: 'Step 1',
    title: 'Step 1: Select Your Subscription',
    description:
      'Choose your preferred duration, from one month to twelve months, and check the available package options.',
    icon: 'plans',
    tone: 'amber-rose',
  },
  {
    step: 'Step 2',
    title: 'Step 2: Confirm Your Device and Connections',
    description:
      'Tell the provider which device you plan to use and confirm the connection allowance included with your package.',
    icon: 'devices',
    tone: 'rose-orchid',
  },
  {
    step: 'Step 3',
    title: 'Step 3: Review the Price and Payment Terms',
    description:
      'Check the full amount, payment method, subscription conditions, and any additional application fees.',
    icon: 'payment',
    tone: 'orchid-cobalt',
  },
  {
    step: 'Step 4',
    title: 'Step 4: Receive Your Account Details',
    description:
      "After your order is confirmed, follow the provider's instructions for receiving your subscription credentials and setup guidance.",
    icon: 'key',
    tone: 'cobalt-violet',
  },
  {
    step: 'Step 5',
    title: 'Step 5: Complete the Installation',
    description:
      'Open the recommended compatible IPTV player, enter the supplied account details, and follow the setup instructions.',
    icon: 'play-live',
    tone: 'sky-spectrum',
  },
];

export const subscriptionFaqs: SubscriptionFaqItem[] = [
  {
    q: '1. How much does a Sky Glass IPTV subscription cost in the UK?',
    a: 'The listed Standard reference prices are £12 for one month, £20 for three months, £30 for six months, and £45 for twelve months. Check the current price and package details before ordering.',
  },
  {
    q: '2. Which Sky Glass IPTV subscription plan is best?',
    a: 'It depends on your viewing habits and budget. A one-month option suits a shorter commitment, while three- and six-month plans offer longer access. The 12-month Standard option has the lowest monthly equivalent among the listed durations.',
  },
  {
    q: '3. Can I buy a 1-month Sky Glass IPTV subscription?',
    a: 'Yes, the listed Standard options include a one-month subscription at £12. It may suit first-time users who want a shorter commitment before choosing a longer period.',
  },
  {
    q: '4. Is a 3-month Skyglass IPTV subscription worth choosing?',
    a: 'A three-month option may suit regular viewers who want more time than a monthly subscription provides without committing to a full year. Compare the total price and included features before ordering.',
  },
  {
    q: '5. What is the price of a 6-month IPTV UK subscription?',
    a: 'The listed Standard six-month reference price is £30. This works out at £5 per month when calculated across the full subscription period. The full amount is payable upfront.',
  },
  {
    q: '6. How much is a 12-month Sky Glass IPTV subscription?',
    a: 'The listed Standard annual reference price is £45, which works out at £3.75 per month. This is a comparison figure rather than a monthly payment arrangement.',
  },
  {
    q: '7. Is the 12-month Sky Glass IPTV plan better value?',
    a: 'It has the lowest monthly equivalent among the listed Standard durations. However, you should first check device compatibility, content availability, and the service terms before paying for a full year.',
  },
  {
    q: '8. Does a Sky Glass IPTV subscription include multiple devices?',
    a: 'The number of supported connections depends on the package. Check whether your selected subscription includes one account or multiple simultaneous streams before ordering.',
  },
  {
    q: '9. Can I use my IPTV subscription on a Smart TV?',
    a: 'You may be able to use it on a compatible Smart TV with a supported IPTV player. Check your television model, operating system, application availability, and required login format first.',
  },
  {
    q: '10. Is a Sky Glass IPTV free trial available?',
    a: "Trial availability depends on the provider's current offer. Contact the provider to ask whether a free trial is available, how long it lasts, and which features it includes.",
  },
  {
    q: '11. Does an IPTV free trial include the same features as a paid subscription?',
    a: 'Not necessarily. Trial access may have different content, duration, or connection limits. Confirm what you can test before requesting a trial.',
  },
  {
    q: '12. Do I need a separate IPTV player for my subscription?',
    a: 'Usually, you need a compatible IPTV player to load your subscription details. The player is separate from the subscription itself, and some applications may charge their own activation or licence fee.',
  },
  {
    q: '13. Does my Sky Glass IPTV subscription renew automatically?',
    a: "Renewal conditions depend on the provider's terms. Check whether your subscription ends after the selected period or renews automatically, and ask how to manage renewal or cancellation.",
  },
  {
    q: '14. What should I check before paying for a Sky Glass IPTV subscription?',
    a: 'Review the full price, subscription duration, device compatibility, connection allowance, content availability, player fees, trial conditions, and refund or cancellation policy. Confirm these details before completing payment.',
  },
];
