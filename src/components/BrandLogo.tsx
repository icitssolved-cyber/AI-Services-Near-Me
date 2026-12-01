import React from 'react';

interface BrandLogoProps {
  variant?: 'horizontal' | 'stacked' | 'mark';
  surface?: 'light' | 'dark';
  className?: string;
}

/**
 * Vector emblem faithfully rendering the uploaded AI Services Near Me brand logo:
 * - Bold Midnight Navy "AI" monogram
 * - Circuit traces with open nodes inside the "A"
 * - Electric blue orbital arc behind the "A"
 * - Cyan location pin nestled into the top notch of the "I"
 * - Three rising cyan growth bar-chart columns inside the base of the "I"
 * - Sweeping cyan upward arrow swoosh with clean separation halo
 * - Two-tone "AI Services" (Navy/White) + "Near Me" (Cyan) wordmark
 */
function LogoMarkSvg({
  surface = 'light',
  className = 'w-10 h-10',
}: {
  surface?: 'light' | 'dark';
  className?: string;
}) {
  const monoFill = surface === 'dark' ? '#FFFFFF' : '#071426';
  const traceStroke = surface === 'dark' ? '#071426' : '#FFFFFF';
  const haloStroke = surface === 'dark' ? '#071426' : '#FFFFFF';
  const gradId = surface === 'dark' ? 'dark' : 'light';

  return (
    <svg
      viewBox="0 0 120 106"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Blue orbital arc sweeping behind A */}
      <path
        d="M25 56C22 30 43 10 70 17"
        stroke={`url(#aisnmArc_${gradId})`}
        strokeWidth="5.2"
        strokeLinecap="round"
      />

      {/* Bold geometric letter A */}
      <path
        d="M14 94L45 27H63L77 94H60.5L57.5 77H37.5L30 94H14ZM44 63.5H55.5L51.8 45L44 63.5Z"
        fill={monoFill}
      />

      {/* Circuit traces + open nodes inside left leg of A */}
      <path
        d="M24 85L39.5 58H49.5"
        stroke={traceStroke}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="53.5"
        cy="58"
        r="3.8"
        fill={monoFill}
        stroke={traceStroke}
        strokeWidth="2.8"
      />
      <path
        d="M32 85L43.5 68H53.5"
        stroke={traceStroke}
        strokeWidth="2.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="57.2"
        cy="68"
        r="3.4"
        fill={monoFill}
        stroke={traceStroke}
        strokeWidth="2.6"
      />

      {/* Bold geometric letter I block with top V-notch */}
      <path
        d="M72 30.5L84.5 46L97 30.5L101.5 33L95 94H73.5L69.5 33L72 30.5Z"
        fill={monoFill}
      />

      {/* Rising cyan growth bar chart inside lower-right I */}
      <rect x="75.5" y="77.5" width="5.2" height="11" rx="0.8" fill="#00D4FF" />
      <rect x="82.8" y="70.5" width="5.2" height="18" rx="0.8" fill="#00D4FF" />
      <rect x="90.1" y="63" width="5.2" height="25.5" rx="0.8" fill="#00D4FF" />

      {/* Cyan location pin nestled above the I */}
      <path
        d="M84.5 7C77 7 71 13 71 20.5C71 29.8 84.5 41.5 84.5 41.5C84.5 41.5 98 29.8 98 20.5C98 13 92 7 84.5 7Z"
        fill="#00A6E0"
      />
      <circle cx="84.5" cy="20.2" r="5.2" fill="#FFFFFF" />

      {/* Upward cyan growth arrow swoosh with clean separation halo */}
      <path
        d="M21 67C8 79 17 93 47 83C73 74.5 94 58.5 106.5 43.5"
        stroke={haloStroke}
        strokeWidth="11.5"
        strokeLinecap="round"
      />
      <path
        d="M21 67C8 79 17 93 47 83C73 74.5 94 58.5 106.5 43.5"
        stroke={`url(#aisnmSwoosh_${gradId})`}
        strokeWidth="6.8"
        strokeLinecap="round"
      />
      <path
        d="M94.5 39.5L115 33L109.5 53.5L94.5 39.5Z"
        fill="#00C8FF"
        stroke={haloStroke}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      <defs>
        <linearGradient
          id={`aisnmArc_${gradId}`}
          x1="23"
          y1="54"
          x2="68"
          y2="16"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#00A6E0" />
        </linearGradient>
        <linearGradient
          id={`aisnmSwoosh_${gradId}`}
          x1="15"
          y1="85"
          x2="110"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#00D4FF" />
          <stop offset="1" stopColor="#00A6E0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'horizontal',
  surface = 'light',
  className = '',
}) => {
  if (variant === 'mark') {
    return <LogoMarkSvg surface={surface} className={className || 'w-10 h-10'} />;
  }

  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        <LogoMarkSvg surface={surface} className="w-24 h-22 mb-2" />
        <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-none whitespace-nowrap">
          <span className={surface === 'dark' ? 'text-white' : 'text-[#071426]'}>AI Services </span>
          <span className="text-[#00A6E0]">Near Me</span>
        </span>
        <div className="mt-2.5 flex items-center gap-2.5">
          <span className="h-[2px] w-6 bg-[#00D4FF] rounded-full" aria-hidden="true" />
          <span
            className={`text-xs sm:text-sm font-medium tracking-tight ${
              surface === 'dark' ? 'text-slate-300' : 'text-[#071426]'
            }`}
          >
            Artificial Intelligence. Real Business Solutions.
          </span>
          <span className="h-[2px] w-6 bg-[#00D4FF] rounded-full" aria-hidden="true" />
        </div>
      </div>
    );
  }

  // Horizontal Top Bar variant: clean single-line wordmark with zero subtitles/badges
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <LogoMarkSvg surface={surface} className="w-10 h-9 shrink-0" />
      <span className="font-display text-lg font-extrabold tracking-tight leading-none whitespace-nowrap">
        <span className={surface === 'dark' ? 'text-white' : 'text-[#071426]'}>AI Services </span>
        <span className="text-[#00A6E0]">Near Me</span>
      </span>
    </span>
  );
};
