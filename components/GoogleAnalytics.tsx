'use client';

import { Suspense, useEffect, useRef } from 'react';
import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  CONSENT_STORAGE_KEY,
  GA_MEASUREMENT_ID,
  trackContactClick,
  trackCtaClick,
  trackEmailClick,
  trackFormSubmit,
  trackPageView,
  trackPhoneClick,
  trackWhatsAppClick,
} from '@/lib/analytics';

function resolveButtonLocation(el: HTMLElement): string {
  const explicit = el.closest<HTMLElement>('[data-ga-location]')?.dataset.gaLocation;
  if (explicit) return explicit;

  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';

  const section = el.closest<HTMLElement>('section');
  if (section) {
    if (section.dataset.gaSection) return section.dataset.gaSection;
    if (section.id === 'top') return 'hero';
    if (section.id === 'pricing' || section.id === 'compare') return 'pricing';
    if (section.id === 'contact') return 'contact';
    if (section.id === 'reseller') return 'reseller';
    if (section.id === 'guide') return 'how_it_works';
    if (section.id === 'devices') return 'devices';
    if (section.id === 'features') return 'features';
    if (section.id === 'faq') return 'faq';
  }

  return 'other';
}

function resolveButtonText(el: HTMLElement): string {
  const explicit = el.dataset.gaText;
  if (explicit) return explicit;

  const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
  if (text) return text;

  const aria = el.getAttribute('aria-label')?.trim();
  if (aria) return aria;

  return 'button';
}

function sanitizeDestination(rawHref: string): string {
  if (!rawHref) return 'button_action';

  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)/i.test(rawHref)) {
    try {
      const url = new URL(rawHref);
      return `${url.hostname}${url.pathname}`.replace(/\/+$/, '');
    } catch {
      return 'whatsapp';
    }
  }

  if (rawHref.startsWith('mailto:')) {
    return 'email_link';
  }

  if (rawHref.startsWith('tel:')) {
    return 'phone_link';
  }

  return rawHref.split('?')[0];
}

function AnalyticsRouteAndEventListener() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastPageRef = useRef<string>('');
  const lastClickRef = useRef<{ el: EventTarget | null; ts: number }>({
    el: null,
    ts: 0,
  });

  // Track initial load and client-side route transitions without duplicates
  useEffect(() => {
    const query = searchParams?.toString();
    const fullPath = query ? `${pathname}?${query}` : pathname;

    if (!fullPath || lastPageRef.current === fullPath) return;
    lastPageRef.current = fullPath;

    // Wait one tick so document.title matches the active route metadata
    const timer = window.setTimeout(() => {
      trackPageView(fullPath);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [pathname, searchParams]);

  // Delegated click + form submit tracking (capture phase queues hit before redirect)
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        'a, button'
      );
      if (!target) return;

      const now = Date.now();
      if (
        lastClickRef.current.el === target &&
        now - lastClickRef.current.ts < 350
      ) {
        return;
      }
      lastClickRef.current = { el: target, ts: now };

      const href = target.getAttribute('href') || '';
      const button_location = resolveButtonLocation(target);
      const button_text = resolveButtonText(target);
      const page_path = window.location.pathname || '/';
      const destination = sanitizeDestination(href);

      // 1. WhatsApp links (including Floating WhatsApp button)
      if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)/i.test(href)) {
        trackWhatsAppClick({
          button_location,
          button_text,
          page_path,
          destination,
        });
        return;
      }

      // 2. Phone links (tel:)
      if (href.startsWith('tel:')) {
        trackPhoneClick({
          button_location,
          button_text,
          page_path,
          destination,
        });
        return;
      }

      // 3. Email links (mailto:)
      if (href.startsWith('mailto:')) {
        trackEmailClick({
          button_location,
          button_text,
          page_path,
          destination,
        });
        return;
      }

      // 4. Contact buttons & links
      const lowerText = button_text.toLowerCase();
      if (
        href === '#contact' ||
        href === '/#contact' ||
        lowerText.includes('contact')
      ) {
        trackContactClick({
          button_location,
          button_text,
          page_path,
          destination,
        });
        return;
      }

      // 5. Primary / Secondary / Text CTA buttons (marked with data-ga-cta="true")
      if (target.dataset.gaCta === 'true') {
        trackCtaClick({
          button_location,
          button_text,
          page_path,
          destination,
        });
      }
    };

    const handleSubmit = (event: SubmitEvent) => {
      const form = event.target as HTMLFormElement | null;
      if (!form) return;

      trackFormSubmit({
        form_id: form.id || form.getAttribute('name') || 'unnamed_form',
        form_location: resolveButtonLocation(form),
        page_path: window.location.pathname || '/',
      });
    };

    document.addEventListener('click', handleClick, { capture: true });
    document.addEventListener('submit', handleSubmit, { capture: true });

    return () => {
      document.removeEventListener('click', handleClick, { capture: true });
      document.removeEventListener('submit', handleSubmit, { capture: true });
    };
  }, []);

  return null;
}

export default function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;

          var analyticsConsent = 'granted';
          try {
            var stored = window.localStorage.getItem('${CONSENT_STORAGE_KEY}');
            if (stored === 'denied') analyticsConsent = 'denied';
            else if (!stored && (navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true)) {
              analyticsConsent = 'denied';
            }
          } catch (e) {}

          gtag('consent', 'default', {
            analytics_storage: analyticsConsent,
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
          });
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            send_page_view: false
          });
        `}
      </Script>
      <Suspense fallback={null}>
        <AnalyticsRouteAndEventListener />
      </Suspense>
    </>
  );
}
