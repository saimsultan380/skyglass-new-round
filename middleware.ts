import { NextRequest, NextResponse } from 'next/server';

const CANONICAL_HOST = 'skyglassiptv-app.com';

const EXCLUDED_EXACT = new Set([
  '/sitemap.xml',
  '/robots.txt',
  '/icon',
  '/apple-icon',
  '/opengraph-image',
]);

const STATIC_EXT_RE = /\.[a-z0-9]{1,8}$/i;

function firstHeaderValue(value: string | null): string {
  if (!value) return '';
  return value.split(',')[0].trim();
}

export function middleware(request: NextRequest) {
  try {
    const { nextUrl, headers } = request;
    const pathname = nextUrl.pathname;

    // Exclude Next.js internals, API routes, metadata endpoints, and static files
    if (
      pathname.startsWith('/api') ||
      pathname.startsWith('/_next') ||
      EXCLUDED_EXACT.has(pathname) ||
      STATIC_EXT_RE.test(pathname)
    ) {
      return NextResponse.next();
    }

    const rawHost =
      firstHeaderValue(headers.get('x-forwarded-host')) ||
      firstHeaderValue(headers.get('host')) ||
      nextUrl.host ||
      '';
    const hostname = rawHost.split(':')[0].toLowerCase();
    const isLocal =
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '';

    const rawProto = firstHeaderValue(headers.get('x-forwarded-proto')).toLowerCase();
    const proto =
      rawProto === 'http' || rawProto === 'https'
        ? rawProto
        : nextUrl.protocol.replace(':', '').toLowerCase();

    const isStaging =
      process.env.VERCEL_ENV === 'preview' ||
      process.env.NEXT_PUBLIC_IS_STAGING === 'true' ||
      (!isLocal && hostname !== CANONICAL_HOST && hostname !== `www.${CANONICAL_HOST}`);

    let needsRedirect = false;
    let targetHost = rawHost;
    let targetProto = proto;
    let targetPath = pathname;

    // 1. www -> non-www (production canonical domain)
    if (!isLocal && hostname === `www.${CANONICAL_HOST}`) {
      targetHost = CANONICAL_HOST;
      needsRedirect = true;
    }

    // 2. http -> https (non-local only)
    if (!isLocal && proto === 'http') {
      targetProto = 'https';
      needsRedirect = true;
    }

    // 3. Index paths (/index, /index.html, /index.php) -> /
    if (/^\/index(\.(html?|php))?\/?$/i.test(targetPath)) {
      targetPath = '/';
      needsRedirect = true;
    }

    // 4. Uppercase -> lowercase
    if (targetPath !== targetPath.toLowerCase()) {
      targetPath = targetPath.toLowerCase();
      needsRedirect = true;
    }

    // 5. Non-slash -> trailing slash
    if (targetPath !== '/' && !targetPath.endsWith('/')) {
      targetPath = `${targetPath}/`;
      needsRedirect = true;
    }

    if (needsRedirect) {
      const redirectUrl = nextUrl.clone();
      if (!isLocal && targetHost && !/\s/.test(targetHost)) {
        redirectUrl.host = targetHost;
        if (targetProto === 'http' || targetProto === 'https') {
          redirectUrl.protocol = `${targetProto}:`;
        }
      }
      redirectUrl.pathname = targetPath;
      return NextResponse.redirect(redirectUrl, 308);
    }

    const response = NextResponse.next();

    // Ensure staging/preview environments are never indexed
    if (isStaging) {
      response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    }

    return response;
  } catch {
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
