'use client';

import { getWhatsAppUrl, WA_MESSAGES, WHATSAPP_NUMBER_DISPLAY } from '@/lib/whatsapp';

/**
 * Official WhatsApp green (#25D366) floating action button with authentic
 * speech-bubble handset glyph, soft hover pill, and 56px+ touch target.
 */
export default function FloatingWhatsApp() {
  const href = getWhatsAppUrl(WA_MESSAGES.generalFloating);

  return (
    <div
      data-ga-location="floating"
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-nav flex items-center gap-3"
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-ga-text="WhatsApp Us"
        aria-label={`Chat with us on WhatsApp (${WHATSAPP_NUMBER_DISPLAY})`}
        className="group flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 sm:pl-4 sm:pr-5 text-white shadow-[0_12px_30px_-6px_rgba(37,211,102,0.55)] ring-2 ring-white/80 dark:ring-[#101322]/90 transition-all duration-200 ease-editorial hover:-translate-y-1 hover:bg-[#20BD5A] hover:shadow-[0_16px_36px_-6px_rgba(37,211,102,0.65)] active:translate-y-0"
      >
        {/* Official WhatsApp Glyph */}
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="flex-shrink-0"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16.004 3.2C8.94 3.2 3.2 8.936 3.2 16c0 2.256.59 4.46 1.71 6.4L3.08 29.08l6.85-1.796A12.75 12.75 0 0 0 16.004 28.8C23.066 28.8 28.8 23.064 28.8 16c0-7.064-5.734-12.8-12.796-12.8Zm0 23.434a10.6 10.6 0 0 1-5.406-1.478l-.388-.23-4.064 1.066 1.084-3.962-.252-.402A10.58 10.58 0 0 1 5.366 16c0-5.868 4.772-10.634 10.638-10.634 5.864 0 10.634 4.766 10.634 10.634 0 5.866-4.77 10.634-10.634 10.634Zm5.834-7.964c-.32-.16-1.894-.934-2.186-1.04-.294-.108-.508-.16-.722.16-.214.32-.826 1.04-1.012 1.254-.186.214-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.896-1.778-2.216-.186-.32-.02-.492.14-.652.144-.144.32-.374.48-.56.16-.188.214-.32.32-.534.108-.214.054-.4-.026-.56-.08-.16-.722-1.738-.988-2.378-.26-.624-.524-.54-.722-.55h-.614c-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668 0 1.574 1.146 3.094 1.306 3.308.16.214 2.256 3.446 5.466 4.832.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.126.614-.092 1.894-.774 2.16-1.522.268-.748.268-1.388.188-1.522-.08-.132-.294-.212-.614-.372Z"
            fill="#FFFFFF"
          />
        </svg>
        <span className="hidden sm:inline-block font-body text-sm font-medium tracking-[-0.01em] whitespace-nowrap">
          WhatsApp Us
        </span>
      </a>
    </div>
  );
}
