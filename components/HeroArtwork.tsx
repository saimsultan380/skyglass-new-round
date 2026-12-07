import Image from 'next/image';

interface HeroArtworkProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  maxWidthClassName?: string;
  sizes?: string;
}

/**
 * Shared floating 3D liquid-glass hero illustration frame with soft radial glow.
 */
export default function HeroArtwork({
  src,
  alt,
  width,
  height,
  maxWidthClassName = 'max-w-[740px]',
  sizes = '(max-width: 1024px) 100vw, 55vw',
}: HeroArtworkProps) {
  return (
    <figure className={`relative mx-auto w-full ${maxWidthClassName} flex items-center justify-center`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-8 rounded-full opacity-80 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 45% 45%, rgba(254, 144, 36, 0.14) 0%, rgba(169, 98, 255, 0.16) 45%, rgba(75, 91, 255, 0.14) 75%, transparent 100%)',
        }}
      />
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority
        sizes={sizes}
        className="relative z-10 w-full h-auto object-contain drop-shadow-[0_22px_44px_rgba(31,42,68,0.12)]"
      />
    </figure>
  );
}
