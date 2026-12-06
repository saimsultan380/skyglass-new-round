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
  support: buildWaMessage(
    '24/7 Customer & Technical Support',
    'Contact Section',
    'I need assistance with installation, account access, or troubleshooting.'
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
