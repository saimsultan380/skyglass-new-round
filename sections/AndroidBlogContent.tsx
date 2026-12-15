'use client';

import Link from 'next/link';
import Accordion, { AccordionItem } from '@/components/Accordion';
import BlogArticleLayout from '@/components/BlogArticleLayout';
import Button from '@/components/Button';
import RealisticIcon from '@/components/RealisticIcon';
import {
  androidApkSafetyChecks,
  androidDevicesTable,
  androidFaqs,
  androidMobileTips,
  androidPhoneVsTvTable,
  androidProblemsTable,
  androidToc,
  blogPosts,
} from '@/lib/blogData';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';

const post = blogPosts[3];

const leadParagraphs = [
  'Looking for the Sky Glass app for Android? You can set up your Sky Glass IPTV service on a compatible Android phone, tablet, Android TV box or Smart TV by following the correct installation instructions for your device.',
  'The installation process depends on the type of Android device you use. Android phones and tablets generally use a mobile-compatible application, while Android TV devices need a version that supports television screens and remote controls.',
  'In this guide, you will learn how to download the Sky Glass app for Android, check device compatibility, install the application, enter your IPTV details and resolve common setup problems.',
  'Whether you are searching for the Sky app for Android, Sky Glass TV app for Android or a simple Sky Glass IPTV installation guide, follow the steps below to get started.',
];

