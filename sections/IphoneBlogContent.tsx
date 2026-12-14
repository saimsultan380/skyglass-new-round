'use client';

import Link from 'next/link';
import Accordion, { AccordionItem } from '@/components/Accordion';
import BlogArticleLayout from '@/components/BlogArticleLayout';
import Button from '@/components/Button';
import RealisticIcon from '@/components/RealisticIcon';
import {
  blogPosts,
  iphoneActivationSteps,
  iphoneAppStoreChecks,
  iphoneExperienceTips,
  iphoneFaqs,
  iphoneHelpTopics,
  iphoneM3uSteps,
  iphoneMobileDataChecks,
  iphoneProblemsTable,
  iphoneRequirementsRows,
  iphoneToc,
  iphoneWatchSections,
  iphoneXtreamSteps,
} from '@/lib/blogData';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';

const post = blogPosts[0];

const leadParagraphs = [
  'Want to watch Sky Glass IPTV on your iPhone? You can access an IPTV service on a compatible iPhone by installing a suitable IPTV player from the Apple App Store and adding the login details or playlist provided by your service provider.',
  'The process is straightforward once you know which application supports your subscription. In this guide, we explain how to install Sky Glass IPTV on iPhone, where to download a compatible player, how to enter your account details and what to do if you experience installation or streaming problems.',
  'Whether you are searching for how to download Sky Glass IPTV on iPhone, how to get Sky Glass IPTV on iPhone or how to watch Sky Glass IPTV while travelling, follow the steps below to get started.',
];

