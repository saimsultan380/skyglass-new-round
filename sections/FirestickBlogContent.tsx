'use client';

import { useState } from 'react';
import Link from 'next/link';
import Accordion, { AccordionItem } from '@/components/Accordion';
import BlogArticleLayout from '@/components/BlogArticleLayout';
import Button from '@/components/Button';
import RealisticIcon from '@/components/RealisticIcon';
import {
  blogPosts,
  firestickDeviceTable,
  firestickFaqs,
  firestickOverviewTable,
  firestickProblemsTable,
  firestickQuickSteps,
  firestickSafetyChecks,
  firestickToc,
} from '@/lib/blogData';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';

const post = blogPosts[2];

const leadParagraphs = [
  'Looking for the Sky Glass IPTV Downloader code for Fire Stick? You can use 9557305 to access the Sky Glass app download through the Downloader application on a compatible Amazon Fire TV device.',
  'The Downloader code makes the installation process easier because you do not have to type a long download address using your Fire Stick remote. Simply open Downloader, enter 9557305, and follow the on-screen instructions to download and install the app.',
  'Whether you want to know how to use the Sky Glass IPTV code on Firestick, download the Sky Glass app, or complete the installation, this guide takes you through each step.',
  'You will also learn how to resolve common Downloader errors, check device compatibility and enter your IPTV subscription details after installation.',
];

function CopyCodeCard({
  heading,
  caption,
}: {
  heading: string;
  caption: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('9557305');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="rounded-3xl sky-frame-border-raised bg-bg-raised p-5 sm:p-6 shadow-glow space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent-text font-medium mb-1">
            {heading}
          </div>
          <div className="font-mono text-3xl sm:text-4xl font-semibold tracking-[0.14em] tabular-nums sky-gradient-text">
            9557305
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full sky-gradient-bg px-5 py-2 text-xs font-medium text-white shadow-soft transition-transform hover:-translate-y-0.5"
        >
          <span>{copied ? 'Copied 9557305' : 'Copy code'}</span>
        </button>
      </div>
      <p className="text-xs sm:text-sm text-text-secondary">{caption}</p>
    </div>
  );
}

