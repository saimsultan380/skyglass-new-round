import { ReactNode } from 'react';
import Link from 'next/link';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'text';
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  external?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  href,
  className = '',
  onClick,
  type = 'button',
  external = false,
}: ButtonProps) {
  const baseClasses =
    'group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full font-body text-[15px] font-medium leading-none transition-all duration-200 ease-editorial select-none';

  const variants = {
    primary:
      'sky-gradient-bg px-6 py-3.5 text-white shadow-glow hover:-translate-y-1 hover:brightness-105 active:translate-y-0',
    secondary:
      'border border-border bg-bg-base px-6 py-3.5 text-text-primary shadow-soft hover:border-accent hover:bg-bg-raised hover:-translate-y-1 active:translate-y-0',
    text: 'px-3 py-2 text-accent-text hover:bg-accent-subtle',
  };

  const classes = `${baseClasses} ${variants[variant]} ${className}`.trim();

  const inner = (
    <>
      <span>{children}</span>
      {variant === 'text' && (
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          <path
            d="M4.5 11.5L11.5 4.5M11.5 4.5H5.8M11.5 4.5V10.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </>
  );

  if (href) {
    const isExternal = external || href.startsWith('http');
    const isInternalRoute = !isExternal && href.startsWith('/') && !href.startsWith('/#');

    if (isInternalRoute) {
      return (
        <Link href={href} onClick={onClick} data-ga-cta="true" className={classes}>
          {inner}
        </Link>
      );
    }

    return (
      <a
        href={href}
        onClick={onClick}
        data-ga-cta="true"
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} data-ga-cta="true" className={classes}>
      <span>{children}</span>
    </button>
  );
}
