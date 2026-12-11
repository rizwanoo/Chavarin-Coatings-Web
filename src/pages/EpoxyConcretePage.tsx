import React, { useRef, useState } from 'react';
import { PageRoute, SURFACE_STUDIES } from '../data/brandData';
import { useArchitecturalAnimations } from '../hooks/useArchitecturalAnimations';
import { BorderlessCTA } from '../components/BorderlessCTA';
import { ArchitecturalImage } from '../components/ArchitecturalImage';

interface EpoxyConcretePageProps {
  onNavigate: (route: PageRoute, anchorId?: string) => void;
}

type EnvironmentZone =
  | 'Residential Living'
  | 'Garages & Collector Spaces'
  | 'Commercial Interiors'
  | 'Exterior Terraces & Decks';

const ZONE_GUIDANCE: Record<
  EnvironmentZone,
  {
    headline: string;
    summary: string;
    disciplines: string;
    considerations: string;
  }
> = {
  'Residential Living': {
    headline: 'Architectural Floors Built for Daily Living',
    summary:
      'Seamless concrete coatings and resinous finishes unify open floor plans with a clean, monolithic aesthetic free of grout lines.',
    disciplines: 'Concrete Coatings · Microcement · Epoxy Floors',
    considerations:
      'Thorough slab preparation ensures smooth transitions between living areas, kitchens, and hallways.',
  },
  'Garages & Collector Spaces': {
    headline: 'High-Depth Resinous & Metallic Epoxy Floors',
    summary:
      'Transform functional garages and private vehicle galleries into showroom-caliber environments with reflective, easy-to-clean epoxy flooring.',
    disciplines: 'Epoxy Floors · Concrete Coatings',
    considerations:
      'Mechanical concrete grinding creates proper substrate profile prior to multi-layer resin application.',
  },
  'Commercial Interiors': {
    headline: 'Durable Seamless Surfaces for Galleries, Studios & Retail',
    summary:
      'Commercial environments benefit from clean monolithic concrete coatings and seamless resinous floors built to handle steady foot traffic.',
    disciplines: 'Epoxy Floors · Concrete Coatings · Venetian Plaster',
    considerations:
      'Coordinated scheduling minimizes disruption while achieving architectural surface continuity.',
  },
  'Exterior Terraces & Decks': {
    headline: 'Coastal Waterproofing & Sealed Architectural Concrete',
    summary:
      'Protect balconies, pool decks, and rooftop terraces across San Diego County with dedicated waterproofing and exterior concrete coatings.',
    disciplines: 'Waterproofing · Concrete Coatings',
    considerations:
      'Moisture management and perimeter detailing safeguard exterior slabs exposed to sun and coastal air.',
  },
};

