import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { AchievementsSection } from '../components/AchievementsSection';
import { founders } from '../data/founders';

const quotes: Record<string, string> = {
  Anushka:
    "There's something deeply unsettling about how quickly a few seconds can change someone's entire life. We spend so much time preparing for what could happen, without ever thinking about what happens when preparation isn't enough. Those are the seconds that made ARIA feel worth building.",
  Durgesh:
    "There's a moment when an ordinary situation can turn into an emergency and there's often no time to think twice. I wanted to build something that could understand those moments and help before it's too late. That idea became ARIA.",
  Kaustav:
    "Women's safety is always a primary concern in India, and it was this very concern that sparked the idea of ARIA. We envisioned a technology-driven safety solution that could help women respond to emergencies faster, access timely assistance, and feel safer in their everyday lives.",
  Khushi:
    'I built ARIA because personal safety should not depend on someone noticing a danger at the right moment or knowing what to do during a crisis. I wanted to create something that could actively understand situations, identify potential risks, and help people respond faster when it matters most.',
};

const institutionalPartners = [
  {
    src: '/images/recognition/manipal-university-jaipur-logo.png',
    alt: 'Manipal University Jaipur',
  },
  {
    src: '/images/recognition/partner-1.png',
    alt: 'AIC-MUJ — Atal Incubation Centre',
  },
  {
    src: '/images/recognition/e-cell-muj-logo-dark.png',
    alt: 'E-Cell, Manipal University Jaipur',
  },
];

const competitionPrograms = [
  {
    src: '/images/recognition/partner-3.png',
    alt: 'HACKHAZARDS / NAMESPACE',
  },
  {
    src: '/images/recognition/seva-first-innovation-challenge-logo-dark.png',
    alt: 'Seva First Innovation Challenge 2026',
  },
  {
    src: '/images/recognition/partner-2.png',
    alt: 'Code Capital & Coffee',
  },
  {
    src: '/images/recognition/lifesci-launchpad-logo-dark.png',
    alt: 'LifeSci Launchpad 2026',
  },
];

