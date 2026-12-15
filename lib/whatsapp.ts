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
  contactHeroSupport:
    'Hi Sky Glass IPTV, I need help with subscription, app download, or setup.',
  contactSubEnquiry:
    'Hi Sky Glass IPTV, I have a question about Standard and Premium plans.',
  contactAppDownload:
    'Hi Sky Glass IPTV, I need help downloading the Sky Glass app for my device.',
  contactInstallSetup:
    'Hi Sky Glass IPTV, I need help installing and setting up my IPTV player.',
  contactAccountLogin:
    'Hi Sky Glass IPTV, I need help with login, activation, or my account status.',
  contactPlaybackHelp:
    'Hi Sky Glass IPTV, I am experiencing streaming or playback issues and need help.',
  contactResellerOpp:
    'Hi Sky Glass IPTV, I want to discuss reseller panel access and credit options.',
  contactClosingSupport:
    'Hi Sky Glass IPTV, I need support with my subscription or device setup.',
  subPageEnquire:
    'Hi Sky Glass IPTV, I want to enquire about an IPTV subscription.',
  subPageTrialAvailability:
    'Hi Sky Glass IPTV, please confirm 24-hour free trial availability.',
  subPageOrderQuestion:
    'Hi Sky Glass IPTV, I have a question before ordering a subscription.',
  iphoneBlogTrial:
    'Hi Sky Glass IPTV, I want to request a 24-hour free trial for my iPhone.',
  iphoneBlogSupport:
    'Hi Sky Glass IPTV, I need help installing and setting up IPTV on my iPhone.',
  bufferingBlogSupport:
    'Hi Sky Glass IPTV, my IPTV stream keeps buffering and I need troubleshooting help.',
  firestickBlogSupport:
    'Hi Sky Glass IPTV, I need help using Downloader code 9557305 on my Fire Stick.',
  androidBlogSupport:
    'Hi Sky Glass IPTV, I need help installing and setting up the Sky Glass app on Android.',
  plans: {
    standard: {
      '1m': 'Hi Sky Glass IPTV, I want to order the 1 Month Standard Plan (£8.50 with 15% off).',
      '3m': 'Hi Sky Glass IPTV, I want to order the 3 Months Standard Plan (£17 with 15% off).',
      '6m': 'Hi Sky Glass IPTV, I want to order the 6 Months Standard Plan (£25.50 with 15% off).',
      '12m':
        'Hi Sky Glass IPTV, I want to order the 12 Months Standard Plan (£42.50 with 15% off).',
    },
    premium: {
      '1m': 'Hi Sky Glass IPTV, I want to order the 1 Month Premium Plan (£12.75 with 15% off).',
      '3m': 'Hi Sky Glass IPTV, I want to order the 3 Months Premium Plan (£25.50 with 15% off).',
      '6m': 'Hi Sky Glass IPTV, I want to order the 6 Months Premium Plan (£42.50 with 15% off).',
      '12m':
        'Hi Sky Glass IPTV, I want to order the 12 Months Premium Plan (£68 with 15% off).',
    },
  },
} as const;
