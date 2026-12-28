import type { ReactNode } from 'react';

export function useReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface NebulaProps {
  className?: string;
}

export function Nebula({ className = '' }: NebulaProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
    />
  );
}

interface SectionHeadingProps {
  kicker: string;
  title: string;
  children?: ReactNode;
}

export function SectionHeading({ kicker, title, children }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="text-base font-semibold uppercase tracking-[0.25em] text-sky">{kicker}</p>
      <h2 className="mt-3 font-display text-3xl font-semibold leading-snug text-ink sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {children && <div className="mt-5 text-lg leading-relaxed text-soft">{children}</div>}
    </div>
  );
}

export function TelegramLink({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href="https://t.me/pspf1517"
      target="_blank"
      rel="noopener noreferrer"
      className={`focusable inline-flex items-center justify-center gap-2 rounded-full bg-sky px-7 py-3.5 text-base font-semibold text-night transition-all duration-300 hover:bg-[#a5e3ff] hover:shadow-[0_0_30px_rgba(125,211,252,0.35)] ${className}`}
    >
      {children}
    </a>
  );
}
