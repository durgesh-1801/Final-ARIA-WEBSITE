import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const statCards = [
  {
    value: '4,41,534',
    label: 'Crimes against women registered in 2024',
    detail: 'Across India in the 2024 annual NCRB record.',
  },
  {
    value: '71 sec',
    label: 'One registered case every 71 seconds',
    detail: 'Reflecting how frequently incidents are reported.',
  },
  {
    value: '~27%',
    label: 'Cruelty by husband or relatives',
    detail: 'Highlighting that danger happens both indoors and outdoors.',
  },
  {
    value: '+17.9%',
    label: 'Overall cybercrime growth (YoY)',
    detail: 'Context on rising digital-era safety threats.',
  },
] as const;

const yearlyCases = [
  { year: '2021', count: 428278, formatted: '4,28,278', short: '4.28L' },
  { year: '2022', count: 444256, formatted: '4,44,256', short: '4.44L' },
  { year: '2023', count: 448211, formatted: '4,48,211', short: '4.48L' },
  { year: '2024', count: 441534, formatted: '4,41,534', short: '4.42L' },
] as const;

const CHART_MAX = 500000;
const yAxisTicks = [
  { value: 500000, label: '5,00,000', short: '5L' },
  { value: 400000, label: '4,00,000', short: '4L' },
  { value: 300000, label: '3,00,000', short: '3L' },
  { value: 200000, label: '2,00,000', short: '2L' },
  { value: 100000, label: '1,00,000', short: '1L' },
  { value: 0, label: '0', short: '0' },
] as const;

const helpSteps = [
  {
    step: '01',
    title: 'Listen',
    desc: 'Uses permitted voice signals and context when enabled, without requiring you to look down at a screen.',
  },
  {
    step: '02',
    title: 'Assess',
    desc: 'Evaluates those permitted signals to assess signs of possible distress in the moment.',
  },
  {
    step: '03',
    title: 'Alert',
    desc: 'Supports sending alerts to trusted contacts and sharing location, where permissions and network allow.',
  },
] as const;

const trustPillars = [
  {
    title: 'Privacy',
    desc: 'Built around data minimization so only information required for active safety workflows is handled.',
  },
  {
    title: 'Consent',
    desc: 'Users stay in control of microphone, context, location, and notification permissions through device settings.',
  },
  {
    title: 'Accuracy',
    desc: 'Designed carefully around real-world conditions, recognizing that automated detection has clear limits.',
  },
  {
    title: 'False-Alarm Prevention',
    desc: 'Combines available signals and check-in steps so everyday moments are not misread as emergencies.',
  },
  {
    title: 'Responsible Escalation',
    desc: 'Focuses on timely support for trusted contacts without making guarantees or replacing emergency responders.',
  },
] as const;

