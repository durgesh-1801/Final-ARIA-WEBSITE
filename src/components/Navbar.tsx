import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

interface NavbarProps {
  /** Optional override for the "Partner With Us" CTA button behavior. */
  onPartnerClick?: () => void;
}

export interface NavLinkItem {
  name: string;
  shortName?: string;
  path: string;
}

export const navLinks: NavLinkItem[] = [
  { name: 'Our Mission', path: '/our-mission' },
  { name: 'How It Works', path: '/how-it-works' },
  { name: 'Privacy & Safety', shortName: 'Privacy', path: '/privacy-and-safety' },
  { name: 'Trust & Recognition', shortName: 'Recognition', path: '/trust-and-recognition' },
  { name: 'About Us', path: '/about' },
];

/** Shared top navigation bar across all pages.
 *  Desktop links show from `lg` (1024px) up with crisp single-line labels. */
export const Navbar: React.FC<NavbarProps> = ({ onPartnerClick }) => {
  const { isMobileMenuOpen, toggleMobileMenu } = useApp();
  const { pathname } = useLocation();
  const isPartnerPage = pathname === '/partner-with-us';

  return (
    <nav
      aria-label="Main Navigation"
      className="sticky top-0 w-full z-50 bg-[#0C0A0B]/95 backdrop-blur-md border-b border-[#3A2A2D]/80 min-h-[72px] sm:min-h-[68px] pt-[env(safe-area-inset-top)]"
    >
      <div className="flex justify-between items-center gap-4 lg:gap-6 w-full pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-6 lg:px-8 max-w-7xl mx-auto h-[72px] sm:h-[68px]">
        {/* Brand */}
        <Link
          className="inline-flex items-center gap-2.5 shrink-0 h-full py-1 hover:opacity-85 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] rounded"
          to="/"
          aria-label="ARIA Home"
        >
          <img
            alt="ARIA Logo"
            className="w-auto h-9 sm:h-10 shrink-0 object-contain"
            src="/images/logo/aria-logo.png"
            width="40"
            height="40"
          />
          <span className="font-heading text-[22px] sm:text-[24px] font-bold tracking-[0.14em] text-[#F2EDE9]">
            ARIA
          </span>
        </Link>

        {/* Desktop Nav Links (5 items max) */}
        <ul className="hidden lg:flex items-center gap-5 xl:gap-7 min-w-0 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.path} className="shrink-0">
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `relative min-h-[44px] inline-flex items-center py-2 font-heading text-[14px] xl:text-[15px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] rounded ${
                    isActive
                      ? 'text-[#FFB2B8]'
                      : 'text-[#D8D3D0] hover:text-[#F2EDE9]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="xl:hidden">{link.shortName ?? link.name}</span>
                    <span className="hidden xl:inline">{link.name}</span>
                    {isActive && (
                      <span
                        className="absolute bottom-1.5 left-0 w-full h-[2px] rounded-full bg-[#FFB2B8]"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          {onPartnerClick ? (
            <button
              type="button"
              onClick={onPartnerClick}
              className="border border-[#FFB2B8]/50 bg-[#49131C]/50 hover:bg-[#5C1A24] text-[#F2EDE9] px-5 min-h-[42px] inline-flex items-center justify-center rounded-full font-heading text-[14px] font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8]"
            >
              Get in Touch
            </button>
          ) : (
            <Link
              to="/partner-with-us"
              className={`px-5 min-h-[42px] inline-flex items-center justify-center rounded-full font-heading text-[14px] font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] ${
                isPartnerPage
                  ? 'border border-[#FFB2B8]/50 bg-[#49131C]/50 text-[#FFB2B8]'
                  : 'bg-[#5C1A24] hover:bg-[#7A2B37] text-[#F2EDE9]'
              }`}
            >
              Partner With Us
            </Link>
          )}
        </div>

        {/* Mobile / tablet menu button */}
        <button
          type="button"
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          className="lg:hidden shrink-0 min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#F2EDE9] -mr-1 p-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8]"
        >
          <span className="material-symbols-outlined text-[28px] leading-none" aria-hidden="true">menu</span>
        </button>
      </div>
    </nav>
  );
};
