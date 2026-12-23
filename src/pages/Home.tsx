import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const steps = [
  {
    num: '01',
    title: 'Listen',
    desc: 'Reads permitted voice, motion, orientation, and contextual cues quietly in the background.',
  },
  {
    num: '02',
    title: 'Assess',
    desc: 'Fuses signals into one confidence-based risk picture so no single bump triggers a false alarm.',
  },
  {
    num: '03',
    title: 'Alert',
    desc: 'Checks in first — and if there is no response, escalates alerts and location to trusted contacts.',
  },
];

const milestones = [
  {
    highlight: 'Top 25 Globally',
    label: 'HACKHAZARDS ‘26',
    detail: 'Top 1% of 31,000+ builders across 51+ countries',
  },
  {
    highlight: '1st Place',
    label: 'Seva First Innovation Challenge 2026',
    detail: 'District Level, Jaipur — backed by Govt. of Rajasthan',
  },
  {
    highlight: 'Pre-Incubated',
    label: 'AIC-MUJ',
    detail: 'Atal Incubation Centre, Manipal University Jaipur',
  },
  {
    highlight: 'Pre-Incubated',
    label: 'E-Cell MUJ',
    detail: 'Second incubation ecosystem backing product validation',
  },
];

export const Home: React.FC = () => {
  return (
    <div className="font-body-md antialiased bg-[#0C0A0B] text-[#F2EDE9] min-h-screen flex flex-col">
      <Navbar />

      <main id="main-content" className="flex-grow">
        {/* 1. Hero */}
        <section className="relative min-h-[calc(100dvh-72px)] lg:min-h-[82dvh] flex items-center justify-center overflow-hidden px-5 sm:px-6 lg:px-10 py-14 lg:py-20 bg-[#0C0A0B]">
          <div
            className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_65%_55%_at_72%_48%,rgba(92,26,36,0.28)_0%,rgba(12,10,11,0)_72%)]"
            aria-hidden="true"
          />
          <div className="max-w-[1200px] mx-auto w-full relative z-10 grid md:grid-cols-[1.15fr_0.85fr] gap-12 md:gap-10 items-center">
            <div className="flex flex-col items-start min-w-0">
              <p className="font-heading text-[13px] font-semibold tracking-[0.14em] uppercase text-[#C8934F] mb-5">
                Working MVP · Seeking Pilot Partners
              </p>
              <h1 className="font-heading font-bold tracking-[-0.03em] text-[clamp(2.35rem,6.5vw,4.25rem)] leading-[1.08] text-[#F2EDE9] text-balance">
                Intelligent safety.
                <br />
                <span className="text-[#FFB2B8]">Faster response.</span>
              </h1>
              <p className="font-body text-[17px] md:text-[19px] text-[#D8D3D0] max-w-[52ch] mt-6 leading-[1.65]">
                ARIA is an AI-powered personal safety platform built for moments when reaching, unlocking,
                and pressing an SOS button isn&apos;t possible.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mt-9 w-full sm:w-auto">
                <Link
                  to="/how-it-works"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#5C1A24] hover:bg-[#7A2B37] text-[#F2EDE9] px-7 py-3 rounded-full font-heading font-semibold text-[15px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8]"
                >
                  See how it works
                  <span className="material-symbols-outlined !text-[18px] leading-none" aria-hidden="true">arrow_forward</span>
                </Link>
                <Link
                  to="/partner-with-us"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center border border-[#3A2A2D] hover:border-[#FFB2B8] text-[#F2EDE9] hover:text-[#FFB2B8] px-7 py-3 rounded-full font-heading font-semibold text-[15px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8]"
                >
                  Partner with us
                </Link>
              </div>
            </div>

            <div className="relative w-full flex flex-col items-center min-w-0">
              <img
                alt="ARIA Shield Logo"
                className="block w-[190px] sm:w-[230px] md:w-[280px] lg:w-[320px] h-auto object-contain"
                src="/images/logo/aria-shield.png"
                width="320"
                height="320"
              />
              <blockquote className="mt-5 font-quote font-normal italic text-[#FFB2B8] text-[19px] md:text-[22px] leading-[1.45] text-center max-w-[360px] text-balance">
                &ldquo;No woman should ever have to ask for help. ARIA asks for her.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        {/* 2. The Problem & Why It Exists (Editorial Cream Split) */}
        <section className="bg-[#F2EDE9] text-[#0C0A0B] py-16 lg:py-24 px-5 sm:px-6 lg:px-10">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-start">
            <div>
              <h2 className="font-heading font-bold tracking-[-0.025em] text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.15] text-[#0C0A0B] text-balance">
                Most safety apps still wait for someone to unlock a screen and tap SOS.
              </h2>
              <p className="font-body text-[16px] md:text-[18px] text-[#4A3E41] leading-[1.7] max-w-[60ch] mt-5">
                In a real emergency—when someone is startled, restricted, running, or unable to reach their
                phone—that single manual step can be the hardest one to complete. ARIA stands for{' '}
                <span className="font-semibold text-[#5C1A24]">Autonomous Response and Incident Assistance</span>.
              </p>
              <Link
                to="/our-mission"
                className="inline-flex items-center gap-2 mt-7 min-h-[44px] font-heading font-semibold text-[15px] text-[#5C1A24] hover:text-[#3A0E15] underline decoration-[#5C1A24]/40 underline-offset-4 hover:decoration-[#5C1A24] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24] rounded"
              >
                Read our mission &amp; NCRB data
                <span className="material-symbols-outlined !text-[18px] leading-none" aria-hidden="true">arrow_forward</span>
              </Link>
            </div>

            <div className="border-t lg:border-t-0 lg:border-l border-[#5C1A24]/20 pt-8 lg:pt-2 lg:pl-12">
              <p className="font-heading font-bold text-[clamp(2.5rem,5vw,3.5rem)] leading-none text-[#5C1A24] tabular-nums tracking-[-0.03em]">
                4,41,534
              </p>
              <p className="font-heading font-semibold text-[16px] text-[#0C0A0B] mt-3">
                Crimes against women registered in India (2024)
              </p>
              <p className="font-body text-[14.5px] text-[#4A3E41] mt-2 leading-relaxed max-w-[38ch]">
                Roughly one registered case every 71 seconds—source: National Crime Records Bureau, Crime in India 2024.
              </p>
            </div>
          </div>
        </section>

        {/* 3. How ARIA Works (Clean Typographic Columns — no icon-box slop) */}
        <section className="bg-[#151314] text-[#F2EDE9] py-16 lg:py-24 px-5 sm:px-6 lg:px-10 border-t border-[#3A2A2D]/50">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#3A2A2D]">
              <div>
                <h2 className="font-heading font-bold tracking-[-0.02em] text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] text-[#F2EDE9]">
                  From silent signal to response.
                </h2>
                <p className="font-body text-[16px] md:text-[17px] text-[#D8D3D0] mt-3 max-w-[60ch] text-pretty">
                  Multi-signal analysis designed to reduce false alarms and escalate only when needed.
                </p>
              </div>
              <Link
                to="/how-it-works"
                className="shrink-0 min-h-[44px] inline-flex items-center gap-1.5 font-heading font-semibold text-[15px] text-[#FFB2B8] hover:text-[#F2EDE9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] rounded"
              >
                Explore the interactive simulation
                <span className="material-symbols-outlined !text-[18px] leading-none" aria-hidden="true">arrow_forward</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 pt-10">
              {steps.map((step) => (
                <div key={step.title} className="min-w-0">
                  <span className="font-heading text-[13px] font-semibold tabular-nums text-[#C8934F]">
                    {step.num}
                  </span>
                  <h3 className="font-heading font-semibold text-[22px] text-[#F2EDE9] mt-3 mb-2">
                    {step.title}
                  </h3>
                  <p className="font-body text-[15.5px] text-[#D8D3D0] leading-[1.65] max-w-[36ch]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Recognition Snapshot */}
        <section className="bg-[#0C0A0B] text-[#F2EDE9] py-16 lg:py-24 px-5 sm:px-6 lg:px-10 border-t border-[#3A2A2D]/50">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#3A2A2D]">
              <div>
                <h2 className="font-heading font-bold tracking-[-0.02em] text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15]">
                  Validated across hackathons and incubators.
                </h2>
                <p className="font-body text-[16px] text-[#D8D3D0] mt-3 max-w-[62ch] text-pretty">
                  Built by a student-led founding team moving from working MVP toward pilot deployment.
                </p>
              </div>
              <Link
                to="/trust-and-recognition"
                className="shrink-0 min-h-[44px] inline-flex items-center gap-1.5 font-heading font-semibold text-[15px] text-[#FFB2B8] hover:text-[#F2EDE9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] rounded"
              >
                View all recognition
                <span className="material-symbols-outlined !text-[18px] leading-none" aria-hidden="true">arrow_forward</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pt-10">
              {milestones.map((item) => (
                <div key={item.label} className="min-w-0 border-t border-[#3A2A2D] pt-5 sm:border-t-0 sm:pt-0">
                  <p className="font-heading font-bold text-[22px] text-[#FFB2B8] leading-tight">
                    {item.highlight}
                  </p>
                  <p className="font-heading font-semibold text-[15px] text-[#F2EDE9] mt-2 leading-snug">
                    {item.label}
                  </p>
                  <p className="font-body text-[14px] text-[#B8B0AD] mt-2 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Privacy Promise & Pilot CTA */}
        <section className="bg-[#F2EDE9] text-[#0C0A0B] py-16 lg:py-20 px-5 sm:px-6 lg:px-10">
          <div className="max-w-[900px] mx-auto text-center">
            <h2 className="font-heading font-bold tracking-[-0.02em] text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.15] text-balance">
              Collect less. Protect better.{' '}
              <span className="text-[#5C1A24]">Build it with us.</span>
            </h2>
            <p className="font-body text-[16px] md:text-[18px] text-[#4A3E41] leading-[1.65] max-w-[64ch] text-balance mx-auto mt-5">
              We are honest about our limits: ARIA is an assistance layer—not a replacement for official
              emergency services—and we are looking for campus partners, mentors, and early testers.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-8">
              <Link
                to="/partner-with-us"
                className="w-full sm:w-auto min-h-[48px] px-7 inline-flex items-center justify-center rounded-full bg-[#5C1A24] hover:bg-[#49131C] text-[#F2EDE9] font-heading font-semibold text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EDE9]"
              >
                Partner with us
              </Link>
              <Link
                to="/privacy-and-safety"
                className="w-full sm:w-auto min-h-[48px] px-7 inline-flex items-center justify-center rounded-full border border-[#5C1A24] text-[#5C1A24] hover:bg-[#5C1A24]/10 font-heading font-semibold text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EDE9]"
              >
                Privacy &amp; Safety
              </Link>
            </div>
            <p className="mt-6 font-body text-[13.5px] text-[#4A3E41]">
              In an immediate emergency, call{' '}
              <a href="tel:112" className="font-semibold text-[#5C1A24] underline underline-offset-2">
                112
              </a>{' '}
              (National Emergency) or{' '}
              <a href="tel:181" className="font-semibold text-[#5C1A24] underline underline-offset-2">
                181
              </a>{' '}
              (Women Helpline).
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
