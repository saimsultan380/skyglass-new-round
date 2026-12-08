import type { Metadata } from 'next';
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { themeScript } from '@/lib/theme';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import GoogleAnalytics from '@/components/GoogleAnalytics';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-mono',
  display: 'swap',
});

const isStaging =
  process.env.VERCEL_ENV === 'preview' ||
  process.env.NEXT_PUBLIC_IS_STAGING === 'true';

export const metadata: Metadata = {
  metadataBase: new URL('https://skyglassiptv-app.com'),
  applicationName: 'Sky Glass IPTV',
  title: 'Sky Glass IPTV App & Buy UK IPTV Subscription',
  description:
    'Buy Sky Glass IPTV, download the Skyglass app, compare UK IPTV subscription plans, check compatible devices and get a simple Sky Glass setup guide.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/skyglass-favicon-icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: ['/favicon.ico'],
  },
  openGraph: {
    siteName: 'Sky Glass IPTV',
    type: 'website',
    locale: 'en_GB',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Sky Glass IPTV | Sky Glass App IPTV & Buy IPTV Subscription',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/opengraph-image'],
  },
  verification: {
    google: 'BDJfWG831B-BxMN4GzGKOX7h9ndFLrPK1hel-o1wNpA',
  },
  robots: isStaging
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      data-theme="light"
      suppressHydrationWarning
      className={`${bricolage.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-bg-base text-text-primary antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent focus:text-accent-fg focus:px-4 focus:py-2.5 focus:rounded-full"
        >
          Skip to main content
        </a>
        {children}
        <FloatingWhatsApp />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
