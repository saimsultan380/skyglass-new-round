export const WHATSAPP_NUMBER_RAW = '447848476242';
export const WHATSAPP_NUMBER_DISPLAY = '+44 7848 476242';

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER_RAW}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const WA_MESSAGES = {
  generalFloating:
    'Hi Sky Glass IPTV, I have a question about your subscription plans.',
  generalHowItWorks:
    'Hi Sky Glass IPTV, I need help choosing a plan and getting started.',
  generalFooter:
    'Hi Sky Glass IPTV, I would like details on your IPTV plans.',
  subscriptionContact:
    'Hi Sky Glass IPTV, I want to buy an IPTV subscription. Please share payment details.',
  subscriptionCompare: (tier: 'standard' | 'premium') =>
    `Hi Sky Glass IPTV, I want to subscribe to a ${
      tier === 'premium' ? 'Premium' : 'Standard'
    } plan.`,
  trialHero: 'Hi Sky Glass IPTV, I would like a 24-hour Free Trial.',
  trialValue: 'Hi Sky Glass IPTV, I would like a 24-hour Free Trial.',
  trialDevices:
    'Hi Sky Glass IPTV, I would like a 24-hour Free Trial to test on my device.',
  trialContact: 'Hi Sky Glass IPTV, please send me a 24-hour Free Trial.',
  reseller:
    'Hi Sky Glass IPTV, I am interested in the Reseller Panel. Please share credit rates.',
  resellerApplyHero:
    'Hi Sky Glass IPTV, I want to apply for a Reseller Panel (from 120 credits).',
  resellerCredits120:
    'Hi Sky Glass IPTV, please share pricing for the 120 Credits Reseller package.',
  resellerCredits240:
    'Hi Sky Glass IPTV, please share pricing for the 240 Credits Reseller package.',
  resellerCredits360:
    'Hi Sky Glass IPTV, I want to discuss 360+ Reseller Credits pricing.',
  resellerConfirmTerms:
    'Hi Sky Glass IPTV, please confirm current Reseller credit prices and terms.',
  resellerPanelAccess:
    'Hi Sky Glass IPTV, I would like details on Reseller Panel access.',
  resellerTeamSupport:
    'Hi Sky Glass IPTV, I want to speak with the Reseller Team.',
  resellerBecomeBottom:
    'Hi Sky Glass IPTV, I want to become a UK IPTV Reseller. Please share next steps.',
  resellerAskBottom:
    'Hi Sky Glass IPTV, I have a question about the Reseller Panel and credits.',
  support: 'Hi Sky Glass IPTV, I need technical / account support.',
  installSupportHero:
    'Hi Sky Glass IPTV, I need help installing the app on my device.',
  installSetupAssistance:
    'Hi Sky Glass IPTV, I need setup and login assistance for my device.',
  installSupportTeam:
    'Hi Sky Glass IPTV, please help me complete my IPTV player setup.',
  plans: {
    standard: {
      '1m': 'Hi Sky Glass IPTV, I want to order the 1 Month Standard Plan (£10).',
      '3m': 'Hi Sky Glass IPTV, I want to order the 3 Months Standard Plan (£20).',
      '6m': 'Hi Sky Glass IPTV, I want to order the 6 Months Standard Plan (£30).',
      '12m':
        'Hi Sky Glass IPTV, I want to order the 12 Months Standard Plan (£50).',
    },
    premium: {
      '1m': 'Hi Sky Glass IPTV, I want to order the 1 Month Premium Plan (£15).',
      '3m': 'Hi Sky Glass IPTV, I want to order the 3 Months Premium Plan (£30).',
      '6m': 'Hi Sky Glass IPTV, I want to order the 6 Months Premium Plan (£50).',
      '12m':
        'Hi Sky Glass IPTV, I want to order the 12 Months Premium Plan (£80).',
    },
  },
} as const;
