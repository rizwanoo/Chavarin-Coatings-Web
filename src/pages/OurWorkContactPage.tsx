import React, { useRef, useState } from 'react';
import { Instagram, MapPin } from 'lucide-react';
import { BRAND, PageRoute, SURFACE_STUDIES, SurfaceStudy } from '../data/brandData';
import { useArchitecturalAnimations } from '../hooks/useArchitecturalAnimations';
import { BorderlessCTA } from '../components/BorderlessCTA';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { LightboxModal } from '../components/LightboxModal';
import { EnquiryForm } from '../components/EnquiryForm';

interface OurWorkContactPageProps {
  onNavigate: (route: PageRoute, anchorId?: string) => void;
}

type FilterOption =
  | 'All'
  | 'Microcement'
  | 'Venetian Plaster'
  | 'Epoxy Floors'
  | 'Waterproofing'
  | 'Concrete Coatings';

const FILTERS: FilterOption[] = [
  'All',
  'Microcement',
  'Venetian Plaster',
  'Epoxy Floors',
  'Waterproofing',
  'Concrete Coatings',
];

export const OurWorkContactPage: React.FC<OurWorkContactPageProps> = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  useArchitecturalAnimations(containerRef, '/our-work-contact');

  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [lightboxItem, setLightboxItem] = useState<SurfaceStudy | null>(null);

  const heroCraft = SURFACE_STUDIES[5];

  const filteredStudies =
    activeFilter === 'All'
      ? SURFACE_STUDIES
      : SURFACE_STUDIES.filter((s) => s.discipline === activeFilter);

  const scrollToEnquiry = () => {
    const el = document.getElementById('project-enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={containerRef} className="w-full overflow-x-clip">
      {/* FULL-BLEED DARK ARCHITECTURAL HERO (fixes header contrast & elevates Our Work presence) */}
      <section className="relative min-h-[72vh] lg:min-h-[78vh] w-full flex items-end pt-32 pb-16 sm:pb-24 bg-[#181C20] overflow-hidden">
        <img
          src={heroCraft.image}
          alt={heroCraft.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-[#181C20]/95 via-[#293239]/70 to-[#181C20]/35"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="gsap-hero-stagger text-xs sm:text-sm font-extrabold uppercase tracking-[0.24em] text-[#C9AD79]">
                Our Work · Craftsmanship · San Diego County
              </p>
              <h1 className="gsap-hero-stagger font-display font-black uppercase tracking-tight leading-[0.92] text-white text-[clamp(2.75rem,6vw,5.5rem)] text-balance">
                Architectural Surfaces &amp; Project Enquiries
              </h1>
              <p className="gsap-hero-stagger text-base sm:text-lg lg:text-xl text-[#E6DCCD] leading-relaxed max-w-2xl font-medium">
                Explore our conceptual architectural surface studies, inspect real project reels on{' '}
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline text-[#C9AD79] hover:text-white transition-colors"
                >
                  {BRAND.instagramHandle}
                </a>
                , or request a tailored quote for your San Diego County property.
              </p>
              <div className="gsap-hero-stagger pt-3 flex flex-wrap items-center gap-4">
                <BorderlessCTA
                  label="GET YOUR PROJECT QUOTE"
                  onClick={scrollToEnquiry}
                  tone="terracotta"
                  size="lg"
                />
                <BorderlessCTA
                  label="VIEW @CHAVARIN_COATINGS"
                  href={BRAND.instagramUrl}
                  external
                  tone="outline-light"
                  size="lg"
                />
              </div>
            </div>

            <div className="lg:col-span-4 lg:text-right space-y-2 border-t lg:border-t-0 lg:border-l border-white/20 pt-6 lg:pt-0 lg:pl-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#C9AD79]">
                Confirmed Service Scope
              </p>
              <p className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-white">
                5 Surface Disciplines
              </p>
              <p className="text-sm text-[#E6DCCD]/85 leading-relaxed">
                Microcement · Venetian Plaster · Epoxy Floors · Waterproofing · Concrete Coatings
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OPEN ARCHITECTURAL PORTFOLIO BAND (WARM LIMESTONE #E6DCCD — BOLD EDITORIAL CONTRAST) */}
      <section id="portfolio" className="bg-[#E6DCCD] text-[#293239] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b-2 border-[#293239]/15 pb-10">
            <div className="space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#BD7657]">
                Selected Surface Studies
              </p>
              <h2 className="font-display font-black uppercase tracking-tight leading-[0.94] text-[clamp(2.25rem,4.4vw,4rem)] text-[#293239] text-balance">
                Material Depth &amp; Spatial Execution
              </h2>
            </div>

            {/* Interactive Rounded Filter Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={isActive}
                    className={`rounded-full px-5 py-2.5 min-h-[42px] text-xs font-extrabold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 ${
                      isActive
                        ? 'bg-[#293239] text-white shadow-md'
                        : 'bg-[#F8F5EF]/80 text-[#2C373E] hover:bg-[#BD7657] hover:text-white'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ASYMMETRIC OPEN ARCHITECTURAL PORTFOLIO */}
          <div className="space-y-24 pt-2">
            {filteredStudies.map((study, idx) => {
              const isReversed = idx % 2 === 1;
              const indexNum = String(idx + 1).padStart(2, '0');
              return (
                <article
                  key={study.id}
                  className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center border-b border-[#293239]/15 pb-20 last:border-b-0 last:pb-0"
                >
                  <div
                    className={`lg:col-span-8 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <ArchitecturalImage
                      src={study.image}
                      alt={study.alt}
                      className={`${study.aspectClass} w-full max-h-[580px] shadow-2xl shadow-[#293239]/15`}
                      onClick={() => setLightboxItem(study)}
                    />
                  </div>

                  <div
                    className={`lg:col-span-4 space-y-5 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-display text-2xl font-black text-[#BD7657] tabular-nums">
                        {indexNum}
                      </span>
                      <span className="h-px w-8 bg-[#293239]/30" aria-hidden="true" />
                      <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#315C98]">
                        {study.discipline}
                      </span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-tight leading-[0.98] text-[#293239] text-balance">
                      {study.title}
                    </h3>

                    <p className="text-base font-medium text-[#2C373E] leading-relaxed">
                      {study.caption}
                    </p>

                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2C373E]/70">
                      {study.environment} · {study.attribution}
                    </p>

                    <div className="pt-2 flex flex-wrap gap-3">
                      <BorderlessCTA
                        label="INSPECT SURFACE"
                        onClick={() => setLightboxItem(study)}
                        tone="dark"
                        size="sm"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VERIFIED INSTAGRAM CHANNEL HIGHLIGHT (DEEP COBALT #315C98) */}
      <section className="bg-[#315C98] text-white py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex items-center gap-6">
              <img
                src={BRAND.originalProfileLogoPath}
                alt="Chavarin Coatings Official Instagram Profile Mark"
                className="w-24 h-24 sm:w-28 sm:h-28 object-cover shadow-2xl border-2 border-[#C9AD79] shrink-0"
              />
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#C9AD79]">
                  Verified Instagram Portfolio
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white mt-1">
                  {BRAND.instagramHandle}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-white/85 mt-1 tabular-nums">
                  {BRAND.instagramStats.posts} Posts · {BRAND.instagramStats.followers} Followers · San Diego County
                </p>
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base font-medium text-white/95 leading-relaxed">
                See real completed residential and commercial installations, job-site reels, and authentic finishes directly on our official Instagram channel.
              </p>
            </div>

            <div className="lg:col-span-3 flex lg:justify-end">
              <BorderlessCTA
                label="OPEN INSTAGRAM"
                href={BRAND.instagramUrl}
                external
                tone="light"
                size="md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT CHAVARIN COATINGS & SAN DIEGO COUNTY SERVICE AREA (ARCHITECTURAL IVORY #F8F5EF) */}
      <section id="about" className="bg-[#F8F5EF] text-[#293239] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#BD7657]">
                About Chavarin Coatings
              </p>
              <h2 className="font-display font-black uppercase tracking-tight leading-[0.95] text-[clamp(2.25rem,4.2vw,3.75rem)] text-balance">
                {BRAND.tagline}
              </h2>
              <p className="text-base sm:text-lg font-medium text-[#2C373E] leading-relaxed">
                Chavarin Coatings is a San Diego County architectural surface-finishing specialist dedicated to five core disciplines:{' '}
                <strong className="font-bold text-[#293239]">
                  Microcement, Venetian Plaster, Epoxy Floors, Waterproofing, and Concrete Coatings
                </strong>
                .
              </p>
              <p className="text-base text-[#2C373E]/85 leading-relaxed">
                Every project—whether an intimate residential wet-room, a custom living space feature wall, a collector garage, or a commercial concrete floor—receives methodical substrate preparation and architectural craftsmanship.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-8 border-t lg:border-t-0 lg:border-l-2 border-[#293239]/15 pt-8 lg:pt-0 lg:pl-12">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-[#BD7657] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#293239]">
                    Service Area: San Diego County
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-[#2C373E]/85 mt-1.5 leading-relaxed">
                    Serving residential homeowners, architects, interior designers, builders, and commercial properties throughout San Diego County, California.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-6 border-t border-[#293239]/15">
                <Instagram className="w-6 h-6 text-[#315C98] shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-4">
                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#293239]">
                    Direct Social Channel: {BRAND.instagramHandle}
                  </h3>
                  <p className="text-sm sm:text-base text-[#2C373E]/85 leading-relaxed">
                    Connect with us directly on Instagram or submit your complete project details in the quote form below.
                  </p>
                  <BorderlessCTA
                    label="REQUEST A PROJECT QUOTE"
                    onClick={scrollToEnquiry}
                    tone="cobalt"
                    size="md"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT ENQUIRY FORM (DEEP CHARCOAL #293239) */}
      <section id="project-enquiry" className="bg-[#293239] text-white py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4 space-y-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#C9AD79]">
                Project Quote &amp; Consultation
              </p>
              <h2 className="font-display font-black uppercase tracking-tight leading-[0.94] text-[clamp(2.35rem,4vw,3.65rem)] text-balance">
                Start Your Transformation
              </h2>
              <p className="text-base font-medium text-[#E6DCCD]/90 leading-relaxed">
                Share your project location in San Diego County, surface discipline, approximate square footage, and optional site photographs so we can review your scope accurately.
              </p>

              <div className="pt-6 border-t border-white/15 space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C9AD79]">
                  Primary Social Contact
                </p>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-base font-bold text-white hover:text-[#C9AD79] transition-colors"
                >
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
                <p className="text-xs text-white/65 leading-relaxed">
                  Serving San Diego County · Microcement, Venetian Plaster, Epoxy Floors, Waterproofing &amp; Concrete Coatings
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
};
