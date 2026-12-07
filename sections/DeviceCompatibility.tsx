'use client';

import { useRef } from 'react';
import Button from '@/components/Button';
import SectionHeader from '@/components/SectionHeader';
import DeviceRow from '@/components/DeviceRow';
import { type IconTone, type RealisticIconName } from '@/components/RealisticIcon';
import { getWhatsAppUrl, WA_MESSAGES } from '@/lib/whatsapp';
import { useSectionReveal } from '@/lib/motion';

const devices: {
  category: string;
  models: string;
  icon: RealisticIconName;
  tone: IconTone;
}[] = [
  {
    category: 'Firestick / Fire TV',
    models: 'Amazon Fire TV Stick, Fire TV Stick 4K, Fire TV Stick 4K Max, Fire TV Cube',
    icon: 'firestick',
    tone: 'amber-rose',
  },
  {
    category: 'Android Devices',
    models: 'Samsung Galaxy, OnePlus, Xiaomi, Oppo, Huawei, Android smartphones and tablets',
    icon: 'android',
    tone: 'emerald',
  },
  {
    category: 'Android Box',
    models: 'NVIDIA Shield TV, Xiaomi Mi Box, Google TV devices, H96 Max, X96 Mini',
    icon: 'tv-box',
    tone: 'cobalt-violet',
  },
  {
    category: 'Smart TV',
    models: 'Samsung, LG, Sony, Hisense, Philips, TCL and other supported Smart TV models',
    icon: 'smart-tv',
    tone: 'sky-spectrum',
  },
  {
    category: 'Roku Devices',
    models:
      'Roku Express, Roku Streaming Stick, Roku Ultra and Roku TV, subject to available Roku apps or supported casting options',
    icon: 'roku',
    tone: 'orchid-cobalt',
  },
  {
    category: 'iPhone / iOS Devices',
    models: 'iPhone, iPad, iPod touch and Apple TV, where a compatible player is available',
    icon: 'apple',
    tone: 'rose-orchid',
  },
  {
    category: 'macOS / Windows',
    models: 'Windows 10, Windows 11, Microsoft Surface, MacBook and iMac',
    icon: 'laptop',
    tone: 'cobalt-violet',
  },
  {
    category: 'STB / MAG Box',
    models: 'MAG 322, MAG 420, MAG 524, Formuler Z8, Formuler Z10',
    icon: 'tv-box',
    tone: 'amber-rose',
  },
  {
    category: 'Enigma2',
    models: 'Dreambox, Vu+ Duo, Zgemma, Octagon, Gigablue',
    icon: 'satellite',
    tone: 'rose-orchid',
  },
];

export default function DeviceCompatibility() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} id="devices" className="py-16 sm:py-24 lg:py-28 bg-bg-raised">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 4 Columns */}
          <div data-reveal className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <SectionHeader
              index="05"
              eyebrow="DEVICE SUPPORT"
              title="Sky Glass IPTV Compatibility and Supported Devices"
            />

            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed pt-2">
              One of the most common questions about IPTV applications is whether they work on a particular television or streaming device.
            </p>

            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
              The answer depends on the application version, operating system, hardware, and installation method.
            </p>

            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed">
              The following table provides a general compatibility overview. Confirm the exact supported models before installation.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <Button variant="primary" href="/installation-guide/">
                View Installation Guide
              </Button>
              <Button variant="secondary" href={getWhatsAppUrl(WA_MESSAGES.trialDevices)} external>
                Get a 24-hour Free Trial
              </Button>
            </div>
          </div>

          {/* Right 8 Columns: Realistic Hardware Icon Cards */}
          <div className="lg:col-span-8 space-y-3.5">
            {devices.map((device, idx) => (
              <DeviceRow
                key={device.category}
                index={String(idx + 1).padStart(2, '0')}
                label={device.category}
                detail={device.models}
                icon={device.icon}
                tone={device.tone}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
