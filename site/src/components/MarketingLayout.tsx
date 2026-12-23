import { Outlet } from 'react-router';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollManager } from './ScrollManager';

export function MarketingLayout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-surface-raised focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Navbar />
      {/* the full-width hairlines on the landing page reach past the column, so the page clips sideways instead of scrolling */}
      <main id="main" className="overflow-x-clip">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
