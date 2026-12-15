import type { IconTone, RealisticIconName } from '@/components/RealisticIcon';

export type BlogCategoryKey = 'device-setup' | 'troubleshooting';

export interface BlogFaqItem {
  q: string;
  a: string;
}

export interface BlogTocItem {
  id: string;
  label: string;
}

export interface BlogPostSummary {
  slug: string;
  href: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  category: string;
  categoryKey: BlogCategoryKey;
  readTime: string;
  publishedDate: string;
  publishedIso: string;
  tags: string[];
  icon: RealisticIconName;
  tone: IconTone;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
}

export const blogPosts: BlogPostSummary[] = [
  {
    slug: 'skyglass-iptv-on-iphone',
    href: '/skyglass-iptv-on-iphone/',
    seoTitle: 'How to Download or Install Sky Glass IPTV on iPhone?',
    metaDescription:
      'Learn how to download and install Sky Glass IPTV on iPhone. Choose a compatible iOS player, add your login details & start watching Sky Glass app on iPhone',
    h1: 'How to Download or Install Sky Glass IPTV on iPhone',
    category: 'iPhone & iOS Setup',
    categoryKey: 'device-setup',
    readTime: '7 min read',
    publishedDate: '14 Dec 2026',
    publishedIso: '2026-12-14T00:00:00Z',
    tags: ['iPhone & iOS', 'App Store Players', 'Xtream & M3U'],
    icon: 'apple',
    tone: 'rose-orchid',
    image: '/skyglass-iptv-iphone-install-thumbnail.jpg',
    imageWidth: 1971,
    imageHeight: 1108,
    imageAlt: 'How to Download or Install Sky Glass IPTV on iPhone',
  },
  {
    slug: 'sky-glass-iptv-keeps-buffering',
    href: '/sky-glass-iptv-keeps-buffering/',
    seoTitle: 'Sky Glass IPTV Keeps Buffering? Causes and 12 Easy Fixes',
    metaDescription:
      'Sky Glass IPTV keeps buffering? Discover common causes & 12 practical fixes for Firestick, Wi-Fi & other devices to improve streaming & reduce interruptions',
    h1: 'Sky Glass IPTV Keeps Buffering? How to Fix It on Firestick & All Other Devices',
    category: 'Playback & Troubleshooting',
    categoryKey: 'troubleshooting',
    readTime: '9 min read',
    publishedDate: '14 Dec 2026',
    publishedIso: '2026-12-14T00:00:00Z',
    tags: ['Firestick Fixes', 'Wi-Fi & Cache', '12 Solutions'],
    icon: 'wrench',
    tone: 'orchid-cobalt',
    image: '/skyglass-iptv-buffering-thumbnail-v2.jpg',
    imageWidth: 1971,
    imageHeight: 1108,
    imageAlt: 'Sky Glass IPTV Keeps Buffering? Causes and 12 Easy Fixes',
  },
  {
    slug: 'sky-glass-iptv-downloader-code-for-firestick',
    href: '/sky-glass-iptv-downloader-code-for-firestick/',
    seoTitle: 'Sky Glass IPTV Downloader Code for Fire Stick: Easy Set Up',
    metaDescription:
      'Use Sky Glass IPTV Downloader code 9557305 for Fire Stick. Follow easy steps to download, install and set up the app, with fixes for common errors and more.',
    h1: 'Sky Glass IPTV Downloader Code for Fire Stick: Install Skyglass IPTV on Fire Stick',
    category: 'Fire Stick & Downloader',
    categoryKey: 'device-setup',
    readTime: '8 min read',
    publishedDate: '15 Dec 2026',
    publishedIso: '2026-12-15T00:00:00Z',
    tags: ['Code 9557305', 'Fire Stick 4K', 'Step-by-Step'],
    icon: 'firestick',
    tone: 'amber-rose',
    image: '/skyglass-firestick-downloader-code-thumbnail.jpg',
    imageWidth: 1971,
    imageHeight: 1108,
    imageAlt: 'Sky Glass IPTV Downloader Code for Fire Stick: Easy Set Up',
  },
  {
    slug: 'sky-glass-iptv-app-for-android',
    href: '/sky-glass-iptv-app-for-android/',
    seoTitle: 'Sky Glass IPTV App for Android: Download & Install in Minutes',
    metaDescription:
      'Download and install the Sky Glass app for Android phones, tablets and Android TV. Follow simple setup steps, check compatibility and fix common issues.',
    h1: 'Sky Glass IPTV App for Android: How to Download, Install and Set Up',
    category: 'Android & Google TV',
    categoryKey: 'device-setup',
    readTime: '9 min read',
    publishedDate: '15 Dec 2026',
    publishedIso: '2026-12-15T00:00:00Z',
    tags: ['Android APK', 'Google Play', 'Android TV'],
    icon: 'android',
    tone: 'emerald',
    image: '/skyglass-iptv-android-install-thumbnail.jpg',
    imageWidth: 1971,
    imageHeight: 1108,
    imageAlt: 'Sky Glass IPTV App for Android: Download & Install in Minutes',
  },
];

/* ============================================================================
   BLOG 1 — HOW TO DOWNLOAD OR INSTALL SKY GLASS IPTV ON IPHONE
   ============================================================================ */

