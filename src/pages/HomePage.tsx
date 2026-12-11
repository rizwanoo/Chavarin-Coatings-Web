import React, { useRef } from 'react';
import { Instagram } from 'lucide-react';
import { BRAND, CONFIRMED_SERVICES, PageRoute, SURFACE_STUDIES } from '../data/brandData';
import { useArchitecturalAnimations } from '../hooks/useArchitecturalAnimations';
import { BorderlessCTA } from '../components/BorderlessCTA';
import { ArchitecturalImage } from '../components/ArchitecturalImage';

interface HomePageProps {
  onNavigate: (route: PageRoute, anchorId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  useArchitecturalAnimations(containerRef, '/');

  const heroStudy = SURFACE_STUDIES[0];
  const microcementStudy = SURFACE_STUDIES[1];
  const venetianStudy = SURFACE_STUDIES[2];
  const epoxyStudy = SURFACE_STUDIES[3];
  const waterproofingStudy = SURFACE_STUDIES[4];
  const craftStudy = SURFACE_STUDIES[5];

  return (
    <div ref={containerRef} className="w-full overflow-x-clip">
      {/* 1. FULL-BLEED CINEMATIC ARCHITECTURAL HERO */}
      <section className="relative min-h-[92vh] lg:min-h-screen w-full flex items-end pt-28 pb-16 sm:pb-24 overflow-hidden bg-[#293239]">
        <img
          src={heroStudy.image}
          alt={heroStudy.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Subtle localized directional readability gradient — preserves sunlit surface photography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-[#293239]/80 via-[#293239]/30 to-transparent"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16">
          <div className="max-w-4xl space-y-6">
            <p className="gsap-hero-stagger text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-[#E6DCCD]">
              San Diego County · Architectural Surface Finishes
            </p>
            <h1 className="gsap-hero-stagger font-display font-black uppercase tracking-tight leading-[0.94] text-white text-[clamp(2.85rem,6.4vw,5.75rem)] text-balance">
              SURFACES THAT
              <br />
              DEFINE LUXURY.
            </h1>
            <p className="gsap-hero-stagger text-base sm:text-lg lg:text-xl text-[#F8F5EF]/95 leading-relaxed max-w-2xl font-normal">
              Premium microcement, Venetian plaster, epoxy flooring and concrete coating solutions that transform residential and commercial spaces throughout San Diego County.
            </p>

            <div className="gsap-hero-stagger pt-3 flex flex-wrap items-center gap-4">
              <BorderlessCTA
                label="TRANSFORM YOUR SPACE"
                onClick={() => onNavigate('/our-work-contact', 'project-enquiry')}
                tone="light"
                size="lg"
              />
              <BorderlessCTA
                label="EXPLORE OUR FINISHES"
                onClick={() => onNavigate('/microcement-venetian-plaster')}
                tone="outline-light"
                size="lg"
              />
            </div>
          </div>

          <p className="mt-10 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
            Visual Shown: {heroStudy.attribution} · Seamless Microcement Interior
          </p>
        </div>
      </section>

      {/* HORIZONTAL ARCHITECTURAL DISCIPLINE MARQUEE */}
      <div className="bg-[#293239] text-[#E6DCCD] py-4 border-y border-white/10 overflow-hidden select-none">
        <div className="animate-marquee-slow text-xs sm:text-sm font-bold uppercase tracking-[0.22em]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10 shrink-0">
              <span>Microcement</span>
              <span aria-hidden="true" className="text-[#C9AD79]">·</span>
              <span>Venetian Plaster</span>
              <span aria-hidden="true" className="text-[#C9AD79]">·</span>
              <span>Epoxy Floors</span>
              <span aria-hidden="true" className="text-[#C9AD79]">·</span>
              <span>Waterproofing</span>
              <span aria-hidden="true" className="text-[#C9AD79]">·</span>
              <span>Concrete Coatings</span>
              <span aria-hidden="true" className="text-[#C9AD79]">·</span>
              <span>Serving San Diego County</span>
              <span aria-hidden="true" className="text-[#C9AD79]">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. BRAND INTRODUCTION & FIVE DISCIPLINES (WARM LIMESTONE #E6DCCD — ZERO CARDS) */}
      <section className="bg-[#E6DCCD] text-[#293239] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#BD7657]">
                Beyond Ordinary. Beautifully Finished.
              </p>
              <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.98] text-[clamp(2.15rem,4vw,3.6rem)] text-balance">
                Architectural Surfaces Crafted for San Diego County
              </h2>
              <p className="text-base text-[#2C373E] leading-relaxed">
                {BRAND.tagline} Every wall, wet-room, floor, and exterior terrace is treated as a permanent architectural plane—executed with disciplined preparation, hand-troweled texture, and clean contemporary restraint.
              </p>
              <div className="pt-2">
                <BorderlessCTA
                  label="TALK TO CHAVARIN COATINGS"
                  onClick={() => onNavigate('/our-work-contact', 'project-enquiry')}
                  tone="dark"
                  size="md"
                />
              </div>
            </div>

            {/* Clean Editorial Hairline Index — ZERO cards or tiles */}
            <div className="lg:col-span-7 border-t border-[#293239]/20">
              {CONFIRMED_SERVICES.map((service) => (
                <div
                  key={service.number}
                  className="py-6 border-b border-[#293239]/20 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 group"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-display text-sm font-extrabold text-[#BD7657] tabular-nums">
                      {service.number}.
                    </span>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#293239] group-hover:text-[#315C98] transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-sm sm:text-base text-[#2C373E]/85 mt-1.5 max-w-xl leading-relaxed">
                        {service.summary}
                      </p>
                    </div>
                  </div>
                  <BorderlessCTA
                    label="VIEW"
                    onClick={() => onNavigate(service.route, service.anchor)}
                    tone="cobalt"
                    size="sm"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. MICROCEMENT SHOWCASE (ARCHITECTURAL IVORY #F8F5EF — ASYMMETRIC SPLIT) */}
      <section className="bg-[#F8F5EF] text-[#293239] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <ArchitecturalImage
                src={microcementStudy.image}
                alt={microcementStudy.alt}
                className="aspect-[4/3] w-full"
                imgClassName="gsap-parallax"
                caption={microcementStudy.caption}
                attribution={microcementStudy.attribution}
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#315C98]">
                01 · Microcement Installations
              </p>
              <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.96] text-[clamp(2.25rem,3.8vw,3.5rem)] text-balance">
                Monolithic Continuity Without Grout Lines
              </h2>
              <p className="text-base text-[#2C373E] leading-relaxed">
                From coastal spa bathrooms and seamless shower enclosures to expansive open-concept living floors, microcement unifies walls, ledges, and floors into one calm architectural surface.
              </p>
              <p className="text-sm text-[#2C373E]/80 leading-relaxed">
                Designed for residential renovations and custom architectural builds seeking quiet mineral depth and effortless visual flow.
              </p>
              <div className="pt-3">
                <BorderlessCTA
                  label="DISCOVER LUXURY FINISHES"
                  onClick={() => onNavigate('/microcement-venetian-plaster', 'microcement')}
                  tone="terracotta"
                  size="lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. VENETIAN PLASTER & ARTISAN TROWEL COMPOSITION (DEEP CHARCOAL #293239) */}
      <section className="bg-[#293239] text-white py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-end mb-14">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9AD79]">
                02 · Venetian Plaster & Hand-Troweled Walls
              </p>
              <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.95] text-[clamp(2.35rem,4.5vw,4.1rem)] text-balance">
                Walls That Catch Coastal Daylight
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#E6DCCD]/90 leading-relaxed">
                True Venetian plaster cannot be rolled or rushed. Each pass of the steel trowel builds subtle tonal movement—turning living rooms, dining salons, and entryways into living architectural focal walls.
              </p>
            </div>
          </div>

          {/* Overlapping Editorial Photography Composition */}
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8">
              <ArchitecturalImage
                src={venetianStudy.image}
                alt={venetianStudy.alt}
                className="aspect-[4/3] w-full"
                caption={venetianStudy.caption}
                attribution={venetianStudy.attribution}
              />
            </div>

            <div className="lg:col-span-4 lg:-ml-16 relative z-10 space-y-6">
              <ArchitecturalImage
                src={craftStudy.image}
                alt={craftStudy.alt}
                className="aspect-[3/4] w-full shadow-2xl"
                caption={craftStudy.caption}
                attribution={craftStudy.attribution}
              />
              <div className="pt-2">
                <BorderlessCTA
                  label="EXPLORE MICROCEMENT & PLASTER"
                  onClick={() => onNavigate('/microcement-venetian-plaster', 'venetian-plaster')}
                  tone="light"
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. EPOXY FLOORING, WATERPROOFING & CONCRETE COATINGS (FULL-BLEED SEQUENCE) */}
      <section className="bg-[#F8F5EF] text-[#293239] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
          <div className="gsap-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-[#293239]/15 pb-10">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#BD7657]">
                03 · 04 · 05 — Floors, Waterproofing & Concrete
              </p>
              <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.96] text-[clamp(2.2rem,4vw,3.75rem)] text-balance">
                Engineered Resinous Floors & Exterior Protection
              </h2>
            </div>
            <BorderlessCTA
              label="UPGRADE YOUR WALLS & FLOORS"
              onClick={() => onNavigate('/epoxy-waterproofing-concrete')}
              tone="dark"
              size="md"
            />
          </div>

          {/* Full-width Metallic Epoxy Panorama */}
          <div className="gsap-reveal">
            <ArchitecturalImage
              src={epoxyStudy.image}
              alt={epoxyStudy.alt}
              className="aspect-[16/9] lg:aspect-[21/9] w-full"
              imgClassName="gsap-parallax"
              caption={epoxyStudy.caption}
              attribution={epoxyStudy.attribution}
            />
          </div>

          {/* Asymmetric Split: Waterproofing & Concrete Coatings */}
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pt-4">
            <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#315C98]">
                Waterproofing & Concrete Coatings
              </p>
              <h3 className="font-display font-extrabold uppercase tracking-tight leading-[0.98] text-3xl sm:text-4xl text-balance">
                Built for San Diego Coastal Sun, Salt & Traffic
              </h3>
              <p className="text-base text-[#2C373E] leading-relaxed">
                From mirror-depth metallic epoxy showrooms and residential garages to sealed exterior concrete terraces and waterproofing barriers, every horizontal slab receives thorough mechanical surface preparation before a drop of coating is laid.
              </p>
              <div className="flex flex-wrap gap-8 pt-2">
                <BorderlessCTA
                  label="EXPLORE EPOXY & CONCRETE"
                  onClick={() => onNavigate('/epoxy-waterproofing-concrete')}
                  tone="cobalt"
                  size="md"
                />
                <BorderlessCTA
                  label="GET YOUR PROJECT QUOTE"
                  onClick={() => onNavigate('/our-work-contact', 'project-enquiry')}
                  tone="terracotta"
                  size="md"
                />
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <ArchitecturalImage
                src={waterproofingStudy.image}
                alt={waterproofingStudy.alt}
                className="aspect-[4/3] w-full"
                caption={waterproofingStudy.caption}
                attribution={waterproofingStudy.attribution}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. VERIFIED BRAND PRESENCE & INSTAGRAM SHOWCASE (@chavarin_coatings) */}
      <section className="bg-[#E6DCCD] text-[#293239] py-20 lg:py-24 border-t border-[#293239]/12">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4 flex items-center gap-6">
              <img
                src={BRAND.originalProfileLogoPath}
                alt="Original Chavarin Coatings Instagram Profile Emblem"
                className="w-28 h-28 sm:w-32 sm:h-32 object-cover shadow-lg shrink-0"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#BD7657]">
                  Verified Instagram
                </p>
                <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#293239] mt-1">
                  {BRAND.instagramHandle}
                </p>
                <p className="text-xs sm:text-sm text-[#2C373E]/80 mt-1 tabular-nums">
                  {BRAND.instagramStats.posts} Posts · {BRAND.instagramStats.followers} Followers · {BRAND.instagramStats.following} Following
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#293239] text-balance">
                Inspect Live Completed Job Reels & Site Photographs on Instagram
              </h2>
              <p className="text-sm sm:text-base text-[#2C373E]/85 mt-2 leading-relaxed">
                The architectural renders above illustrate material depth and spatial direction. Follow and browse our official Instagram feed for active San Diego County installations and completed finishes.
              </p>
            </div>

            <div className="lg:col-span-3 flex lg:justify-end">
              <BorderlessCTA
                label="VIEW @CHAVARIN_COATINGS"
                href={BRAND.instagramUrl}
                external
                tone="dark"
                size="md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLOSING CONVERSION BAND (TERRACOTTA #BD7657) */}
      <section className="bg-[#BD7657] text-white py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F8F5EF]/90">
              Residential & Commercial Projects · San Diego County
            </p>
            <h2 className="font-display font-black uppercase tracking-tight leading-[0.95] text-[clamp(2.25rem,4.5vw,4rem)] text-balance">
              Ready to Transform Your Walls, Floors & Exterior Surfaces?
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start gap-4 shrink-0">
            <BorderlessCTA
              label="START YOUR TRANSFORMATION"
              onClick={() => onNavigate('/our-work-contact', 'project-enquiry')}
              tone="dark"
              size="lg"
            />
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#F8F5EF]/90 hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              <span>Connect via {BRAND.instagramHandle}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
