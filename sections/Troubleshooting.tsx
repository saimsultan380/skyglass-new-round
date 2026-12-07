'use client';

import { useRef } from 'react';
import Accordion, { AccordionItem } from '@/components/Accordion';
import Button from '@/components/Button';
import SectionHeader from '@/components/SectionHeader';
import RealisticIcon from '@/components/RealisticIcon';
import { useSectionReveal } from '@/lib/motion';

export default function Troubleshooting() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} id="troubleshooting" data-ga-section="troubleshooting" className="py-16 sm:py-24 lg:py-28">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 4 Columns */}
          <div data-reveal className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <SectionHeader
              index="10"
              eyebrow="DIAGNOSTICS & HELP"
              title="Common Sky Glass IPTV Problems and Their Solutions"
            />

            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
              Even when an application is installed correctly, users may sometimes experience technical problems.
            </p>

            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
              Understanding the possible causes can help you identify the right solution.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row lg:flex-col items-stretch lg:items-start gap-3">
              <Button variant="primary" href="#contact">
                Contact Customer Support
              </Button>
              <Button variant="secondary" href="#faq">
                Troubleshooting Guide
              </Button>
            </div>
          </div>

          {/* Right 8 Columns: Soft Rounded Diagnostic Cards */}
          <div data-reveal className="lg:col-span-8">
            <Accordion>
              <AccordionItem
                title="Sky Glass IPTV Is Not Working"
                icon="wrench"
                tone="amber-rose"
                defaultOpen
              >
                <p className="mb-3">
                  If the application stops working, start by checking your internet connection.
                </p>
                <p className="mb-3 font-medium text-text-primary">You can also:</p>
                <ul className="space-y-2.5">
                  {[
                    'Restart the application.',
                    'Restart your streaming device.',
                    'Check whether the application has an available update.',
                    'Confirm that your account is active.',
                    'Contact the provider if the problem continues.',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <RealisticIcon name="check" tone="amber-rose" size="xs" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AccordionItem>

              <AccordionItem
                title="Sky Glass IPTV Login Not Working"
                icon="key"
                tone="rose-orchid"
              >
                <p className="mb-3">
                  Incorrect login information is one possible reason for authentication problems.
                </p>
                <p className="mb-3 font-medium text-text-primary">Check that:</p>
                <ul className="space-y-2.5">
                  {[
                    'Your username is correct.',
                    'Your password has no additional spaces.',
                    'Your subscription is active.',
                    'You are using the correct application.',
                    'Your account has not exceeded its connection limit.',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <RealisticIcon name="check" tone="rose-orchid" size="xs" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AccordionItem>

              <AccordionItem
                title="Sky Glass IPTV Buffering"
                icon="shield-bolt"
                tone="cobalt-violet"
              >
                <p className="mb-3">
                  Buffering can have several causes, including an unstable internet connection, device limitations, network congestion, or problems with the streaming source.
                </p>
                <p className="mb-3">
                  Try restarting your router and streaming device. If possible, test a wired connection or move your device closer to the Wi-Fi router.
                </p>
                <p>
                  Also, check whether the problem occurs on every available stream or only a particular one.
                </p>
              </AccordionItem>

              <AccordionItem
                title="Sky Glass IPTV App Not Installing"
                icon="android"
                tone="emerald"
              >
                <p className="mb-3 font-medium text-text-primary">
                  If the application does not install:
                </p>
                <ul className="space-y-2.5">
                  {[
                    'Check your available storage.',
                    'Confirm that the APK is compatible with your device.',
                    'Verify that the download completed correctly.',
                    'Check the installation permissions.',
                    'Obtain a fresh verified installation file if necessary.',
                    'Avoid installing APKs from unfamiliar websites.',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <RealisticIcon name="check" tone="emerald" size="xs" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </AccordionItem>

              <AccordionItem
                title="Movies or Live TV Not Loading"
                icon="cinema"
                tone="orchid-cobalt"
              >
                <p className="mb-3">
                  If only certain categories are unavailable, the problem may relate to the service configuration, content availability, application version, or account permissions.
                </p>
                <p>
                  Check the other categories and contact support with details of the issue.
                </p>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
