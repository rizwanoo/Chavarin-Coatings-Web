import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { SurfaceStudy } from '../data/brandData';

interface LightboxModalProps {
  item: SurfaceStudy | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[100] bg-[#293239]/95 backdrop-blur-md flex items-center justify-center p-6 sm:p-10"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close surface preview"
        className="fixed top-6 right-6 border-0 bg-transparent text-white hover:text-[#C9AD79] p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center cursor-pointer transition-colors"
      >
        <X className="w-8 h-8" />
      </button>

      <div
        className="max-w-5xl w-full flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full max-h-[75vh] overflow-hidden bg-[#181C20]">
          <img
            src={item.image}
            alt={item.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full max-h-[75vh] object-contain mx-auto"
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9AD79]">
              {item.discipline} · {item.environment} · {item.attribution}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight mt-1">
              {item.title}
            </h3>
            <p className="text-sm text-white/75 mt-1 max-w-2xl">{item.caption}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
