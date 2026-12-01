import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useSite } from '../context/SiteContext';

const MAIN_NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'AI Services', to: '/ai-services' },
  { label: 'Industries', to: '/industries' },
  { label: 'AI Products', to: '/ai-products' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Resources', to: '/resources' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { contactConfig } = useSite();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const phoneDigits = contactConfig.phone.replace(/[^0-9+]/g, '') || '2158014924';

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      {/* Sticky single-row 3-zone top navigation bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand wordmark (single-line, zero subtitles/badges) */}
          <Link
            to="/"
            aria-label="AI Services Near Me Home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-md"
          >
            <BrandLogo variant="horizontal" surface="light" />
          </Link>

          {/* Zone 2: Clean single-line typography nav links */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-5 text-[13.5px] font-medium text-slate-600"
          >
            {MAIN_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#071426] border-[#2563EB] font-semibold'
                      : 'border-transparent hover:text-[#071426] hover:border-slate-300'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single prominent primary action + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/book-consultation"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
            >
              Book a Free AI Consultation
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#071426] hover:bg-slate-50 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="xl:hidden bg-white border-t border-slate-200 px-4 sm:px-6 py-4 shadow-lg"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {MAIN_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F1F5F9] text-[#071426] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#071426]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/automotive-ai-bdc"
                className={({ isActive }) =>
                  `block px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F1F5F9] text-[#071426] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#071426]'
                  }`
                }
              >
                Automotive AI BDC
              </NavLink>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col sm:flex-row gap-3">
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors"
              >
                Book a Free AI Consultation
              </Link>
              <a
                href={`tel:${phoneDigits}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#071426] border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#2563EB]" />
                {contactConfig.phone}
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Authoritative Midnight Navy Footer */}
      <footer className="bg-[#071426] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-slate-800">
            {/* Brand & Company Details */}
            <div className="lg:col-span-4 space-y-5">
              <Link to="/" aria-label="AI Services Near Me Home" className="inline-block">
                <BrandLogo variant="horizontal" surface="dark" />
              </Link>
              <p className="text-sm font-medium text-white">
                Artificial Intelligence. Real Business Solutions.
              </p>
              <div className="text-sm text-slate-400 space-y-1.5 leading-relaxed">
                <p>A division of {contactConfig.parentCompany}</p>
                <p>Headquarters: {contactConfig.headquarters}</p>
                <p>
                  Telephone:{' '}
                  <a
                    href={`tel:${phoneDigits}`}
                    className="text-white font-semibold hover:text-[#00D4FF] transition-colors tabular-nums"
                  >
                    {contactConfig.phone}
                  </a>
                </p>
                <p>Serving businesses nationwide.</p>
                {contactConfig.businessEmail && (
                  <p>
                    Email:{' '}
                    <a
                      href={`mailto:${contactConfig.businessEmail}`}
                      className="text-white hover:text-[#00D4FF] transition-colors"
                    >
                      {contactConfig.businessEmail}
                    </a>
                  </p>
                )}
                {contactConfig.streetAddress && <p>{contactConfig.streetAddress}</p>}
                {contactConfig.businessHours && <p>Hours: {contactConfig.businessHours}</p>}
              </div>
              <div className="pt-2">
                <Link
                  to="/book-consultation"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] rounded-lg hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  Schedule Your Free AI Consultation
                </Link>
              </div>
            </div>

            {/* Services Links */}
            <div className="lg:col-span-3 space-y-4">
              <h2 className="font-display text-sm font-bold text-white tracking-tight">
                AI Services
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/ai-services" className="hover:text-white transition-colors">
                    All AI Services
                  </Link>
                </li>
                <li>
                  <Link to="/ai-customer-acquisition" className="hover:text-white transition-colors">
                    AI Customer Acquisition & Follow-Up
                  </Link>
                </li>
                <li>
                  <Link to="/ai-video-generation" className="hover:text-white transition-colors">
                    AI Video Generation & Marketing
                  </Link>
                </li>
                <li>
                  <Link to="/automotive-ai-bdc" className="hover:text-white transition-colors">
                    Automotive AI BDC Solution
                  </Link>
                </li>
                <li>
                  <Link to="/ai-automation-services" className="hover:text-white transition-colors">
                    AI Business Automation
                  </Link>
                </li>
                <li>
                  <Link to="/ai-agents" className="hover:text-white transition-colors">
                    AI Agents for Business
                  </Link>
                </li>
                <li>
                  <Link to="/ai-consulting" className="hover:text-white transition-colors">
                    AI Consulting Services
                  </Link>
                </li>
              </ul>
            </div>

            {/* Industries & Regional Links */}
            <div className="lg:col-span-3 space-y-4">
              <h2 className="font-display text-sm font-bold text-white tracking-tight">
                Industries & Service Areas
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/industries/automotive-dealerships" className="hover:text-white transition-colors">
                    Automotive Dealerships
                  </Link>
                </li>
                <li>
                  <Link to="/industries/real-estate-agents-brokers" className="hover:text-white transition-colors">
                    Real Estate Agents & Brokers
                  </Link>
                </li>
                <li>
                  <Link to="/industries/general-contractors" className="hover:text-white transition-colors">
                    General Contractors
                  </Link>
                </li>
                <li>
                  <Link to="/industries/roofing-home-improvement" className="hover:text-white transition-colors">
                    Roofing & Home Improvement
                  </Link>
                </li>
                <li>
                  <Link to="/industries" className="hover:text-white transition-colors">
                    View All 10 Industries
                  </Link>
                </li>
                <li>
                  <Link to="/ai-services-phoenixville" className="hover:text-white transition-colors">
                    AI Services Phoenixville, PA
                  </Link>
                </li>
                <li>
                  <Link to="/ai-automation-pennsylvania" className="hover:text-white transition-colors">
                    AI Automation Pennsylvania & Philadelphia
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources & Legal */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="font-display text-sm font-bold text-white tracking-tight">
                Company & Resources
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/ai-products" className="hover:text-white transition-colors">
                    AI Products Marketplace
                  </Link>
                </li>
                <li>
                  <Link to="/how-it-works" className="hover:text-white transition-colors">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link to="/pricing" className="hover:text-white transition-colors">
                    Pricing & Quotes
                  </Link>
                </li>
                <li>
                  <Link to="/resources" className="hover:text-white transition-colors">
                    Educational Resources
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              &copy; {new Date().getFullYear()} AI Services Near Me — A division of{' '}
              {contactConfig.parentCompany.replace(/\.$/, '')}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
                Terms & Conditions
              </Link>
              <Link to="/accessibility" className="hover:text-white transition-colors">
                Accessibility
              </Link>
              <Link to="/communication-preferences" className="hover:text-white transition-colors">
                Communication Preferences
              </Link>
              <Link to="/admin" className="hover:text-white transition-colors">
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
