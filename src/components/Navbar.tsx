import React, { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PageRoute } from '../data/brandData';
import { BrandLogo } from './BrandLogo';
import { BorderlessCTA } from './BorderlessCTA';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, anchorId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'microcement' | 'epoxy' | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 42);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (route: PageRoute, anchorId?: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route, anchorId);
  };

  // Transparent over hero initially; smooth ivory transition on scroll
  const isLightHeader = scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        isLightHeader
          ? 'bg-[#F8F5EF]/96 backdrop-blur-md border-b border-[#293239]/12 shadow-sm'
          : 'bg-gradient-to-b from-[#181C20]/75 via-[#181C20]/35 to-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-24 flex items-center justify-between gap-6">
        {/* Zone 1: Noticeably LARGE original Chavarin Coatings Logo */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          className="border-0 bg-transparent p-0 cursor-pointer shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9AD79]"
          aria-label="Chavarin Coatings Home"
        >
          <BrandLogo
            variant="dark-box"
            size="nav-desktop"
            className="hidden sm:block shadow-md transition-transform duration-300 hover:scale-[1.02]"
          />
          <BrandLogo
            variant="dark-box"
            size="nav-mobile"
            className="block sm:hidden shadow-md"
          />
        </button>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className={`hidden xl:flex items-center gap-7 text-[13px] font-bold tracking-[0.09em] uppercase ${
            isLightHeader ? 'text-[#293239]' : 'text-white'
          }`}
        >
          <button
            type="button"
            onClick={() => handleLinkClick('/')}
            className={`border-0 bg-transparent py-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
              currentRoute === '/'
                ? isLightHeader
                  ? 'text-[#BD7657]'
                  : 'text-[#C9AD79]'
                : isLightHeader
                ? 'hover:text-[#BD7657]'
                : 'hover:text-[#C9AD79]'
            }`}
          >
            HOME
          </button>

          {/* Microcement Dropdown with seamless hover bridge */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('microcement')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => handleLinkClick('/microcement-venetian-plaster', 'microcement')}
              aria-expanded={openDropdown === 'microcement'}
              className={`border-0 bg-transparent py-2 cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1 transition-colors ${
                currentRoute === '/microcement-venetian-plaster'
                  ? isLightHeader
                    ? 'text-[#BD7657]'
                    : 'text-[#C9AD79]'
                  : isLightHeader
                  ? 'hover:text-[#BD7657]'
                  : 'hover:text-[#C9AD79]'
              }`}
            >
              <span>MICROCEMENT</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            </button>

            {openDropdown === 'microcement' && (
              /* Invisible pt-3 bridge keeps hover continuous from trigger into menu */
              <div className="absolute left-0 top-full pt-3 min-w-[260px] z-50">
                <div className="bg-[#293239] text-white py-4 px-6 shadow-2xl border-t-2 border-[#C9AD79] flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/microcement-venetian-plaster', 'microcement')}
                    className="border-0 bg-transparent text-left text-xs font-bold tracking-[0.08em] uppercase text-white hover:text-[#C9AD79] py-1.5 cursor-pointer transition-colors"
                  >
                    Seamless Microcement
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/microcement-venetian-plaster', 'wet-rooms')}
                    className="border-0 bg-transparent text-left text-xs font-bold tracking-[0.08em] uppercase text-white/85 hover:text-[#C9AD79] py-1.5 cursor-pointer transition-colors"
                  >
                    Wet-Rooms & Bathrooms
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/microcement-venetian-plaster', 'venetian-plaster')}
                    className="border-0 bg-transparent text-left text-xs font-bold tracking-[0.08em] uppercase text-white/85 hover:text-[#C9AD79] py-1.5 cursor-pointer transition-colors"
                  >
                    Venetian Plaster Walls
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('/microcement-venetian-plaster', 'venetian-plaster')}
            className={`border-0 bg-transparent py-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
              isLightHeader ? 'hover:text-[#BD7657]' : 'hover:text-[#C9AD79]'
            }`}
          >
            VENETIAN PLASTER
          </button>

          {/* Epoxy & Concrete Dropdown with seamless hover bridge */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('epoxy')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() => handleLinkClick('/epoxy-waterproofing-concrete', 'epoxy-floors')}
              aria-expanded={openDropdown === 'epoxy'}
              className={`border-0 bg-transparent py-2 cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1 transition-colors ${
                currentRoute === '/epoxy-waterproofing-concrete'
                  ? isLightHeader
                    ? 'text-[#BD7657]'
                    : 'text-[#C9AD79]'
                  : isLightHeader
                  ? 'hover:text-[#BD7657]'
                  : 'hover:text-[#C9AD79]'
              }`}
            >
              <span>EPOXY & CONCRETE</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            </button>

            {openDropdown === 'epoxy' && (
              <div className="absolute left-0 top-full pt-3 min-w-[260px] z-50">
                <div className="bg-[#293239] text-white py-4 px-6 shadow-2xl border-t-2 border-[#C9AD79] flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/epoxy-waterproofing-concrete', 'epoxy-floors')}
                    className="border-0 bg-transparent text-left text-xs font-bold tracking-[0.08em] uppercase text-white hover:text-[#C9AD79] py-1.5 cursor-pointer transition-colors"
                  >
                    Epoxy Flooring
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/epoxy-waterproofing-concrete', 'waterproofing')}
                    className="border-0 bg-transparent text-left text-xs font-bold tracking-[0.08em] uppercase text-white/85 hover:text-[#C9AD79] py-1.5 cursor-pointer transition-colors"
                  >
                    Waterproofing Systems
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('/epoxy-waterproofing-concrete', 'concrete-coatings')}
                    className="border-0 bg-transparent text-left text-xs font-bold tracking-[0.08em] uppercase text-white/85 hover:text-[#C9AD79] py-1.5 cursor-pointer transition-colors"
                  >
                    Concrete Coatings
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleLinkClick('/our-work-contact', 'portfolio')}
            className={`border-0 bg-transparent py-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
              currentRoute === '/our-work-contact'
                ? isLightHeader
                  ? 'text-[#BD7657]'
                  : 'text-[#C9AD79]'
                : isLightHeader
                ? 'hover:text-[#BD7657]'
                : 'hover:text-[#C9AD79]'
            }`}
          >
            OUR WORK
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('/our-work-contact', 'project-enquiry')}
            className={`border-0 bg-transparent py-2 cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
              isLightHeader ? 'hover:text-[#BD7657]' : 'hover:text-[#C9AD79]'
            }`}
          >
            CONTACT
          </button>
        </nav>

        {/* Zone 3: Prominent Borderless Quote CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden md:block">
            <BorderlessCTA
              label="REQUEST A PROJECT QUOTE"
              onClick={() => handleLinkClick('/our-work-contact', 'project-enquiry')}
              tone="terracotta"
              size="sm"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`xl:hidden border-0 bg-transparent p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center cursor-pointer ${
              isLightHeader ? 'text-[#293239]' : 'text-white'
            }`}
          >
            {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#293239] text-white border-t border-white/10 px-6 py-8 shadow-2xl">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => handleLinkClick('/')}
              className="border-0 bg-transparent text-left font-display text-2xl font-extrabold tracking-tight uppercase py-1 text-white hover:text-[#C9AD79] cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('/microcement-venetian-plaster', 'microcement')}
              className="border-0 bg-transparent text-left font-display text-2xl font-extrabold tracking-tight uppercase py-1 text-white hover:text-[#C9AD79] cursor-pointer"
            >
              Microcement & Venetian Plaster
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('/epoxy-waterproofing-concrete', 'epoxy-floors')}
              className="border-0 bg-transparent text-left font-display text-2xl font-extrabold tracking-tight uppercase py-1 text-white hover:text-[#C9AD79] cursor-pointer"
            >
              Epoxy, Waterproofing & Concrete
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('/our-work-contact', 'portfolio')}
              className="border-0 bg-transparent text-left font-display text-2xl font-extrabold tracking-tight uppercase py-1 text-white hover:text-[#C9AD79] cursor-pointer"
            >
              Our Work & About
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('/our-work-contact', 'project-enquiry')}
              className="border-0 bg-transparent text-left font-display text-2xl font-extrabold tracking-tight uppercase py-1 text-[#C9AD79] cursor-pointer"
            >
              Contact & Quote
            </button>

            <div className="pt-4 mt-2 border-t border-white/15">
              <BorderlessCTA
                label="REQUEST A PROJECT QUOTE"
                onClick={() => handleLinkClick('/our-work-contact', 'project-enquiry')}
                tone="light"
                size="md"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
