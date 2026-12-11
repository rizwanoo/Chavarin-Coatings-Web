import React, { useState } from 'react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  caption?: string;
  attribution?: string;
  onClick?: () => void;
  priority?: boolean;
}

export const ArchitecturalImage: React.FC<ArchitecturalImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  caption,
  attribution,
  onClick,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <figure
      className={`relative overflow-hidden bg-[#293239]/10 ${onClick ? 'cursor-zoom-in group' : ''} ${className}`}
      onClick={onClick}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
            onClick ? 'group-hover:scale-[1.025]' : ''
          } ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full min-h-[260px] mineral-surface-canvas flex flex-col justify-end p-8">
          <span className="font-display text-xl font-extrabold text-[#293239] uppercase tracking-tight">
            Chavarin Coatings
          </span>
          <span className="text-sm text-[#2C373E]/80 mt-1">{alt}</span>
        </div>
      )}

      {(caption || attribution) && (
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-xs text-[#2C373E]/75">
          {caption && <span className="leading-relaxed">{caption}</span>}
          {attribution && (
            <span className="font-semibold uppercase tracking-[0.12em] text-[#2C373E]/60 shrink-0">
              {attribution}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
};