export default function FirestickBlogContent() {
  return (
    <BlogArticleLayout
      post={post}
      toc={firestickToc}
      leadParagraphs={leadParagraphs}
      trialWhatsappMessage={WA_MESSAGES.firestickBlogSupport}
    >
      {/* 01. WHAT IS THE DOWNLOADER CODE? */}
      <section id="what-is-code" data-reveal className="scroll-mt-28 space-y-5">
        <div className="flex items-center gap-3">
          <RealisticIcon name="firestick" tone="amber-rose" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            What Is the Sky Glass IPTV Downloader Code?
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-primary leading-relaxed">
          The Sky Glass IPTV Downloader code is a short numerical code that directs the Downloader application to the relevant app download destination.
        </p>
        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          Instead of entering a lengthy URL, you can use the code to access the installation file more conveniently.
        </p>

        <CopyCodeCard
          heading="Sky Glass IPTV Downloader Code"
          caption="Use this code in the Downloader app on a compatible Fire Stick or Fire TV device."
        />

        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          Here is what you need to understand before starting:
        </p>

        {/* Desktop Table */}
        <div className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="sky-gradient-soft border-b border-border">
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  Detail
                </th>
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  Purpose
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {firestickOverviewTable.map((row) => (
                <tr key={row.detail} className="hover:bg-bg-raised/70 transition-colors">
                  <td className="py-4 px-6 font-display font-medium text-text-primary whitespace-nowrap">
                    {row.detail}
                  </td>
                  <td className="py-4 px-6 text-[15px] text-text-secondary">
                    {row.purpose}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden space-y-3">
          {firestickOverviewTable.map((row) => (
            <div
              key={row.detail}
              className="rounded-2xl border border-border bg-bg-base p-4 shadow-soft space-y-1"
            >
              <div className="font-display text-base font-medium text-text-primary">
                {row.detail}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{row.purpose}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl sky-gradient-soft border border-border p-4 sm:p-5 flex items-start gap-3.5">
          <RealisticIcon name="shield-bolt" tone="amber-rose" size="sm" />
          <p className="text-sm sm:text-[15px] text-text-primary leading-relaxed">
            <strong className="font-display font-medium">Important:</strong> Code 9557305 is for accessing the app download. It is not your IPTV username, password or subscription activation code. You will need the appropriate account details separately.
          </p>
        </div>
      </section>

      {/* 02. HOW TO USE CODE 9557305 ON FIRE STICK */}
      <section id="how-to-use-code" data-reveal className="scroll-mt-28 space-y-6 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="rocket" tone="rose-orchid" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            How to Use Sky Glass IPTV Downloader Code 9557305 on Fire Stick
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          Installing the Sky Glass app on a compatible Fire Stick involves a few straightforward steps. First, install Downloader, then enter the code and follow the installation instructions.
        </p>

        <div className="space-y-4">
          {/* Step 1 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                01
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 1: Open the Amazon Fire Stick Home Screen
              </h3>
            </div>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              Switch on your Fire Stick and connect it to a working internet connection.
            </p>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              Make sure your device has enough available storage for the application. You should also keep your Fire Stick remote nearby so you can follow the installation steps.
            </p>
          </div>

          {/* Step 2 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                02
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 2: Download the Downloader App
              </h3>
            </div>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              You need the Downloader application to enter the Sky Glass IPTV download code.
            </p>
            <p className="text-sm font-medium text-text-primary">Follow these instructions:</p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Go to the Fire Stick home screen.',
                'Select the Search option.',
                'Type Downloader in the search bar.',
                'Find Downloader by AFTVnews.',
                'Open its application page.',
                'Select Get or Download.',
                'Wait for the app to install.',
                'Select Open to launch Downloader.',
              ].map((s, idx) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-bg-raised border border-border font-mono text-[11px] font-medium text-text-primary">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed pt-1">
              Check the developer before installing to make sure you have selected the correct application.
            </p>
          </div>

          {/* Step 3 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                03
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 3: Enable the Required Installation Permission
              </h3>
            </div>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              On compatible Fire OS devices, you may need to allow Downloader to install applications from outside the Amazon Appstore.
            </p>
            <p className="text-sm font-medium text-text-primary">Follow these steps:</p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Open Settings on your Fire Stick.',
                'Select My Fire TV.',
                'Open Developer Options.',
                'Choose Install Unknown Apps.',
                'Find Downloader in the application list.',
                'Switch the permission to On.',
              ].map((s, idx) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-bg-raised border border-border font-mono text-[11px] font-medium text-text-primary">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
            <p className="text-sm text-text-secondary leading-relaxed">
              If Developer Options is not visible, some compatible Fire OS versions allow you to reveal it by opening Settings, selecting My Fire TV, choosing About and pressing the Select button on your device name seven times.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              Return to the previous menu and check whether Developer Options is now available.
            </p>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              The settings can vary by Fire TV model and operating system. Some newer Fire TV devices do not support traditional APK sideloading, so check compatibility before continuing.
            </p>
          </div>

          {/* Step 4 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-3.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                04
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 4: Enter the Sky Glass IPTV Code 9557305
              </h3>
            </div>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              This is the main step in the installation process.
            </p>
            <p className="text-sm font-medium text-text-primary">
              Once Downloader is ready, follow these instructions:
            </p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Open the Downloader app.',
                'Allow the permissions it needs to operate.',
                'Locate the URL or short-code entry field.',
                'Enter 9557305 using your Fire Stick remote.',
                'Double-check the numbers.',
                'Select Go.',
                'Wait for Downloader to open the download destination.',
              ].map((s, idx) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-bg-raised border border-border font-mono text-[11px] font-medium text-text-primary">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>

            <CopyCodeCard
              heading="Sky Glass App Download Code"
              caption="Enter this code in Downloader"
            />

            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              If the code opens an unexpected page or file, stop the installation and confirm the destination with support. Do not install an unrelated application.
            </p>
          </div>

          {/* Step 5 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                05
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 5: Download and Install the Sky Glass App
              </h3>
            </div>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              After entering the Sky Glass Downloader code, follow the prompts displayed on your screen.
            </p>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'Wait for the download page or installation file to load.',
                'Select the supplied download option.',
                'Allow the file to finish downloading.',
                'Review the installation prompt.',
                'Select Install if the application and source are correct.',
                'Wait for the installation to finish.',
                'Select Done or Open, depending on the options displayed.',
              ].map((s, idx) => (
                <li key={s} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-bg-raised border border-border font-mono text-[11px] font-medium text-text-primary">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
            <p className="text-sm text-text-secondary leading-relaxed">
              The exact prompts may vary depending on your Fire Stick model and software version.
            </p>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              If the installation fails, check your device compatibility, available storage and installation permissions before trying again.
            </p>
          </div>

          {/* Step 6 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                06
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 6: Open Sky Glass IPTV on Fire Stick
              </h3>
            </div>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              Once installation is complete, return to the Fire Stick home screen.
            </p>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              Open Your Apps &amp; Channels or the installed applications section. Find the Sky Glass app and select it.
            </p>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              If you want quicker access, use the available app options to move it closer to the beginning of your applications list.
            </p>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              Allow the app to load before proceeding with account setup.
            </p>
          </div>

          {/* Step 7 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                07
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 7: Add Your IPTV Subscription Details
              </h3>
            </div>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              After opening the application, follow the activation instructions provided with your subscription.
            </p>
            <p className="text-sm font-medium text-text-primary">
              Depending on the app&apos;s supported login method, you may need:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                'IPTV username and password.',
                'Server or portal address.',
                'M3U playlist URL.',
                'Other account information supplied by your provider.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                  <RealisticIcon name="check" tone="amber-rose" size="xs" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-text-secondary leading-relaxed">
              Enter the details in the correct fields and check them carefully before submitting.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              If the app provides an Add Playlist option, select it and follow the instructions to enter your supplied playlist information. Save the details and allow the playlist to load.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              Once the setup is complete, test the available sections to check that your account is working.
            </p>
            <p className="text-sm font-medium text-text-primary">
              Remember that 9557305 downloads the app. It does not activate your IPTV subscription.
            </p>
          </div>
        </div>
      </section>

      {/* 03. WITHOUT TYPING A LONG URL */}
      <section id="without-long-url" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
          How to Download Sky Glass IPTV on Fire Stick Without Typing a Long URL
        </h2>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          One advantage of using a Downloader code is that you do not have to enter a lengthy web address with your remote.
        </p>
        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          The process is simple:
        </p>

        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {firestickQuickSteps.map((step, i) => (
            <li
              key={step}
              className="flex items-start gap-3 rounded-2xl border border-border bg-bg-raised p-4 shadow-soft"
            >
              <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full sky-gradient-bg font-mono text-[11px] font-medium text-white">
                {i + 1}
              </span>
              <span className="text-sm sm:text-[15px] text-text-secondary">{step}</span>
            </li>
          ))}
        </ol>

        <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
          This method makes the Sky Glass app download process more convenient on compatible Fire Stick devices.
        </p>
      </section>

      {/* 04. DOWNLOADER CODE NOT WORKING? TRY THESE FIXES */}
      <section id="code-not-working" data-reveal className="scroll-mt-28 space-y-6 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="wrench" tone="orchid-cobalt" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Sky Glass IPTV Downloader Code Not Working? Try These Fixes
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          Sometimes the Downloader application may not open the download destination or the installation may stop before completion.
        </p>
        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          Use the following troubleshooting tips to identify the problem.
        </p>

        {/* Desktop Table */}
        <div className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="sky-gradient-soft border-b border-border">
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  Common problem
                </th>
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  Recommended solution
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {firestickProblemsTable.map((row) => (
                <tr key={row.problem} className="hover:bg-bg-raised/70 transition-colors">
                  <td className="py-3.5 px-6 font-display font-medium text-text-primary">
                    {row.problem}
                  </td>
                  <td className="py-3.5 px-6 text-sm sm:text-[15px] text-text-secondary">
                    {row.solution}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden space-y-3">
          {firestickProblemsTable.map((row) => (
            <div
              key={row.problem}
              className="rounded-2xl border border-border bg-bg-base p-4 shadow-soft space-y-1"
            >
              <div className="font-display text-base font-medium text-text-primary">
                {row.problem}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{row.solution}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              1. Check the Downloader Code
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              If the Sky Glass IPTV code does not work, first check that you entered all seven digits correctly.
            </p>
            <div className="inline-flex rounded-full bg-bg-base border border-border px-3.5 py-1 font-mono text-sm font-medium text-accent-text">
              The correct code is: 9557305
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Avoid adding spaces or changing the number. If the destination still does not open, close Downloader and try again. If the problem continues, contact support to confirm that the download destination is available.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              2. Check Your Internet Connection
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Downloader needs internet access to open the installation destination.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              Open another application on your Fire Stick to check whether your connection is working. If other services are also having problems, restart your router and reconnect your device.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              3. Check Installation Permissions
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              If the download completes but the installation does not start, check whether Downloader has the required permission.
            </p>
            <div className="rounded-xl bg-bg-base border border-border px-3 py-2 font-mono text-xs text-text-primary">
              Settings &gt; My Fire TV &gt; Developer Options &gt; Install Unknown Apps
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Check whether Downloader has permission to install applications. If these settings are unavailable, your Fire TV model or operating system may not support the installation method.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              4. Restart Your Fire Stick
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Temporary software problems can sometimes interrupt downloads and installations.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              Restart your Fire Stick using the restart option in its settings, where available. Once the device starts again, open Downloader and enter 9557305.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              5. Check Available Storage
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Insufficient storage can prevent an application from downloading or installing.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              Remove applications you no longer use, clear unnecessary app data where appropriate, and check whether enough storage is available before trying again.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              6. Confirm Fire Stick Compatibility
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Not all Fire TV devices support the same applications or installation methods.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              Some newer models do not support traditional Android APK sideloading. Check your Fire Stick model and operating system before attempting another installation. If you are unsure, contact support and provide your device model.
            </p>
          </div>
        </div>
      </section>

      {/* 05. COMPATIBLE DEVICES */}
      <section id="compatible-devices" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="devices" tone="sky-spectrum" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Which Devices Can Use the Sky Glass IPTV Downloader Code?
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          The Downloader code is intended for compatible Fire Stick and Fire TV devices that support the required download and installation method.
        </p>

        {/* Desktop Table */}
        <div className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="sky-gradient-soft border-b border-border">
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  Device
                </th>
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  Installation guidance
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {firestickDeviceTable.map((row) => (
                <tr key={row.device} className="hover:bg-bg-raised/70 transition-colors">
                  <td className="py-3.5 px-6 font-display font-medium text-text-primary whitespace-nowrap">
                    {row.device}
                  </td>
                  <td className="py-3.5 px-6 text-sm sm:text-[15px] text-text-secondary">
                    {row.guidance}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden space-y-3">
          {firestickDeviceTable.map((row) => (
            <div
              key={row.device}
              className="rounded-2xl border border-border bg-bg-base p-4 shadow-soft space-y-1"
            >
              <div className="font-display text-base font-medium text-text-primary">
                {row.device}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{row.guidance}</p>
            </div>
          ))}
        </div>

        <p className="text-sm text-text-secondary leading-relaxed">
          Do not assume that the Fire Stick Downloader code works as an installation method on every Android, Apple or Smart TV device. Each platform has different application requirements.
        </p>
      </section>

      {/* 06. IS THE CODE SAFE TO USE? */}
      <section id="is-code-safe" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="shield-bolt" tone="emerald" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Is the Sky Glass IPTV Downloader Code Safe to Use?
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          The Downloader code is a shortcut to an online download destination. Its safety depends on the destination and the application being installed.
        </p>
        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          Follow these precautions:
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {firestickSafetyChecks.map((check) => (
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
          If the download destination looks different from the expected Sky Glass installation page, stop and contact support before proceeding.
        </p>
      </section>

      {/* 07. FAQ & CTA */}
      <section id="faq" data-reveal className="scroll-mt-28 space-y-8 pt-4 border-t border-border">
        <div className="space-y-2">
          <div className="eyebrow-mono">FIRE STICK DOWNLOADER FAQ</div>
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Frequently Asked Questions About Sky Glass IPTV Downloader Code
          </h2>
        </div>

        <Accordion>
          {firestickFaqs.map((faq, idx) => (
            <AccordionItem key={faq.q} title={faq.q} defaultOpen={idx === 0}>
              <p>{faq.a}</p>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="rounded-[32px] sky-frame-border-raised bg-bg-raised p-6 sm:p-8 lg:p-10 shadow-glow space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Install Sky Glass IPTV on Your Fire Stick Today
          </h2>
          <p className="text-[15px] sm:text-base text-text-primary leading-relaxed">
            You can use Sky Glass IPTV Downloader code 9557305 to access the app download on a compatible Fire Stick. Install Downloader, enter the code, follow the installation prompts and add your subscription details to complete the setup.
          </p>
          <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
            If you experience a problem with the download, installation or account activation, contact our support team for assistance. Provide your Fire Stick model and describe the step where you encountered the issue so the team can guide you more effectively.
          </p>
          <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
            Explore our{' '}
            <Link
              href="/sky-glass-iptv-subscription/"
              className="font-medium text-accent-text hover:underline"
            >
              Sky Glass IPTV subscription plans
            </Link>{' '}
            for package information, or visit our{' '}
            <Link href="/contact/" className="font-medium text-accent-text hover:underline">
              contact page
            </Link>{' '}
            if you need help with your installation.
          </p>
          <p className="text-sm font-medium text-text-primary">
            Ready to install the app? Use code 9557305 in Downloader and follow the instructions above.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
            <Button
              variant="primary"
              href={getWhatsAppUrl(WA_MESSAGES.firestickBlogSupport)}
              external
            >
              Get Fire Stick Setup Help on WhatsApp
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