export const TrustAndRecognition: React.FC = () => {
  return (
    <div className="bg-[#151314] text-[#F2EDE9] antialiased min-h-screen flex flex-col font-body-md">
      <Navbar />

      <main id="main-content" className="flex-grow">
        {/* Page Header */}
        <section className="bg-[#F2EDE9] py-14 lg:py-20 px-5 sm:px-6 lg:px-10 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-heading font-bold tracking-[-0.025em] text-[clamp(2rem,5.5vw,3.35rem)] leading-[1.1] text-[#0C0A0B] text-balance">
              Backed by real recognition,{' '}
              <span className="text-[#5C1A24]">real results.</span>
            </h1>
            <p className="font-body text-[17px] md:text-[20px] text-[#4A3E41] leading-[1.65] max-w-[58ch] mx-auto mt-5">
              ARIA has been validated through hackathons, innovation challenges, and university incubation programs as it moves from working MVP toward pilot deployment.
            </p>
          </div>
        </section>

        {/* Achievements — single calm, linked proof list */}
        <AchievementsSection />

        {/* Founder Voices — actually alternating image/text columns on md+ */}
        <section className="py-14 lg:py-20 border-t border-[#3A2A2D]/70" aria-labelledby="why-building">
          <div className="px-5 sm:px-6 lg:px-10 max-w-[1200px] mx-auto text-center mb-12 lg:mb-16">
            <h2
              id="why-building"
              className="font-heading font-bold tracking-[-0.02em] text-[clamp(1.85rem,4vw,2.75rem)] text-[#F2EDE9] mb-3 scroll-mt-[76px] sm:scroll-mt-16"
            >
              Why We&apos;re Building ARIA
            </h2>
            <p className="font-body text-[16px] md:text-[18px] text-[#D8D3D0] italic">
              The founders&apos; own words on what drove them to start ARIA.
            </p>
          </div>

          {founders.map((row) => (
            <div key={row.firstName} className={`${row.quoteBgClass} py-12 lg:py-16 px-5 sm:px-6 lg:px-10`}>
              <div className="max-w-[1160px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                <a
                  href={row.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${row.name} on LinkedIn (opens in a new tab)`}
                  title={`${row.name} on LinkedIn`}
                  className={`block w-full rounded-xl overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] group ${
                    row.reversed ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <div className="w-full aspect-[4/5] md:aspect-[4/3] rounded-xl border border-[#3A2A2D] transition-colors duration-200 group-hover:border-[#FFB2B8]/70 overflow-hidden bg-[#0C0A0B]">
                    <img
                      src={row.portrait}
                      alt={`Photo of ${row.name}, ARIA co-founder`}
                      width={560}
                      height={420}
                      decoding="async"
                      className="w-full h-full object-cover object-[center_18%]"
                      style={row.photoFilter ? { filter: row.photoFilter } : undefined}
                    />
                  </div>
                </a>

                <div className={`flex flex-col ${row.reversed ? 'md:order-1' : 'md:order-2'}`}>
                  <blockquote className="font-quote text-[19px] md:text-[22px] text-[#F2EDE9] leading-[1.6] italic mb-5">
                    &ldquo;{quotes[row.firstName]}&rdquo;
                  </blockquote>
                  <a
                    href={row.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${row.name} on LinkedIn (opens in a new tab)`}
                    className="self-start min-h-[44px] inline-flex items-center gap-2 font-heading font-semibold text-[14px] tracking-[0.06em] uppercase text-[#C8934F] hover:text-[#FFB2B8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] rounded"
                  >
                    <span>{row.name}</span>
                    <span className="material-symbols-outlined !text-[16px] leading-none" aria-hidden="true">open_in_new</span>
                  </a>
                </div>
              </div>
            </div>
          ))}

          <div className="text-center pt-12 px-5 sm:px-6 lg:px-10">
            <p className="font-heading font-semibold text-[22px] md:text-[28px] text-[#F2EDE9]">
              Four different reasons. One shared mission.
            </p>
          </div>
        </section>

        {/* Separated Institutional Support (3-up) vs Recognized At (4-up) — zero orphan grids */}
        <section className="py-14 lg:py-20 px-5 sm:px-6 lg:px-10 max-w-[1200px] mx-auto border-t border-[#3A2A2D]/70" aria-labelledby="supported-by">
          <h2
            id="supported-by"
            className="font-heading font-semibold text-[13px] text-[#C8934F] tracking-[0.12em] uppercase text-center mb-8 scroll-mt-[76px] sm:scroll-mt-16"
          >
            Incubated &amp; Supported By
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[820px] mx-auto mb-14">
            {institutionalPartners.map((logo) => (
              <div
                key={logo.alt}
                className="flex items-center justify-center h-20 rounded-xl bg-[#0C0A0B] border border-[#3A2A2D]/80 px-6"
              >
                <img
                  alt={logo.alt}
                  src={logo.src}
                  width="160"
                  height="56"
                  decoding="async"
                  className="max-h-12 w-auto max-w-full object-contain opacity-95"
                />
              </div>
            ))}
          </div>

          <h2 className="font-heading font-semibold text-[13px] text-[#C8934F] tracking-[0.12em] uppercase text-center mb-8">
            Recognized At
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-[960px] mx-auto">
            {competitionPrograms.map((logo) => (
              <div
                key={logo.alt}
                className="flex items-center justify-center h-20 rounded-xl bg-[#0C0A0B] border border-[#3A2A2D]/80 px-4"
              >
                <img
                  alt={logo.alt}
                  src={logo.src}
                  width="150"
                  height="52"
                  decoding="async"
                  className="max-h-11 w-auto max-w-full object-contain opacity-95"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-[#0C0A0B] py-14 lg:py-20 px-5 sm:px-6 lg:px-10 text-center border-t border-[#3A2A2D]/70">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-heading font-bold tracking-[-0.02em] text-[clamp(1.85rem,4vw,2.75rem)] text-[#F2EDE9] mb-4">
              Join the Mission
            </h2>
            <p className="font-body text-[16px] md:text-[18px] text-[#D8D3D0] mb-8 leading-relaxed">
              We are actively seeking pilot partners, mentors, and integration opportunities to validate ARIA&apos;s impact.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4">
              <Link
                to="/partner-with-us"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center bg-[#5C1A24] text-[#F2EDE9] font-heading font-semibold text-[15px] px-7 rounded-full hover:bg-[#7A2B37] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8]"
              >
                Partner with us
              </Link>
              <Link
                to="/partner-with-us#contact"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center font-heading font-semibold text-[15px] text-[#F2EDE9] border border-[#3A2A2D] hover:border-[#FFB2B8] hover:text-[#FFB2B8] px-7 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8]"
              >
                Contact the team
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