export const OurMission: React.FC = () => {
  return (
    <div className="bg-[#151314] text-[#F2EDE9] antialiased selection:bg-[#5C1A24] selection:text-[#F2EDE9] min-h-screen flex flex-col font-body-md">
      <Navbar />

      <main id="main-content" className="w-full flex-grow">
        {/* 1. Hero + Late-Night Story */}
        <header className="w-full bg-[#F2EDE9] text-[#0C0A0B] pt-14 pb-14 lg:pt-20 lg:pb-20 relative overflow-hidden">
          {/* Desktop-only softly feathered visual accent (no hard edges, no mobile bleed) */}
          <div
            className="hidden lg:block pointer-events-none select-none absolute inset-y-0 right-0 w-[44%] z-0 overflow-hidden"
            aria-hidden="true"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 35%, #000 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 35%, #000 100%)',
            }}
          >
            <img
              src="/images/mission-hero-watermark.jpg"
              alt=""
              aria-hidden="true"
              width="640"
              height="480"
              className="w-full h-full object-cover object-center grayscale mix-blend-multiply opacity-[0.18]"
            />
          </div>

          <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 relative z-10">
            <div className="lg:max-w-[58%]">
              <h1 className="font-heading font-bold text-[#0C0A0B] mb-6 tracking-[-0.025em] leading-[1.1] text-balance text-[clamp(2rem,5.5vw,3.4rem)]">
                Not every emergency gives someone time to ask for help.
              </h1>
              <div className="bg-[#FFFFFF]/80 border border-[#5C1A24]/15 rounded-xl p-6 sm:p-7 max-w-[60ch]">
                <p className="font-heading font-semibold text-[12px] uppercase tracking-[0.12em] text-[#5C1A24] mb-2">
                  9:47 PM — Walking back to the hostel
                </p>
                <p className="font-body text-[15.5px] md:text-[18px] text-[#2C292A] leading-[1.65]">
                  It is 9:47 PM. A young woman walking back to her hostel notices someone following her.
                  In a moment like that, every second feels heavy—and even stopping to unlock her phone feels difficult.
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Container */}
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          {/* 2. The Numbers */}
          <section className="py-14 lg:py-20 border-b border-[#3A2A2D]/70" aria-labelledby="the-numbers-heading">
            <h2
              id="the-numbers-heading"
              className="font-heading font-bold tracking-[-0.02em] leading-[1.18] text-[#F2EDE9] mb-3 scroll-mt-[76px] sm:scroll-mt-16 text-[clamp(1.75rem,3vw,2.35rem)]"
            >
              Persistently high across India
            </h2>
            <p className="font-body text-[15.5px] md:text-[18px] text-[#D8D3D0] leading-[1.65] max-w-[68ch] mb-10">
              According to the National Crime Records Bureau&apos;s Crime in India 2024 report, registered crimes against women remain persistently high year after year—spanning both public spaces and private settings.
            </p>

            {/* 4 Clean Typographic Metrics (no identical dark boxes) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 pt-6 border-t border-[#3A2A2D]">
              {statCards.map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <p className="font-heading font-bold text-[#FFB2B8] leading-[1.1] mb-2 tabular-nums text-[clamp(1.9rem,3vw,2.35rem)]">
                    {stat.value}
                  </p>
                  <h3 className="font-heading font-semibold text-[15.5px] text-[#F2EDE9] leading-snug mb-1.5">
                    {stat.label}
                  </h3>
                  <p className="font-body text-[14px] text-[#B8B0AD] leading-[1.55]">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Zero-Baseline Bar Chart (2021-2024) */}
            <figure
              className="p-5 sm:p-7 md:p-8 bg-[#161213] border border-[#3A2A2D] rounded-xl mb-6"
              aria-labelledby="ncrb-chart-title"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 mb-6">
                <figcaption
                  id="ncrb-chart-title"
                  className="font-heading font-semibold text-[18px] md:text-[20px] text-[#F2EDE9]"
                >
                  Registered Crimes Against Women (2021–2024)
                </figcaption>
                <span className="font-heading font-medium text-[12px] text-[#B8B0AD]">
                  Y-axis starts at 0
                </span>
              </div>

              <div className="flex items-stretch gap-3.5 sm:gap-5">
                <div
                  className="w-9 sm:w-20 shrink-0 h-[220px] sm:h-[260px] flex flex-col justify-between text-right pr-1.5 sm:pr-2 select-none"
                  aria-hidden="true"
                >
                  {yAxisTicks.map((tick) => (
                    <span
                      key={tick.value}
                      className="font-heading text-[11px] sm:text-[12px] leading-none text-[#B8B0AD] tabular-nums -translate-y-1/2 first:translate-y-0 last:translate-y-1/2"
                    >
                      <span className="sm:hidden">{tick.short}</span>
                      <span className="hidden sm:inline">{tick.label}</span>
                    </span>
                  ))}
                </div>

                <div className="relative flex-1 min-w-0 h-[220px] sm:h-[260px] border-l border-b border-[#3A2A2D]">
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none" aria-hidden="true">
                    {yAxisTicks.map((tick) => (
                      <div
                        key={tick.value}
                        className={tick.value === 0 ? '' : 'border-t border-[#3A2A2D]/70'}
                      />
                    ))}
                  </div>

                  <div className="relative z-10 h-full grid grid-cols-4 gap-3 sm:gap-6 px-2 sm:px-6 items-end">
                    {yearlyCases.map((entry) => {
                      const heightPct = (entry.count / CHART_MAX) * 100;
                      const isLatest = entry.year === '2024';
                      return (
                        <div key={entry.year} className="h-full flex flex-col justify-end items-center min-w-0">
                          <span
                            className={`font-heading font-semibold text-[11px] sm:text-[13px] tabular-nums whitespace-nowrap mb-1.5 ${
                              isLatest ? 'text-[#FFB2B8]' : 'text-[#F2EDE9]'
                            }`}
                          >
                            <span className="sm:hidden">{entry.short}</span>
                            <span className="hidden sm:inline">{entry.formatted}</span>
                          </span>
                          <div
                            className={`w-full max-w-[68px] rounded-t-[6px] ${
                              isLatest
                                ? 'bg-[#FFB2B8]'
                                : 'bg-[#5C1A24] border border-[#FFB2B8]/35'
                            }`}
                            style={{ height: `${heightPct}%` }}
                            role="img"
                            aria-label={`${entry.year}: ${entry.formatted} registered cases`}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 sm:gap-5 mt-2.5">
                <div className="w-9 sm:w-20 shrink-0" aria-hidden="true" />
                <div className="flex-1 grid grid-cols-4 gap-3 sm:gap-6 px-2 sm:px-6 text-center">
                  {yearlyCases.map((entry) => (
                    <span
                      key={entry.year}
                      className={`font-heading font-semibold text-[13px] sm:text-[14px] ${
                        entry.year === '2024' ? 'text-[#FFB2B8]' : 'text-[#F2EDE9]'
                      }`}
                    >
                      {entry.year}
                    </span>
                  ))}
                </div>
              </div>

              <p className="font-body text-[14px] md:text-[15px] text-[#D8D3D0] leading-[1.6] mt-5">
                Registered cases stood at 4,28,278 in 2021, 4,44,256 in 2022, and 4,48,211 in 2023,
                with a slight dip to 4,41,534 in 2024—remaining persistently high overall.
              </p>
            </figure>

            <div className="space-y-2">
              <p className="font-body text-[14px] md:text-[15px] text-[#D8D3D0] leading-[1.6] max-w-[75ch]">
                India&apos;s Bharatiya Nyaya Sanhita (BNS) replaced the Indian Penal Code (IPC) in July 2024, so year-to-year comparisons require care. Figures reflect registered cases only; many incidents go unreported.
              </p>
              <p className="font-body text-[14px] text-[#B8B0AD]">
                Source:{' '}
                <a
                  href="https://ncrb.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C8934F] hover:text-[#F2EDE9] underline underline-offset-4 decoration-[#C8934F]/50 transition-colors"
                >
                  National Crime Records Bureau, Crime in India 2024
                </a>
              </p>
            </div>
          </section>

          {/* 3. The Gap */}
          <section className="py-14 lg:py-16 border-b border-[#3A2A2D]/70" aria-labelledby="the-gap-heading">
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-14 items-center">
              <div>
                <h2
                  id="the-gap-heading"
                  className="font-heading font-bold tracking-[-0.02em] leading-[1.18] text-[#F2EDE9] mb-4 scroll-mt-[76px] sm:scroll-mt-16 text-[clamp(1.75rem,3vw,2.25rem)]"
                >
                  Most tools still wait for an SOS tap
                </h2>
                <p className="font-body text-[15.5px] md:text-[18px] text-[#D8D3D0] leading-[1.65] mb-4 max-w-[62ch]">
                  Most personal safety apps assume the person in distress can reach their phone, unlock the screen, open an app, and press an SOS button.
                </p>
                <p className="font-body text-[15.5px] md:text-[18px] text-[#D8D3D0] leading-[1.65] max-w-[62ch]">
                  In real emergencies—when someone is startled, physically restricted, running, or unable to reach their device—that single manual step can be the hardest one to complete.
                </p>
              </div>
              <blockquote className="font-quote italic text-[20px] md:text-[24px] leading-[1.5] text-[#FFB2B8] border-t lg:border-t-0 lg:border-l border-[#FFB2B8]/30 pt-6 lg:pt-2 lg:pl-10">
                &ldquo;Safety technology should offer support when pressing a button isn&apos;t possible—not only after someone manages to unlock their phone.&rdquo;
              </blockquote>
            </div>
          </section>

          {/* 4. How ARIA Helps — clean numbered hairline columns */}
          <section className="py-14 lg:py-20 border-b border-[#3A2A2D]/70" aria-labelledby="how-aria-helps-heading">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <h2
                  id="how-aria-helps-heading"
                  className="font-heading font-bold tracking-[-0.02em] text-[#F2EDE9] mb-2 scroll-mt-[76px] sm:scroll-mt-16 text-[clamp(1.75rem,3vw,2.25rem)]"
                >
                  Listen, Assess, Alert
                </h2>
                <p className="font-body text-[15.5px] md:text-[17px] text-[#D8D3D0] max-w-[62ch]">
                  An assistance layer using permitted voice signals and context to initiate alerts when needed.
                </p>
              </div>
              <span className="self-start md:self-auto font-heading font-semibold text-[12px] leading-none whitespace-nowrap px-3.5 py-1.5 rounded-full bg-[#49131C]/60 text-[#FFB2B8] border border-[#5C1A24]">
                Working MVP · Pilot Stage
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-8 border-t border-[#3A2A2D]">
              {helpSteps.map((item) => (
                <div key={item.title} className="min-w-0">
                  <span className="font-heading text-[13px] font-semibold tabular-nums text-[#C8934F]">
                    {item.step}
                  </span>
                  <h3 className="font-heading font-semibold text-[21px] text-[#F2EDE9] mt-3 mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-[15.5px] text-[#D8D3D0] leading-[1.65]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Trust & Responsibility — editorial hairline list (no 3+2 orphaned icon boxes) */}
          <section className="py-14 lg:py-20 border-b border-[#3A2A2D]/70" aria-labelledby="trust-responsibility-heading">
            <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
              <div>
                <h2
                  id="trust-responsibility-heading"
                  className="font-heading font-bold tracking-[-0.02em] leading-[1.18] text-[#F2EDE9] mb-4 scroll-mt-[76px] sm:scroll-mt-16 text-[clamp(1.75rem,3vw,2.25rem)]"
                >
                  Safety tools only work when people can trust them
                </h2>
                <p className="font-body text-[15.5px] md:text-[17px] text-[#D8D3D0] leading-[1.65]">
                  Every design decision in ARIA is shaped by five commitments—not just detection speed.
                </p>
              </div>
              <dl className="divide-y divide-[#3A2A2D]">
                {trustPillars.map((pillar) => (
                  <div key={pillar.title} className="py-5 first:pt-0 grid grid-cols-1 sm:grid-cols-[190px_1fr] gap-1.5 sm:gap-6">
                    <dt className="font-heading font-semibold text-[16.5px] text-[#F2EDE9]">
                      {pillar.title}
                    </dt>
                    <dd className="font-body text-[15px] text-[#D8D3D0] leading-[1.6]">
                      {pillar.desc}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* 6. Disclaimer */}
          <section className="py-12" aria-labelledby="mission-disclaimer-heading">
            <div className="w-full bg-[#49131C]/50 rounded-xl p-6 md:p-8 border border-[#FFB2B8]/25">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <span className="material-symbols-outlined text-[#FFB2B8] text-[24px] shrink-0 mt-0.5" aria-hidden="true">
                  warning
                </span>
                <div>
                  <h2
                    id="mission-disclaimer-heading"
                    className="font-heading font-semibold text-[20px] text-[#F2EDE9] mb-2 scroll-mt-[76px] sm:scroll-mt-16"
                  >
                    Emergency Services Notice
                  </h2>
                  <p className="font-body text-[15.5px] leading-[1.65] text-[#F2EDE9]/90 max-w-[70ch]">
                    ARIA is not a replacement for emergency services. In an immediate emergency, call{' '}
                    <a href="tel:112" className="font-semibold text-[#FFB2B8] underline underline-offset-2">
                      112
                    </a>{' '}
                    (national emergency number) or{' '}
                    <a href="tel:181" className="font-semibold text-[#FFB2B8] underline underline-offset-2">
                      181
                    </a>{' '}
                    (Women Helpline).
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* 7. Closing Call to Action */}
        <section className="w-full bg-[#F2EDE9] text-[#0C0A0B] py-14 lg:py-16 px-5 sm:px-6 lg:px-10 text-center">
          <div className="max-w-[900px] mx-auto">
            <p className="font-quote italic text-[20px] sm:text-[24px] md:text-[26px] text-[#5C1A24] leading-[1.4] mb-3">
              Your voice. Your alert. Your safety.
            </p>
            <h2 className="font-heading font-bold text-[#0C0A0B] leading-[1.18] mb-7 text-balance text-[clamp(1.6rem,3.2vw,2.5rem)]">
              Help us build safer, more responsive technology.
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link
                to="/partner-with-us"
                className="w-full sm:w-auto bg-[#5C1A24] text-[#F2EDE9] font-heading font-semibold text-[15px] px-7 min-h-[48px] rounded-full inline-flex items-center justify-center hover:bg-[#49131C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EDE9]"
              >
                Partner with us
              </Link>
              <Link
                to="/privacy-and-safety"
                className="w-full sm:w-auto border border-[#5C1A24] text-[#5C1A24] font-heading font-semibold text-[15px] px-7 min-h-[48px] rounded-full inline-flex items-center justify-center gap-2 hover:bg-[#5C1A24]/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EDE9]"
              >
                Read Privacy &amp; Safety
                <span className="material-symbols-outlined !text-[18px] leading-none" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default OurMission;
