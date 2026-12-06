import { ImageResponse } from 'next/og';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// 96x96 is a multiple of 48px (Google Search's recommended favicon standard)
export const size = {
  width: 96,
  height: 96,
};

export const contentType = 'image/png';

export default function Icon() {
  const logoBuffer = readFileSync(
    join(process.cwd(), 'public', 'images', 'logo-mark.png')
  );
  const logoSrc = `data:image/png;base64,${logoBuffer.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#FFFFFF',
          borderRadius: '22px',
          padding: '10px',
        }}
      >
        <img
          src={logoSrc}
          alt="Sky Glass IPTV"
          width={76}
          height={76}
          style={{ objectFit: 'contain' }}
        />
      </div>
    ),
    { ...size }
  );
}
