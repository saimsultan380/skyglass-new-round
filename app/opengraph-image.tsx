import { ImageResponse } from 'next/og';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const alt =
  'Sky Glass IPTV | Sky Glass App IPTV & Buy IPTV Subscription';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  const logoBuffer = readFileSync(
    join(process.cwd(), 'public', 'images', 'logo-dark.png')
  );
  const logoSrc = `data:image/png;base64,${logoBuffer.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          padding: '32px',
          background:
            'linear-gradient(135deg, #FE9024 0%, #FD297B 35%, #BC34DB 68%, #4B5BFF 100%)',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            backgroundColor: '#101322',
            color: '#F4F6FD',
            borderRadius: '36px',
            padding: '52px 64px',
          }}
        >
          {/* Real Sky Glass IPTV Brand Logo */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <img
              src={logoSrc}
              alt="Sky Glass IPTV"
              height={62}
              style={{ objectFit: 'contain' }}
            />
            <span
              style={{
                fontSize: 18,
                letterSpacing: '0.08em',
                color: '#FF6B9E',
                textTransform: 'uppercase',
              }}
            >
              HD • FULL HD • 4K UK
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              style={{
                fontSize: 58,
                fontWeight: 600,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: '#F4F6FD',
              }}
            >
              Sky Glass App IPTV &amp; Buy UK Subscription
            </div>
            <div
              style={{
                fontSize: 25,
                lineHeight: 1.45,
                color: '#A5ADD0',
                maxWidth: '940px',
              }}
            >
              Compare Standard &amp; Premium plans, check compatible devices, and follow our simple setup guide.
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: '1px solid #2A3154',
              paddingTop: '24px',
              fontSize: 19,
              color: '#A5ADD0',
            }}
          >
            <span>Smart TV • Firestick • Android • iOS • Windows • MAG • Enigma2</span>
            <span style={{ color: '#FE9024' }}>From £8.50/mo • 15% Off</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
