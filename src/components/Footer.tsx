import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SocialLinks } from './SocialLinks';

const platformLinks = [
  { name: 'Home', path: '/' },
  { name: 'How It Works', path: '/how-it-works' },
  { name: 'Privacy & Safety', path: '/privacy-and-safety' },
  { name: 'Trust & Recognition', path: '/trust-and-recognition' },
];

const companyLinks = [
  { name: 'Our Mission', path: '/our-mission' },
  { name: 'About Us', path: '/about' },
  { name: 'Partner With Us', path: '/partner-with-us' },
  { name: 'Terms of Service', path: '/terms-of-service' },
];

export const primaryContacts = [
  {
    href: 'tel:+918765794481',
    icon: 'phone',
    label: '+91 87657 94481',
    meta: 'Anushka Singh · Co-Founder & COO',
  },
  {
    href: 'tel:+919983376352',
    icon: 'phone',
    label: '+91 99833 76352',
    meta: 'Durgesh Sharma · Co-Founder & CTO',
  },
  {
    href: 'mailto:aria.safetytech@gmail.com',
    icon: 'email',
    label: 'aria.safetytech@gmail.com',
    meta: 'Partnerships & pilot inquiries',
  },
];

/** Shared footer used across all pages. */
export const Footer: React.FC = () => {
  const location = useLocation();
  const isCurrent = (path: string) => location.pathname === path;

  return (
    <footer className="bg-[#0C0A0B] text-[#F2EDE9] pt-[52px] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:pt-[64px] sm:pb-[32px] w-full border-t border-[#3A2A2D]/50">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
        {/* Top section */}
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-[1.25fr_0.9fr_0.9fr_1.45fr] gap-8 sm:gap-10 lg:gap-[44px] items-start mb-[32px]">
          {/* Brand */}
          <div className="flex flex-col min-[480px]:col-span-2 lg:col-span-1 min-w-0">
            <span className="font-heading font-bold text-[28px] text-[#F2EDE9] tracking-[0.08em] leading-none">
              ARIA
            </span>
            <p className="mt-3.5 font-body text-[15px] text-[#D8D3D0] leading-relaxed max-w-[260px] text-balance">
              Autonomous Response and Incident Assistance
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <span className="font-heading font-semibold text-[12px] text-[#B8B0AD] uppercase tracking-[0.12em] leading-none">
                Follow ARIA
              </span>
              <SocialLinks />
            </div>
          </div>

          {/* Platform */}
          <div className="flex flex-col items-start min-w-0">
            <span className="font-heading font-semibold text-[12px] text-[#B8B0AD] uppercase tracking-[0.12em] leading-none">
              Platform
            </span>
            <ul className="mt-4 space-y-1 list-none p-0 m-0">
              {platformLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    className={`font-body text-[15px] leading-normal py-1.5 min-h-[44px] flex items-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0A0B] rounded ${
                      isCurrent(link.path)
                        ? 'text-[#FFB2B8]'
                        : 'text-[#D8D3D0] hover:text-[#FFB2B8] hover:underline underline-offset-4'
                    }`}
                    to={link.path}
                    aria-current={isCurrent(link.path) ? 'page' : undefined}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col items-start min-w-0">
            <span className="font-heading font-semibold text-[12px] text-[#B8B0AD] uppercase tracking-[0.12em] leading-none">
              Company
            </span>
            <ul className="mt-4 space-y-1 list-none p-0 m-0">
              {companyLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    className={`font-body text-[15px] leading-normal py-1.5 min-h-[44px] flex items-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0A0B] rounded ${
                      isCurrent(link.path)
                        ? 'text-[#FFB2B8]'
                        : 'text-[#D8D3D0] hover:text-[#FFB2B8] hover:underline underline-offset-4'
                    }`}
                    to={link.path}
                    aria-current={isCurrent(link.path) ? 'page' : undefined}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-start min-[480px]:col-span-2 lg:col-span-1 min-w-0">
            <span className="font-heading font-semibold text-[12px] text-[#B8B0AD] uppercase tracking-[0.12em] leading-none">
              Contact
            </span>
            <div className="mt-4 flex flex-col gap-3 w-full">
              {primaryContacts.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group flex items-start gap-3 min-h-[44px] py-1 font-body text-[15px] text-[#F2EDE9] leading-snug no-underline hover:text-[#FFB2B8] focus-visible:text-[#FFB2B8] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C0A0B] rounded"
                >
                  <span className="w-5 h-5 mt-0.5 shrink-0 flex items-center justify-center text-[#C8934F]" aria-hidden="true">
                    <span className="material-symbols-outlined !text-[19px] leading-none">
                      {item.icon}
                    </span>
                  </span>
                  <span className="flex flex-col min-w-0">
                    <span className="decoration-1 underline-offset-[3px] group-hover:underline group-focus-visible:underline break-all sm:break-normal">
                      {item.label}
                    </span>
                    <span className="text-[12.5px] text-[#B8B0AD] leading-snug mt-0.5">
                      {item.meta}
                    </span>
                  </span>
                </a>
              ))}
            </div>
            <p className="mt-4 pt-3 border-t border-[#3A2A2D]/60 font-body text-[12.5px] text-[#B8B0AD] leading-relaxed">
              Not an emergency line. In distress, call{' '}
              <a href="tel:112" className="text-[#FFB2B8] font-medium hover:underline">
                112
              </a>{' '}
              or{' '}
              <a href="tel:181" className="text-[#FFB2B8] font-medium hover:underline">
                181
              </a>
              .
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#3A2A2D]/70 pt-5 flex flex-col items-center text-center sm:flex-row sm:items-center sm:justify-between sm:text-left gap-3">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5">
            <p className="font-body text-[13.5px] text-[#B8B0AD] leading-none">
              © 2026 ARIA. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-[13px]">
              <Link to="/privacy-and-safety" className="text-[#B8B0AD] hover:text-[#FFB2B8] transition-colors">
                Privacy &amp; Safety
              </Link>
              <Link to="/terms-of-service" className="text-[#B8B0AD] hover:text-[#FFB2B8] transition-colors">
                Terms
              </Link>
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="min-h-[44px] px-3 inline-flex items-center justify-center gap-1.5 font-body text-[13.5px] text-[#B8B0AD] hover:text-[#FFB2B8] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] rounded"
          >
            <span className="material-symbols-outlined !text-[16px] shrink-0 leading-none" aria-hidden="true">keyboard_arrow_up</span>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
};
