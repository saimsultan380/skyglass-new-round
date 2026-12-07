import type { IconTone, RealisticIconName } from '@/components/RealisticIcon';

export interface PrerequisiteItem {
  label: string;
  detail: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export type DeviceCategoryKey =
  | 'fire-tv'
  | 'smart-tv'
  | 'android-google'
  | 'apple'
  | 'desktop'
  | 'stb-roku';

export interface DeviceStepItem {
  lead?: string;
  text: string;
}

export interface DeviceGuideItem {
  id: string;
  shortName: string;
  category: DeviceCategoryKey;
  icon: RealisticIconName;
  tone: IconTone;
  heading: string;
  metaLabel: string;
  metaValue: string;
  downloaderCode?: string;
  intro: string;
  steps: DeviceStepItem[];
  noteLabel?: string;
  noteText: string;
}

export interface PlayerRecommendationItem {
  platform: string;
  players: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface CredentialGuideRow {
  detail: string;
  meaning: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface InstallProblemItem {
  number: string;
  title: string;
  description: string;
  icon: RealisticIconName;
  tone: IconTone;
}

export interface InstallFaqItem {
  q: string;
  a: string;
}

export const prerequisites: PrerequisiteItem[] = [
  {
    label: 'Active subscription or free trial:',
    detail: 'Make sure your Sky Glass IPTV account is active.',
    icon: 'play-live',
    tone: 'sky-spectrum',
  },
  {
    label: 'Internet connection:',
    detail: 'Use a stable broadband or Wi-Fi connection.',
    icon: 'shield-bolt',
    tone: 'cobalt-violet',
  },
  {
    label: 'Compatible device:',
    detail:
      'Check that your TV, streaming device, computer or phone supports your chosen player.',
    icon: 'devices',
    tone: 'amber-rose',
  },
  {
    label: 'IPTV player:',
    detail: 'Install an application that works with your device.',
    icon: 'player',
    tone: 'rose-orchid',
  },
  {
    label: 'Login details:',
    detail:
      'Keep your username, password, server address, M3U playlist or portal information ready, depending on your login method.',
    icon: 'key',
    tone: 'orchid-cobalt',
  },
  {
    label: 'Storage space:',
    detail:
      'Make sure your device has enough free space to install the application.',
    icon: 'tv-box',
    tone: 'emerald',
  },
];

export const deviceCategories: { key: DeviceCategoryKey; label: string }[] = [
  { key: 'fire-tv', label: 'Firestick & Fire TV' },
  { key: 'smart-tv', label: 'Smart TVs' },
  { key: 'android-google', label: 'Android & Google TV' },
  { key: 'apple', label: 'iPhone, iPad & Apple TV' },
  { key: 'desktop', label: 'Windows & Mac' },
  { key: 'stb-roku', label: 'MAG, Enigma2, Formuler & Roku' },
];

export const deviceGuides: DeviceGuideItem[] = [
  {
    id: 'firestick',
    shortName: 'Firestick',
    category: 'fire-tv',
    icon: 'firestick',
    tone: 'amber-rose',
    heading: 'How to Install Sky Glass IPTV on Firestick',
    metaLabel: 'Recommended players:',
    metaValue:
      'IPTV Smarters Pro, TiviMate, IBO Player, OTT Navigator and XCIPTV.',
    downloaderCode: '9557305',
    intro:
      'Amazon Firestick supports several IPTV players. For the Sky Glass setup route provided for compatible Fire TV devices, you can use Downloader to install the supplied application.',
    steps: [
      {
        lead: 'Install Downloader:',
        text: 'Open the Amazon Appstore, search for Downloader by AFTVnews and install it.',
      },
      {
        lead: 'Allow installation permissions:',
        text: 'Open Downloader and follow the on-screen permission instructions. If Fire TV asks you to allow installation from Downloader, enable the requested setting.',
      },
      {
        lead: 'Enter the download code:',
        text: 'Type 9557305 into Downloader and continue.',
      },
      {
        lead: 'Install the application:',
        text: 'Follow the installation prompts. If the code opens an unexpected destination, stop and confirm it with support.',
      },
      {
        lead: 'Open the IPTV player:',
        text: 'Launch the installed Sky Glass application and select the appropriate playlist or login option.',
      },
      {
        lead: 'Enter your account details:',
        text: 'Add the username, password and server address or playlist information supplied by support.',
      },
      {
        lead: 'Save and test:',
        text: 'Save your details, allow the playlist to load and test a channel.',
      },
    ],
    noteLabel: 'Important:',
    noteText:
      'The Downloader code is for downloading the supplied application. It is not your IPTV username, password or subscription activation code.',
  },
  {
    id: 'fire-tv-cube',
    shortName: 'Fire TV Cube',
    category: 'fire-tv',
    icon: 'firestick',
    tone: 'rose-orchid',
    heading: 'How to Set Up Sky Glass IPTV on Fire TV Cube',
    metaLabel: 'Recommended players:',
    metaValue:
      'IPTV Smarters Pro, TiviMate, IBO Player, OTT Navigator and XCIPTV.',
    downloaderCode: '9557305',
    intro:
      'The Fire TV Cube uses the Fire TV platform, so its installation process is similar to a Firestick.',
    steps: [
      { text: 'Open the Amazon Appstore on your Fire TV Cube.' },
      {
        text: 'Search for and install Downloader if you are using the supplied download route.',
      },
      { text: 'Open Downloader and enter 9557305.' },
      {
        text: 'Follow the prompts to download and install the supplied application.',
      },
      {
        text: 'Open the application and select Add Playlist or the relevant login option.',
      },
      {
        text: 'Enter your Sky Glass IPTV account details exactly as provided.',
      },
      {
        text: 'Save the information and wait for the channels and categories to load.',
      },
    ],
    noteText:
      "You can also use other compatible Fire TV IPTV players if you prefer. Make sure the application supports your account's login format.",
  },
  {
    id: 'android-tv',
    shortName: 'Android TV',
    category: 'android-google',
    icon: 'android',
    tone: 'emerald',
    heading: 'How to Install Sky Glass IPTV on Android TV',
    metaLabel: 'Recommended players:',
    metaValue:
      'TiviMate, IPTV Smarters Pro, IBO Player, OTT Navigator, Perfect Player and XCIPTV.',
    intro:
      'Android TV supports a range of IPTV applications through its app store and other supported installation methods.',
    steps: [
      { text: 'Turn on your Android TV and connect it to the internet.' },
      { text: 'Open the Google Play Store.' },
      {
        text: 'Search for a compatible IPTV player, such as TiviMate or IPTV Smarters Pro.',
      },
      { text: 'Select the application and install it.' },
      {
        text: 'Open the player and choose the login method supplied for your account.',
      },
      {
        text: 'Enter your Sky Glass IPTV username, password and server address, or add your M3U playlist.',
      },
      { text: 'Save the details and wait for the content list to load.' },
    ],
    noteText:
      'If your preferred player is not available in the Play Store, check whether the developer provides a supported installation method for your TV model. Avoid downloading applications from unknown websites.',
  },
  {
    id: 'google-tv',
    shortName: 'Google TV',
    category: 'android-google',
    icon: 'smart-tv',
    tone: 'cobalt-violet',
    heading: 'How to Set Up Sky Glass IPTV on Google TV',
    metaLabel: 'Recommended players:',
    metaValue:
      'TiviMate, IPTV Smarters Pro, IBO Player, OTT Navigator and XCIPTV.',
    intro:
      'Google TV is based on Android TV technology and supports compatible Android IPTV applications.',
    steps: [
      { text: 'Switch on your Google TV and connect it to your home network.' },
      { text: 'Select the Apps section from the home screen.' },
      {
        text: 'Open Google Play Store and search for a supported IPTV player.',
      },
      { text: 'Install your preferred application.' },
      { text: 'Launch the player and select the correct login method.' },
      {
        text: 'Enter the account details supplied by Sky Glass IPTV support.',
      },
      {
        text: 'Save the playlist and check whether the channels and programme categories appear.',
      },
    ],
    noteText:
      "If an application does not appear in your TV's store, its availability may depend on your model, operating system version or region.",
  },
  {
    id: 'samsung-smart-tv',
    shortName: 'Samsung TV',
    category: 'smart-tv',
    icon: 'smart-tv',
    tone: 'sky-spectrum',
    heading: 'How to Download and Set Up Sky Glass IPTV on Samsung Smart TV',
    metaLabel: 'Recommended players:',
    metaValue:
      'IBO Player, IBO Pro Player, SmartOne IPTV, Hot IPTV, Bob Player, Smart IPTV, SET IPTV and SS IPTV.',
    intro:
      'Samsung Smart TVs use the Tizen operating system. You should select an IPTV player that is available for your particular Samsung TV model and region.',
    steps: [
      { text: 'Turn on your Samsung Smart TV and connect it to the internet.' },
      { text: 'Open the Apps section from the home screen.' },
      {
        text: 'Search for a supported IPTV player, such as IBO Player or SmartOne IPTV.',
      },
      {
        text: 'Install the selected application if it is available for your model.',
      },
      {
        text: 'Open the player and follow its instructions for adding a playlist or account.',
      },
      {
        text: "If the application displays a device ID, MAC address or activation key, follow the app's instructions and provide the requested information to support when necessary.",
      },
      {
        text: 'Add your Sky Glass IPTV playlist or login details in the appropriate section.',
      },
      { text: 'Save the setup and test the available streams.' },
    ],
    noteLabel: 'Tip:',
    noteText:
      'Not every Samsung TV supports every IPTV application. Check the model and app availability before choosing a player. Some IPTV applications may also have a separate activation charge set by their developer.',
  },
  {
    id: 'lg-smart-tv',
    shortName: 'LG Smart TV',
    category: 'smart-tv',
    icon: 'smart-tv',
    tone: 'rose-orchid',
    heading: 'How to Install Sky Glass IPTV on LG Smart TV',
    metaLabel: 'Recommended players:',
    metaValue:
      'IBO Player, IBO Pro Player, SmartOne IPTV, Hot IPTV, Bob Player, Smart IPTV, SET IPTV and SS IPTV.',
    intro:
      "LG Smart TVs use webOS, so you need an IPTV player that supports your TV's operating system.",
    steps: [
      {
        text: 'Switch on your LG Smart TV and connect it to Wi-Fi or Ethernet.',
      },
      { text: 'Open the LG Content Store or Apps section.' },
      { text: 'Search for a compatible IPTV player.' },
      {
        text: 'Install an available application, such as IBO Player or another supported option.',
      },
      {
        text: 'Open the application and check its playlist setup instructions.',
      },
      {
        text: "If it asks for a MAC address, device ID or activation key, follow the app's instructions.",
      },
      {
        text: 'Add your Sky Glass IPTV playlist or account information using the supported login method.',
      },
      { text: 'Save the setup and test a stream.' },
    ],
    noteText:
      'If you cannot find your preferred application, check the LG TV model, webOS version and regional app store. You may need to use another compatible device connected to your television.',
  },
  {
    id: 'sony-smart-tv',
    shortName: 'Sony Smart TV',
    category: 'smart-tv',
    icon: 'tv-4k',
    tone: 'orchid-cobalt',
    heading: 'How to Set Up Sky Glass IPTV on Sony Smart TV',
    metaLabel: 'Recommended players:',
    metaValue:
      'TiviMate, IPTV Smarters Pro, IBO Player, OTT Navigator and XCIPTV on compatible Android or Google TV models.',
    intro:
      'Sony Smart TVs come with different operating systems depending on the model and year. Android TV and Google TV models generally offer more IPTV player options than models using other TV platforms.',
    steps: [
      {
        text: 'Check whether your Sony television uses Android TV, Google TV or another operating system.',
      },
      {
        text: 'If it uses Android TV or Google TV, open the Google Play Store.',
      },
      { text: 'Search for a compatible IPTV player and install it.' },
      { text: 'Open the player and select the correct login option.' },
      {
        text: 'Enter your Sky Glass IPTV username, password and server address, or add the playlist supplied for your account.',
      },
      { text: 'Save the details and wait for the content to load.' },
      { text: 'Test a stream to confirm that the setup is working.' },
    ],
    noteText:
      'For Sony models without Android TV or Google TV, check the available TV applications. If no suitable player is available, consider using a compatible Firestick or Android TV device.',
  },
  {
    id: 'hisense-tcl-tv',
    shortName: 'Hisense & TCL',
    category: 'smart-tv',
    icon: 'tv-4k',
    tone: 'amber-rose',
    heading: 'How to Install Sky Glass IPTV on Hisense and TCL TVs',
    metaLabel: 'Recommended players:',
    metaValue:
      'Compatible Android IPTV players on Android or Google TV models, or supported TV applications on other operating systems.',
    intro:
      'Hisense and TCL televisions use different operating systems across their product ranges. Some models run Google TV or Android TV, while others use platforms such as VIDAA or Roku TV.',
    steps: [
      {
        text: "Check your television's model and operating system in its settings.",
      },
      { text: 'Open the relevant app store.' },
      { text: 'Search for an IPTV player that supports your TV platform.' },
      { text: 'Install the application if it is available.' },
      { text: 'Open the player and select its playlist or login section.' },
      {
        text: 'Enter your Sky Glass IPTV account details in the correct fields.',
      },
      { text: 'Save the setup and test a stream.' },
    ],
    noteText:
      'If your Hisense or TCL TV does not support the IPTV player you need, connect an external streaming device such as a compatible Firestick or Android TV box.',
  },
  {
    id: 'android-phones-tablets',
    shortName: 'Android Mobile',
    category: 'android-google',
    icon: 'android',
    tone: 'emerald',
    heading: 'How to Install Sky Glass IPTV on Android Phones and Tablets',
    metaLabel: 'Recommended players:',
    metaValue:
      'IPTV Smarters Pro, TiviMate, IBO Player, OTT Navigator and XCIPTV.',
    intro:
      'You can set up Sky Glass IPTV on a compatible Android phone or tablet by installing an IPTV player from Google Play.',
    steps: [
      {
        text: 'Unlock your Android phone or tablet and connect it to the internet.',
      },
      { text: 'Open Google Play Store.' },
      {
        text: 'Search for a compatible IPTV player, such as IPTV Smarters Pro or XCIPTV.',
      },
      { text: 'Install the application and open it.' },
      {
        text: 'Choose the login method provided for your Sky Glass IPTV account.',
      },
      {
        text: 'Enter your username, password and server address, or add your M3U playlist.',
      },
      { text: 'Save your details and allow the channels to load.' },
      { text: 'Select a stream to check playback.' },
    ],
    noteText:
      'The Sky Glass app Android installation route may differ from one device to another. Use the official app store where possible and check that the player supports your Android version.',
  },
  {
    id: 'iphone-ipad',
    shortName: 'iPhone & iPad',
    category: 'apple',
    icon: 'apple',
    tone: 'rose-orchid',
    heading: 'How to Install Sky Glass IPTV on iPhone and iPad',
    metaLabel: 'Recommended players:',
    metaValue:
      'Smarters Player Lite, IPlayTV, IPTVX, UHF IPTV and GSE Smart IPTV, subject to current App Store availability.',
    intro:
      'iPhone and iPad users can use compatible IPTV applications available for iOS.',
    steps: [
      { text: 'Open the App Store on your iPhone or iPad.' },
      { text: 'Search for a supported IPTV player.' },
      {
        text: 'Check the app description and compatibility before installing it.',
      },
      { text: 'Open the application after installation.' },
      { text: 'Select the option to add a playlist or account.' },
      {
        text: 'Enter your Sky Glass IPTV login details or M3U playlist, depending on the instructions supplied.',
      },
      { text: 'Save the information and wait for the playlist to load.' },
      { text: 'Test a channel to check that playback works.' },
    ],
    noteText:
      'Some applications may require a separate purchase or in-app activation. This is different from your Sky Glass IPTV subscription.',
  },
  {
    id: 'apple-tv',
    shortName: 'Apple TV',
    category: 'apple',
    icon: 'tv-4k',
    tone: 'orchid-cobalt',
    heading: 'How to Set Up Sky Glass IPTV on Apple TV',
    metaLabel: 'Recommended players:',
    metaValue:
      'IPTVX, UHF IPTV, IPlayTV and Smarters Player Lite, subject to tvOS and App Store availability.',
    intro:
      'Apple TV users need a player designed for tvOS. An iPhone or iPad application does not automatically work on Apple TV.',
    steps: [
      { text: 'Turn on your Apple TV and connect it to the internet.' },
      { text: 'Open the App Store.' },
      { text: 'Search for a compatible tvOS IPTV player.' },
      { text: 'Install an available application.' },
      {
        text: 'Open the player and select its playlist or account setup option.',
      },
      {
        text: 'Enter the Sky Glass IPTV details supplied for your account.',
      },
      { text: 'Save the playlist and wait for it to load.' },
      { text: 'Open a channel to test playback.' },
    ],
    noteText:
      'Check that the selected application supports your Apple TV model and the login format provided with your subscription.',
  },
  {
    id: 'windows-pc',
    shortName: 'Windows PC',
    category: 'desktop',
    icon: 'laptop',
    tone: 'cobalt-violet',
    heading: 'How to Install Sky Glass IPTV on Windows PC and Laptop',
    metaLabel: 'Recommended players:',
    metaValue: 'IPTV Smarters Pro, VLC Media Player, Kodi and IPTVnator.',
    intro:
      'Windows users can watch Sky Glass IPTV through compatible desktop software or a supported web player.',
    steps: [
      {
        text: 'Start your Windows PC or laptop and connect to the internet.',
      },
      {
        text: 'Choose a compatible IPTV player, such as VLC Media Player, Kodi or IPTVnator.',
      },
      {
        text: 'Download the software from its official website or another trusted source.',
      },
      { text: 'Install and open the application.' },
      {
        text: 'Select the option to open a network stream, add a playlist or enter account details, depending on the player.',
      },
      {
        text: 'Enter the M3U playlist or login information supplied for your Sky Glass IPTV account.',
      },
      { text: 'Save or load the playlist.' },
      { text: 'Select a channel and check playback.' },
    ],
    noteText:
      'Some desktop applications support M3U playlists but do not offer an Xtream Codes login screen. If your player does not support your account format, choose another compatible application.',
  },
  {
    id: 'mac',
    shortName: 'Mac / macOS',
    category: 'desktop',
    icon: 'laptop',
    tone: 'rose-orchid',
    heading: 'How to Set Up Sky Glass IPTV on Mac',
    metaLabel: 'Recommended players:',
    metaValue:
      'IPTV Smarters Pro, VLC Media Player, Kodi and IBO Player, depending on macOS compatibility and availability.',
    intro:
      'You can use a compatible macOS IPTV player to load your Sky Glass IPTV playlist on a MacBook, iMac or Mac mini.',
    steps: [
      { text: 'Connect your Mac to a stable internet connection.' },
      { text: 'Choose an IPTV player that supports your macOS version.' },
      {
        text: 'Download the application from its official website or the Mac App Store, where available.',
      },
      { text: 'Install and open the player.' },
      { text: 'Select the playlist or account login option.' },
      {
        text: 'Enter your Sky Glass IPTV M3U link or the login details supplied for your account.',
      },
      {
        text: 'Save the playlist and allow the application to process it.',
      },
      { text: 'Select a stream to test the connection.' },
    ],
    noteText:
      "Check the application's system requirements before downloading it. Some players have different features or availability on macOS compared with Windows.",
  },
  {
    id: 'mag-box',
    shortName: 'MAG Box',
    category: 'stb-roku',
    icon: 'tv-box',
    tone: 'amber-rose',
    heading: 'How to Set Up Sky Glass IPTV on MAG Box',
    metaLabel: 'Setup route:',
    metaValue: 'Supported MAG portal configuration.',
    intro:
      'MAG devices use a portal-based setup rather than the standard Android IPTV player installation process. The exact menu names and configuration depend on the MAG model and software version.',
    steps: [
      {
        text: 'Connect your MAG box to your television and internet connection.',
      },
      { text: 'Open the device settings.' },
      { text: 'Find the portal or server settings section.' },
      { text: 'Enter the portal URL supplied by Sky Glass IPTV support.' },
      {
        text: 'Save the configuration and restart the device if required.',
      },
      { text: 'Allow the portal to connect.' },
      {
        text: 'Check whether the available channels and categories appear.',
      },
    ],
    noteText:
      'Use only the portal details supplied for your device and account. If your MAG box displays a device ID or MAC address, provide it to support only through the appropriate private support channel.',
  },
  {
    id: 'enigma2',
    shortName: 'Enigma2',
    category: 'stb-roku',
    icon: 'satellite',
    tone: 'rose-orchid',
    heading: 'How to Install Sky Glass IPTV on Enigma2',
    metaLabel: 'Setup route:',
    metaValue: 'Compatible plugins and model-specific configuration.',
    intro:
      'Enigma2 receivers can use supported IPTV plugins or media players, depending on the receiver, firmware and installed image.',
    steps: [
      { text: 'Connect your Enigma2 receiver to the internet.' },
      { text: 'Check the receiver model and firmware version.' },
      { text: 'Confirm which IPTV plugin or media player is supported.' },
      {
        text: "Install the compatible plugin using the receiver's supported method.",
      },
      {
        text: 'Open the plugin and locate its playlist or configuration settings.',
      },
      {
        text: 'Enter the M3U playlist or other account information supplied for your setup.',
      },
      { text: 'Save the configuration and refresh the playlist.' },
      {
        text: 'Test a stream to confirm that the receiver can load the content.',
      },
    ],
    noteText:
      'Enigma2 installation can vary considerably between receivers. Contact support if you need help identifying the correct plugin or configuration for your model.',
  },
  {
    id: 'formuler-box',
    shortName: 'Formuler Box',
    category: 'stb-roku',
    icon: 'tv-box',
    tone: 'cobalt-violet',
    heading: 'How to Set Up Sky Glass IPTV on Formuler Box',
    metaLabel: 'Recommended player:',
    metaValue:
      'MYTVOnline 2 or MYTVOnline 3, depending on the Formuler model.',
    intro:
      'Formuler devices include the MYTVOnline platform on supported models. The available version and setup options depend on your box.',
    steps: [
      {
        text: 'Connect your Formuler box to your television and internet connection.',
      },
      {
        text: 'Open MYTVOnline 2 or MYTVOnline 3, depending on your device.',
      },
      { text: 'Select the option to add a portal or playlist.' },
      {
        text: 'Enter the portal or account details supplied for your Sky Glass IPTV setup.',
      },
      {
        text: 'Add any additional information requested by the application.',
      },
      {
        text: 'Save the configuration and allow the portal or playlist to load.',
      },
      { text: 'Open the channel list and test playback.' },
    ],
    noteText:
      'Use the setup method supported by your particular Formuler model. If the application asks for a portal URL or device information that you do not have, contact support before changing the settings.',
  },
  {
    id: 'roku',
    shortName: 'Roku',
    category: 'stb-roku',
    icon: 'roku',
    tone: 'orchid-cobalt',
    heading: 'How to Install Sky Glass IPTV on Roku',
    metaLabel: 'Setup route:',
    metaValue: 'Compatible Roku applications, where available.',
    intro:
      'Roku has a more limited selection of IPTV applications than Android TV and Fire TV. Application availability also varies by model and region.',
    steps: [
      { text: 'Turn on your Roku device and connect it to the internet.' },
      { text: 'Open the Roku Channel Store.' },
      {
        text: 'Search for an IPTV application that is currently available and compatible with your model.',
      },
      {
        text: 'Check its features and playlist support before installing it.',
      },
      { text: 'Open the application and follow its setup instructions.' },
      {
        text: 'Add your Sky Glass IPTV playlist or account details if the application supports the required format.',
      },
      { text: 'Save the setup and test playback.' },
    ],
    noteText:
      'If you cannot find a suitable Roku application, use a compatible Firestick or Android TV device connected to your television instead.',
  },
];

export const installPlayersTable: PlayerRecommendationItem[] = [
  {
    platform: 'Firestick and Fire TV Cube',
    players: 'TiviMate, IPTV Smarters Pro, IBO Player, OTT Navigator, XCIPTV',
    icon: 'firestick',
    tone: 'amber-rose',
  },
  {
    platform: 'Android TV and Android boxes',
    players:
      'TiviMate, IPTV Smarters Pro, IBO Player, OTT Navigator, Perfect Player, XCIPTV',
    icon: 'android',
    tone: 'emerald',
  },
  {
    platform: 'Samsung and LG Smart TVs',
    players:
      'IBO Player, IBO Pro Player, SmartOne IPTV, Hot IPTV, Bob Player, Smart IPTV, SET IPTV, SS IPTV',
    icon: 'smart-tv',
    tone: 'sky-spectrum',
  },
  {
    platform: 'iPhone and iPad',
    players: 'Smarters Player Lite, IPlayTV, IPTVX, UHF IPTV, GSE Smart IPTV',
    icon: 'apple',
    tone: 'rose-orchid',
  },
  {
    platform: 'Apple TV',
    players: 'Smarters Player Lite, IPTVX, UHF IPTV, IPlayTV',
    icon: 'tv-4k',
    tone: 'orchid-cobalt',
  },
  {
    platform: 'Windows',
    players: 'IPTV Smarters Pro, VLC Media Player, Kodi, IPTVnator',
    icon: 'laptop',
    tone: 'cobalt-violet',
  },
  {
    platform: 'macOS',
    players: 'IPTV Smarters Pro, VLC Media Player, Kodi, IBO Player',
    icon: 'laptop',
    tone: 'rose-orchid',
  },
  {
    platform: 'Roku',
    players:
      'Check the Roku Channel Store for currently available compatible applications',
    icon: 'roku',
    tone: 'orchid-cobalt',
  },
  {
    platform: 'MAG boxes',
    players: 'Built-in portal or supported middleware player',
    icon: 'tv-box',
    tone: 'amber-rose',
  },
  {
    platform: 'Formuler boxes',
    players: 'MYTVOnline 2 or MYTVOnline 3, depending on model',
    icon: 'player',
    tone: 'cobalt-violet',
  },
  {
    platform: 'Enigma2 receivers',
    players: 'Compatible IPTV plugins or built-in media players',
    icon: 'satellite',
    tone: 'amber-rose',
  },
];

export const credentialRows: CredentialGuideRow[] = [
  {
    detail: 'Username',
    meaning: 'Your assigned IPTV account username',
    icon: 'key',
    tone: 'amber-rose',
  },
  {
    detail: 'Password',
    meaning: 'The password connected to your account',
    icon: 'shield-bolt',
    tone: 'rose-orchid',
  },
  {
    detail: 'Server URL',
    meaning: 'The server address supplied for your login method',
    icon: 'tv-box',
    tone: 'orchid-cobalt',
  },
  {
    detail: 'M3U URL',
    meaning: 'A playlist link used by compatible players',
    icon: 'player',
    tone: 'cobalt-violet',
  },
  {
    detail: 'Portal URL',
    meaning:
      'Portal information used by supported MAG or set-top-box setups',
    icon: 'smart-tv',
    tone: 'sky-spectrum',
  },
];

export const installProblems: InstallProblemItem[] = [
  {
    number: '1.',
    title: 'Sky Glass IPTV App Will Not Install',
    description:
      'Check your device model, available storage, operating system version and installation permissions. Use a trusted download source and confirm that the application supports your device.',
    icon: 'android',
    tone: 'emerald',
  },
  {
    number: '2.',
    title: 'Sky Glass IPTV Username and Password Not Working',
    description:
      'Check every character in your username and password. Make sure you have selected the correct login method and entered the matching server address if required.',
    icon: 'key',
    tone: 'amber-rose',
  },
  {
    number: '3.',
    title: 'Sky Glass IPTV Playlist Is Not Loading',
    description:
      'Check your internet connection and confirm that your trial or subscription is active. Close and reopen the player after checking the playlist or server details.',
    icon: 'player',
    tone: 'rose-orchid',
  },
  {
    number: '4.',
    title: 'IPTV Player Cannot Connect to the Server',
    description:
      'Confirm that the server address or portal URL is correct. Check whether your device is online and contact support if the connection problem continues.',
    icon: 'tv-box',
    tone: 'cobalt-violet',
  },
  {
    number: '5.',
    title: 'Channels Keep Buffering or Pausing',
    description:
      'Restart your router and device, close unused applications and test your internet connection. If possible, try Ethernet instead of Wi-Fi or test another stream.',
    icon: 'shield-bolt',
    tone: 'orchid-cobalt',
  },
  {
    number: '6.',
    title: 'IPTV Player Requests Payment or Activation',
    description:
      "Some IPTV player developers charge separately for application activation. This payment does not automatically create or renew a Sky Glass IPTV subscription. Check the app's terms before paying.",
    icon: 'payment',
    tone: 'sky-spectrum',
  },
];

export const installationFaqs: InstallFaqItem[] = [
  {
    q: 'How do I install Sky Glass IPTV?',
    a: 'Choose an IPTV player that supports your device, install it and enter the account details supplied by support. Follow the device-specific instructions above.',
  },
  {
    q: 'What is the Downloader code for Sky Glass IPTV?',
    a: 'The Downloader code provided for the compatible Firestick and Fire TV installation route is 9557305. It is used to download the supplied application, not to activate your subscription.',
  },
  {
    q: 'Where can I download the Sky Glass IPTV app?',
    a: 'The download method depends on your device. Fire TV users can follow the supplied Downloader route, while Android, iOS and Smart TV users should check their relevant app stores and supported installation options.',
  },
  {
    q: 'Can I install Sky Glass IPTV on Android?',
    a: 'Yes, you can use a compatible Android IPTV player on supported Android phones, tablets, Android TV devices and boxes. Check the application and device compatibility before installing.',
  },
  {
    q: 'How do I install Sky Glass IPTV on Samsung TV?',
    a: "Open the Samsung Apps section, search for a supported IPTV player and install it if available. Then follow the application's playlist or account setup instructions.",
  },
  {
    q: 'How do I install Sky Glass IPTV on an LG TV?',
    a: 'Open the LG Content Store or Apps section and look for a compatible webOS IPTV player. Install an available option and add your account or playlist details.',
  },
  {
    q: 'Why are my Sky Glass IPTV username and password not working?',
    a: 'The details may contain a typing error, or you may have selected the wrong login method. Check your username, password, server address and account status.',
  },
  {
    q: 'Can I use Sky Glass IPTV on Windows?',
    a: 'You can use compatible Windows software such as VLC Media Player, Kodi or IPTVnator if it supports your playlist format. Add the account information supplied for your subscription.',
  },
  {
    q: 'Which IPTV player is best for Sky Glass IPTV?',
    a: 'There is no single best player for every device. TiviMate and IPTV Smarters Pro are options for compatible Android and Fire TV devices, while Smart TV, iOS and desktop users should choose a player designed for their platform.',
  },
  {
    q: 'Does downloading the Sky Glass IPTV app activate my subscription?',
    a: 'No. Downloading or installing a player does not activate an IPTV subscription. You need an active trial or subscription and the correct account details.',
  },
  {
    q: 'Can I use one IPTV player on different devices?',
    a: 'Some IPTV players have versions for multiple platforms, but their features and account support can differ. Check the application requirements for each device before installing it.',
  },
];

export const supportChecklist: string[] = [
  'Your device brand and model',
  'The IPTV player you are using',
  'The step where installation stops',
  'A screenshot of the error message, with your password and private account details hidden',
];
