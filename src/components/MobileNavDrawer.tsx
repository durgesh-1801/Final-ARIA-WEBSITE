import React, { useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { navLinks } from './Navbar';

/** Slide-in navigation for phones and tablets below the `lg` breakpoint. */
export const MobileNavDrawer: React.FC = () => {
  const { isMobileMenuOpen, closeMobileMenu } = useApp();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMobileMenu();
        return;
      }
      if (e.key !== 'Tab') return;

      const focusable = Array.from(
        drawerRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      returnFocusRef.current?.focus();
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  if (!isMobileMenuOpen) return null;

  return (
    <div
      id="mobile-nav-drawer"
      className="fixed inset-0 z-[100] lg:hidden overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="fixed inset-y-0 right-0 w-full sm:w-4/5 sm:max-w-sm bg-[#120F10] border-l border-[#3A2A2D] pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] px-5 sm:px-6 flex flex-col justify-between overflow-y-auto overflow-x-hidden shadow-2xl z-10"
      >
        <div>
          {/* Header */}
          <div className="flex justify-between items-center pb-4 border-b border-[#3A2A2D]/70">
            <Link
              to="/"
              onClick={closeMobileMenu}
              className="flex items-center gap-2.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] rounded"
              aria-label="ARIA Home"
            >
              <img
                src="/images/logo/aria-logo.png"
                alt="ARIA Logo"
                className="h-8 w-auto"
                width="32"
                height="32"
              />
              <span className="font-heading text-[20px] font-bold text-[#F2EDE9] tracking-[0.14em]">ARIA</span>
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close navigation menu"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#D8D3D0] hover:text-[#F2EDE9] p-2 -mr-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8]"
            >
              <span className="material-symbols-outlined leading-none" aria-hidden="true">close</span>
            </button>
          </div>

          {/* Links */}
          <nav className="flex flex-col gap-1 mt-5" aria-label="Mobile navigation">
            <NavLink
              to="/"
              end
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `font-heading text-[16px] font-medium min-h-[48px] flex items-center px-3 rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] ${
                  isActive
                    ? 'text-[#FFB2B8] bg-[#49131C]/40'
                    : 'text-[#F2EDE9] hover:text-[#FFB2B8] hover:bg-[#1D1819]'
                }`
              }
            >
              Home
            </NavLink>
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `font-heading text-[16px] font-medium min-h-[48px] flex items-center px-3 rounded-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] ${
                    isActive
                      ? 'text-[#FFB2B8] bg-[#49131C]/40'
                      : 'text-[#F2EDE9] hover:text-[#FFB2B8] hover:bg-[#1D1819]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Action Buttons — aligned with Hero hierarchy (Explore = secondary, Partner = primary) */}
        <div className="pt-6 mt-6 border-t border-[#3A2A2D]/70 flex flex-col gap-3">
          <Link
            to="/partner-with-us"
            onClick={closeMobileMenu}
            className="min-h-[48px] flex items-center justify-center text-center bg-[#5C1A24] hover:bg-[#7A2B37] text-[#F2EDE9] py-3 px-6 rounded-full font-heading font-semibold text-[15px] transition-colors w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8]"
          >
            Partner With Us
          </Link>
          <p className="text-center font-body text-[13px] text-[#B8B0AD] mt-1">
            Emergency? Call{' '}
            <a href="tel:112" className="text-[#FFB2B8] font-medium underline underline-offset-2">
              112
            </a>{' '}
            or{' '}
            <a href="tel:181" className="text-[#FFB2B8] font-medium underline underline-offset-2">
              181
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};
