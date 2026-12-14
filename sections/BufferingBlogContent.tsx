'use client';

import Link from 'next/link';
import Accordion, { AccordionItem } from '@/components/Accordion';
import BlogArticleLayout from '@/components/BlogArticleLayout';
import Button from '@/components/Button';
import RealisticIcon from '@/components/RealisticIcon';
import {
  androidSmartTvTable,
  blogPosts,
  bufferingCausesTable,
  bufferingFaqs,
  bufferingSolutions,
  bufferingToc,
  internetVsStreamTable,
  preventBufferingItems,
  speedFactors,
} from '@/lib/blogData';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';

const post = blogPosts[1];

const leadParagraphs = [
  'Is your Sky Glass IPTV keeps buffering problem interrupting your favourite programmes? Does the screen keep freezing, the stream stop loading or the video pause every few seconds? These issues can make watching live TV, sports and on-demand content frustrating, especially when you cannot identify the cause.',
  'Sky Glass IPTV buffering can happen for several reasons, including an unstable internet connection, weak Wi-Fi signal, an overloaded streaming device, an outdated IPTV player or a problem with an individual stream. If you use a Firestick, incorrect app settings or limited device storage may also affect playback.',
  'The good news is that you can check several things before contacting support or changing your equipment. This guide explains why Sky Glass IPTV keeps buffering and how to fix it, including practical steps for Firestick, Android TV, Smart TVs and other compatible devices.',
];

