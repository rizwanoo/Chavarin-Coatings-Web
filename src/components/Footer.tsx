import React from 'react';
import { Instagram } from 'lucide-react';
import { BRAND, CONFIRMED_SERVICES, PageRoute } from '../data/brandData';
import { BrandLogo } from './BrandLogo';
import { BorderlessCTA } from './BorderlessCTA';

interface FooterProps {
  onNavigate: (route: PageRoute, anchorId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#2C373E] text-white pt-20 pb-12 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Top Editorial Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15 items-start">
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="border-0 bg-transparent p-0 cursor-pointer"
              aria-label="Return to Chavarin Coatings homepage"
            >
              <BrandLogo variant="dark-box" size="footer" className="shadow-lg" />
            </button>
            <p className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#E6DCCD] uppercase max-w-md text-balance">
              {BRAND.tagline}
            </p>
            <p className="text-sm text-white/75 leading-relaxed max-w-md">
              Architectural surface finishes crafted for residential interiors, wet-rooms, collector garages, terraces, and commercial environments throughout San Diego County.
            </p>
            <BorderlessCTA
              label="LET'S CREATE SOMETHING EXCEPTIONAL"
              onClick={() => onNavigate('/our-work-contact', 'project-enquiry')}
              tone="light"
              size="md"
            />
          </div>

          <div className="lg:col-span-3 flex flex-col gap-4">
            <h2 className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-[#C9AD79]">
              Navigation
            </h2>
            <ul className="flex flex-col gap-3 text-sm font-semibold">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="border-0 bg-transparent p-0 text-white/85 hover:text-[#C9AD79] cursor-pointer transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/microcement-venetian-plaster')}
                  className="border-0 bg-transparent p-0 text-white/85 hover:text-[#C9AD79] cursor-pointer transition-colors"
                >
                  Microcement & Venetian Plaster
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/epoxy-waterproofing-concrete')}
                  className="border-0 bg-transparent p-0 text-white/85 hover:text-[#C9AD79] cursor-pointer transition-colors"
                >
                  Epoxy, Waterproofing & Concrete
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/our-work-contact')}
                  className="border-0 bg-transparent p-0 text-white/85 hover:text-[#C9AD79] cursor-pointer transition-colors"
                >
                  Our Work, About & Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <h2 className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-[#C9AD79]">
              Architectural Disciplines
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm text-white/85">
              {CONFIRMED_SERVICES.map((service) => (
                <li key={service.number}>
                  <button
                    type="button"
                    onClick={() => onNavigate(service.route, service.anchor)}
                    className="border-0 bg-transparent p-0 text-left hover:text-[#C9AD79] cursor-pointer transition-colors"
                  >
                    {service.number}. {service.name}
                  </button>
                </li>
              ))}
            </ul>

            <div className="pt-4 mt-2 border-t border-white/10">
              <p className="text-xs uppercase tracking-[0.16em] text-white/60 mb-2">
                Verified Official Channel
              </p>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm font-bold text-[#C9AD79] hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>{BRAND.instagramHandle} · San Diego County</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Attribution Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. Serving {BRAND.serviceArea}.
          </p>
          <p>
            Conceptual architectural surface visuals are clearly distinguished from live project photography on {BRAND.instagramHandle}.
          </p>
        </div>
      </div>
    </footer>
  );
};
