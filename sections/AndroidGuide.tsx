'use client';

import { useRef } from 'react';
import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import DeviceFrame from '@/components/DeviceFrame';
import RealisticIcon from '@/components/RealisticIcon';
import { useSectionReveal } from '@/lib/motion';

const checklist = [
  'Your Android version.',
  'Available storage.',
  'Device compatibility.',
  'The authenticity of the installation file.',
  'Whether the application requires separate account details.',
];

export default function AndroidGuide() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} id="android" className="py-16 sm:py-24 lg:py-28 bg-bg-raised">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left 7 Columns */}
          <div className="lg:col-span-7 space-y-7">
            <div data-reveal className="space-y-4">
              <SectionHeader
                index="07"
                eyebrow="ANDROID SETUP"
                title="Sky Glass for Android"
              />

              <p className="text-[15px] sm:text-base text-text-primary leading-relaxed measure-copy pt-2">
                If you are looking for sky glass for android, first check whether your device supports the application.
              </p>

              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
                Android phones, tablets, Android TV devices, and Android TV Boxes can have different installation requirements. An APK designed for one Android environment may not work correctly on another.
              </p>
            </div>

            {/* Rounded Pre-download Checklist Card */}
            <div
              data-reveal
              className="rounded-3xl sky-frame-border bg-bg-base p-6 sm:p-8 shadow-soft"
            >
              <div className="flex items-center gap-3 mb-5">
                <RealisticIcon name="android" tone="emerald" size="md" />
                <p className="font-display text-lg sm:text-xl font-medium text-text-primary">
                  Before downloading, check:
                </p>
              </div>
              <ul className="space-y-3">
                {checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3.5 rounded-2xl bg-bg-raised/80 border border-border px-4 py-3 text-[15px] text-text-secondary"
                  >
                    <RealisticIcon name="check" tone="emerald" size="xs" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Installation Sub-section Card */}
            <div
              data-reveal
              className="rounded-3xl border border-border bg-bg-base p-6 sm:p-8 shadow-soft space-y-3.5"
            >
              <div className="flex items-center gap-3 mb-1">
                <RealisticIcon name="shield-bolt" tone="cobalt-violet" size="sm" />
                <h3 className="font-display text-2xl sm:text-[1.65rem] font-medium tracking-[-0.022em] text-text-primary">
                  Sky Glass App Android Installation
                </h3>
              </div>

              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
                The installation process generally involves obtaining the compatible application, installing it through an approved method, and following the account setup instructions.
              </p>

              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
                If you are using an APK, only use a download source that has been verified by the application provider.
              </p>

              <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
                For detailed instructions, visit our{' '}
                <Link
                  href="/installation-guide/"
                  className="inline-flex items-center rounded-full bg-accent-subtle px-3 py-0.5 text-accent-text font-medium hover:brightness-95 transition-all"
                >
                  Installation Guide
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Right 5 Columns: Curved Android Handset */}
          <div data-reveal className="lg:col-span-5">
            <DeviceFrame
              variant="phone"
              caption="Android Handset Frame — Verified APK Slot"
              placeholderPath="/public/images/android-app-ui.webp"
              aspectLabel="9 : 18"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
