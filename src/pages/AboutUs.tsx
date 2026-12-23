import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { founders } from '../data/founders';

/** LinkedIn "in" brand mark used on founder cards. */
const LinkedInIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
    className="shrink-0"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export const AboutUs: React.FC = () => {
  const [isTimelineVisible, setIsTimelineVisible] = React.useState(false);
  const timelineRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsTimelineVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsTimelineVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (timelineRef.current) {
      observer.observe(timelineRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-background text-on-background font-body-lg min-h-screen flex flex-col selection:bg-primary-container selection:text-on-primary-container">
      {/* Fix #12, #14: Shared Navbar with dynamic active state */}
      <Navbar />

      <main id="main-content" className="flex-grow">
        {/* Page Header */}
        <section className="custom-cream-bg text-surface-container-lowest relative py-12 lg:py-20 px-5 sm:px-6 lg:px-10">
          <div className="absolute inset-0 -z-10 pointer-events-none bg-[radial-gradient(circle,_rgba(92,26,36,0.06)_0%_,_transparent_70%)]" aria-hidden="true"></div>
          <div className="max-w-4xl mx-auto space-y-stack-md text-center relative z-10">
            <h1 className="font-display-hero font-bold text-[clamp(1.75rem,7.5vw,3rem)] lg:text-5xl mb-5 md:mb-7 leading-[1.15] text-[#0C0A0B] text-balance">
              Building safety that doesn't wait for you to <span className="text-[#5C1A24] font-[inherit]">ask for help.</span>
            </h1>
            <div className="w-[48px] h-[3px] mx-auto my-5 rounded-full bg-[#5C1A24]" aria-hidden="true"></div>
            <p className="font-body text-xl md:text-2xl text-[#2A2224] max-w-3xl mx-auto mb-5 leading-relaxed text-balance">
              ARIA exists to address a simple but important gap in personal safety: in a real emergency, a person
              may not always have the time, ability, or opportunity to manually press an SOS button.
            </p>
            <p className="font-body text-lg md:text-xl text-[#5A4A4D] max-w-3xl mx-auto leading-relaxed text-balance">
              We are building ARIA as an AI-powered personal safety platform that can identify potential emergency
              situations using signals such as voice, movement, and contextual information, and help initiate an
              appropriate response.
            </p>
          </div>
        </section>

        {/* Our Journey */}
        <section
          ref={timelineRef}
          className="bg-[#0C0A0B] py-12 lg:py-24 px-5 sm:px-6 lg:px-10 border-y border-surface-variant relative overflow-hidden"
          aria-labelledby="our-journey-heading"
        >
          {/* Ambient subtle highlight */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1/2 bg-primary-container opacity-5 blur-[100px] rounded-full pointer-events-none"
            aria-hidden="true"
          />

          <div className="max-w-[1160px] mx-auto relative z-10">
            {/* Section Heading above two columns */}
            <h2
              id="our-journey-heading"
              className="font-heading text-headline-lg font-semibold text-[#F2EDE9] mb-8 md:mb-10 scroll-mt-[76px] sm:scroll-mt-16"
            >
              Our Journey
            </h2>

            {/* Two-Column Text, Equal Height */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-16">
              {/* Left Column: First Paragraph */}
              <div className="flex items-start">
                <p className="font-body text-[15px] md:text-[18px] leading-[1.65] text-[#D8D3D0] m-0">
                  ARIA started as an idea focused on making emergency assistance more accessible and responsive.
                  From the initial concept, we progressed to building an MVP, participating in innovation programs
                  and competitions, and validating the idea through practical development.
                </p>
              </div>

              {/* Right Column: Second Paragraph with 3px coral left border and 24px left padding */}
              <div className="border-l-[3px] border-[#ffb2b8] pl-6 flex items-start">
                <p
                  className="m-0 md:text-[22px] text-[20px]"
                  style={{
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                    fontWeight: 400,
                    fontSize: undefined,
                    lineHeight: 1.5,
                    letterSpacing: '-0.005em',
                    color: '#F2EDE9',
                  }}
                >
                  We are currently in the experimental/MVP stage, working toward pilot deployment and further real-world validation.
                </p>
              </div>
            </div>

            {/* Desktop Timeline (>= 768px) */}
            <div className="hidden md:block relative pt-10 pb-4">
              {/* Continuous horizontal line spanning exact node centers (12.5% to 87.5%) */}
              <div className="absolute top-[54px] left-[12.5%] right-[12.5%] -translate-y-1/2 h-[2px] pointer-events-none" aria-hidden="true">
                {/* Burgundy solid line from Node 1 center (0%) to current-stage marker (83.33% of span = 75% overall) */}
                <div className="absolute left-0 right-[16.67%] top-0 h-[2px] bg-[#5C1A24] overflow-hidden">
                  <div
                    className={`h-full w-full bg-[#5C1A24] origin-left transition-transform duration-[1200ms] ease-out ${
                      isTimelineVisible ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </div>

                {/* Dashed coral line from current-stage marker to Node 4 center */}
                <div className="absolute left-[83.33%] right-0 top-0 border-t-2 border-dashed border-[#ffb2b8]" />
              </div>

              {/* "You are here" Marker exactly halfway between nodes 3 and 4 (at 75%) */}
              <div
                className="absolute left-[75%] top-[54px] -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none"
                aria-current="step"
              >
                {/* Pill label absolutely above marker with clearance */}
                <div
                  className="absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2"
                  style={{ minWidth: 'max-content' }}
                >
                  <div className="relative bg-[#49131C] text-[#ffb2b8] border border-[#ffb2b8]/60 px-2.5 py-0.5 rounded-full text-[12px] font-heading font-medium whitespace-nowrap shadow-md">
                    <span>We are here</span>
                    {/* Small caret pointing down */}
                    <span
                      className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-1.5 h-1.5 bg-[#49131C] border-r border-b border-[#ffb2b8]/60 rotate-45"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Glowing circular 28px coral dot with 4px near-black ring, centered on same line */}
                <div
                  className="w-7 h-7 min-w-[28px] min-h-[28px] rounded-full bg-[#ffb2b8] shadow-[0_0_16px_rgba(255,178,184,0.9)] ring-4 ring-[#0C0A0B] flex-shrink-0"
                  aria-hidden="true"
                />
              </div>

              {/* 4-Column Timeline Grid */}
              <ol className="grid grid-cols-4 relative z-10 list-none m-0 p-0">
                {/* Milestone 1: Idea (completed) */}
                <li className="flex flex-col items-center">
                  {/* Node: 28px circle centered at y = 54px */}
                  <div className="h-7 flex items-center justify-center relative">
                    <div
                      className="w-7 h-7 rounded-full bg-[#5C1A24] border border-[#7A2B37] ring-4 ring-[#0C0A0B] flex items-center justify-center text-[#ffb2b8] shadow-md z-10"
                      aria-hidden="true"
                    >
                      <span className="material-symbols-outlined text-[15px] font-bold">
                        check
                      </span>
                    </div>
                  </div>
                  {/* Title (16px below node) & Status (8px below title) */}
                  <div className="w-full px-2 mt-4 grid grid-rows-[56px_auto] gap-2 text-center">
                    <div className="flex items-start justify-center">
                      <h3 className="font-heading font-semibold text-[18px] md:text-[19px] text-[#F2EDE9] leading-snug">
                        Idea
                      </h3>
                    </div>
                    <div>
                      <p className="font-heading font-medium text-[13px] tracking-normal text-[#ffb2b8] m-0">
                        Completed
                      </p>
                    </div>
                  </div>
                </li>

                {/* Milestone 2: MVP Build (completed) */}
                <li className="flex flex-col items-center">
                  <div className="h-7 flex items-center justify-center relative">
                    <div
                      className="w-7 h-7 rounded-full bg-[#5C1A24] border border-[#7A2B37] ring-4 ring-[#0C0A0B] flex items-center justify-center text-[#ffb2b8] shadow-md z-10"
                      aria-hidden="true"
                    >
                      <span className="material-symbols-outlined text-[15px] font-bold">
                        check
                      </span>
                    </div>
                  </div>
                  <div className="w-full px-2 mt-4 grid grid-rows-[56px_auto] gap-2 text-center">
                    <div className="flex items-start justify-center">
                      <h3 className="font-heading font-semibold text-[18px] md:text-[19px] text-[#F2EDE9] leading-snug">
                        MVP Build
                      </h3>
                    </div>
                    <div>
                      <p className="font-heading font-medium text-[13px] tracking-normal text-[#ffb2b8] m-0">
                        Completed
                      </p>
                    </div>
                  </div>
                </li>

                {/* Milestone 3: Innovation Programs & Competitions (completed) */}
                <li className="flex flex-col items-center">
                  <div className="h-7 flex items-center justify-center relative">
                    <div
                      className="w-7 h-7 rounded-full bg-[#5C1A24] border border-[#7A2B37] ring-4 ring-[#0C0A0B] flex items-center justify-center text-[#ffb2b8] shadow-md z-10"
                      aria-hidden="true"
                    >
                      <span className="material-symbols-outlined text-[15px] font-bold">
                        check
                      </span>
                    </div>
                  </div>
                  <div className="w-full px-2 mt-4 grid grid-rows-[56px_auto] gap-2 text-center">
                    <div className="flex items-start justify-center">
                      <h3 className="font-heading font-semibold text-[18px] md:text-[19px] text-[#F2EDE9] leading-snug">
                        Innovation Programs &amp; Competitions
                      </h3>
                    </div>
                    <div>
                      <p className="font-heading font-medium text-[13px] tracking-normal text-[#ffb2b8] m-0">
                        Completed
                      </p>
                    </div>
                  </div>
                </li>

                {/* Milestone 4: Pilot Deployment (next) */}
                <li className="flex flex-col items-center">
                  <div className="h-7 flex items-center justify-center relative">
                    <div
                      className="w-7 h-7 rounded-full border-2 border-dashed border-[#ffb2b8] bg-[#0C0A0B] ring-4 ring-[#0C0A0B] shadow-md z-10"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="w-full px-2 mt-4 grid grid-rows-[56px_auto] gap-2 text-center">
                    <div className="flex items-start justify-center">
                      <h3 className="font-heading font-semibold text-[18px] md:text-[19px] text-[#F2EDE9] leading-snug">
                        Pilot Deployment
                      </h3>
                    </div>
                    <div>
                      <p className="font-heading font-medium text-[13px] tracking-normal text-[#D8D3D0] m-0">
                        Next
                      </p>
                    </div>
                  </div>
                </li>
              </ol>
            </div>

            {/* Mobile Vertical Timeline (< 768px) */}
            <div className="block md:hidden relative pl-12 pt-2 pb-2">
              {/* Left-side vertical timeline track through node centers */}
              <div
                className="absolute top-[14px] bottom-[28px] left-[14px] w-[2px] -translate-x-1/2 pointer-events-none"
                aria-hidden="true"
              >
                {/* Burgundy solid segment down to the "You are here" marker */}
                <div className="absolute top-0 bottom-[108px] left-0 w-full bg-[#2C151B] overflow-hidden">
                  <div
                    className={`w-full h-full bg-[#5C1A24] origin-top transition-transform duration-[1200ms] ease-out ${
                      isTimelineVisible ? 'scale-y-100' : 'scale-y-0'
                    }`}
                  />
                </div>
                {/* Dashed coral segment through Node 4 to slightly past it */}
                <div className="absolute bottom-0 top-[calc(100%-108px)] left-0 w-0 border-l-2 border-dashed border-[#ffb2b8]" />
              </div>

              <ol className="list-none m-0 p-0 space-y-8">
                {/* Milestone 1: Idea (completed) */}
                <li className="relative">
                  <div
                    className="absolute -left-12 top-0.5 w-7 h-7 rounded-full bg-[#5C1A24] border border-[#7A2B37] ring-4 ring-[#0C0A0B] flex items-center justify-center shadow-md z-10"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-[#ffb2b8] text-[15px] font-bold">
                      check
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-[18px] text-[#F2EDE9]">
                      Idea
                    </h3>
                    <p className="font-heading font-medium text-[16px] text-[#ffb2b8] mt-2">
                      Completed
                    </p>
                  </div>
                </li>

                {/* Milestone 2: MVP Build (completed) */}
                <li className="relative">
                  <div
                    className="absolute -left-12 top-0.5 w-7 h-7 rounded-full bg-[#5C1A24] border border-[#7A2B37] ring-4 ring-[#0C0A0B] flex items-center justify-center shadow-md z-10"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-[#ffb2b8] text-[15px] font-bold">
                      check
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-[18px] text-[#F2EDE9]">
                      MVP Build
                    </h3>
                    <p className="font-heading font-medium text-[16px] text-[#ffb2b8] mt-2">
                      Completed
                    </p>
                  </div>
                </li>

                {/* Milestone 3: Innovation Programs & Competitions (completed) */}
                <li className="relative">
                  <div
                    className="absolute -left-12 top-0.5 w-7 h-7 rounded-full bg-[#5C1A24] border border-[#7A2B37] ring-4 ring-[#0C0A0B] flex items-center justify-center shadow-md z-10"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-[#ffb2b8] text-[15px] font-bold">
                      check
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-[18px] text-[#F2EDE9] leading-snug">
                      Innovation Programs &amp; Competitions
                    </h3>
                    <p className="font-heading font-medium text-[16px] text-[#ffb2b8] mt-2">
                      Completed
                    </p>
                  </div>
                </li>

                {/* "We are here" Marker placed between 3rd and 4th items */}
                <li className="relative py-2" aria-current="step">
                  <div
                    className="absolute -left-[48px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#ffb2b8] shadow-[0_0_12px_rgba(255,178,184,0.7)] ring-4 ring-[#0C0A0B] flex-shrink-0 z-20"
                    aria-hidden="true"
                  />
                  <div className="inline-flex items-center gap-1.5 bg-[#49131C] text-[#ffb2b8] border border-[#ffb2b8]/60 px-3 py-1 rounded-full text-[13px] font-heading font-medium shadow-md">
                    <span>We are here</span>
                  </div>
                </li>

                {/* Milestone 4: Pilot Deployment (next) */}
                <li className="relative">
                  <div
                    className="absolute -left-12 top-0.5 w-7 h-7 rounded-full border-2 border-dashed border-[#ffb2b8] bg-[#0C0A0B] ring-4 ring-[#0C0A0B] shadow-md z-10"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-heading font-semibold text-[18px] text-[#F2EDE9]">
                      Pilot Deployment
                    </h3>
                    <p className="font-heading font-medium text-[16px] text-[#D8D3D0] mt-2">
                      Next
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* The Founders */}
        <section className="custom-cream-bg text-surface-container-lowest pt-12 lg:pt-24 pb-16 px-5 sm:px-6 lg:px-10">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="font-headline-lg text-headline-lg text-[#0C0A0B] mb-2">
              The Founders
            </h2>
            <p className="font-body text-body-md text-[#4A3E41] mb-8 md:mb-12">
              Meet the four co-founders behind ARIA—select any profile to open LinkedIn.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 md:gap-4 mb-8 md:mb-12">
              {founders.map((founder) => (
                <a
                  key={founder.name}
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${founder.name} on LinkedIn (opens in a new tab)`}
                  title={`${founder.name} on LinkedIn`}
                  className="group min-w-0 min-h-[44px] p-2 flex flex-col items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-surface-container transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden mb-3 sm:mb-4 shadow-md ring-2 ring-transparent group-hover:ring-burgundy transition-shadow duration-300">
                    <img
                      src={founder.headshot}
                      alt={`Photo of ${founder.name}, ARIA co-founder`}
                      className="w-full h-full object-cover object-top"
                      style={founder.photoFilter ? { filter: founder.photoFilter } : undefined}
                      width="96"
                      height="96"
                      decoding="async"
                    />
                  </div>
                  <h3 className="font-body-lg text-body-lg font-semibold text-center text-[#0C0A0B] group-hover:text-burgundy transition-colors duration-300">
                    {founder.name}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-label-sm font-label-sm text-burgundy mt-1">
                    <LinkedInIcon />
                    LinkedIn
                  </span>
                </a>
              ))}
            </div>
            <p className="font-quote text-[18px] md:text-[19px] text-[#2C292A] max-w-2xl mx-auto italic leading-[1.6]">
              "We are a student-led founding team combining interests in technology, AI, product development,
              and entrepreneurship."
            </p>
          </div>
        </section>
      </main>

      {/* Fix #13: Shared Footer */}
      <Footer />
    </div>
  );
};
