import type { IconTone, RealisticIconName } from '@/components/RealisticIcon';

export interface EnquiryCategoryItem {
  number: string;
  title: string;
  description: string;
  listHeading?: string;
  bullets?: string[];
  extraNote?: string;
  ctaLabel: string;
  waKey:
    | 'contactSubEnquiry'
    | 'contactAppDownload'
    | 'contactInstallSetup'
    | 'contactAccountLogin'
    | 'contactPlaybackHelp'
    | 'contactResellerOpp'
    | 'trialContact';
  icon: RealisticIconName;
  tone: IconTone;
}

export interface PreContactCheckItem {
  number: string;
  title: string;
  description: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface ContactTroubleshootRow {
  problem: string;
  checkFirst: string;
}

export interface SupportInfoIncludeRow {
  type: string;
  info: string;
}

export interface AfterContactStepItem {
  step: string;
  title: string;
  description: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface ContactFaqItem {
  q: string;
  a: string;
}

export const enquiryCategories: EnquiryCategoryItem[] = [
  {
    number: '1.',
    title: 'Sky Glass IPTV Subscription Enquiries',
    description:
      'Not sure which Sky Glass IPTV subscription is right for you? Contact us to discuss the available Standard and Premium options, subscription durations, package features and renewal information.',
    listHeading: 'You can ask about:',
    bullets: [
      '1, 3, 6 and 12-month subscription options',
      'Standard and Premium package differences',
      'Available features and content categories',
      'Supported devices and connection requirements',
      'Subscription activation and renewal enquiries',
    ],
    ctaLabel: 'Ask About IPTV Subscription Plans',
    waKey: 'contactSubEnquiry',
    icon: 'plans',
    tone: 'amber-rose',
  },
  {
    number: '2.',
    title: 'Sky Glass App Download Assistance',
    description:
      'Having difficulty finding or installing the Sky Glass app? Contact us for guidance on the supported download method, compatible application versions and installation requirements for your device.',
    listHeading: 'We can help with questions about:',
    bullets: [
      'Sky Glass app download instructions',
      'Android and Android TV installation',
      'Firestick and Fire TV setup',
      'Compatible IPTV player applications',
      'App installation errors and update questions',
    ],
    ctaLabel: 'Get App Download Assistance',
    waKey: 'contactAppDownload',
    icon: 'android',
    tone: 'emerald',
  },
  {
    number: '3.',
    title: 'Sky Glass IPTV Installation and Setup',
    description:
      'A successful installation depends on using a compatible device and following the correct setup instructions. If you are unsure how to configure your app or enter your subscription details, ask our team for assistance.',
    listHeading: 'Installation enquiries may include:',
    bullets: [
      'Firestick and Fire TV installation',
      'Android mobile and Android TV setup',
      'Smart TV compatibility questions',
      'IPTV player configuration',
      'Login and account activation guidance',
      'Playlist or portal setup, where supported',
    ],
    ctaLabel: 'Get Installation Support',
    waKey: 'contactInstallSetup',
    icon: 'rocket',
    tone: 'orchid-cobalt',
  },
  {
    number: '4.',
    title: 'Login, Activation and Account Support',
    description:
      'If your subscription is not working as expected, we can help you identify the next steps. Contact us about missing activation details, login errors, account status or renewal questions.',
    extraNote:
      'For a quicker review, include your order reference where available, device model, app name and the exact error message. Never send your password or complete payment-card details.',
    ctaLabel: 'Contact Account Support',
    waKey: 'contactAccountLogin',
    icon: 'key',
    tone: 'rose-orchid',
  },
  {
    number: '5.',
    title: 'Streaming and Playback Troubleshooting',
    description:
      'Experiencing buffering, freezing, loading problems or playback interruptions? Tell us whether the issue affects one channel, several channels or the entire application. We can guide you through basic checks and help identify whether the issue may relate to your internet connection, device, player configuration or account access.',
    listHeading: 'Common issues include:',
    bullets: [
      'Channels not loading or playing',
      'Buffering and frequent interruptions',
      'Black screens or playback errors',
      'Movies or series not opening',
      'EPG information not displaying correctly',
      'App freezing or closing unexpectedly',
    ],
    ctaLabel: 'Get Technical Assistance',
    waKey: 'contactPlaybackHelp',
    icon: 'wrench',
    tone: 'cobalt-violet',
  },
  {
    number: '6.',
    title: 'Sky Glass IPTV Reseller Enquiries',
    description:
      'Interested in becoming a Sky Glass IPTV reseller? Contact us to discuss reseller access, available credit options, panel features and account management requirements.',
    listHeading: 'You can ask about:',
    bullets: [
      'Sky Glass IPTV reseller panel access',
      'Minimum credit requirements',
      'Customer account creation and activation',
      'Subscription renewals and expiry management',
      'Credit balances and reseller account information',
      'Available reseller terms and onboarding',
    ],
    ctaLabel: 'Discuss Reseller Opportunities',
    waKey: 'contactResellerOpp',
    icon: 'reseller',
    tone: 'sky-spectrum',
  },
  {
    number: '7.',
    title: 'Free Trial Requests',
    description:
      'Want to check the service before choosing a paid subscription? Contact us to request a 24-hour Sky Glass IPTV free trial. Tell us which device you plan to use so we can guide you through the relevant setup requirements. During the trial, you can check device compatibility, app navigation, playback performance and the availability of the categories that matter to you.',
    ctaLabel: 'Request Your 24-Hour Free Trial',
    waKey: 'trialContact',
    icon: 'play-live',
    tone: 'amber-rose',
  },
];

export const enquiryTypeOptions: string[] = [
  'Subscription and Pricing',
  '24-Hour Free Trial',
  'App Download',
  'Installation and Setup',
  'Login or Activation',
  'Streaming and Playback',
  'Renewal or Account Support',
  'Reseller Panel',
  'General Enquiry',
];

export const preContactChecks: PreContactCheckItem[] = [
  {
    number: '1.',
    title: 'Check Your Internet Connection',
    description:
      'Make sure your device is connected to a stable internet connection. Open another website or streaming application to check whether your connection is working normally.',
    icon: 'shield-bolt',
    tone: 'cobalt-violet',
  },
  {
    number: '2.',
    title: 'Restart Your IPTV Application',
    description:
      'Close the app completely and open it again. If the problem continues, restart your streaming device and check whether the issue has cleared.',
    icon: 'player',
    tone: 'rose-orchid',
  },
  {
    number: '3.',
    title: 'Verify Your Login Details',
    description:
      'Check that your username, password and other supplied account details are entered correctly. Look for accidental spaces, missing characters or typing errors.',
    icon: 'key',
    tone: 'amber-rose',
  },
  {
    number: '4.',
    title: 'Confirm Your Subscription Status',
    description:
      'If you are an existing customer, check whether your subscription is active and has not reached its expiry date. Contact support if you need help checking your account.',
    icon: 'plans',
    tone: 'orchid-cobalt',
  },
  {
    number: '5.',
    title: 'Check Your Device and App Compatibility',
    description:
      'Make sure you are using a supported device and a compatible IPTV player. An outdated application or unsupported device configuration may cause installation or playback difficulties.',
    icon: 'devices',
    tone: 'sky-spectrum',
  },
  {
    number: '6.',
    title: 'Test More Than One Channel',
    description:
      'If a particular channel does not play, try another available channel or category. This helps establish whether the problem affects one stream or the wider service.',
    icon: 'tv-4k',
    tone: 'emerald',
  },
  {
    number: '7.',
    title: 'Check for App Updates',
    description:
      "If your IPTV player has an available update, follow the developer's recommended update instructions. Avoid installing applications from unknown or unverified sources.",
    icon: 'rocket',
    tone: 'amber-rose',
  },
];

export const troubleshootTableRows: ContactTroubleshootRow[] = [
  {
    problem: 'IPTV login not working',
    checkFirst: 'Recheck your login details and account status',
  },
  {
    problem: 'Channels not loading',
    checkFirst: 'Test your internet connection and try another channel',
  },
  {
    problem: 'Constant buffering',
    checkFirst: 'Check connection stability and restart your router',
  },
  {
    problem: 'App not opening',
    checkFirst: 'Restart your device and check for app updates',
  },
  {
    problem: 'Black screen during playback',
    checkFirst: 'Try another available stream and reopen the player',
  },
  {
    problem: 'EPG not updating',
    checkFirst: 'Refresh the programme guide if your player supports it',
  },
  {
    problem: 'Movies or series not playing',
    checkFirst: 'Try another title and check whether the issue is isolated',
  },
  {
    problem: 'Installation unsuccessful',
    checkFirst:
      'Confirm device compatibility and follow the correct installation guide',
  },
  {
    problem: 'Subscription not activated',
    checkFirst:
      'Check your order confirmation and contact support with your order reference',
  },
  {
    problem: 'Expired account',
    checkFirst: 'Ask about your current account status and renewal options',
  },
];

export const infoToIncludeRows: SupportInfoIncludeRow[] = [
  {
    type: 'Subscription',
    info: 'Preferred plan duration and package questions',
  },
  {
    type: 'Free Trial',
    info: 'Device model and intended IPTV player',
  },
  {
    type: 'App Download',
    info: 'Device type and installation problem',
  },
  {
    type: 'Installation',
    info: 'Device model, app name and step where you need help',
  },
  {
    type: 'Login Issue',
    info: 'Exact error message and whether your account is active',
  },
  {
    type: 'Playback Issue',
    info: 'Affected channel or category and connection type',
  },
  {
    type: 'Renewal',
    info: 'Order reference or account identifier and preferred duration',
  },
  {
    type: 'Reseller',
    info: 'Your intended customer volume and questions about panel access',
  },
];

export const afterContactSteps: AfterContactStepItem[] = [
  {
    step: 'Step 1',
    title: 'Step 1: Submit Your Enquiry',
    description:
      'Choose the relevant contact option and explain what you need help with. Include your device details where necessary.',
    icon: 'whatsapp',
    tone: 'emerald',
  },
  {
    step: 'Step 2',
    title: 'Step 2: We Review Your Request',
    description:
      'Our team reviews the information and identifies the relevant subscription, installation or troubleshooting guidance.',
    icon: 'support',
    tone: 'rose-orchid',
  },
  {
    step: 'Step 3',
    title: 'Step 3: Receive Relevant Guidance',
    description:
      'We provide the next steps based on your enquiry. If additional information is needed, we may ask you to clarify your device, application or account issue.',
    icon: 'key',
    tone: 'orchid-cobalt',
  },
  {
    step: 'Step 4',
    title: 'Step 4: Follow the Recommended Steps',
    description:
      'Try the suggested instructions and let us know whether the issue has been resolved. If it continues, reply with the results of your checks.',
    icon: 'rocket',
    tone: 'amber-rose',
  },
];

export const contactFaqs: ContactFaqItem[] = [
  {
    q: '1. How can I contact Sky Glass IPTV support?',
    a: 'You can contact our team through the WhatsApp or email details displayed on this page. Choose the relevant enquiry type and explain whether you need help with a subscription, app installation, account access, playback or reseller information.',
  },
  {
    q: '2. Can I request a 24-hour Sky Glass IPTV free trial?',
    a: 'Yes. You can contact our team to request a 24-hour free trial. Include the device you intend to use so that we can guide you through the relevant setup requirements before you test the service.',
  },
  {
    q: '3. Can I ask questions about a Sky Glass IPTV subscription before paying?',
    a: 'Yes. You can contact us before purchasing to ask about Standard and Premium packages, available subscription durations, supported devices, connection requirements and applicable terms.',
  },
  {
    q: '4. Can you help me download the Sky Glass app?',
    a: 'Yes. Contact us if you need guidance about the supported app download process, compatible versions or installation requirements. Tell us whether you are using Android, Android TV, Firestick or another supported device.',
  },
  {
    q: '5. Do you provide Sky Glass IPTV installation support?',
    a: 'We can provide guidance for supported devices and compatible IPTV players. When contacting us, include your device model and the installation step where you are experiencing difficulty.',
  },
  {
    q: '6. What should I do if my Sky Glass IPTV login is not working?',
    a: 'First, check that you have entered the supplied login details correctly and that your subscription is active. If you still cannot access your account, contact support with the exact error message and your device and player information. Do not send your password.',
  },
  {
    q: '7. Why does my IPTV keep buffering or freezing?',
    a: 'Buffering may relate to internet connection stability, device performance, player configuration or an individual stream. Test your connection, restart your device and router, and try another available stream. If the issue continues, contact us with the details.',
  },
  {
    q: '8. Can I contact you about an expired Sky Glass IPTV subscription?',
    a: 'Yes. Contact our team to ask about your account status, available renewal durations and current subscription options. Include an order reference or the account information needed to identify your subscription, but do not share your password.',
  },
  {
    q: '9. Can I get help with Smart TV, Android TV and Firestick installation?',
    a: 'You can ask about installation guidance for supported Smart TVs, Android devices, Android TV boxes and Fire TV or Firestick devices. Compatibility depends on the specific device, operating system and application.',
  },
  {
    q: '10. Do you help with IPTV player configuration?',
    a: 'Yes. We can guide you through supported player configuration and explain the relevant setup steps. Mention the IPTV player name, device model and configuration method where applicable.',
  },
  {
    q: '11. How can I become a Sky Glass IPTV reseller?',
    a: 'Contact us and select the reseller enquiry option. You can ask about reseller panel access, credit requirements, customer account management, renewals and the current reseller terms.',
  },
  {
    q: '12. Can I contact support if I have already purchased a subscription?',
    a: 'Yes. Existing customers can contact us about activation, login difficulties, playback problems, installation guidance, account status and renewal questions.',
  },
  {
    q: '13. What details should I send when reporting a technical issue?',
    a: 'Provide your device model, IPTV player name, a short description of the problem and any error message displayed on your screen. Also mention whether the issue affects one channel or the entire application and which troubleshooting steps you have already tried.',
  },
  {
    q: '14. How long does it take to receive a response?',
    a: 'Response times depend on the number of enquiries and the type of assistance required. Check the support availability displayed on this page for the latest information. Do not assume that a 24-hour free trial means round-the-clock customer support.',
  },
  {
    q: '15. Can I contact you for help choosing between Standard and Premium?',
    a: 'Yes. Tell us what features, content categories and subscription duration you are interested in. We can explain the confirmed differences between the available packages so you can make an informed choice.',
  },
  {
    q: '16. Is Sky Glass IPTV the official Sky Glass service?',
    a: 'Sky Glass IPTV is an independent IPTV service and is not affiliated with, endorsed by or operated by Sky Group or Sky UK Limited. The name is used to describe this independent service, not an official Sky product.',
  },
];
