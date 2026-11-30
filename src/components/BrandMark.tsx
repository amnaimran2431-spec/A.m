interface BrandMarkProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export function BrandMark({ className = 'w-9 h-9', variant = 'dark' }: BrandMarkProps) {
  const strokeMain = variant === 'light' ? '#FFFFFF' : '#0B1D3A';
  const strokeAccent = '#38BDF8';

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="4"
        stroke={strokeMain}
        strokeWidth="2"
        strokeOpacity="0.22"
      />
      <path
        d="M10 33V17L22 9L34 17V33"
        stroke={strokeMain}
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M16 33V22L22 18L28 22V33"
        stroke={strokeAccent}
        strokeWidth="2.2"
        strokeLinecap="square"
      />
      <line x1="8" y1="33" x2="36" y2="33" stroke={strokeMain} strokeWidth="2.2" />
      <line x1="22" y1="9" x2="22" y2="18" stroke={strokeAccent} strokeWidth="1.8" />
    </svg>
  );
}
