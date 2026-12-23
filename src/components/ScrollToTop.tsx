import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'ARIA — Intelligent Personal Safety Platform',
  '/our-mission': 'Our Mission — ARIA',
  '/how-it-works': 'How It Works — ARIA',
  '/privacy-and-safety': 'Privacy & Safety — ARIA',
  '/trust-and-recognition': 'Trust & Recognition — ARIA',
  '/about': 'About Us — ARIA',
  '/partner-with-us': 'Partner With Us — ARIA',
  '/terms-of-service': 'Terms of Service — ARIA',
};

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] ?? 'ARIA — Intelligent Personal Safety Platform';

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return;
      }
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};