export default function BufferingBlogContent() {
  return (
    <BlogArticleLayout
      post={post}
      toc={bufferingToc}
      leadParagraphs={leadParagraphs}
      trialWhatsappMessage={WA_MESSAGES.bufferingBlogSupport}
    >
      {/* 01. WHY DOES SKY GLASS IPTV KEEP BUFFERING? */}
      <section id="why-buffering" data-reveal className="scroll-mt-28 space-y-5">
        <div className="flex items-center gap-3">
          <RealisticIcon name="wrench" tone="orchid-cobalt" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Why Does Sky Glass IPTV Keep Buffering?
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-primary leading-relaxed">
          Sky Glass IPTV buffering usually happens when your device cannot receive or process the video stream consistently. Your internet connection might be unstable, your Wi-Fi signal could be weak or the IPTV player may have a temporary problem.
        </p>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          However, slow internet is not always the reason. If only one channel buffers while other channels play normally, the issue may relate to that particular stream rather than your entire connection.
        </p>

        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          Here are some common reasons why Sky Glass IPTV keeps freezing or buffering:
        </p>

        {/* Desktop Table */}
        <div className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="sky-gradient-soft border-b border-border">
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  Possible Cause
                </th>
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  How It Affects Streaming
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {bufferingCausesTable.map((row) => (
                <tr key={row.cause} className="hover:bg-bg-raised/70 transition-colors">
                  <td className="py-3.5 px-6 font-display font-medium text-text-primary whitespace-nowrap">
                    {row.cause}
                  </td>
                  <td className="py-3.5 px-6 text-sm sm:text-[15px] text-text-secondary">
                    {row.effect}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden space-y-3">
          {bufferingCausesTable.map((row) => (
            <div
              key={row.cause}
              className="rounded-2xl border border-border bg-bg-base p-4 shadow-soft space-y-1"
            >
              <div className="font-display text-base font-medium text-text-primary">
                {row.cause}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{row.effect}</p>
            </div>
          ))}
        </div>

        <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
          Identifying which of these problems applies to your setup is the first step towards fixing Sky Glass IPTV buffering.
        </p>
      </section>

      {/* 02. 12 EFFECTIVE SOLUTIONS */}
      <section id="twelve-solutions" data-reveal className="scroll-mt-28 space-y-6 pt-4 border-t border-border">
        <div className="space-y-2">
          <div className="eyebrow-pill w-fit">
            <span className="h-2 w-2 rounded-full sky-gradient-bg" />
            <span>STEP-BY-STEP TROUBLESHOOTING</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            How to Fix Sky Glass IPTV Keeps Buffering: 12 Effective Solutions
          </h2>
          <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
            Try the following solutions in order. Start with the simple checks before changing application settings or resetting your device.
          </p>
        </div>

        <div className="space-y-5">
          {bufferingSolutions.map((sol) => (
            <article
              key={sol.num}
              className="rounded-3xl border border-border bg-bg-base p-5 sm:p-7 shadow-soft space-y-4"
            >
              <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-border">
                <div className="flex items-center gap-3 min-w-0">
                  <RealisticIcon name={sol.icon} tone={sol.tone} size="sm" />
                  <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
                    {sol.title}
                  </h3>
                </div>
                <span className="hidden sm:inline-flex rounded-full bg-bg-raised border border-border px-3 py-0.5 font-mono text-[11px] text-text-secondary flex-shrink-0">
                  FIX {sol.num}
                </span>
              </div>

              {sol.intro.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                  {p}
                </p>
              ))}

              {sol.listHeading && (
                <p className="text-sm sm:text-[15px] font-medium text-text-primary">
                  {sol.listHeading}
                </p>
              )}

              {sol.ordered ? (
                <ol className="space-y-2">
                  {sol.listItems.map((item, i) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-text-secondary">
                      <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-bg-raised border border-border font-mono text-[11px] font-medium text-text-primary">
                        {i + 1}
                      </span>
                      <span className="pt-0.5 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <ul className="space-y-2">
                  {sol.listItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-text-secondary">
                      <RealisticIcon name="check" tone={sol.tone} size="xs" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sol.callout && (
                <div className="rounded-2xl sky-gradient-soft border border-border p-4 text-sm sm:text-[15px] text-text-primary leading-relaxed">
                  <strong className="font-display font-medium mr-1.5">
                    {sol.callout.label}
                  </strong>
                  {sol.callout.text}
                </div>
              )}

              {sol.outro?.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                  {p}
                </p>
              ))}

              {sol.showSupportCta && (
                <div className="pt-1">
                  <Button
                    variant="primary"
                    href={getWhatsAppUrl(WA_MESSAGES.bufferingBlogSupport)}
                    external
                  >
                    Contact Sky Glass IPTV Support
                  </Button>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 03. FIRESTICK SPECIFIC FIXES */}
      <section id="firestick-fixes" data-reveal className="scroll-mt-28 space-y-6 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="firestick" tone="amber-rose" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Sky Glass IPTV on Firestick Keeps Buffering: Specific Fixes
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          Firestick is a common device for IPTV streaming, but buffering can happen when its Wi-Fi connection, storage, application or power supply is not working as expected.
        </p>
        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          If Sky Glass IPTV on Firestick keeps buffering, follow this device-specific checklist.
        </p>

        <div className="space-y-4">
          {/* Check Firestick Network Status */}
          <div className="rounded-3xl border border-border bg-bg-raised p-6 shadow-soft space-y-3">
            <h3 className="font-display text-lg sm:text-xl font-medium text-text-primary">
              Check Firestick Network Status
            </h3>
            <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              Fire TV includes a network status tool that can help identify connection problems.
            </p>
            <ol className="space-y-2">
              {[
                'Open Settings on your Firestick.',
                'Select Network.',
                'Highlight your connected Wi-Fi network.',
                'Press the Play/Pause button on your remote.',
                'Review the network information and follow any recommendations displayed.',
              ].map((step, i) => (
                <li key={step} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-bg-base border border-border font-mono text-[11px] font-medium text-text-primary">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
              Some compatible devices also provide additional network diagnostics or a speed test.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft space-y-2">
              <h3 className="font-display text-lg font-medium text-text-primary">
                Use an HDMI Extender
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                If your Firestick is plugged directly into the back of your television, its position may affect wireless reception.
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">
                An HDMI extender can move the device away from the television&apos;s rear panel and other obstructions.
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">
                Use a compatible extender and test the connection again.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft space-y-2.5">
              <h3 className="font-display text-lg font-medium text-text-primary">
                Clear Cache for the Affected IPTV App
              </h3>
              <p className="text-sm text-text-secondary">Go to:</p>
              <div className="rounded-2xl sky-gradient-soft border border-border px-3.5 py-2.5 font-mono text-xs text-text-primary leading-relaxed">
                Settings → Applications → Manage Installed Applications → Your IPTV Player → Clear Cache
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                Then reopen the player and test the same channel.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft space-y-2">
              <h3 className="font-display text-lg font-medium text-text-primary">
                Try a Wired Connection
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                If your Firestick model supports a compatible Ethernet adapter, you can test a wired network connection.
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">
                Connect the adapter to your device and router, then check whether playback becomes more stable.
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">
                A wired connection can help avoid some Wi-Fi interference problems, although it cannot resolve every possible streaming issue.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft space-y-2">
              <h3 className="font-display text-lg font-medium text-text-primary">
                Check for Fire OS Updates
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                An outdated device operating system may cause compatibility or performance problems.
              </p>
              <p className="text-sm text-text-secondary leading-relaxed">
                Open your Firestick&apos;s device settings and look for the software update option. Install available updates using the manufacturer&apos;s recommended process.
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
            Amazon also recommends checking network status, restarting Fire TV and restarting the router when videos buffer. See its Fire TV Wi-Fi troubleshooting guide.
          </p>
        </div>
      </section>

      {/* 04. ANDROID TV AND SMART TVS */}
      <section id="android-smart-tv" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="smart-tv" tone="sky-spectrum" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Sky Glass IPTV Buffering on Android TV and Smart TVs
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          If you use Android TV, Google TV or a compatible Smart TV, buffering may relate to the network connection, application cache, device software or player compatibility.
        </p>
        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          Try these steps:
        </p>

        {/* Desktop Table */}
        <div className="hidden sm:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="sky-gradient-soft border-b border-border">
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  Troubleshooting Step
                </th>
                <th scope="col" className="py-4 px-6 eyebrow-mono font-medium text-text-primary">
                  What to Do
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {androidSmartTvTable.map((row) => (
                <tr key={row.step} className="hover:bg-bg-raised/70 transition-colors">
                  <td className="py-3.5 px-6 font-display font-medium text-text-primary whitespace-nowrap">
                    {row.step}
                  </td>
                  <td className="py-3.5 px-6 text-sm sm:text-[15px] text-text-secondary">
                    {row.whatToDo}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="sm:hidden space-y-3">
          {androidSmartTvTable.map((row) => (
            <div
              key={row.step}
              className="rounded-2xl border border-border bg-bg-base p-4 shadow-soft space-y-1"
            >
              <div className="font-display text-base font-medium text-text-primary">
                {row.step}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{row.whatToDo}</p>
            </div>
          ))}
        </div>

        <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
          For Android TV and Google TV, the app settings usually provide options to view installed applications and clear cache. Menu names vary by manufacturer and software version.
        </p>
        <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
          Google&apos;s Google TV troubleshooting guide also recommends checking Wi-Fi, restarting the device, installing system updates and reviewing app settings when playback problems occur.
        </p>
      </section>

      {/* 05. INTERNET VS IPTV STREAM COMPARISON */}
      <section id="internet-vs-stream" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="satellite" tone="rose-orchid" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            How to Know Whether the Buffering Is Caused by Your Internet or IPTV Stream
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          One of the easiest ways to troubleshoot Sky Glass IPTV is to identify whether the issue affects your entire connection or only a particular stream.
        </p>
        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          Use the following comparison:
        </p>

        {/* Desktop Table */}
        <div className="hidden md:block rounded-3xl border border-border bg-bg-base shadow-soft overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="sky-gradient-soft border-b border-border">
                <th scope="col" className="py-4 px-5 eyebrow-mono font-medium text-text-primary">
                  What You Notice
                </th>
                <th scope="col" className="py-4 px-5 eyebrow-mono font-medium text-text-primary">
                  Possible Cause
                </th>
                <th scope="col" className="py-4 px-5 eyebrow-mono font-medium text-text-primary">
                  What to Check
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {internetVsStreamTable.map((row) => (
                <tr key={row.notice} className="hover:bg-bg-raised/70 transition-colors">
                  <td className="py-4 px-5 font-display font-medium text-text-primary">
                    {row.notice}
                  </td>
                  <td className="py-4 px-5 text-sm font-medium text-accent-text">
                    {row.cause}
                  </td>
                  <td className="py-4 px-5 text-sm text-text-secondary">
                    {row.check}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile / Small Tablet Cards */}
        <div className="md:hidden space-y-3">
          {internetVsStreamTable.map((row) => (
            <div
              key={row.notice}
              className="rounded-2xl border border-border bg-bg-base p-4 shadow-soft space-y-2"
            >
              <div className="font-display text-base font-medium text-text-primary">
                {row.notice}
              </div>
              <div className="text-xs font-medium text-accent-text">{row.cause}</div>
              <p className="text-sm text-text-secondary leading-relaxed">{row.check}</p>
            </div>
          ))}
        </div>

        <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
          This comparison can help you avoid changing settings unnecessarily.
        </p>
        <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
          For example, if other streaming applications work normally but one IPTV channel keeps buffering, replacing your router may not solve the actual problem.
        </p>
      </section>

      {/* 06. DOES INTERNET SPEED AFFECT BUFFERING? */}
      <section id="internet-speed" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="rocket" tone="cobalt-violet" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Does Internet Speed Affect Sky Glass IPTV Buffering?
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-primary leading-relaxed">
          Yes. Internet speed can affect IPTV playback, especially when you watch high-resolution content.
        </p>
        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          However, a fast broadband package does not automatically guarantee smooth streaming. Your actual experience also depends on wireless signal strength, network stability, congestion, device performance and the stream itself.
        </p>
        <p className="text-[15px] sm:text-base text-text-primary font-medium">
          Consider these factors:
        </p>

        <div className="space-y-2.5">
          {speedFactors.map((f) => (
            <div
              key={f.lead}
              className="flex items-start gap-3 rounded-2xl border border-border bg-bg-raised p-4 shadow-soft"
            >
              <RealisticIcon name="check" tone="cobalt-violet" size="xs" />
              <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                <strong className="font-display font-medium text-text-primary mr-1.5">
                  {f.lead}
                </strong>
                {f.text}
              </p>
            </div>
          ))}
        </div>

        <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
          If your connection performs well during a speed test but IPTV continues buffering, investigate the player, device and individual stream instead of assuming that you need a faster broadband package.
        </p>
      </section>

      {/* 07. PREVENT FUTURE BUFFERING */}
      <section id="prevent-buffering" data-reveal className="scroll-mt-28 space-y-5 pt-4 border-t border-border">
        <div className="flex items-center gap-3">
          <RealisticIcon name="shield-bolt" tone="emerald" size="md" />
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            How to Prevent Sky Glass IPTV Buffering in the Future
          </h2>
        </div>

        <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
          Once you resolve the problem, follow these practices to reduce the chances of it returning.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {preventBufferingItems.map((item) => (
            <div
              key={item.lead}
              className="rounded-3xl border border-border bg-bg-base p-5 shadow-soft space-y-2"
            >
              <RealisticIcon name={item.icon} tone={item.tone} size="sm" />
              <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
                <strong className="font-display font-medium text-text-primary block mb-0.5">
                  {item.lead}
                </strong>
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 08. FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" data-reveal className="scroll-mt-28 space-y-6 pt-4 border-t border-border">
        <div className="space-y-2">
          <div className="eyebrow-mono">BUFFERING &amp; PLAYBACK FAQ</div>
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
            Frequently Asked Questions
          </h2>
        </div>

        <Accordion>
          {bufferingFaqs.map((faq, idx) => (
            <AccordionItem key={faq.q} title={faq.q} defaultOpen={idx === 0}>
              <p>{faq.a}</p>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* 09. STILL EXPERIENCING BUFFERING? */}
      <section id="still-buffering" data-reveal className="scroll-mt-28 pt-4 border-t border-border">
        <div className="rounded-[32px] sky-frame-border-raised bg-bg-raised p-6 sm:p-8 lg:p-10 shadow-glow space-y-4">
          <div className="flex items-center gap-3">
            <RealisticIcon name="support" tone="rose-orchid" size="md" />
            <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-text-primary">
              Still Experiencing Sky Glass IPTV Buffering?
            </h2>
          </div>

          <p className="text-[15px] sm:text-base text-text-primary leading-relaxed">
            If you have checked your internet connection, restarted your device and updated your IPTV player but still experience interruptions, it may be time to ask for further assistance.
          </p>
          <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
            Our team can help you with subscription enquiries, supported device setup, app installation and playback troubleshooting. When contacting us, explain whether the problem affects one channel or all available streams and mention the device you use.
          </p>
          <p className="text-sm sm:text-[15px] text-text-secondary leading-relaxed">
            You can also explore our{' '}
            <Link
              href="/sky-glass-iptv-subscription/"
              className="font-medium text-accent-text hover:underline"
            >
              Sky Glass IPTV subscription plans
            </Link>{' '}
            or visit the{' '}
            <Link href="/" className="font-medium text-accent-text hover:underline">
              Sky Glass IPTV homepage
            </Link>{' '}
            for more information.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <Button
              variant="primary"
              href={getWhatsAppUrl(WA_MESSAGES.bufferingBlogSupport)}
              external
            >
              Contact Sky Glass IPTV Support
            </Button>
            <span className="text-xs sm:text-sm text-text-secondary">
              Get the relevant guidance for your device and work towards a more consistent viewing experience.
            </span>
          </div>
        </div>
      </section>
    </BlogArticleLayout>
  );
}
