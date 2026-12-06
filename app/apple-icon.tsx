import { ImageResponse } from 'next/og';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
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
          borderRadius: '38px',
          padding: '20px',
        }}
      >
        <img
          src={logoSrc}
          alt="Sky Glass IPTV"
          width={140}
          height={140}
          style={{ objectFit: 'contain' }}
        />
      </div>
    ),
    { ...size }
  );
}