export const EpoxyConcretePage: React.FC<EpoxyConcretePageProps> = ({ onNavigate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  useArchitecturalAnimations(containerRef, '/epoxy-waterproofing-concrete');

  const [selectedZone, setSelectedZone] = useState<EnvironmentZone>('Garages & Collector Spaces');

  const epoxyStudy = SURFACE_STUDIES[3];
  const waterproofingStudy = SURFACE_STUDIES[4];
  const craftStudy = SURFACE_STUDIES[5];

  return (
    <div ref={containerRef} className="w-full overflow-x-clip">
      {/* FULL-BLEED HERO */}
      <section className="relative min-h-[78vh] w-full flex items-end pt-32 pb-16 sm:pb-20 bg-[#293239] overflow-hidden">
        <img
          src={epoxyStudy.image}
          alt={epoxyStudy.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#293239]/88 via-[#293239]/35 to-[#293239]/30"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-16 space-y-5">
          <p className="gsap-hero-stagger text-xs font-bold uppercase tracking-[0.22em] text-[#C9AD79]">
            Resinous Floors · Waterproofing · Concrete Finishes
          </p>
          <h1 className="gsap-hero-stagger font-display font-black uppercase tracking-tight leading-[0.94] text-white text-[clamp(2.45rem,5.5vw,5.15rem)] max-w-5xl text-balance">
            Epoxy Floors, Waterproofing &amp; Concrete Coatings
          </h1>
          <p className="gsap-hero-stagger text-base sm:text-lg text-[#F8F5EF]/90 max-w-2xl leading-relaxed">
            Architectural flooring, moisture-barrier protection, and concrete resurfacing engineered for San Diego County residential and commercial environments.
          </p>
          <div className="gsap-hero-stagger pt-2">
            <BorderlessCTA
              label="UPGRADE YOUR WALLS & FLOORS"
              onClick={() => onNavigate('/our-work-contact', 'project-enquiry')}
              tone="light"
              size="lg"
            />
          </div>
        </div>
      </section>

      {/* SECTION 1: EPOXY FLOORING (DEEP CHARCOAL #293239) */}
      <section id="epoxy-floors" className="bg-[#293239] text-white py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-14">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9AD79]">
                03 · Epoxy Flooring
              </p>
              <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.95] text-[clamp(2.2rem,4vw,3.75rem)] text-balance">
                Mirror-Depth Resinous &amp; Metallic Floors
              </h2>
            </div>
            <div className="lg:col-span-6 space-y-4">
              <p className="text-base text-[#E6DCCD]/90 leading-relaxed">
                From bespoke metallic epoxy systems in luxury garages and studios to clean commercial resinous floors, every slab is prepared for adhesion, depth, and visual clarity.
              </p>
              <BorderlessCTA
                label="GET YOUR PROJECT QUOTE"
                onClick={() => onNavigate('/our-work-contact', 'project-enquiry')}
                tone="light"
                size="md"
              />
            </div>
          </div>

          <div className="gsap-reveal">
            <ArchitecturalImage
              src={epoxyStudy.image}
              alt={epoxyStudy.alt}
              className="aspect-[16/9] w-full"
              imgClassName="gsap-parallax"
              caption={epoxyStudy.caption}
              attribution={epoxyStudy.attribution}
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: WATERPROOFING (ARCHITECTURAL IVORY #F8F5EF) */}
      <section id="waterproofing" className="bg-[#F8F5EF] text-[#293239] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <ArchitecturalImage
                src={waterproofingStudy.image}
                alt={waterproofingStudy.alt}
                className="aspect-[4/3] w-full"
                caption={waterproofingStudy.caption}
                attribution={waterproofingStudy.attribution}
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#315C98]">
                04 · Waterproofing
              </p>
              <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.96] text-[clamp(2.2rem,3.8vw,3.5rem)] text-balance">
                Architectural Moisture Protection
              </h2>
              <p className="text-base text-[#2C373E] leading-relaxed">
                Water intrusion compromises structural slabs, elevated decks, and interior substrates. Chavarin Coatings installs waterproofing protection tailored to coastal balconies, exterior terraces, and wet architectural zones across San Diego County.
              </p>
              <div className="pt-2">
                <BorderlessCTA
                  label="TALK TO CHAVARIN COATINGS"
                  onClick={() => onNavigate('/our-work-contact', 'project-enquiry')}
                  tone="cobalt"
                  size="md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CONCRETE COATINGS & SURFACE ZONE EXPLORER (WARM LIMESTONE #E6DCCD) */}
      <section id="concrete-coatings" className="bg-[#E6DCCD] text-[#293239] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 space-y-16">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#BD7657]">
                05 · Concrete Coatings
              </p>
              <h2 className="font-display font-extrabold uppercase tracking-tight leading-[0.96] text-[clamp(2.2rem,3.8vw,3.5rem)] text-balance">
                Refined Architectural Concrete Resurfacing
              </h2>
              <p className="text-base text-[#2C373E] leading-relaxed">
                Existing concrete slabs hold architectural potential. Through disciplined surface profiling, crack remediation, and seamless concrete coatings, dated slabs become clean contemporary planes.
              </p>
              <BorderlessCTA
                label="START YOUR TRANSFORMATION"
                onClick={() => onNavigate('/our-work-contact', 'project-enquiry')}
                tone="terracotta"
                size="lg"
              />
            </div>

            <div className="lg:col-span-6">
              <ArchitecturalImage
                src={craftStudy.image}
                alt={craftStudy.alt}
                className="aspect-[3/4] max-h-[540px] w-full"
                caption="Deliberate surface preparation and layered finish installation."
                attribution={craftStudy.attribution}
              />
            </div>
          </div>

          {/* Interactive Environment Scope Selector (Zero Cards — Open Hairline Layout) */}
          <div className="gsap-reveal pt-14 border-t border-[#293239]/20 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#315C98]">
                  Architectural Environment Guide
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight mt-2">
                  Select Your Space Type
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {(Object.keys(ZONE_GUIDANCE) as EnvironmentZone[]).map((zone) => (
                  <button
                    key={zone}
                    type="button"
                    onClick={() => setSelectedZone(zone)}
                    aria-pressed={selectedZone === zone}
                    className={`rounded-full px-5 py-2.5 min-h-[42px] text-xs font-extrabold uppercase tracking-[0.08em] cursor-pointer transition-all duration-200 ${
                      selectedZone === zone
                        ? 'bg-[#293239] text-white shadow-md'
                        : 'bg-[#F8F5EF]/80 text-[#2C373E] hover:bg-[#BD7657] hover:text-white'
                    }`}
                  >
                    {zone}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
              <div className="lg:col-span-7 space-y-3">
                <h4 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#293239]">
                  {ZONE_GUIDANCE[selectedZone].headline}
                </h4>
                <p className="text-base text-[#2C373E] leading-relaxed">
                  {ZONE_GUIDANCE[selectedZone].summary}
                </p>
              </div>
              <div className="lg:col-span-5 space-y-4 border-t lg:border-t-0 lg:border-l border-[#293239]/20 pt-4 lg:pt-0 lg:pl-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#BD7657]">
                    Relevant Disciplines
                  </p>
                  <p className="text-sm font-semibold text-[#293239] mt-1">
                    {ZONE_GUIDANCE[selectedZone].disciplines}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#315C98]">
                    Installation Focus
                  </p>
                  <p className="text-sm text-[#2C373E]/85 mt-1 leading-relaxed">
                    {ZONE_GUIDANCE[selectedZone].considerations}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
