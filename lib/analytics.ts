export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-33N2V3DRV0';

export const CONSENT_STORAGE_KEY = 'skyglass-analytics-consent';

export type GaEventName =
  | 'page_view'
  | 'whatsapp_click'
  | 'contact_click'
  | 'cta_click'
  | 'form_submit'
  | 'phone_click'
  | 'email_click';

export interface BaseTrackParams {
  button_location: string;
  button_text: string;
  page_path: string;
  destination: string;
}

export interface FormSubmitParams {
  form_id: string;
  form_location: string;
  page_path: string;
}

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === 'denied') return false;
    if (stored === 'granted') return true;
  } catch {
    // localStorage unavailable
  }

  const nav = window.navigator as Navigator & {
    globalPrivacyControl?: boolean;
    msDoNotTrack?: string;
  };

  if (
    nav.doNotTrack === '1' ||
    nav.msDoNotTrack === '1' ||
    nav.globalPrivacyControl === true
  ) {
    return false;
  }

  return true;
}

function ensureGtag(): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
  }
}

export function updateAnalyticsConsent(granted: boolean): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(
      CONSENT_STORAGE_KEY,
      granted ? 'granted' : 'denied'
    );
  } catch {
    // localStorage unavailable
  }

  ensureGtag();
  window.gtag('consent', 'update', {
    analytics_storage: granted ? 'granted' : 'denied',
  });
}

export function sendGaEvent(
  eventName: GaEventName,
  params: Record<string, string | number | boolean | undefined>
): void {
  if (typeof window === 'undefined') return;
  if (!GA_MEASUREMENT_ID || !hasAnalyticsConsent()) return;

  ensureGtag();
  window.gtag('event', eventName, {
    ...params,
    transport_type: 'beacon',
  });
}

export function trackPageView(pagePath: string): void {
  if (typeof window === 'undefined') return;
  if (!GA_MEASUREMENT_ID || !hasAnalyticsConsent()) return;

  ensureGtag();
  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackWhatsAppClick(params: BaseTrackParams): void {
  sendGaEvent('whatsapp_click', {
    button_location: params.button_location,
    button_text: params.button_text,
    page_path: params.page_path,
    destination: params.destination,
  });
}

export function trackContactClick(params: BaseTrackParams): void {
  sendGaEvent('contact_click', {
    button_location: params.button_location,
    button_text: params.button_text,
    page_path: params.page_path,
    destination: params.destination,
  });
}

export function trackCtaClick(params: BaseTrackParams): void {
  sendGaEvent('cta_click', {
    button_location: params.button_location,
    button_text: params.button_text,
    page_path: params.page_path,
    destination: params.destination,
  });
}

export function trackPhoneClick(params: BaseTrackParams): void {
  sendGaEvent('phone_click', {
    button_location: params.button_location,
    button_text: params.button_text,
    page_path: params.page_path,
    destination: params.destination,
  });
}

export function trackEmailClick(params: BaseTrackParams): void {
  sendGaEvent('email_click', {
    button_location: params.button_location,
    button_text: params.button_text,
    page_path: params.page_path,
    destination: params.destination,
  });
}

export function trackFormSubmit(params: FormSubmitParams): void {
  sendGaEvent('form_submit', {
    form_id: params.form_id,
    form_location: params.form_location,
    page_path: params.page_path,
  });
}
