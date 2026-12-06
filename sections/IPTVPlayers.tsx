'use client';

import { useRef } from 'react';
import SectionHeader from '@/components/SectionHeader';
import DeviceRow from '@/components/DeviceRow';
import { type IconTone, type RealisticIconName } from '@/components/RealisticIcon';
import { useSectionReveal } from '@/lib/motion';

const players: {
  platform: string;
  apps: string;
  icon: RealisticIconName;
  tone: IconTone;
}[] = [
  {
    platform: 'Firestick / Fire TV',
    apps: 'TiviMate, IPTV Smarters Pro, IBO Player, OTT Navigator, XCIPTV',
    icon: 'firestick',
    tone: 'amber-rose',
  },
  {
    platform: 'Android TV / Boxes',
    apps: 'TiviMate, IPTV Smarters Pro, IBO Player, OTT Navigator, Perfect Player, XCIPTV',
    icon: 'android',
    tone: 'emerald',
  },
  {
    platform: 'Samsung / LG Smart TVs',
    apps: 'IBO Player, IBO Pro Player, SmartOne IPTV, Hot IPTV, Bob Player, Smart IPTV, SET IPTV, SS IPTV',
    icon: 'smart-tv',
    tone: 'sky-spectrum',
  },
  {
    platform: 'iOS Apps',
    apps: 'Smarters Player Lite, IPlayTV, IPTVX, UHF IPTV, GSE Smart IPTV',
    icon: 'apple',
    tone: 'rose-orchid',
  },
  {
    platform: 'Apple TV Apps',
    apps: 'Smarters Player Lite, IPTVX, UHF IPTV, IPlayTV',
    icon: 'tv-4k',
    tone: 'orchid-cobalt',
  },
  {
    platform: 'Windows Apps',
    apps: 'IPTV Smarters Pro, VLC Media Player, Kodi, IPTVnator',
    icon: 'laptop',
    tone: 'cobalt-violet',
  },
  {
    platform: 'macOS Apps',
    apps: 'IPTV Smarters Pro, VLC Media Player, Kodi, IBO Player',
    icon: 'laptop',
    tone: 'rose-orchid',
  },
  {
    platform: 'Roku Devices',
    apps: 'Check the Roku Channel Store for available compatible IPTV applications. App availability is more limited than on Android and Fire TV.',
    icon: 'roku',
    tone: 'orchid-cobalt',
  },
  {
    platform: 'MAG / STB Devices',
    apps: 'Built-in MAG portal or supported middleware player, depending on the device and provider configuration',
    icon: 'tv-box',
    tone: 'amber-rose',
  },
  {
    platform: 'Formuler Devices',
    apps: 'MyTVOnline 2, MyTVOnline 3, depending on the Formuler model',
    icon: 'player',
    tone: 'cobalt-violet',
  },
  {
    platform: 'Enigma2 Devices',
    apps: 'Built-in media player or compatible IPTV plugins, depending on the receiver and firmware',
    icon: 'satellite',
    tone: 'amber-rose',
  },
];

export default function IPTVPlayers() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  return (
    <section ref={sectionRef} id="players" className="py-16 sm:py-24 lg:py-28">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-10 items-end">
          <div data-reveal className="lg:col-span-6">
            <SectionHeader
              index="06"
              eyebrow="COMPATIBLE APPS"
              title="Best IPTV Players for Sky Glass IPTV"
            />
          </div>
          <div data-reveal className="lg:col-span-6">
            <p className="text-[15px] sm:text-base text-text-secondary leading-relaxed measure-copy">
              Choose a compatible IPTV player for your device to load your Sky Glass IPTV subscription. App availability varies by model, operating system, region, provider login format, and installed app version.
            </p>
          </div>
        </div>

        {/* Rounded Column Header Bar */}
        <div
          data-reveal
          className="hidden md:grid md:grid-cols-12 gap-6 rounded-full sky-gradient-soft border border-border px-6 py-3 mb-4"
        >
          <div className="md:col-span-5 eyebrow-mono font-medium text-text-primary">
            Platforms
          </div>
          <div className="md:col-span-7 eyebrow-mono font-medium text-text-primary">
            Recommended IPTV Players
          </div>
        </div>

        <div
          data-reveal
          className="flex md:hidden items-center justify-between rounded-full sky-gradient-soft border border-border px-4 py-2.5 mb-4"
        >
          <span className="eyebrow-mono font-medium text-text-primary">Platforms</span>
          <span className="eyebrow-mono font-medium text-text-primary">Recommended IPTV Players</span>
        </div>

        <div className="space-y-3.5">
          {players.map((player) => (
            <DeviceRow
              key={player.platform}
              label={player.platform}
              detail={player.apps}
              icon={player.icon}
              tone={player.tone}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