export const iphoneToc: BlogTocItem[] = [
  { id: 'can-you-install', label: 'Can You Install on iPhone?' },
  { id: 'what-you-need', label: 'What You Need First' },
  { id: 'how-to-download', label: 'How to Download on iPhone' },
  { id: 'login-methods', label: 'Set Up Login Details' },
  { id: 'activate-subscription', label: 'Activate Your Subscription' },
  { id: 'how-to-watch', label: 'How to Watch & Mobile Data' },
  { id: 'fix-not-working', label: 'Fix IPTV Not Working' },
  { id: 'better-experience-tips', label: 'Tips for Better Experience' },
  { id: 'official-app', label: 'Is There an Official App?' },
  { id: 'need-help', label: 'Need Setup Help?' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

export const iphoneRequirementsRows = [
  {
    requirement: 'iPhone',
    why: 'A compatible Apple device running a supported iOS version',
  },
  {
    requirement: 'Internet connection',
    why: 'A stable Wi-Fi or mobile data connection',
  },
  {
    requirement: 'Apple Account',
    why: 'Required for downloading applications from the App Store',
  },
  {
    requirement: 'IPTV player',
    why: 'An iOS application that supports your login format',
  },
  {
    requirement: 'IPTV subscription details',
    why: 'The M3U playlist or server and account details supplied by your provider',
  },
];

export const iphoneAppStoreChecks = [
  'Whether it supports iPhone and your iOS version',
  'Whether it accepts M3U or Xtream Codes details, as applicable',
  'The developer name and application information',
  'User reviews and privacy details',
  'Whether additional activation or subscription fees apply',
];

export const iphoneXtreamSteps = [
  'Open your installed IPTV player.',
  'Select Add User, Add Account or a similar option.',
  'Choose Xtream Codes API if your player supports it.',
  'Enter the server URL supplied by your provider.',
  'Enter your username and password carefully.',
  'Add an account name if the application requests one.',
  'Select the login or submit option.',
  'Wait for the application to load the available content.',
];

export const iphoneM3uSteps = [
  'Open the IPTV application.',
  'Select the option to add a playlist.',
  'Choose the M3U URL or playlist import method.',
  'Paste the playlist link supplied by your provider.',
  'Enter a playlist name if requested.',
  'Save or submit the information.',
  'Allow the player to load the available content.',
];

export const iphoneActivationSteps = [
  'Install a compatible IPTV player from the App Store.',
  'Contact the provider to confirm the supported player and login format.',
  'Request the relevant account details or an available trial.',
  'Add the supplied details to your IPTV player.',
  'Wait for your account information and available content to load.',
  'Test playback using a stable internet connection.',
];

export const iphoneWatchSections = [
  'Live TV channels',
  'Sports categories',
  'Movies and entertainment',
  'TV series',
  'News and documentaries',
  'Electronic Programme Guide (EPG), where supported',
  'Catch-up or on-demand content, where supplied',
];

export const iphoneMobileDataChecks = [
  'Check your remaining data allowance.',
  'Make sure your mobile signal is stable.',
  'Avoid streaming for long periods if your data package is limited.',
  'Use Wi-Fi for extended viewing where practical.',
  'Monitor your data usage if you regularly watch live content.',
];

export const iphoneProblemsTable = [
  {
    problem: 'IPTV player will not open',
    tryThis: 'Close the application and reopen it. Restart your iPhone if needed.',
  },
  {
    problem: 'App not downloading',
    tryThis: 'Check your internet connection, available storage and App Store account.',
  },
  {
    problem: 'Login details not working',
    tryThis: 'Recheck your username, password and server URL.',
  },
  {
    problem: 'Channels not loading',
    tryThis: 'Test your internet connection and try another available stream.',
  },
  {
    problem: 'Buffering during playback',
    tryThis: 'Switch to a more stable network and close unnecessary background activity.',
  },
  {
    problem: 'Black screen',
    tryThis: 'Restart the player and test another available programme.',
  },
  {
    problem: 'Playlist not loading',
    tryThis: 'Check that the playlist address is correct and supported by your player.',
  },
  {
    problem: 'EPG not showing',
    tryThis: 'Refresh the guide if your player provides that option.',
  },
  {
    problem: 'Application keeps crashing',
    tryThis: 'Check for an app update and confirm your iOS version is supported.',
  },
];

export const iphoneExperienceTips: {
  title: string;
  body: string;
  icon: RealisticIconName;
  tone: IconTone;
}[] = [
  {
    title: 'Use a Stable Internet Connection',
    body: 'A reliable Wi-Fi connection can help reduce interruptions. If you use mobile data, check the signal and available allowance before streaming.',
    icon: 'rocket',
    tone: 'amber-rose',
  },
  {
    title: 'Keep Your IPTV Player Updated',
    body: 'Install updates through the App Store when available. Updates may include compatibility improvements, security changes and bug fixes.',
    icon: 'player',
    tone: 'rose-orchid',
  },
  {
    title: 'Protect Your Account Details',
    body: 'Keep your login credentials private. Do not share your playlist URL, password or account information with people you do not trust.',
    icon: 'shield-bolt',
    tone: 'cobalt-violet',
  },
  {
    title: 'Check Player Compatibility',
    body: 'Not every IPTV player supports every playlist format. Confirm compatibility before downloading an application or purchasing a separate player licence.',
    icon: 'devices',
    tone: 'orchid-cobalt',
  },
];

export const iphoneHelpTopics = [
  'Choosing a compatible iPhone IPTV player',
  'Downloading and installing the application',
  'Understanding your IPTV login details',
  'Adding an M3U playlist or Xtream Codes account',
  'Checking subscription activation',
  'Troubleshooting buffering or playback errors',
  'Requesting an available 24-hour free trial',
];

export const iphoneFaqs: BlogFaqItem[] = [
  {
    q: '1. How do I install Sky Glass IPTV on iPhone?',
    a: "Download a compatible IPTV player from the Apple App Store. Open the application, choose the supported login method and enter the account details or M3U playlist supplied by your IPTV provider. Follow the player's instructions to complete the setup.",
  },
  {
    q: '2. How do I download Sky Glass IPTV on iPhone?',
    a: 'Open the App Store and search for a compatible IPTV player. Check that it supports your iPhone and the login format provided by your service. Tap Get or the displayed price to download and install it.',
  },
  {
    q: '3. How do I download Sky Glass on iPhone?',
    a: 'If you mean the Sky Glass IPTV service, you normally install a compatible iOS IPTV player rather than an Android APK. Ask your provider which player and login method are supported for your account.',
  },
  {
    q: '4. How can I get Sky Glass IPTV on my iPhone?',
    a: 'You need an iPhone-compatible IPTV player and valid subscription details from your provider. Install the player, add your supplied login information and wait for the available content to load.',
  },
  {
    q: '5. Can I watch Sky Glass IPTV on an iPhone?',
    a: 'Yes, you can watch an IPTV service on an iPhone through a compatible player when your provider supports the device and supplies valid access details. Playback also depends on your internet connection and the content available through your subscription.',
  },
  {
    q: '6. Which app do I need for Sky Glass IPTV on iPhone?',
    a: 'You need an iOS IPTV player that supports the login format supplied by your provider. Check the App Store listing and confirm compatibility before downloading. There is no guarantee that every IPTV player will work with every service.',
  },
  {
    q: '7. Can I install Sky Glass IPTV on an iPhone without an App Store?',
    a: "The recommended method is to use a compatible application from Apple's App Store. Avoid unknown installation profiles, unofficial downloads or instructions that ask you to install Android APK files on an iPhone.",
  },
  {
    q: '8. Do I need an IPTV subscription to use the player?',
    a: 'Most IPTV players are media players and do not provide a channel subscription themselves. You generally need a valid playlist or account from a content provider to access its authorised streams. Some players may also charge separate activation or premium fees.',
  },
  {
    q: '9. Can I use Sky Glass IPTV on an iPhone with mobile data?',
    a: 'Yes, if your network connection, IPTV player and subscription support it. However, video streaming can consume a considerable amount of mobile data, so check your allowance before watching for extended periods.',
  },
  {
    q: '10. Why is Sky Glass IPTV not working on my iPhone?',
    a: 'Possible reasons include incorrect login details, an unstable internet connection, an incompatible player, an expired subscription or a temporary playback issue. Restart the application, check your account information and test your connection before contacting support.',
  },
  {
    q: '11. Can I use the same IPTV login on my iPhone and other devices?',
    a: "That depends on your subscription's connection limit and provider terms. Check whether your package allows multiple devices or simultaneous connections before using the same account elsewhere.",
  },
  {
    q: '12. Can I request a free Sky Glass IPTV trial for my iPhone?',
    a: "You can contact the provider to ask about the available 24-hour free trial. Mention that you want to test the service on an iPhone so the team can confirm the compatible player and setup method. Trial availability may depend on the provider's terms.",
  },
  {
    q: '13. Can I watch Sky Glass IPTV on my iPhone and cast it to a TV?',
    a: "This depends on whether your IPTV player supports AirPlay and whether your receiving television or Apple TV device is compatible. Check the player's features before relying on screen mirroring or casting.",
  },
  {
    q: '14. Is the Sky Glass IPTV player free to download?',
    a: 'Some IPTV players are free to download, while others charge for installation, activation or premium features. These costs are set by the application developer and may be separate from your IPTV subscription.',
  },
  {
    q: '15. Can I install an Android IPTV APK on my iPhone?',
    a: 'No. Android APK files are not designed for iOS and cannot be installed like regular iPhone applications. Use a compatible iOS player from the Apple App Store instead.',
  },
  {
    q: '16. What should I do if my IPTV login details are rejected?',
    a: 'Check that you have entered the correct server URL, username and password. Make sure there are no extra spaces or typing errors. If the details still do not work, contact your provider to check your account and login format.',
  },
];

/* ============================================================================
   BLOG 2 — SKY GLASS IPTV KEEPS BUFFERING? CAUSES AND 12 EASY FIXES
   ============================================================================ */

export const bufferingToc: BlogTocItem[] = [
  { id: 'why-buffering', label: 'Why Does It Keep Buffering?' },
  { id: 'twelve-solutions', label: '12 Effective Solutions' },
  { id: 'firestick-fixes', label: 'Firestick Specific Fixes' },
  { id: 'android-smart-tv', label: 'Android TV & Smart TVs' },
  { id: 'internet-vs-stream', label: 'Internet vs IPTV Stream' },
  { id: 'internet-speed', label: 'Does Internet Speed Matter?' },
  { id: 'prevent-buffering', label: 'Prevent Future Buffering' },
  { id: 'faq', label: 'Frequently Asked Questions' },
  { id: 'still-buffering', label: 'Still Experiencing Buffering?' },
];

export const bufferingCausesTable = [
  {
    cause: 'Slow internet connection',
    effect: 'Your device may not receive enough data to play the stream smoothly.',
  },
  {
    cause: 'Weak Wi-Fi signal',
    effect: 'A poor wireless connection can interrupt video playback.',
  },
  {
    cause: 'Network congestion',
    effect: 'Other devices using the same connection may reduce available bandwidth.',
  },
  {
    cause: 'Firestick performance',
    effect: 'Limited storage or device resources can affect app performance.',
  },
  {
    cause: 'Full app cache',
    effect: 'Temporary application data may contribute to performance problems.',
  },
  {
    cause: 'Outdated IPTV player',
    effect: 'Older application versions may have compatibility or playback issues.',
  },
  {
    cause: 'Individual stream problem',
    effect: 'A particular channel or video may experience a source-side issue.',
  },
  {
    cause: 'Account or subscription issue',
    effect: 'Expired or incorrectly configured access may prevent reliable playback.',
  },
  {
    cause: 'Device overheating',
    effect: 'Excessive heat can affect device stability and performance.',
  },
  {
    cause: 'Router problems',
    effect: 'A router that needs restarting or has connection issues can interrupt streaming.',
  },
];

export interface BufferingSolutionItem {
  num: string;
  title: string;
  icon: RealisticIconName;
  tone: IconTone;
  intro: string[];
  listHeading?: string;
  listItems: string[];
  ordered?: boolean;
  outro?: string[];
  callout?: {
    label: string;
    text: string;
    variant: 'tip' | 'important';
  };
  showSupportCta?: boolean;
}

export const bufferingSolutions: BufferingSolutionItem[] = [
  {
    num: '01',
    title: '1. Check Your Internet Connection',
    icon: 'rocket',
    tone: 'amber-rose',
    intro: [
      'Your internet connection is one of the first things to investigate when Sky Glass IPTV keeps buffering. Even if your device shows that it is connected to Wi-Fi, the connection may not be stable enough for continuous streaming.',
    ],
    listHeading: 'Follow these steps:',
    ordered: true,
    listItems: [
      'Open a browser on your phone, computer or streaming device.',
      'Visit a reliable speed-testing website.',
      'Run a speed test.',
      'Check the download speed and connection stability.',
      'Repeat the test if the results change significantly.',
    ],
    outro: [
      'Compare the results with the requirements of your streaming application and the quality of the content you are watching. Higher-resolution streams generally require more bandwidth and a stable connection.',
      'If your connection is unstable, try restarting your router or temporarily connecting your streaming device to another reliable network.',
    ],
    callout: {
      label: 'Tip:',
      text: 'Do not focus only on the speed-test number. Consistent performance, low packet loss and a stable connection also matter.',
      variant: 'tip',
    },
  },
  {
    num: '02',
    title: '2. Restart Your Router and Modem',
    icon: 'satellite',
    tone: 'rose-orchid',
    intro: [
      'A router can sometimes experience temporary connection problems, especially when several devices use the network for streaming, downloads, gaming and video calls.',
      'Restarting your network equipment can help restore a more stable connection.',
    ],
    listHeading: 'How to restart your router:',
    ordered: true,
    listItems: [
      'Switch off your router and modem.',
      'Disconnect their power cables.',
      'Wait approximately 60 seconds.',
      'Reconnect the modem and allow it to establish its connection.',
      'Switch on the router.',
      'Wait until the network is available.',
      'Reconnect your IPTV device and test playback.',
    ],
    outro: [
      'After restarting, open your IPTV player and check whether the buffering has stopped.',
    ],
  },
  {
    num: '03',
    title: '3. Improve Your Wi-Fi Signal',
    icon: 'devices',
    tone: 'orchid-cobalt',
    intro: [
      'A weak Wi-Fi signal can cause Sky Glass IPTV buffering even when your broadband package offers a good advertised speed.',
      'The position of your router and streaming device can make a difference. Thick walls, furniture and other electronic equipment may interfere with wireless reception.',
    ],
    listHeading: 'Try these improvements:',
    listItems: [
      'Move your router closer to the streaming device.',
      'Avoid placing the router inside a cabinet.',
      'Keep the Firestick away from unnecessary obstructions.',
      'Use a suitable HDMI extender if your Firestick is positioned behind the television.',
      'Avoid placing the router near devices that may cause wireless interference.',
      'Connect to the more suitable Wi-Fi band for your home setup.',
    ],
    outro: [
      'If your router offers both 2.4 GHz and 5 GHz networks, test both. A 5 GHz connection may offer better performance at shorter distances, while 2.4 GHz can provide better coverage through some walls.',
      'Choose the network that gives your streaming device the most stable connection.',
    ],
  },
  {
    num: '04',
    title: '4. Restart Your Firestick',
    icon: 'firestick',
    tone: 'amber-rose',
    intro: [
      'If Sky Glass IPTV on Firestick keeps buffering, the streaming device itself may need a restart.',
      'Leaving a Firestick running for long periods can sometimes contribute to temporary app or system performance problems.',
    ],
    listHeading: 'You can restart it using the following steps:',
    ordered: true,
    listItems: [
      'Open the Firestick home screen.',
      'Select Settings.',
      'Choose My Fire TV or Device & Software, depending on your model.',
      'Select Restart.',
      'Wait for the device to start again.',
      'Open your IPTV player and test the stream.',
    ],
    outro: [
      'You can also disconnect the Firestick from its power supply, wait around 10 seconds and reconnect it.',
      'Restarting the device is a simple first step before attempting more complicated changes.',
    ],
  },
  {
    num: '05',
    title: '5. Clear the IPTV App Cache on Firestick',
    icon: 'wrench',
    tone: 'cobalt-violet',
    intro: [
      'Temporary app files can build up over time. If your IPTV player becomes slow, freezes or behaves unexpectedly, clearing its cache may help.',
    ],
    listHeading: 'Follow these steps on your Firestick:',
    ordered: true,
    listItems: [
      'Open Settings.',
      'Select Applications.',
      'Choose Manage Installed Applications.',
      'Find your IPTV player.',
      'Select Clear Cache.',
      'Reopen the application.',
      'Test the same stream again.',
    ],
    callout: {
      label: 'Important:',
      text: 'Select Clear Cache rather than Clear Data initially. Clearing application data can remove saved settings, playlists or login information, depending on the player.',
      variant: 'important',
    },
    outro: [
      'If you need to clear data later, make sure you have your valid account details and setup information available first.',
    ],
  },
  {
    num: '06',
    title: '6. Free Up Storage Space on Your Firestick',
    icon: 'tv-box',
    tone: 'rose-orchid',
    intro: [
      'A Firestick with very little available storage may struggle to run applications smoothly.',
      'If you have installed several applications that you no longer use, removing unnecessary ones can help free up space.',
    ],
    listHeading: 'To manage your applications:',
    ordered: true,
    listItems: [
      'Open Firestick Settings.',
      'Select Applications.',
      'Choose Manage Installed Applications.',
      'Review the applications installed on your device.',
      'Select an application you no longer need.',
      'Choose Uninstall if you are sure you want to remove it.',
    ],
    outro: [
      'You can also check the available storage through the device settings, although the exact menu names may vary by model and Fire OS version.',
      'After freeing up space, restart your Firestick and check whether the IPTV player performs better.',
    ],
  },
  {
    num: '07',
    title: '7. Update Your IPTV Player',
    icon: 'player',
    tone: 'sky-spectrum',
    intro: [
      'An outdated IPTV application may contain bugs or compatibility problems that affect playback.',
      'Check whether an updated version is available through the application source or installation method recommended by its developer.',
    ],
    listHeading: 'Before updating:',
    listItems: [
      'Confirm that the application is compatible with your device.',
      "Check the developer's update instructions.",
      'Make sure you have your login information available.',
      'Avoid installing modified or unverified application files.',
    ],
    outro: [
      'Once updated, reopen the IPTV player and test whether Sky Glass IPTV buffering continues.',
    ],
  },
  {
    num: '08',
    title: '8. Try Another Channel or Stream',
    icon: 'play-live',
    tone: 'amber-rose',
    intro: [
      'Does Sky Glass IPTV buffer on every channel, or does the problem affect only one particular stream?',
      'This is an important check because it can help narrow down the cause.',
    ],
    listHeading: 'Try the following:',
    ordered: true,
    listItems: [
      'Open your IPTV player.',
      'Select another available channel.',
      'Test a different category if one is available.',
      'Check whether the alternative stream plays normally.',
      'Compare the results.',
    ],
    outro: [
      'If other channels work properly but one keeps buffering, the issue may be limited to that particular stream or its source.',
      'If every channel buffers, investigate your internet connection, streaming device, IPTV player and account status.',
      'Avoid assuming that your whole service is faulty based on one channel.',
    ],
  },
  {
    num: '09',
    title: '9. Check Your IPTV Player Settings',
    icon: 'tv-4k',
    tone: 'orchid-cobalt',
    intro: [
      'Some IPTV players include playback options that can affect how streams are handled.',
    ],
    listHeading: 'Depending on the application, you may find settings for:',
    listItems: [
      'Hardware or software decoding',
      'Video player selection',
      'Buffer size',
      'Stream format',
      'Playback preferences',
      'Audio and video compatibility',
    ],
    outro: [
      'If your player provides a choice between hardware and software decoding, you can test the alternative setting to see whether it improves playback.',
      'Change only one setting at a time. Then restart the stream and compare the result.',
      'Do not change advanced settings without understanding their purpose. Some options may make playback worse or cause compatibility problems on certain devices.',
    ],
  },
  {
    num: '10',
    title: '10. Reduce Network Congestion',
    icon: 'laptop',
    tone: 'cobalt-violet',
    intro: [
      'Your IPTV player may buffer when several devices use the same internet connection at the same time.',
      'For example, another household member might be downloading large files, playing online games or streaming high-resolution videos while you watch IPTV.',
    ],
    listHeading: 'Try these steps:',
    listItems: [
      'Pause large downloads and updates.',
      'Temporarily stop unnecessary streaming on other devices.',
      'Avoid running several high-bandwidth activities simultaneously.',
      'Test IPTV playback again.',
      'Check whether the connection becomes more stable.',
    ],
    outro: [
      'If buffering improves when fewer devices use the network, congestion may be contributing to the problem.',
      'You can also ask your broadband provider about suitable network performance options if your connection regularly struggles with household usage.',
    ],
  },
  {
    num: '11',
    title: '11. Check Your Firestick Temperature and Power Supply',
    icon: 'shield-bolt',
    tone: 'emerald',
    intro: [
      'A Firestick that becomes unusually hot or receives inconsistent power may experience performance problems.',
    ],
    listHeading: 'Check the following:',
    listItems: [
      'Make sure the device has sufficient ventilation.',
      'Avoid covering the Firestick with objects.',
      'Keep it away from direct heat sources.',
      'Use a compatible power adapter and cable.',
      'Avoid relying on an unsuitable television USB port if the device requires a separate power supply.',
    ],
    outro: [
      'If the device feels unusually hot, allow it to cool before testing again.',
      "Do not open the device or attempt internal repairs. If it repeatedly overheats or shuts down, consult the device manufacturer's support guidance.",
    ],
  },
  {
    num: '12',
    title: '12. Contact Your IPTV Provider',
    icon: 'support',
    tone: 'rose-orchid',
    intro: [
      'If Sky Glass IPTV keeps buffering after you have checked your internet, router, device and application, contact your provider for further assistance.',
      'The problem may relate to your account configuration, a particular stream or a service-side issue that you cannot resolve through device settings.',
    ],
    listHeading: 'Before contacting support, collect the following information:',
    listItems: [
      'Your streaming device and model',
      'The IPTV player you are using',
      'Whether one channel or all channels buffer',
      'Whether the issue happens continuously or at certain times',
      'Your internet connection type',
      'Any error message displayed',
      'The troubleshooting steps you have already completed',
    ],
    outro: [
      'This information helps the support team understand the issue and recommend the next steps.',
    ],
    showSupportCta: true,
  },
];

export const androidSmartTvTable = [
  {
    step: 'Check Wi-Fi',
    whatToDo: 'Confirm that your television is connected to the correct network.',
  },
  {
    step: 'Restart the TV',
    whatToDo: 'Restart the television rather than only closing the IPTV app.',
  },
  {
    step: 'Restart the router',
    whatToDo: 'Reboot your router and check the connection again.',
  },
  {
    step: 'Clear app cache',
    whatToDo: "Clear the IPTV player's cache if your television supports this option.",
  },
  {
    step: 'Update the app',
    whatToDo: 'Check for a compatible application update.',
  },
  {
    step: 'Update system software',
    whatToDo: 'Install available television software updates.',
  },
  {
    step: 'Test Ethernet',
    whatToDo: 'Use a compatible wired connection if available.',
  },
];

export const internetVsStreamTable = [
  {
    notice: 'All IPTV channels buffer',
    cause: 'Network, device or wider service issue',
    check: 'Test internet speed and another streaming app.',
  },
  {
    notice: 'Only one channel buffers',
    cause: 'Individual stream or source problem',
    check: 'Test other channels and report the affected one.',
  },
  {
    notice: 'IPTV works on mobile but not Firestick',
    cause: 'Firestick Wi-Fi, app or device issue',
    check: 'Compare network status and restart the device.',
  },
  {
    notice: 'IPTV works during the day but buffers at busy times',
    cause: 'Network congestion or service demand',
    check: 'Test your connection at different times.',
  },
  {
    notice: 'Other streaming apps also buffer',
    cause: 'Wider internet or device problem',
    check: 'Check the router, Wi-Fi and device performance.',
  },
  {
    notice: 'Only one IPTV player has problems',
    cause: 'Player configuration or compatibility',
    check: 'Check the player update and supported formats.',
  },
];

export const speedFactors = [
  {
    lead: 'Download speed:',
    text: 'Your connection must be able to receive enough data for the selected video quality.',
  },
  {
    lead: 'Connection stability:',
    text: 'Frequent drops or fluctuations can interrupt playback.',
  },
  {
    lead: 'Latency and packet loss:',
    text: 'Delays and missing data can affect how consistently your device receives a stream.',
  },
  {
    lead: 'Network usage:',
    text: 'Other devices may compete for available bandwidth.',
  },
  {
    lead: 'Streaming quality:',
    text: 'Higher-resolution video generally requires more consistent bandwidth than lower-resolution video.',
  },
];

export const preventBufferingItems: {
  lead: string;
  text: string;
  icon: RealisticIconName;
  tone: IconTone;
}[] = [
  {
    lead: 'Keep Your Router in a Suitable Position:',
    text: 'Place it where your streaming devices can receive a reliable wireless signal.',
    icon: 'satellite',
    tone: 'amber-rose',
  },
  {
    lead: 'Restart Devices When Necessary:',
    text: 'Restart your router and streaming device if they begin behaving unexpectedly.',
    icon: 'firestick',
    tone: 'rose-orchid',
  },
  {
    lead: 'Keep Applications Updated:',
    text: 'Use supported versions of your IPTV player.',
    icon: 'player',
    tone: 'orchid-cobalt',
  },
  {
    lead: 'Manage Device Storage:',
    text: 'Remove applications you no longer use and avoid running unnecessary background processes.',
    icon: 'tv-box',
    tone: 'cobalt-violet',
  },
  {
    lead: 'Monitor Network Usage:',
    text: 'Avoid running several demanding downloads or streams simultaneously.',
    icon: 'laptop',
    tone: 'sky-spectrum',
  },
  {
    lead: 'Use a Suitable Connection:',
    text: 'Test Ethernet or a better-positioned Wi-Fi connection if wireless reception is weak.',
    icon: 'rocket',
    tone: 'emerald',
  },
  {
    lead: 'Check Account Status:',
    text: 'Make sure your subscription remains active and your login details are correct.',
    icon: 'key',
    tone: 'amber-rose',
  },
  {
    lead: 'Report Repeated Problems:',
    text: 'Contact your provider if the same stream continues to fail after basic troubleshooting.',
    icon: 'support',
    tone: 'rose-orchid',
  },
];

export const bufferingFaqs: BlogFaqItem[] = [
  {
    q: '1. Why does Sky Glass IPTV keep buffering?',
    a: 'Sky Glass IPTV may keep buffering because of an unstable internet connection, weak Wi-Fi, network congestion, limited device storage, an outdated IPTV player or a problem with an individual stream. Check whether other applications and channels work before deciding where the issue comes from.',
  },
  {
    q: '2. How do I fix Sky Glass IPTV buffering?',
    a: 'Start by checking your internet connection and restarting your router and streaming device. Then clear the IPTV app cache, update the player, free up device storage and test another channel. If the problem continues, contact your provider with details of the issue.',
  },
  {
    q: '3. Why does Sky Glass IPTV keep buffering on Firestick?',
    a: "Firestick buffering can result from weak Wi-Fi, limited available storage, temporary app problems, device overheating or an unstable power supply. Check Network Status, restart the device, clear the affected app's cache and test your connection again.",
  },
  {
    q: '4. How can I stop Sky Glass IPTV from buffering on Firestick?',
    a: "Improve your Wi-Fi signal, restart your Firestick and router, clear the IPTV player's cache and remove applications you no longer need. You can also test a compatible Ethernet connection if your device supports one.",
  },
  {
    q: '5. Why does Sky Glass IPTV buffer even with fast internet?',
    a: 'A fast broadband connection does not guarantee stable streaming. Wi-Fi interference, packet loss, network congestion, player compatibility or a problem with an individual stream can still cause buffering. Test another application and another IPTV channel to narrow down the cause.',
  },
  {
    q: '6. Why does only one Sky Glass IPTV channel keep buffering?',
    a: 'If other channels play normally, the issue may be limited to the affected stream. It could relate to the source, temporary availability or compatibility with your player. Note the channel name and report it to your provider if the problem continues.',
  },
  {
    q: '7. Does clearing the IPTV app cache stop buffering?',
    a: 'Clearing the cache can help if temporary application files are contributing to performance problems. However, it will not fix weak Wi-Fi, a slow internet connection or a problem with the stream itself. Try it as one part of your troubleshooting process.',
  },
  {
    q: '8. Should I use 2.4 GHz or 5 GHz Wi-Fi for IPTV?',
    a: 'It depends on the distance between your router and streaming device. A 5 GHz network can offer better performance at shorter distances, while 2.4 GHz may provide better coverage through walls. Test both if your router supports them and use the more stable connection.',
  },
  {
    q: '9. Can an old Firestick cause IPTV buffering?',
    a: 'An older Firestick may have limited processing resources, storage or software compatibility compared with newer models. However, buffering does not automatically mean that your device needs replacing. Check the network, application and available storage first.',
  },
  {
    q: '10. Why does Sky Glass IPTV buffer more during peak hours?',
    a: 'Buffering at certain times may relate to increased network usage in your home, local broadband congestion or temporary service-side demand. Compare your connection at different times and check whether other streaming applications experience similar problems.',
  },
  {
    q: '11. Can a VPN cause Sky Glass IPTV buffering?',
    a: 'A VPN can sometimes affect streaming performance because it changes how your internet traffic travels. If you use one, compare playback with and without it, where lawful and permitted by your provider and network terms. Do not assume a VPN is always the cause.',
  },
  {
    q: '12. Why does Sky Glass IPTV keep freezing but not buffering?',
    a: 'Freezing can be related to application errors, device performance, an incompatible stream or a temporary connection interruption. Restart the player, test another channel and check whether other applications work normally.',
  },
  {
    q: '13. Does a wired Ethernet connection reduce IPTV buffering?',
    a: 'A wired Ethernet connection can provide a more consistent connection than Wi-Fi in some homes because it avoids wireless interference. It may help when weak Wi-Fi is the main cause, but it cannot fix every service, account or stream problem.',
  },
  {
    q: '14. Can too many devices on Wi-Fi cause IPTV buffering?',
    a: 'Yes. Multiple devices streaming videos, downloading large files or playing online games can compete for available bandwidth. Temporarily pause demanding activities on other devices and check whether IPTV playback improves.',
  },
  {
    q: '15. What should I do if Sky Glass IPTV still buffers after trying everything?',
    a: 'Record which channels are affected, note your device and IPTV player, test your internet connection and contact your provider. Ask them to check your account and investigate whether the affected streams have a wider problem.',
  },
];

/* ============================================================================
   BLOG 3 — SKY GLASS IPTV DOWNLOADER CODE FOR FIRE STICK (9557305)
   ============================================================================ */

export const firestickToc: BlogTocItem[] = [
  { id: 'what-is-code', label: 'What Is Code 9557305?' },
  { id: 'how-to-use-code', label: '7-Step Fire Stick Setup' },
  { id: 'without-long-url', label: 'Skip Typing Long URLs' },
  { id: 'code-not-working', label: 'Downloader Code Fixes' },
  { id: 'compatible-devices', label: 'Compatible Devices' },
  { id: 'is-code-safe', label: 'Safety Precautions' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

export const firestickOverviewTable = [
  {
    detail: 'Downloader code: 9557305',
    purpose: 'Opens the Sky Glass app download destination.',
  },
  {
    detail: 'Downloader app',
    purpose: 'Allows you to enter the code and access the download.',
  },
  {
    detail: 'Sky Glass app',
    purpose: 'The application used for your IPTV setup.',
  },
  {
    detail: 'Subscription details',
    purpose: 'Connect your app to your IPTV account.',
  },
];

export const firestickQuickSteps = [
  'Install Downloader by AFTVnews.',
  'Open the application.',
  'Enter Sky Glass IPTV code 9557305.',
  'Select Go.',
  'Follow the supplied download and installation prompts.',
  'Open the installed app.',
  'Add your subscription details.',
];

export const firestickProblemsTable = [
  {
    problem: 'Code 9557305 does not open',
    solution: 'Check the entered numbers and try again.',
  },
  {
    problem: 'Downloader cannot load the page',
    solution: 'Check your internet connection and retry.',
  },
  {
    problem: 'Downloader is unavailable',
    solution: 'Check the Amazon Appstore and device compatibility.',
  },
  {
    problem: 'Installation permission is blocked',
    solution: 'Review the available installation settings on your Fire TV.',
  },
  {
    problem: 'App download stops',
    solution: 'Check your Wi-Fi connection and available storage.',
  },
  {
    problem: 'Installation fails',
    solution: 'Confirm the file is compatible with your Fire TV model.',
  },
  {
    problem: 'App does not appear',
    solution: 'Restart Fire Stick and check your installed applications.',
  },
  {
    problem: 'IPTV login is rejected',
    solution: 'Check your subscription details with your provider.',
  },
];

export const firestickDeviceTable = [
  {
    device: 'Amazon Fire TV Stick',
    guidance: 'Use Downloader if your model supports the required installation method.',
  },
  {
    device: 'Fire TV Stick 4K',
    guidance: 'Check app and operating system compatibility.',
  },
  {
    device: 'Fire TV Stick 4K Max',
    guidance: 'Check whether the installation method is supported.',
  },
  {
    device: 'Fire TV Cube',
    guidance: 'Follow the compatible Fire TV installation instructions.',
  },
  {
    device: 'Android TV',
    guidance: 'Use the appropriate Android installation instructions instead.',
  },
  {
    device: 'Android phone or tablet',
    guidance: "Follow the provider's Android setup guide.",
  },
  {
    device: 'iPhone or iPad',
    guidance: 'Use a compatible iOS application and the relevant setup instructions.',
  },
];

export const firestickSafetyChecks = [
  'Use the code supplied for your Sky Glass app.',
  'Check the download destination before installing anything.',
  'Avoid unrelated files and suspicious download pages.',
  'Do not enter your subscription password on an unfamiliar website.',
  'Check the application permissions before accepting them.',
  'Keep your Fire Stick software updated.',
  'Avoid installing files that are not intended for your device.',
];

export const firestickFaqs: BlogFaqItem[] = [
  {
    q: '1. What is the Sky Glass IPTV Downloader code for Fire Stick?',
    a: 'The Sky Glass IPTV Downloader code is 9557305. Enter it in the Downloader application on a compatible Fire Stick to access the supplied app download.',
  },
  {
    q: '2. How do I use Sky Glass Downloader code 9557305?',
    a: 'Install and open Downloader by AFTVnews, enter 9557305 in the code or URL field, select Go and follow the installation instructions displayed on your Fire Stick.',
  },
  {
    q: '3. Is 9557305 the Sky Glass app download code?',
    a: 'Yes. It is the Downloader code used to access the Sky Glass app download destination. It is not an IPTV username, password or subscription activation code.',
  },
  {
    q: '4. Where do I enter the Sky Glass IPTV code on Firestick?',
    a: 'Open Downloader on your Fire Stick. Find the URL or short-code field on its home screen, enter 9557305 and select Go.',
  },
  {
    q: '5. Do I need to install Downloader before using the Sky Glass code?',
    a: 'Yes. You need the Downloader application to enter and use the short code. You can search for Downloader by AFTVnews in the Amazon Appstore if it is available for your device.',
  },
  {
    q: '6. Why is my Sky Glass IPTV Downloader code not working?',
    a: 'Check that you entered 9557305 correctly and that your Fire Stick has an internet connection. If the download destination still does not open, contact your provider to check its availability.',
  },
  {
    q: '7. Does the Sky Glass Downloader code activate my subscription?',
    a: 'No. The code is used to access the application download. You need separate subscription or activation details to connect the app to your IPTV account.',
  },
  {
    q: '8. Can I use the Sky Glass IPTV code on Fire TV Cube?',
    a: 'The code is intended for compatible Fire TV devices, including supported Fire TV Cube models. Check that your device supports the required installation method before proceeding.',
  },
  {
    q: "9. Why can't I find Developer Options on my Fire Stick?",
    a: 'The menu can vary by Fire OS version and device model. On some compatible devices, you can reveal Developer Options by selecting your device name seven times under Settings and About. Some newer Fire TV devices do not offer traditional sideloading options.',
  },
  {
    q: '10. Can I install Sky Glass IPTV on Fire Stick without Downloader?',
    a: 'That depends on the installation options provided for your device. If the compatible app is available through the Amazon Appstore or another supported method, you may not need Downloader.',
  },
  {
    q: '11. What should I do after installing the Sky Glass app?',
    a: "Open the app and follow the provider's setup instructions. Depending on the supported login method, enter your username, password, server address or playlist information.",
  },
  {
    q: '12. Is the Sky Glass IPTV Downloader code free?',
    a: "Entering the Downloader code does not normally require a separate payment. However, access to the IPTV service may require a paid subscription. Check your provider's terms before purchasing.",
  },
  {
    q: '13. Can I use 9557305 on my Android phone?',
    a: 'The code is intended for the Downloader installation process on compatible Fire TV devices. For an Android phone, follow the separate Android installation instructions supplied by your provider.',
  },
  {
    q: '14. Is Sky Glass IPTV an official Amazon or Sky service?',
    a: 'The IPTV service discussed on this website is independent. It is not an official Amazon or Sky UK service and should not be confused with an official Sky product.',
  },
];

/* ============================================================================
   BLOG 4 — SKY GLASS IPTV APP FOR ANDROID: DOWNLOAD & INSTALL IN MINUTES
   ============================================================================ */

export const androidToc: BlogTocItem[] = [
  { id: 'what-is-android-app', label: 'What Is Android App?' },
  { id: 'how-to-download-android', label: 'Download & Install Steps' },
  { id: 'setup-on-android', label: 'Set Up Subscription Details' },
  { id: 'android-tv-install', label: 'Install on Android TV' },
  { id: 'mobile-tips', label: 'Mobile & Tablet Tips' },
  { id: 'phone-vs-tv', label: 'Android Phone vs TV' },
  { id: 'android-fixes', label: 'Android Fixes' },
  { id: 'apk-safety', label: 'APK Safety & Play Protect' },
  { id: 'faq', label: 'Frequently Asked Questions' },
];

export const androidDevicesTable = [
  {
    device: 'Android phone',
    consideration: 'Use a compatible mobile application.',
  },
  {
    device: 'Android tablet',
    consideration: 'Check tablet and Android version compatibility.',
  },
  {
    device: 'Android TV',
    consideration: 'Choose an application designed for television screens.',
  },
  {
    device: 'Android TV box',
    consideration: "Check the device's operating system and app support.",
  },
  {
    device: 'Android Smart TV',
    consideration: 'Confirm that the TV supports the required application and installation method.',
  },
  {
    device: 'Google TV device',
    consideration: 'Check application availability and compatibility through its supported app store.',
  },
];

export const androidPhoneVsTvTable = [
  {
    feature: 'Main control',
    phone: 'Touchscreen',
    tv: 'Remote control',
  },
  {
    feature: 'Interface',
    phone: 'Mobile layout',
    tv: 'TV-friendly layout',
  },
  {
    feature: 'Installation',
    phone: 'Google Play or verified APK, if supported',
    tv: 'Google Play or a compatible supported installation method',
  },
  {
    feature: 'Screen',
    phone: 'Smaller display',
    tv: 'Large television screen',
  },
  {
    feature: 'Compatibility',
    phone: 'Depends on Android version and device',
    tv: 'Depends on TV operating system and application support',
  },
];

export const androidProblemsTable = [
  {
    problem: 'App download does not start',
    action: 'Check your internet connection and download source.',
  },
  {
    problem: 'APK will not install',
    action: 'Check Android compatibility, storage and file integrity.',
  },
  {
    problem: 'App says App Not Installed',
    action: 'Check for an older conflicting version or an incompatible file.',
  },
  {
    problem: 'App crashes on opening',
    action: 'Restart your device and check for a compatible update.',
  },
  {
    problem: 'Login details are rejected',
    action: 'Recheck your account information and login method.',
  },
  {
    problem: 'Playlist does not load',
    action: 'Check the playlist details, internet connection and account status.',
  },
  {
    problem: 'App is missing from Android TV',
    action: 'Check whether the app supports your TV model.',
  },
  {
    problem: 'Playback keeps stopping',
    action: 'Test your connection and check whether the issue affects other apps.',
  },
];

export const androidMobileTips = [
  {
    lead: 'Use a stable connection:',
    text: 'Connect to reliable Wi-Fi or a suitable mobile data network.',
  },
  {
    lead: 'Keep the app updated:',
    text: 'Install compatible updates when provided through a trusted source.',
  },
  {
    lead: 'Check screen orientation:',
    text: 'Use the display mode supported by the application.',
  },
  {
    lead: 'Manage mobile data:',
    text: 'Streaming can use significant data, particularly at higher video quality.',
  },
  {
    lead: 'Protect your account:',
    text: 'Do not share your subscription login details publicly.',
  },
  {
    lead: 'Close unused apps:',
    text: 'Freeing device resources may help if your phone is running slowly.',
  },
];

export const androidApkSafetyChecks = [
  'Confirm that the download comes from a source you trust.',
  'Check the application name and version.',
  'Review the requested permissions.',
  'Avoid files shared through unknown messages or websites.',
  'Keep Google Play Protect enabled.',
  'Do not ignore warnings about potentially harmful applications without verifying the file.',
];

export const androidFaqs: BlogFaqItem[] = [
  {
    q: '1. Is there a Sky Glass app for Android?',
    a: "The Sky Glass IPTV service can be used on compatible Android devices through a supported application and the appropriate subscription setup. Check the app's availability and compatibility for your particular device.",
  },
  {
    q: '2. How do I download the Sky Glass app for Android?',
    a: 'Check whether your provider supplies a compatible application through Google Play or a verified Android download source. Follow the relevant installation instructions and confirm that the app supports your Android version.',
  },
  {
    q: '3. Can I install Sky Glass IPTV on an Android phone?',
    a: 'You can use the service on an Android phone if your provider supplies a compatible mobile application or supported player. You will also need the appropriate subscription details.',
  },
  {
    q: '4. Does Sky Glass work on Android TV?',
    a: 'It may work through a compatible TV application or supported IPTV player, depending on the device and service setup. Check Android TV compatibility before downloading.',
  },
  {
    q: '5. How do I install the Sky Glass TV app for Android?',
    a: "Open the Google Play Store on your compatible Android TV, search for the correct application and install it if available. If the app is distributed separately, follow your provider's verified TV installation instructions.",
  },
  {
    q: '6. Can I use the Sky Glass app on an Android tablet?',
    a: "Yes, if your provider's application supports your tablet and Android version. Check compatibility before downloading and use the relevant account setup instructions.",
  },
  {
    q: '7. Is the Sky Glass Android app available on Google Play?',
    a: 'Availability can vary by application and version. Check Google Play for the exact app supplied by your provider. If it is not listed, request the verified download instructions.',
  },
  {
    q: '8. Can I download Sky Glass IPTV using an APK?',
    a: "A compatible Android APK may be supplied through your provider's verified download route. Check the file source and device requirements before installing it.",
  },
  {
    q: '9. What is the Sky Glass Downloader code for Android?',
    a: 'The Downloader code previously supplied for this service is 9557305. It is a shortcut used in the Downloader application on compatible devices. It is not a universal Android phone APK link or subscription activation code. Confirm the correct download route for your Android device before using it.',
  },
  {
    q: '10. Why is the Sky Glass app not installing on Android?',
    a: 'Possible reasons include an incompatible APK, insufficient storage, an incomplete download or a conflict with an older app version. Check these issues before attempting another installation.',
  },
  {
    q: '11. Can I use the same login details on Android TV and my phone?',
    a: 'That depends on your subscription terms, application setup and permitted connections. Check with your provider before using multiple devices at the same time.',
  },
  {
    q: '12. Do I need a separate IPTV subscription to use the Android app?',
    a: 'Installing the application does not automatically provide IPTV access. You may need an active subscription and the login or playlist information supplied by your provider.',
  },
  {
    q: '13. Is Sky Glass IPTV an official Sky UK app?',
    a: 'No. The independent IPTV service discussed on this website is not an official Sky UK application and is not affiliated with Sky Group.',
  },
];
