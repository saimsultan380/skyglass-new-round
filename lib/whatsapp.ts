export const WHATSAPP_NUMBER_RAW = '447848476242';
export const WHATSAPP_NUMBER_DISPLAY = '+44 7848 476242';
export const SITE_SOURCE = 'Sky Glass IPTV (skyglassiptv-app.com)';

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER_RAW}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

function buildWaMessage(intent: string, section: string, detail: string): string {
  return [
    `Hello Sky Glass IPTV Team,`,
    `Site: ${SITE_SOURCE}`,
    `Intent: ${intent}`,
    `Section: ${section}`,
    detail,
  ].join('\n');
}

export const WA_MESSAGES = {
  generalFloating: buildWaMessage(
    'General Inquiry',
    'Floating WhatsApp Button',
    'I would like to ask about Sky Glass IPTV subscriptions and setup.'
  ),
  generalHowItWorks: buildWaMessage(
    'Setup & Subscription Help',
    'How It Works (4 Easy Steps)',
    'I need help choosing a plan and getting started.'
  ),
  generalFooter: buildWaMessage(
    'General Inquiry',
    'Footer Quick Start',
    'I would like to know more about Sky Glass IPTV plans and setup.'
  ),
  subscriptionContact: buildWaMessage(
    'Buy IPTV Subscription & Setup',
    'Contact Section',
    'Please share available plans, payment options, and activation details.'
  ),
  subscriptionCompare: (tier: 'standard' | 'premium') =>
    buildWaMessage(
      `Buy ${tier === 'premium' ? 'Premium' : 'Standard'} IPTV Subscription`,
      'Price Comparison Table',
      `I was comparing the ${tier === 'premium' ? 'Premium' : 'Standard'} plans and would like to subscribe.`
    ),
  trialHero: buildWaMessage(
    'Request 24-Hour Free Trial',
    'Hero Banner',
    'Please set up a 24-hour free trial so I can test on my device.'
  ),
  trialValue: buildWaMessage(
    'Request 24-Hour Free Trial',
    'Long-Term Value Section',
    'I would like to try the 24-hour free trial before choosing a plan.'
  ),
  trialDevices: buildWaMessage(
    'Request 24-Hour Free Trial',
    'Supported Devices Section',
    'I would like a 24-hour free trial to test compatibility on my device.'
  ),
  trialContact: buildWaMessage(
    'Request 24-Hour Free Trial',
    'Contact Section',
    'Please share 24-hour free trial access details.'
  ),
  reseller: buildWaMessage(
    'Reseller Panel Partnership Inquiry',
    'Become Our Partner Section',
    'I am interested in the Sky Glass IPTV Reseller Panel. Please share wholesale credit rates and details.'
  ),
  resellerApplyHero: buildWaMessage(
    'Apply for a Reseller Panel',
    'Reseller Page — Hero',
    'I would like to apply for a Sky Glass IPTV Reseller Panel (starting from 120 credits). Please share pricing and setup details.'
  ),
  resellerCredits120: buildWaMessage(
    'Enquire About 120 Reseller Credits',
    'Reseller Page — Starting Packages',
    'I would like to enquire about the 120 Credits reseller starting balance. Please share current credit pricing and payment options.'
  ),
  resellerCredits240: buildWaMessage(
    'Ask About 240 Reseller Credits',
    'Reseller Page — Starting Packages',
    'I would like to ask about the 240 Credits reseller option. Please share current credit pricing and terms.'
  ),
  resellerCredits360: buildWaMessage(
    'Discuss 360+ Larger Reseller Credit Options',
    'Reseller Page — Starting Packages',
    'I am interested in 360+ reseller credits for higher order volumes. Please share wholesale rates and availability.'
  ),
  resellerConfirmTerms: buildWaMessage(
    'Confirm Reseller Credit Purchase Terms',
    'Reseller Page — Credit System',
    'I would like to confirm the current credit purchase terms and starting 120-credit requirement.'
  ),
  resellerPanelAccess: buildWaMessage(
    'Ask About Reseller Panel Access',
    'Reseller Page — Panel Features',
    'I would like to ask about access to the Sky Glass IPTV reseller panel and account management tools.'
  ),
  resellerTeamSupport: buildWaMessage(
    'Contact the Reseller Team',
    'Reseller Page — Reseller Support',
    'Hello Reseller Team, I would like to discuss opening or managing a Sky Glass IPTV reseller account.'
  ),
  resellerBecomeBottom: buildWaMessage(
    'Become a Sky Glass IPTV Reseller',
    'Reseller Page — Closing Banner',
    'I am ready to become a Sky Glass IPTV reseller in the UK. Please share current credit prices and next steps.'
  ),
  resellerAskBottom: buildWaMessage(
    'Ask About the Reseller Panel',
    'Reseller Page — Closing Banner',
    'I have a few questions about how the Sky Glass IPTV reseller panel and credit policy work.'
  ),
  support: buildWaMessage(
    '24/7 Customer & Technical Support',
    'Contact Section',
    'I need assistance with installation, account access, or troubleshooting.'
  ),
  installSupportHero: buildWaMessage(
    'Installation & Setup Support',
    'Installation Guide — Hero',
    'I need help installing Sky Glass IPTV. My device model and IPTV player are:'
  ),
  installSetupAssistance: buildWaMessage(
    'Get Sky Glass IPTV Setup Assistance',
    'Installation Guide — Setup Assistance',
    'I need help with compatible devices, app installation, playlist configuration, or account login.'
  ),
  installSupportTeam: buildWaMessage(
    'Contact Installation Support Team',
    'Installation Guide — Support Team',
    'Hello, I am following the Installation Guide and need setup assistance for my device.'
  ),
  plans: {
    standard: {
      '1m': buildWaMessage(
        'Order 1 Month Standard Plan (£10)',
        'Subscription Plans',
        'Please share payment and login setup details for the 1 Month Standard package (£10).'
      ),
      '3m': buildWaMessage(
        'Order 3 Months Standard Plan (£20)',
        'Subscription Plans',
        'Please share payment and login setup details for the 3 Months Standard package (£20).'
      ),
      '6m': buildWaMessage(
        'Order 6 Months Standard Plan (£30)',
        'Subscription Plans',
        'Please share payment and login setup details for the 6 Months Standard package (£30).'
      ),
      '12m': buildWaMessage(
        'Order 12 Months Standard Plan (£50 — Best Value)',
        'Subscription Plans',
        'Please share payment and login setup details for the 12 Months Standard package (£50).'
      ),
    },
    premium: {
      '1m': buildWaMessage(
        'Order 1 Month Premium Plan (£15)',
        'Subscription Plans',
        'Please share payment and login setup details for the 1 Month Premium package (£15).'
      ),
      '3m': buildWaMessage(
        'Order 3 Months Premium Plan (£30)',
        'Subscription Plans',
        'Please share payment and login setup details for the 3 Months Premium package (£30).'
      ),
      '6m': buildWaMessage(
        'Order 6 Months Premium Plan (£50)',
        'Subscription Plans',
        'Please share payment and login setup details for the 6 Months Premium package (£50).'
      ),
      '12m': buildWaMessage(
        'Order 12 Months Premium Plan (£80 — Best Value)',
        'Subscription Plans',
        'Please share payment and login setup details for the 12 Months Premium package (£80).'
      ),
    },
  },
} as const;
