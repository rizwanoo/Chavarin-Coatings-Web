import React, { useRef, useState } from 'react';
import { PageRoute, SURFACE_STUDIES } from '../data/brandData';
import { useArchitecturalAnimations } from '../hooks/useArchitecturalAnimations';
import { BorderlessCTA } from '../components/BorderlessCTA';
import { ArchitecturalImage } from '../components/ArchitecturalImage';

interface MicrocementVenetianPageProps {
  onNavigate: (route: PageRoute, anchorId?: string) => void;
}

export const MicrocementVenetianPage: React.FC<MicrocementVenetianPageProps> = ({
  onNavigate,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  useArchitecturalAnimations(containerRef, '/microcement-venetian-plaster');

  // Interactive directional daylight angle preview for mineral wall depth
  const [lightAngle, setLightAngle] = useState<number>(38);

  const microcementLiving = SURFACE_STUDIES[0];
  const microcementBath = SURFACE_STUDIES[1];
  const venetianSalon = SURFACE_STUDIES[2];
  const craftTrowel = SURFACE_STUDIES[5];

  return (
    <div ref={containerRef} className="w-full overflow-x-clip">
      {/* FULL-BLEED EDITORIAL HERO */}
      <section className="relative min-h-[78vh] w-full flex items-end pt-32 pb-16 sm:pb-20 bg-[#293239] overflow-hidden">
        <img
          src={microcementBath.image}
          alt={microcementBath.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#293239]/85 via-[#293239]/35 to-[#293239]/35"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16 space-y-5">
          <p className="gsap-hero-stagger text-xs font-bold uppercase tracking-[0.22em] text-[#C9AD79]">
            Architectural Mineral Finishes · San Diego County
          </p>
          <h1 className="gsap-hero-stagger font-display font-black uppercase tracking-tight leading-[0.94] text-white text-[clamp(2.5rem,5.6vw,5.25rem)] max-w-5xl text-balance">
            Microcement &amp; Venetian Plaster
          </h1>
          <p className="gsap-hero-stagger text-base sm:text-lg text-[#F8F5EF]/90 max-w-2xl leading-relaxed">
            Seamless cementitious planes and hand-burnished lime plaster walls crafted for quiet architectural clarity across luxury residences and hospitality interiors.
          </p>
          <div className="gsap-hero-stagger pt-2">
            <BorderlessCTA
              label="TRANSFORM YOUR SPACE"
              onClick={() => onNavigate('/our-work-contact', 'project-enquiry')}
              tone="light"
              size="lg"
            />
          </div>
        </div>
      </section>

      {/* CHAPTER 1: MICROCEMENT (ARCHITECTURAL IVORY #F8F5EF) */}
      <section id="microcement" className="bg-[#F8F5EF] text-[#293239] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-20">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#BD7657]">
                01 · Seamless Microcement
              </p>
              <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.96] text-[clamp(2.15rem,3.8vw,3.5rem)] text-balance">
                One Continuous Surface Across Floors &amp; Walls
              </h2>
              <p className="text-base text-[#2C373E] leading-relaxed">
                Microcement is a thin-layer mineral coating applied directly over properly prepared architectural substrates to achieve an uninterrupted, joint-free aesthetic.
              </p>
              <p className="text-base text-[#2C373E]/85 leading-relaxed">
                Unlike segmented tile or plank flooring, a continuous microcement envelope lets room geometry, custom millwork, and natural coastal light take center stage.
              </p>
              <div className="pt-2">
                <BorderlessCTA
                  label="GET YOUR PROJECT QUOTE"
                  onClick={() => onNavigate('/our-work-contact', 'project-enquiry')}
                  tone="dark"
                  size="md"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <ArchitecturalImage
                src={microcementLiving.image}
                alt={microcementLiving.alt}
                className="aspect-[16/9] w-full"
                imgClassName="gsap-parallax"
                caption={microcementLiving.caption}
                attribution={microcementLiving.attribution}
              />
            </div>
          </div>

          {/* Wet-Rooms & Architectural Applications (Split Reversed) */}
          <div id="wet-rooms" className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pt-8 border-t border-[#293239]/12">
            <div className="lg:col-span-6">
              <ArchitecturalImage
                src={microcementBath.image}
                alt={microcementBath.alt}
                className="aspect-[4/3] w-full"
                caption={microcementBath.caption}
                attribution={microcementBath.attribution}
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#315C98]">
                Wet-Rooms · Showers · Architectural Surfaces
              </p>
              <h3 className="font-display font-extrabold uppercase tracking-tight leading-[0.98] text-3xl sm:text-4xl text-balance">
                Calm, Zero-Grout Sanctuaries
              </h3>
              <div className="space-y-4 border-t border-[#293239]/15 pt-5">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#293239]/10 pb-3">
                  <span className="font-display text-lg font-bold uppercase">Floors &amp; Staircases</span>
                  <span className="text-sm text-[#2C373E]/75">Continuous living plane</span>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#293239]/10 pb-3">
                  <span className="font-display text-lg font-bold uppercase">Bathrooms &amp; Showers</span>
                  <span className="text-sm text-[#2C373E]/75">Monolithic wet-room envelope</span>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#293239]/10 pb-3">
                  <span className="font-display text-lg font-bold uppercase">Feature Walls &amp; Hearths</span>
                  <span className="text-sm text-[#2C373E]/75">Subtle hand-troweled mineral texture</span>
                </div>
              </div>

              <div className="pt-2">
                <BorderlessCTA
                  label="TALK TO CHAVARIN COATINGS"
                  onClick={() => onNavigate('/our-work-contact', 'project-enquiry')}
                  tone="terracotta"
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 2: VENETIAN PLASTER (DEEP CHARCOAL #293239 + WARM LIMESTONE #E6DCCD) */}
      <section id="venetian-plaster" className="bg-[#293239] text-white py-24 lg:py-32">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9AD79]">
                02 · Venetian Plaster
              </p>
              <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.95] text-[clamp(2.3rem,4.4vw,4rem)] text-balance">
                Tactile Depth, Mineral Movement &amp; Soft Burnish
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#E6DCCD]/90 leading-relaxed">
                Hand-applied in layered mineral passes, Venetian plaster transforms flat drywall into an architectural material with visual depth, soft sheen, and nuanced tonal variation.
              </p>
            </div>
          </div>

          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8">
              <ArchitecturalImage
                src={venetianSalon.image}
                alt={venetianSalon.alt}
                className="aspect-[4/3] w-full"
                caption={venetianSalon.caption}
                attribution={venetianSalon.attribution}
              />
            </div>

            <div className="lg:col-span-4 space-y-8">
              <ArchitecturalImage
                src={craftTrowel.image}
                alt={craftTrowel.alt}
                className="aspect-[3/4] w-full"
                caption={craftTrowel.caption}
                attribution={craftTrowel.attribution}
              />
              <BorderlessCTA
                label="DISCOVER LUXURY FINISHES"
                onClick={() => onNavigate('/our-work-contact', 'project-enquiry')}
                tone="light"
                size="md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE LIGHT & TEXTURE ANGLE STUDY (WARM LIMESTONE #E6DCCD) */}
      <section className="bg-[#E6DCCD] text-[#293239] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#BD7657]">
                Material &amp; Daylight Interaction
              </p>
              <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.98] text-3xl sm:text-4xl text-balance">
                How Hand-Troweled Surfaces Respond to Light
              </h2>
              <p className="text-base text-[#2C373E] leading-relaxed">
                Unlike flat latex paint, mineral plaster and microcement reflect shifting coastal daylight across subtle trowel ridges. Adjust the grazing light angle below to observe directional sheen movement.
              </p>

              <div className="pt-2 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.15em] text-[#293239]">
                  <label htmlFor="daylight-angle-slider">Grazing Light Angle</label>
                  <span className="tabular-nums text-[#BD7657]">{lightAngle}°</span>
                </div>
                <input
                  id="daylight-angle-slider"
                  type="range"
                  min={15}
                  max={165}
                  value={lightAngle}
                  onChange={(e) => setLightAngle(Number(e.target.value))}
                  className="w-full accent-[#BD7657] cursor-pointer"
                />
              </div>

              <div className="pt-3">
                <BorderlessCTA
                  label="START YOUR TRANSFORMATION"
                  onClick={() => onNavigate('/our-work-contact', 'project-enquiry')}
                  tone="dark"
                  size="lg"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                className="w-full aspect-[16/10] relative overflow-hidden transition-all duration-300"
                style={{
                  background: `
                    radial-gradient(circle at ${Math.round((lightAngle / 180) * 100)}% 28%, rgba(255,255,255,0.72) 0%, rgba(201,173,121,0.22) 38%, rgba(41,50,57,0.16) 85%),
                    linear-gradient(${lightAngle}deg, #D8CBB8 0%, #EFE8DC 46%, #CBBBA4 100%)
                  `,
                }}
              >
                <div className="absolute bottom-6 left-6 right-6 flex items-baseline justify-between text-xs uppercase tracking-[0.16em] text-[#293239]/80 font-semibold">
                  <span>Interactive Mineral Sheen Simulation</span>
                  <span className="tabular-nums">Azimuth {lightAngle}°</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
