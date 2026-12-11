import React from 'react';

interface BorderlessCTAProps {
  label: string;
  onClick?: () => void;
  href?: string;
  external?: boolean;
  tone?: 'dark' | 'light' | 'terracotta' | 'cobalt' | 'champagne' | 'outline-light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

/**
 * Hard-hitting rounded colored CTA button box with bold uppercase typography,
 * crisp shadow depth, and smooth arrow motion.
 */
export const BorderlessCTA: React.FC<BorderlessCTAProps> = ({
  label,
  onClick,
  href,
  external = false,
  tone = 'terracotta',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
}) => {
  const toneClasses: Record<NonNullable<BorderlessCTAProps['tone']>, string> = {
    terracotta:
      'bg-[#BD7657] text-white hover:bg-[#A66143] shadow-lg shadow-[#BD7657]/25 focus-visible:outline-[#BD7657]',
    light:
      'bg-[#C9AD79] text-[#293239] hover:bg-white hover:text-[#293239] shadow-lg shadow-black/25 focus-visible:outline-[#C9AD79]',
    champagne:
      'bg-[#C9AD79] text-[#293239] hover:bg-[#BD7657] hover:text-white shadow-lg shadow-black/20 focus-visible:outline-[#C9AD79]',
    dark:
      'bg-[#293239] text-white hover:bg-[#BD7657] shadow-lg shadow-[#293239]/20 focus-visible:outline-[#293239]',
    cobalt:
      'bg-[#315C98] text-white hover:bg-[#293239] shadow-lg shadow-[#315C98]/25 focus-visible:outline-[#315C98]',
    'outline-light':
      'bg-[#293239]/55 backdrop-blur-sm text-white border border-white/40 hover:bg-white hover:text-[#293239] shadow-md shadow-black/20 focus-visible:outline-white',
  };

  const sizeClasses: Record<NonNullable<BorderlessCTAProps['size']>, string> = {
    sm: 'text-xs px-5 py-2.5 min-h-[42px]',
    md: 'text-xs sm:text-sm px-7 py-3.5 min-h-[46px]',
    lg: 'text-sm sm:text-base px-8 py-4 min-h-[52px]',
  };

  const cleanLabel = label.replace(/\s*→\s*$/, '');

  const sharedClasses = `group inline-flex items-center justify-center gap-3 rounded-full font-sans font-extrabold uppercase tracking-[0.09em] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 ${
    toneClasses[tone]
  } ${sizeClasses[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={sharedClasses}
      >
        <span>{cleanLabel}</span>
        <span
          className="inline-block transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        >
          →
        </span>
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={sharedClasses}
    >
      <span>{cleanLabel}</span>
      <span
        className="inline-block transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      >
        →
      </span>
    </button>
  );
};
