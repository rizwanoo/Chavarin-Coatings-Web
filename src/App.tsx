import React, { useCallback, useEffect, useState } from 'react';
import { PAGE_SEO, PageRoute } from './data/brandData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MicrocementVenetianPage } from './pages/MicrocementVenetianPage';
import { EpoxyConcretePage } from './pages/EpoxyConcretePage';
import { OurWorkContactPage } from './pages/OurWorkContactPage';

function resolveRouteFromPathname(pathname: string): PageRoute {
  if (pathname === '/microcement-venetian-plaster') return '/microcement-venetian-plaster';
  if (pathname === '/epoxy-waterproofing-concrete') return '/epoxy-waterproofing-concrete';
  if (pathname === '/our-work-contact') return '/our-work-contact';
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    resolveRouteFromPathname(window.location.pathname)
  );

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRouteFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update dynamic SEO title and meta descriptions per route
  useEffect(() => {
    const seo = PAGE_SEO[route];
    document.title = seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', seo.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);
  }, [route]);

  const handleNavigate = useCallback((nextRoute: PageRoute, anchorId?: string) => {
    const targetUrl = anchorId ? `${nextRoute}#${anchorId}` : nextRoute;
    if (window.location.pathname !== nextRoute || window.location.hash !== (anchorId ? `#${anchorId}` : '')) {
      window.history.pushState({}, '', targetUrl);
    }

    setRoute(nextRoute);

    requestAnimationFrame(() => {
      if (anchorId) {
        setTimeout(() => {
          const el = document.getElementById(anchorId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#2C373E]">
      <Navbar currentRoute={route} onNavigate={handleNavigate} />

      <main className="flex-1">
        {route === '/' && <HomePage onNavigate={handleNavigate} />}
        {route === '/microcement-venetian-plaster' && (
          <MicrocementVenetianPage onNavigate={handleNavigate} />
        )}
        {route === '/epoxy-waterproofing-concrete' && (
          <EpoxyConcretePage onNavigate={handleNavigate} />
        )}
        {route === '/our-work-contact' && (
          <OurWorkContactPage onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