export default function IphoneBlogContent() {
  return (
    <BlogArticleLayout
      post={post}
      toc={iphoneToc}
      leadParagraphs={leadParagraphs}
      trialWhatsappMessage={WA_MESSAGES.iphoneBlogTrial}
    >
      {/* 01. CAN YOU INSTALL SKY GLASS IPTV ON AN IPHONE? */}
      <section id="can-you-install" data-reveal className="scroll-mt-28 space-y-5">
        <div className="flex items-center gap-3">
          <RealisticIcon name="apple" tone="rose-orchid" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Can You Install Sky Glass IPTV on an iPhone?
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-primary leading-relaxed">
          Yes. You can use a compatible IPTV player on an iPhone to access an IPTV subscription, provided the player supports the login format supplied by your provider.
        </p>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          However, there is an important difference between an IPTV service and an IPTV player:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              term: 'IPTV service:',
              desc: 'Provides the subscription access and account details.',
              icon: 'crown' as const,
              tone: 'amber-rose' as const,
            },
            {
              term: 'IPTV player:',
              desc: 'The application you install on your iPhone to load and play your authorised content.',
              icon: 'player' as const,
              tone: 'rose-orchid' as const,
            },
            {
              term: 'iPhone:',
              desc: "Runs the player through Apple's iOS operating system.",
              icon: 'apple' as const,
              tone: 'orchid-cobalt' as const,
            },
          ].map((card) => (
            <div
              key={card.term}
              className="rounded-3xl border border-border bg-bg-raised p-5 shadow-soft space-y-2.5"
            >
              <RealisticIcon name={card.icon} tone={card.tone} size="sm" />
              <div className="font-display text-base font-medium text-text-primary">
                {card.term}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          This means you do not necessarily need a separate application named Sky Glass IPTV. You need a compatible iOS player that supports your provider&apos;s connection method.
        </p>

        <div className="rounded-2xl sky-gradient-soft border border-border p-4 sm:p-5 flex items-start gap-3.5">
          <RealisticIcon name="shield-bolt" tone="amber-rose" size="sm" />
          <p className="text-sm sm:text-[15px] text-text-primary leading-relaxed">
            <strong className="font-display font-medium">Important:</strong> Do not install Android APK files on an iPhone. APK files are designed for Android, not iOS. Use an appropriate App Store application instead.
          </p>
        </div>
      </section>

      {/* 02. WHAT DO YOU NEED BEFORE INSTALLING? */}
      <section id="what-you-need" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="devices" tone="sky-spectrum" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            What Do You Need Before Installing Sky Glass IPTV on iPhone?
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          Before starting the installation, prepare a few things to make the process easier.
        </p>

        {/* Desktop Table */}
        <div className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="sky-gradient-soft border-b border-border">
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  Requirement
                </th>
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  Why You Need It
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {iphoneRequirementsRows.map((row) => (
                <tr key={row.requirement} className="hover:bg-bg-raised/70 transition-colors">
                  <td className="py-4 px-6 font-display font-medium text-text-primary whitespace-nowrap">
                    {row.requirement}
                  </td>
                  <td className="py-4 px-6 text-[15px] text-text-secondary">
                    {row.why}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden space-y-3">
          {iphoneRequirementsRows.map((row) => (
            <div
              key={row.requirement}
              className="rounded-2xl border border-border bg-bg-base p-4 shadow-soft space-y-1"
            >
              <div className="font-display text-base font-medium text-text-primary">
                {row.requirement}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{row.why}</p>
            </div>
          ))}
        </div>

        <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
          You should also check the application&apos;s App Store listing for its supported iPhone models, iOS requirements, privacy information and any in-app purchase or activation charges.
        </p>
      </section>

      {/* 03. HOW TO DOWNLOAD SKY GLASS IPTV ON IPHONE */}
      <section id="how-to-download" data-reveal className="scroll-mt-28 space-y-6 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="rocket" tone="amber-rose" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            How to Download Sky Glass IPTV on iPhone
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          The first step is to install a compatible IPTV player. You can find suitable applications through the Apple App Store.
        </p>
        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          Follow these instructions to download the player:
        </p>

        <div className="space-y-4">
          {/* Step 1 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                01
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 1: Open the Apple App Store
              </h3>
            </div>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              Unlock your iPhone and open the App Store application. Make sure you have an internet connection and are signed in with your Apple Account.
            </p>
          </div>

          {/* Step 2 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-3.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                02
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 2: Search for a Compatible IPTV Player
              </h3>
            </div>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              Tap the Search option and look for an IPTV player that supports the login format provided by your service.
            </p>
            <p className="text-sm font-medium text-text-primary">
              Before choosing an application, check:
            </p>
            <ul className="space-y-2">
              {iphoneAppStoreChecks.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-text-secondary">
                  <RealisticIcon name="check" tone="rose-orchid" size="xs" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-text-secondary leading-relaxed">
              Do not assume that every IPTV player supports every provider or login method.
            </p>
          </div>

          {/* Step 3 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                03
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 3: Download and Install the Application
              </h3>
            </div>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              Open the listing for the player you have selected. Tap Get if it is free or tap the displayed price if it is paid.
            </p>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              Complete any required Face ID, Touch ID or Apple Account authentication. Wait for the download to finish.
            </p>
          </div>

          {/* Step 4 */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 sm:p-6 shadow-soft space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full sky-gradient-bg px-3 py-0.5 font-mono text-[11px] font-medium text-white">
                04
              </span>
              <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                Step 4: Open the Installed IPTV Player
              </h3>
            </div>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              Once the installation is complete, find the application on your iPhone Home Screen or in the App Library.
            </p>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              Open it and follow the initial instructions. Depending on the player, you may need to accept its terms or choose an option to add a playlist or account.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-bg-raised border border-border p-4 sm:p-5 flex items-start gap-3.5">
          <RealisticIcon name="payment" tone="orchid-cobalt" size="sm" />
          <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
            <strong className="font-display font-medium text-text-primary">Note:</strong> The IPTV player may be free to download but can still charge for premium features or activation. Its price is separate from your IPTV subscription unless your provider clearly states otherwise.
          </p>
        </div>
      </section>

      {/* 04. HOW TO INSTALL USING YOUR LOGIN DETAILS */}
      <section id="login-methods" data-reveal className="scroll-mt-28 space-y-6 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="key" tone="amber-rose" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            How to Install Sky Glass IPTV on iPhone Using Your Login Details
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          After downloading a compatible IPTV player, the next step is to connect your subscription.
        </p>
        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          The exact menu names depend on the application, but most supported players use one of two common login methods.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Method 1 */}
          <div className="rounded-3xl sky-frame-border bg-bg-base p-6 shadow-soft space-y-4">
            <div className="space-y-1.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-accent-text font-medium">
                LOGIN OPTION 01
              </span>
              <h3 className="font-display text-xl font-medium text-text-primary">
                Method 1: Set Up IPTV Using Xtream Codes API
              </h3>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              If your provider supplies a server address, username and password, follow these general steps:
            </p>
            <ol className="space-y-2.5">
              {iphoneXtreamSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-bg-raised border border-border font-mono text-[11px] font-medium text-text-primary">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
            <p className="text-xs sm:text-[13px] text-text-secondary leading-relaxed pt-2 border-t border-border">
              Make sure you enter each detail exactly as supplied. The server address, username and password may be case-sensitive.
            </p>
          </div>

          {/* Method 2 */}
          <div className="rounded-3xl border border-border bg-bg-base p-6 shadow-soft space-y-4">
            <div className="space-y-1.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-accent-text font-medium">
                LOGIN OPTION 02
              </span>
              <h3 className="font-display text-xl font-medium text-text-primary">
                Method 2: Set Up IPTV Using an M3U Playlist
              </h3>
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Some IPTV services provide an M3U or M3U8 playlist instead of separate login fields.
            </p>
            <p className="text-sm font-medium text-text-primary">
              If your player supports this format:
            </p>
            <ol className="space-y-2.5">
              {iphoneM3uSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-bg-raised border border-border font-mono text-[11px] font-medium text-text-primary">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
            <p className="text-xs sm:text-[13px] text-text-secondary leading-relaxed pt-2 border-t border-border">
              Only enter playlist details into an application you trust. Your playlist URL may contain private account access information, so avoid sharing it publicly.
            </p>
          </div>
        </div>

        <div className="rounded-2xl sky-gradient-soft border border-border p-5 space-y-1.5">
          <h3 className="font-display text-base sm:text-lg font-medium text-text-primary">
            Which method should you use?
          </h3>
          <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
            Use the login method supplied by your provider. If you are unsure whether your account uses Xtream Codes or an M3U playlist, contact support before entering any details.
          </p>
        </div>
      </section>

      {/* 05. ACTIVATE YOUR SUBSCRIPTION */}
      <section id="activate-subscription" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="crown" tone="sky-spectrum" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            How to Get Sky Glass IPTV on iPhone and Activate Your Subscription
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          Downloading an IPTV player does not automatically activate an IPTV subscription. You must also have valid access details from a provider.
        </p>
        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          If you are using Sky Glass IPTV, follow this general process:
        </p>

        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {iphoneActivationSteps.map((step, idx) => (
            <li
              key={step}
              className="flex items-start gap-3 rounded-2xl border border-border bg-bg-raised p-4 shadow-soft"
            >
              <span className="inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full sky-gradient-bg font-mono text-xs font-medium text-white">
                {idx + 1}
              </span>
              <span className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                {step}
              </span>
            </li>
          ))}
        </ol>

        <div className="rounded-3xl sky-frame-border-raised bg-bg-raised p-6 shadow-glow flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <p className="text-sm sm:text-[15px] text-text-primary leading-relaxed">
            If you are a new user, you can ask about the 24-hour Sky Glass IPTV free trial before choosing a paid package, subject to the provider&apos;s trial terms and availability.
          </p>
          <Button
            variant="primary"
            href={getWhatsAppUrl(WA_MESSAGES.iphoneBlogTrial)}
            external
            className="flex-shrink-0 whitespace-nowrap"
          >
            Request Your 24-Hour Free Trial
          </Button>
        </div>
      </section>

      {/* 06. HOW TO WATCH & WITHOUT WI-FI */}
      <section id="how-to-watch" data-reveal className="scroll-mt-28 space-y-6 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="play-live" tone="rose-orchid" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            How to Watch Sky Glass IPTV on iPhone
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          Once your account has connected successfully, you can use the IPTV player to browse and play the content available through your subscription.
        </p>
        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          The layout and features depend on the player and the content supplied by your provider.
        </p>
        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          You may find sections such as:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {iphoneWatchSections.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-2xl border border-border bg-bg-base px-4 py-3 shadow-soft"
            >
              <RealisticIcon name="check" tone="sky-spectrum" size="xs" />
              <span className="text-sm sm:text-[15px] text-text-primary">{item}</span>
            </div>
          ))}
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          Open the relevant category, select an available programme or stream and use the player controls to start playback.
        </p>
        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          For a better viewing experience, connect to a reliable Wi-Fi network when possible. Streaming over mobile data can use a substantial amount of your data allowance, particularly when watching for longer periods.
        </p>

        {/* Sub-block: Without Wi-Fi */}
        <div className="rounded-3xl border border-border bg-bg-raised p-6 sm:p-7 space-y-4 shadow-soft">
          <h3 className="font-display text-xl sm:text-2xl font-medium text-text-primary">
            Can You Watch Sky Glass IPTV on iPhone Without Wi-Fi?
          </h3>
          <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
            Yes, you may be able to watch IPTV over mobile data if your iPhone has an active data connection and your player and subscription support streaming over that connection.
          </p>
          <p className="text-sm font-medium text-text-primary">
            However, consider the following before using mobile data:
          </p>
          <ul className="space-y-2.5">
            {iphoneMobileDataChecks.map((check) => (
              <li key={check} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-text-secondary">
                <RealisticIcon name="check" tone="emerald" size="xs" />
                <span>{check}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed pt-2 border-t border-border">
            Your actual streaming quality depends on your network, device, player and the source of the stream.
          </p>
        </div>
      </section>

      {/* 07. HOW TO FIX SKY GLASS IPTV NOT WORKING ON IPHONE */}
      <section id="fix-not-working" data-reveal className="scroll-mt-28 space-y-6 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="wrench" tone="orchid-cobalt" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            How to Fix Sky Glass IPTV Not Working on iPhone
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          Sometimes the application may not load, your login may fail or a stream may stop playing. These problems can have different causes, so check the following solutions before contacting support.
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
                  What to Try
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {iphoneProblemsTable.map((row) => (
                <tr key={row.problem} className="hover:bg-bg-raised/70 transition-colors">
                  <td className="py-3.5 px-6 font-display font-medium text-text-primary">
                    {row.problem}
                  </td>
                  <td className="py-3.5 px-6 text-sm sm:text-[15px] text-text-secondary">
                    {row.tryThis}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden space-y-3">
          {iphoneProblemsTable.map((row) => (
            <div
              key={row.problem}
              className="rounded-2xl border border-border bg-bg-base p-4 shadow-soft space-y-1"
            >
              <div className="font-display text-base font-medium text-text-primary">
                {row.problem}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{row.tryThis}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              Check Your Internet Connection
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              A weak or unstable connection can interrupt playback. Open another website or application to see whether your internet is working normally.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              If you are using mobile data, check your signal strength and data allowance.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              Restart Your iPhone and IPTV Player
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Close the IPTV application completely, then open it again. If the problem continues, restart your iPhone and try once more.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              Verify Your IPTV Login Details
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              A small typing error can prevent your account from connecting. Check the server URL, username and password against the information supplied by your provider.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              Avoid adding spaces before or after your login details.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-bg-raised p-5 space-y-2">
            <h3 className="font-display text-lg font-medium text-text-primary">
              Update the IPTV Application
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Open the App Store and check whether an update is available for your installed player. Also check whether your iPhone is running a supported iOS version.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-bg-base p-6 shadow-soft space-y-3">
          <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
            Contact Your IPTV Provider
          </h3>
          <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
            If the problem continues after these checks, contact your provider. Explain the issue and include your iPhone model, player name and the error message displayed on your screen.
          </p>
          <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
            Do not send your password or full private playlist URL through a public comment or an unsecured message.
          </p>
          <div className="pt-1">
            <Button
              variant="secondary"
              href={getWhatsAppUrl(WA_MESSAGES.iphoneBlogSupport)}
              external
            >
              Contact Sky Glass IPTV Support
            </Button>
          </div>
        </div>
      </section>

      {/* 08. TIPS FOR A BETTER EXPERIENCE */}
      <section id="better-experience-tips" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="shield-bolt" tone="cobalt-violet" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Tips for a Better Sky Glass IPTV Experience on iPhone
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          After completing the setup, a few simple practices can help you use your IPTV player more comfortably.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {iphoneExperienceTips.map((tip) => (
            <div
              key={tip.title}
              className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft space-y-2.5"
            >
              <RealisticIcon name={tip.icon} tone={tip.tone} size="sm" />
              <h3 className="font-display text-lg font-medium text-text-primary">
                {tip.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">{tip.body}</p>
            </div>
          ))}

          {/* 5th Tip with inline Subscription link */}
          <div className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft space-y-2.5 sm:col-span-2">
            <RealisticIcon name="plans" tone="sky-spectrum" size="sm" />
            <h3 className="font-display text-lg font-medium text-text-primary">
              Review Your Subscription Information
            </h3>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              Check your subscription status, renewal date and package details. If you need help choosing a package, review the available{' '}
              <Link
                href="/sky-glass-iptv-subscription/"
                className="font-medium text-accent-text hover:underline"
              >
                Sky Glass IPTV subscription plans
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* 09. IS THERE AN OFFICIAL APP? */}
      <section id="official-app" data-reveal className="scroll-mt-28 space-y-4 pt-4 border-t border-border">
        <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
          Is There an Official Sky Glass IPTV App for iPhone?
        </h2>

        <div className="rounded-3xl border border-border bg-bg-raised p-6 sm:p-7 space-y-3.5 shadow-soft">
          <p className="text-sm sm:text-[15px] text-text-primary leading-relaxed">
            The phrase &quot;Sky Glass IPTV app&quot; can refer to an IPTV service accessed through a third-party player. It does not automatically mean that a dedicated iPhone application exists under that exact name.
          </p>
          <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
            Before downloading anything, check the application&apos;s developer, App Store listing and supported login formats. Your IPTV provider should tell you which compatible player to use and how to connect your subscription.
          </p>
          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed pt-2 border-t border-border">
            Sky Glass IPTV is an independent service and should not be confused with the official Sky Glass television product or Sky&apos;s own applications. The names of third-party products do not establish an affiliation or endorsement.
          </p>
        </div>
      </section>

      {/* 10. NEED HELP INSTALLING? */}
      <section id="need-help" data-reveal className="scroll-mt-28 pt-4 border-t border-border">
        <div className="rounded-[32px] sky-frame-border bg-bg-base p-6 sm:p-8 lg:p-10 shadow-glow space-y-5">
          <div className="flex items-center gap-3">
            <RealisticIcon name="support" tone="rose-orchid" size="md" />
            <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
              Need Help Installing Sky Glass IPTV on Your iPhone?
            </h2>
          </div>

          <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
            If you have followed the instructions but cannot connect your account, our team can help you identify the next step.
          </p>
          <p className="text-[15px] sm:text-base text-text-primary font-medium">
            Contact us if you need assistance with:
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {iphoneHelpTopics.map((topic) => (
              <li key={topic} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-text-secondary">
                <RealisticIcon name="check" tone="sky-spectrum" size="xs" />
                <span>{topic}</span>
              </li>
            ))}
          </ul>

          <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
            If you are new to the service, you can also visit our{' '}
            <Link href="/" className="font-medium text-accent-text hover:underline">
              Sky Glass IPTV homepage
            </Link>{' '}
            to explore the available information and support options.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
            <Button
              variant="primary"
              href={getWhatsAppUrl(WA_MESSAGES.iphoneBlogSupport)}
              external
            >
              Contact Sky Glass IPTV Support
            </Button>
            <Button
              variant="secondary"
              href={getWhatsAppUrl(WA_MESSAGES.iphoneBlogTrial)}
              external
            >
              Request a 24-Hour Free Trial
            </Button>
          </div>
        </div>
      </section>

      {/* 11. FREQUENTLY ASKED QUESTIONS & FINAL THOUGHTS */}
      <section id="faq" data-reveal className="scroll-mt-28 space-y-8 pt-4 border-t border-border">
        <div className="space-y-2">
          <div className="eyebrow-mono">IPHONE IPTV FAQ</div>
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Frequently Asked Questions
          </h2>
        </div>

        <Accordion>
          {iphoneFaqs.map((faq, idx) => (
            <AccordionItem key={faq.q} title={faq.q} defaultOpen={idx === 0}>
              <p>{faq.a}</p>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Final Thoughts */}
        <div className="rounded-3xl sky-gradient-soft border border-border p-6 sm:p-8 space-y-3.5">
          <h2 className="font-display text-xl sm:text-2xl font-medium text-text-primary">
            Final Thoughts
          </h2>
          <p className="text-sm sm:text-[15.5px] text-text-primary leading-relaxed">
            Installing Sky Glass IPTV on an iPhone is mainly about choosing the right iOS player and connecting it with the correct subscription details. Once the application is installed and your account is configured, you can browse and watch the content made available through your provider.
          </p>
          <p className="text-sm sm:text-[15.5px] text-text-secondary leading-relaxed">
            Always download applications from trusted sources, check player compatibility and keep your login information private. If you need help with the setup or want to test the service first, contact the Sky Glass IPTV team to ask about the available 24-hour free trial.
          </p>
        </div>
      </section>
    </BlogArticleLayout>
  );
}
