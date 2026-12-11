import React from 'react';

interface BrandLogoProps {
  variant?: 'dark-box' | 'light-ink' | 'white-ink';
  size?: 'nav-desktop' | 'nav-mobile' | 'footer';
  className?: string;
}

/**
 * Faithful high-resolution vector reconstruction of the original
 * Chavarin Coatings Instagram profile emblem:
 * Oversized editorial serif 'C' spanning 'HAVARIN' above a crisp rule and 'OATINGS' below.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark-box',
  size = 'nav-desktop',
  className = '',
}) => {
  const sizeClasses =
    size === 'footer'
      ? 'h-20 sm:h-24 w-auto'
      : size === 'nav-mobile'
      ? 'h-12 w-auto'
      : 'h-14 lg:h-[68px] w-auto';

  const isDarkBox = variant === 'dark-box';
  const textFill = variant === 'light-ink' ? '#293239' : '#FFFFFF';
  const ruleStroke = variant === 'light-ink' ? '#BD7657' : '#C9AD79';
  const bgFill = isDarkBox ? '#181C20' : 'transparent';

  return (
    <svg
      viewBox="0 0 284 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Chavarin Coatings Logo"
      className={`${sizeClasses} ${className} select-none`}
      style={{ aspectRatio: '284 / 112' }}
    >
      {isDarkBox && (
        <rect
          x="0"
          y="0"
          width="284"
          height="112"
          fill={bgFill}
        />
      )}
      {/* Shared oversized serif 'C' spanning both HAVARIN and OATINGS */}
      <text
        x="16"
        y="89"
        fill={textFill}
        fontFamily="'Cormorant Garamond', Georgia, 'Times New Roman', serif"
        fontSize="98"
        fontWeight="600"
        letterSpacing="-2"
      >
        C
      </text>

      {/* Top line: HAVARIN */}
      <text
        x="90"
        y="46"
        fill={textFill}
        fontFamily="'Cormorant Garamond', Georgia, 'Times New Roman', serif"
        fontSize="31"
        fontWeight="600"
        letterSpacing="3.2"
      >
        HAVARIN
      </text>

      {/* Center architectural rule */}
      <line
        x1="92"
        y1="57"
        x2="266"
        y2="57"
        stroke={ruleStroke}
        strokeWidth="1.8"
      />

      {/* Bottom line: OATINGS */}
      <text
        x="90"
        y="88"
        fill={textFill}
        fontFamily="'Cormorant Garamond', Georgia, 'Times New Roman', serif"
        fontSize="31"
        fontWeight="600"
        letterSpacing="3.2"
      >
        OATINGS
      </text>
    </svg>
  );
};