export default function AndroidBlogContent() {
  return (
    <BlogArticleLayout
      post={post}
      toc={androidToc}
      leadParagraphs={leadParagraphs}
      trialWhatsappMessage={WA_MESSAGES.androidBlogSupport}
    >
      {/* 01. WHAT IS THE SKY GLASS APP FOR ANDROID? */}
      <section id="what-is-android-app" data-reveal className="scroll-mt-28 space-y-5">
        <div className="flex items-center gap-3">
          <RealisticIcon name="android" tone="emerald" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            What Is the Sky Glass App for Android?
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-primary leading-relaxed">
          The Sky Glass app for Android is the application used to access your Sky Glass IPTV service on compatible Android devices.
        </p>
        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          It provides the interface for connecting your subscription and accessing the content available through your package. Depending on the application version and service configuration, you may have options for live TV, movies, series and other supported sections.
        </p>
        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          You can use a compatible Android device to access the service, but the application must support your device&apos;s operating system and screen type.
        </p>
        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          Here are some common Android devices to consider:
        </p>

        {/* Desktop Table */}
        <div className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="sky-gradient-soft border-b border-border">
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  Android device
                </th>
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  Installation consideration
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {androidDevicesTable.map((row) => (
                <tr key={row.device} className="hover:bg-bg-raised/70 transition-colors">
                  <td className="py-3.5 px-6 font-display font-medium text-text-primary whitespace-nowrap">
                    {row.device}
                  </td>
                  <td className="py-3.5 px-6 text-sm sm:text-[15px] text-text-secondary">
                    {row.consideration}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden space-y-3">
          {androidDevicesTable.map((row) => (
            <div
              key={row.device}
              className="rounded-2xl border border-border bg-bg-base p-4 shadow-soft space-y-1"
            >
              <div className="font-display text-base font-medium text-text-primary">
                {row.device}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{row.consideration}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl sky-gradient-soft border border-border p-4 sm:p-5 flex items-start gap-3.5">
          <RealisticIcon name="shield-bolt" tone="amber-rose" size="sm" />
          <p className="text-sm sm:text-[15px] text-text-primary leading-relaxed">
            <strong className="font-display font-medium">Important:</strong> The Sky Glass IPTV service discussed here is independent. It is not an official Sky UK application or an official Sky Glass product.
          </p>
        </div>
      </section>

      {/* 02. HOW TO DOWNLOAD SKY GLASS APP FOR ANDROID */}
      <section id="how-to-download-android" data-reveal className="scroll-mt-28 space-y-6 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="rocket" tone="amber-rose" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            How to Download Sky Glass App for Android
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          Before downloading the Sky Glass app, identify your Android device and check which installation method your provider supports.
        </p>
        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          There are two common routes:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-3xl border border-border bg-bg-raised p-5 shadow-soft space-y-2">
            <div className="font-display text-base font-medium text-text-primary">
              Google Play Store:
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Use this option if the compatible application is available through Google Play.
            </p>
          </div>
          <div className="rounded-3xl border border-border bg-bg-raised p-5 shadow-soft space-y-2">
            <div className="font-display text-base font-medium text-text-primary">
              Provider-supplied download:
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              If your provider supplies an Android installation file, follow its verified download instructions and check that the file supports your device.
            </p>
          </div>
        </div>

        <p className="text-sm text-text-secondary leading-relaxed">
          Do not download an APK from an unfamiliar website simply because it uses the Sky Glass name.
        </p>

        <div className="space-y-4">
          {/* Step 1 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                01
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 1: Check Your Android Device
              </h3>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Start by checking your device model and Android version. Follow these general instructions:
            </p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Open Settings on your Android device.',
                'Scroll down to About Phone or About Device.',
                'Find the Android version.',
                'Note your device model.',
                'Check whether system updates are available.',
              ].map((s, idx) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-bg-raised border border-border font-mono text-[11px] font-medium text-text-primary">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              The menu names may differ between Samsung, Xiaomi, Google Pixel and other Android manufacturers. Knowing your Android version helps you identify whether the application is compatible with your device.
            </p>
          </div>

          {/* Step 2 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                02
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 2: Find the Correct Sky Glass App Download
              </h3>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Once you have checked your device, request the correct Sky Glass Android download instructions from your provider. If the application is available through Google Play:
            </p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Open the Google Play Store.',
                'Search for the exact application name supplied by your provider.',
                'Check the developer and app details.',
                'Review the compatibility information.',
                'Select Install if you have confirmed it is the correct application.',
                'Wait for the installation to finish.',
              ].map((s, idx) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-bg-raised border border-border font-mono text-[11px] font-medium text-text-primary">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              If the app is not available through Google Play, ask your provider for its verified Android download source. Check the application name, version and compatibility before proceeding.
            </p>
          </div>

          {/* Step 3 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                03
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 3: Download the Sky Glass IPTV APK (If Supplied)
              </h3>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Some providers distribute Android applications through an APK installation file. An APK is an Android application package. It allows compatible Android devices to install an application outside the Google Play Store.
            </p>
            <p className="text-sm font-medium text-text-primary">
              If your provider supplies a verified Sky Glass IPTV APK, follow its instructions:
            </p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Open the download page supplied by your provider.',
                'Check that the page is the correct download destination.',
                'Select the Android application download.',
                'Wait for the file to download completely.',
                "Open your device's Downloads folder.",
                'Select the downloaded APK file.',
                'Review the installation prompt.',
                'Select Install if the file is verified and compatible.',
              ].map((s, idx) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-bg-raised border border-border font-mono text-[11px] font-medium text-text-primary">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              The exact process can vary depending on your Android version and manufacturer.
            </p>
            <div className="rounded-2xl sky-gradient-soft border border-border p-4 text-sm text-text-primary leading-relaxed">
              <strong className="font-display font-medium mr-1.5">Safety tip:</strong>
              Google recommends using trusted app sources. Google Play Protect can scan applications and warn you about potentially harmful software. Do not ignore security warnings for files from unknown sources.
            </div>
          </div>

          {/* Step 4 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                04
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 4: Allow Installation from the Selected Source
              </h3>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              If you are installing a provider-supplied APK, Android may ask you to allow installation from the browser or file manager you used to download it. On supported Android versions, follow these general steps:
            </p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Open Settings.',
                'Select Apps or Security, depending on your device.',
                'Find Special App Access if available.',
                'Select Install Unknown Apps.',
                'Choose the browser or file manager used for the download.',
                'Enable Allow from this source only if you trust the download source and have verified the file.',
              ].map((s, idx) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-bg-raised border border-border font-mono text-[11px] font-medium text-text-primary">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              You do not need to enable this permission for every application. Only grant it to the source you are using for the verified installation. After installing the app, you can switch the permission off again.
            </p>
          </div>

          {/* Step 5 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                05
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 5: Install and Open the Sky Glass App
              </h3>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Once the APK has downloaded and the required permission is enabled:
            </p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Return to your Downloads folder.',
                'Select the Sky Glass installation file.',
                'Choose Install.',
                'Wait for Android to complete the installation.',
                'Select Open.',
                "Allow only the permissions required for the app's operation.",
              ].map((s, idx) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-bg-raised border border-border font-mono text-[11px] font-medium text-text-primary">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              If you installed the app through Google Play, simply select Open from its store listing or find it in your applications. You should now be able to access the application&apos;s setup screen.
            </p>
          </div>
        </div>
      </section>

      {/* 03. HOW TO SET UP SKY GLASS IPTV ON ANDROID */}
      <section id="setup-on-android" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="key" tone="orchid-cobalt" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            How to Set Up Sky Glass IPTV on Android
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          Downloading the app is only the first part of the process. You also need to connect it to your IPTV subscription. The available login method depends on the app version and your provider&apos;s account configuration.
        </p>

        <div className="rounded-2xl border border-border bg-bg-raised p-4 sm:p-5 space-y-2">
          <div className="text-sm font-medium text-text-primary">You may receive one of the following:</div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[
              'Username and password.',
              'Server or portal address.',
              'M3U playlist URL.',
              'Other activation details supplied with your account.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                <RealisticIcon name="check" tone="emerald" size="xs" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              Step 1: Launch the Installed Application
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Find the Sky Glass app in your Android applications and open it. Allow the application to finish loading. Look for an option such as Add Playlist, Login, Add Account or another setup option displayed by your version.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              Step 2: Select the Supported Login Method
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Choose the login option that matches the details supplied by your provider (username/password, M3U playlist, or server address). Do not mix different login formats. Enter each detail in its corresponding field.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              Step 3: Enter Your Subscription Information
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Carefully check username spelling, password capitalisation, server address, playlist URL, and any additional activation information requested. Avoid adding spaces at the beginning or end of a field.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              Step 4: Save and Load Your Account
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Select Save, Login or Connect and allow the application to process your information and load the available sections. If your login is rejected, confirm that your subscription is active and that you selected the right login method.
            </p>
          </div>
        </div>
      </section>

      {/* 04. ANDROID TV INSTALLATION */}
      <section id="android-tv-install" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="smart-tv" tone="sky-spectrum" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            How to Install Sky Glass TV App for Android TV
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          The Sky Glass TV app for Android requires a slightly different approach from a standard Android phone installation. Android TV devices use television-focused interfaces. Applications should support remote navigation, larger displays and the device&apos;s operating system.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              title: 'Step 1: Open Google Play on Android TV',
              body: 'Switch on your Android TV and connect it to the internet. Open the home screen, find Google Play Store or Apps, select Search, and search for the exact application name supplied by your provider.',
            },
            {
              title: 'Step 2: Install the Compatible Application',
              body: 'Open its listing, verify the developer and compatibility details, select Install, wait for completion, and select Open. Choose an application designed for Android TV rather than a mobile version.',
            },
            {
              title: 'Step 3: Set Up Your IPTV Account',
              body: 'Open the installed player, select the relevant account or playlist option, enter the details supplied by your provider, save, and use the TV remote to navigate and test the sections.',
            },
            {
              title: "Step 4: Check Your TV's Compatibility",
              body: 'If the app does not appear in the Play Store, check your TV model and OS. An Android TV box or compatible streaming device may offer a different route. Never assume every Smart TV supports the same APKs.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-border bg-bg-raised p-5 shadow-soft space-y-2"
            >
              <h3 className="font-display text-lg font-medium text-text-primary">
                {item.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 05. MOBILE TIPS */}
      <section id="mobile-tips" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
          How to Use Sky Glass App on an Android Phone or Tablet
        </h2>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          Once the application is installed and your account is connected, you can use the compatible mobile interface. Here are a few practical tips:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {androidMobileTips.map((tip) => (
            <div
              key={tip.lead}
              className="flex items-start gap-2.5 rounded-2xl border border-border bg-bg-base p-4 shadow-soft"
            >
              <RealisticIcon name="check" tone="emerald" size="xs" />
              <p className="text-sm text-text-secondary leading-relaxed">
                <strong className="font-display font-medium text-text-primary mr-1">
                  {tip.lead}
                </strong>
                {tip.text}
              </p>
            </div>
          ))}
        </div>

        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
          The available features and viewing options depend on your application version, subscription and device compatibility.
        </p>
      </section>

      {/* 06. ANDROID PHONE VS ANDROID TV TABLE */}
      <section id="phone-vs-tv" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
          Can You Use the Same Sky Glass App on Android TV and Android Phones?
        </h2>

        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          Not always. Although both devices use Android-based software, mobile applications and television applications can have different layouts and compatibility requirements.
        </p>

        {/* Desktop Table */}
        <div className="hidden md:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="sky-gradient-soft border-b border-border">
                <th scope="col" className="py-4 px-5 eyebrow-mono font-medium text-text-primary">
                  Feature
                </th>
                <th scope="col" className="py-4 px-5 eyebrow-mono font-medium text-text-primary">
                  Android phone
                </th>
                <th scope="col" className="py-4 px-5 eyebrow-mono font-medium text-text-primary">
                  Android TV
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {androidPhoneVsTvTable.map((row) => (
                <tr key={row.feature} className="hover:bg-bg-raised/70 transition-colors">
                  <td className="py-3.5 px-5 font-display font-medium text-text-primary">
                    {row.feature}
                  </td>
                  <td className="py-3.5 px-5 text-sm text-text-secondary">
                    {row.phone}
                  </td>
                  <td className="py-3.5 px-5 text-sm text-text-secondary">
                    {row.tv}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-3">
          {androidPhoneVsTvTable.map((row) => (
            <div
              key={row.feature}
              className="rounded-2xl border border-border bg-bg-base p-4 shadow-soft space-y-1.5"
            >
              <div className="font-display text-base font-medium text-text-primary">
                {row.feature}
              </div>
              <div className="text-xs text-text-secondary">
                <strong className="text-text-primary">Android phone:</strong> {row.phone}
              </div>
              <div className="text-xs text-text-secondary">
                <strong className="text-text-primary">Android TV:</strong> {row.tv}
              </div>
            </div>
          ))}
        </div>

        <p className="text-sm text-text-secondary leading-relaxed">
          Before downloading, confirm that your provider supplies a version suitable for your device. A mobile APK should not automatically be treated as an Android TV application.
        </p>
      </section>

      {/* 07. ANDROID FIXES */}
      <section id="android-fixes" data-reveal className="scroll-mt-28 space-y-6 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="wrench" tone="orchid-cobalt" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Sky Glass App for Android Not Working? Try These Fixes
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          If the Sky Glass app does not install, open or connect to your account, work through the following checks.
        </p>

        {/* Desktop Table */}
        <div className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="sky-gradient-soft border-b border-border">
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  Problem
                </th>
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  What you should do
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {androidProblemsTable.map((row) => (
                <tr key={row.problem} className="hover:bg-bg-raised/70 transition-colors">
                  <td className="py-3.5 px-6 font-display font-medium text-text-primary">
                    {row.problem}
                  </td>
                  <td className="py-3.5 px-6 text-sm sm:text-[15px] text-text-secondary">
                    {row.action}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden space-y-3">
          {androidProblemsTable.map((row) => (
            <div
              key={row.problem}
              className="rounded-2xl border border-border bg-bg-base p-4 shadow-soft space-y-1"
            >
              <div className="font-display text-base font-medium text-text-primary">
                {row.problem}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{row.action}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              1. Sky Glass App Not Installing on Android
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              If Android displays an App Not Installed message, check that the download completed, confirm the APK came from your verified provider source, check free storage, remove older conflicting versions, and verify Android version compatibility.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              2. Sky Glass App Keeps Crashing
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              An application may close unexpectedly because of temporary software problems, insufficient device resources or an incompatible version. Try restarting your Android device and checking for a compatible update.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              3. Sky Glass IPTV Login Not Working
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Make sure your username is correct, your password has no typing errors, the server address matches, your subscription is active, and you selected the right login method.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              4. Sky Glass App Not Showing on Android TV
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              A mobile application may not appear in an Android TV app store because it is not designed for television devices. Check supported devices and ask your provider about a compatible TV option.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2 sm:col-span-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              5. Sky Glass IPTV Buffering on Android
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Restart your router, move closer to your Wi-Fi router, close background apps using data, restart your Android device, and test another stream. If only one stream buffers, report that stream to your provider rather than repeatedly reinstalling the app.
            </p>
          </div>
        </div>
      </section>

      {/* 08. APK SAFETY */}
      <section id="apk-safety" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="shield-bolt" tone="emerald" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Is It Safe to Download the Sky Glass App APK on Android?
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          Downloading an Android APK from outside Google Play requires extra care. Before installing, consider these points:
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {androidApkSafetyChecks.map((check) => (
            <li
              key={check}
              className="flex items-start gap-2.5 rounded-2xl border border-border bg-bg-raised px-4 py-3 text-sm text-text-secondary"
            >
              <RealisticIcon name="check" tone="emerald" size="xs" />
              <span>{check}</span>
            </li>
          ))}
        </ul>

        <p className="text-sm text-text-secondary leading-relaxed">
          Google Play Protect checks applications and can warn users about potentially harmful software. It may also block certain applications from being installed. If Android displays a security warning, stop and verify the download with your provider before proceeding.
        </p>
      </section>

      {/* 09. FAQ & CTA */}
      <section id="faq" data-reveal className="scroll-mt-28 space-y-8 pt-4 border-t border-border">
        <div className="space-y-2">
          <div className="eyebrow-mono">ANDROID IPTV FAQ</div>
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Frequently Asked Questions About Sky Glass App for Android
          </h2>
        </div>

        <Accordion>
          {androidFaqs.map((faq, idx) => (
            <AccordionItem key={faq.q} title={faq.q} defaultOpen={idx === 0}>
              <p>{faq.a}</p>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="rounded-[32px] sky-frame-border-raised bg-bg-raised p-6 sm:p-8 lg:p-10 shadow-glow space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Get Help Setting Up Sky Glass IPTV on Android
          </h2>
          <p className="text-[15px] sm:text-base text-text-primary leading-relaxed">
            Setting up the Sky Glass app on Android is easier when you use the correct application for your device. Whether you are installing it on a phone, tablet, Android TV or Android box, always check compatibility before downloading.
          </p>
          <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
            If you need help finding the correct download, installing the app or connecting your subscription, contact our support team. You can also explore our{' '}
            <Link
              href="/sky-glass-iptv-subscription/"
              className="font-medium text-accent-text hover:underline"
            >
              Sky Glass IPTV subscription plans
            </Link>{' '}
            to review the available packages or visit our{' '}
            <Link href="/contact/" className="font-medium text-accent-text hover:underline">
              contact page
            </Link>{' '}
            for installation assistance.
          </p>
          <p className="text-sm font-medium text-text-primary">
            Need help with your Android setup? Share your device model, Android version and the installation issue so our team can guide you through the appropriate steps.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
            <Button
              variant="primary"
              href={getWhatsAppUrl(WA_MESSAGES.androidBlogSupport)}
              external
            >
              Get Android Setup Help on WhatsApp
            </Button>
            <Button variant="secondary" href="/sky-glass-iptv-subscription/">
              View Subscription Plans
            </Button>
          </div>
        </div>
      </section>
    </BlogArticleLayout>
  );
}
