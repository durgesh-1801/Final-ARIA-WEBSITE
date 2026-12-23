import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Toast } from '../components/Toast';
import { AriaWorkflowAnimation } from '../components/AriaWorkflowAnimation';

const STAGE_CHIPS = ['Detect', 'Understand', 'Assess', 'Alert', 'Assist'] as const;

const inputCards = [
  {
    title: 'Voice Analysis',
    tag: 'AI/ML',
    desc: 'Analyzes permitted audio for potential distress signals, SOS phrases, or abnormal vocal patterns.',
  },
  {
    title: 'Motion Detection',
    tag: 'Rule-based (V1)',
    desc: "Uses the phone's accelerometer to flag unusual motion, sudden acceleration, or impact-like movement.",
  },
  {
    title: 'Rotation Detection',
    tag: 'Rule-based (V1)',
    desc: 'Uses the built-in gyroscope to flag sudden rotation or abrupt orientation changes.',
  },
  {
    title: 'Contextual Signals',
    tag: undefined,
    desc: 'Considers user interaction, device state, recent sensor activity, and location where permitted.',
  },
];

const scenarios = [
  {
    title: 'Personal Safety',
    situation: 'Walking alone at night or through an unfamiliar area.',
    designedTo: "Monitor voice, motion, and context in the background, ask 'Are you safe?', and escalate if there is no response.",
    featured: true,
  },
  {
    title: 'Campus & Institutions',
    situation: 'A student needing assistance across a large campus.',
    designedTo: 'Share incident context with authorized campus security where pilot integrations are available.',
    featured: false,
  },
  {
    title: 'Organizations',
    situation: 'Lone workers or staff operating in higher-risk environments.',
    designedTo: 'Alert designated contacts quickly and keep a clear incident record for follow-up.',
    featured: false,
  },
  {
    title: 'Public Safety',
    situation: 'Responders arriving with little situational context.',
    designedTo: 'Provide structured incident details to authorized dashboards where integrations exist.',
    featured: false,
  },
] as const;

const faqs = [
  {
    q: 'What happens if the user cannot tap Cancel on the check-in?',
    a: 'If the check-in receives no response before the countdown ends, ARIA escalates automatically—creating an incident and alerting trusted contacts where permissions and network allow.',
  },
  {
    q: 'Does ARIA record audio continuously?',
    a: 'ARIA follows a data-minimization approach: raw audio and precise location retention are kept minimal, and permissions remain under user control in device settings.',
  },
  {
    q: 'What is the current stage of the product?',
    a: 'ARIA is a working MVP moving toward pilot deployment. The scenarios shown on this page describe intended behavior rather than active city-wide deployments.',
  },
  {
    q: 'Does ARIA replace 112 or emergency responders?',
    a: 'No. ARIA is an assistance layer only. In an immediate emergency, call 112 (national emergency number) or 181 (Women Helpline).',
  },
];

export const HowItWorks: React.FC = () => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleShare = useCallback(() => {
    if (navigator.share) {
      navigator.share({
        title: 'ARIA — How It Works',
        text: 'Learn how ARIA uses AI and signal fusion for emergency response.',
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href).then(() => {
        setToastMessage('Link copied to clipboard.');
      }).catch(() => {
        setToastMessage('Could not copy link. Copy it from the address bar.');
      });
    }
  }, []);

  return (
    <div className="antialiased bg-[#151314] text-[#F2EDE9] min-h-screen flex flex-col font-body-md">
      <Navbar />

      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}

      <main id="main-content" className="flex-grow">
        {/* Page Header */}
        <section className="bg-[#F2EDE9] text-[#0C0A0B] pt-14 lg:pt-20 pb-14 lg:pb-16 px-5 sm:px-6 lg:px-10 text-center">
          <div className="max-w-[960px] mx-auto">
            <h1 className="font-heading font-bold tracking-[-0.025em] text-[clamp(2.1rem,6vw,3.5rem)] leading-[1.1] text-[#0C0A0B] mb-5">
              How ARIA Works
            </h1>
            <p className="font-body text-[17px] md:text-[21px] leading-[1.6] text-[#4A3E41] max-w-[60ch] mx-auto mb-8">
              ARIA reads multiple real-time signals, fuses them into a single risk picture, and decides in seconds whether and how to act.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {STAGE_CHIPS.map((stage, idx) => (
                <React.Fragment key={stage}>
                  <span className="font-heading font-semibold text-[13px] sm:text-[14px] leading-none px-4 py-2 rounded-full border border-[#5C1A24]/30 bg-[#FFFFFF]/70 text-[#5C1A24]">
                    {stage}
                  </span>
                  {idx < STAGE_CHIPS.length - 1 && (
                    <span className="hidden md:inline-block text-[#5C1A24]/50 text-[15px]" aria-hidden="true">
                      →
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* Architecture Flow — clean hairline hierarchy instead of bulky empty boxes */}
        <section className="bg-[#151314] py-14 lg:py-20 px-5 sm:px-6 lg:px-10 border-b border-[#3A2A2D]/60">
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr_1fr] gap-10 lg:gap-12 items-start">
              {/* Inputs */}
              <div className="min-w-0">
                <p className="font-heading font-semibold text-[12px] tracking-[0.12em] uppercase text-[#C8934F] pb-3 border-b border-[#3A2A2D]">
                  Inputs
                </p>
                <div className="divide-y divide-[#3A2A2D]/70">
                  {inputCards.map((card) => (
                    <div key={card.title} className="py-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <h2 className="font-heading font-semibold text-[18px] text-[#F2EDE9]">
                          {card.title}
                        </h2>
                        {card.tag && (
                          <span className="font-heading font-medium text-[11.5px] leading-none whitespace-nowrap px-2.5 py-1 rounded-full bg-[#49131C]/60 text-[#FFB2B8] border border-[#5C1A24]">
                            {card.tag}
                          </span>
                        )}
                      </div>
                      <p className="font-body text-[15px] text-[#D8D3D0] leading-[1.6]">
                        {card.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fusion */}
              <div className="min-w-0">
                <p className="font-heading font-semibold text-[12px] tracking-[0.12em] uppercase text-[#C8934F] pb-3 border-b border-[#3A2A2D]">
                  Fusion
                </p>
                <div className="mt-5 rounded-xl bg-[#49131C]/45 border border-[#FFB2B8]/25 p-6">
                  <h2 className="font-heading font-semibold text-[21px] text-[#F2EDE9] mb-3">
                    Risk Fusion
                  </h2>
                  <p className="font-body text-[15.5px] text-[#F2EDE9]/90 leading-[1.65]">
                    Combines voice, motion, rotation, and context into one confidence-based risk score so no single sensor decides alone—helping reduce false alarms.
                  </p>
                </div>
              </div>

              {/* Decision */}
              <div className="min-w-0">
                <p className="font-heading font-semibold text-[12px] tracking-[0.12em] uppercase text-[#C8934F] pb-3 border-b border-[#3A2A2D]">
                  Decision
                </p>
                <div className="mt-5 rounded-xl bg-[#49131C]/45 border border-[#FFB2B8]/25 p-6">
                  <h2 className="font-heading font-semibold text-[21px] text-[#F2EDE9] mb-3">
                    Decision Engine
                  </h2>
                  <p className="font-body text-[15.5px] text-[#F2EDE9]/90 leading-[1.65]">
                    Chooses the next step: keep monitoring, ask &ldquo;Are you safe?&rdquo; with an escalation countdown, or create an incident and alert trusted contacts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Simulation */}
        <section className="bg-[#0C0A0B] py-14 lg:py-20 px-5 sm:px-6 lg:px-10 border-b border-[#3A2A2D]/60">
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
              <h2 className="font-heading font-bold tracking-[-0.02em] text-[clamp(1.75rem,3.5vw,2.5rem)] text-[#F2EDE9] mb-3">
                From Signals to a Decision — In Seconds
              </h2>
              <p className="font-body text-[15.5px] md:text-[17px] text-[#D8D3D0] leading-[1.6]">
                Select any scenario below to inspect how ARIA responds across normal activity, uncertain cues, and high-risk escalation.
              </p>
            </div>
            <AriaWorkflowAnimation />
          </div>
        </section>

        {/* Target Scenarios — editorial 2x2 grid with hairline separation, no -translate-y-4 jump */}
        <section className="bg-[#151314] py-14 lg:py-20 px-5 sm:px-6 lg:px-10 border-b border-[#3A2A2D]/60">
          <div className="max-w-[1200px] mx-auto">
            <div className="max-w-2xl mb-10">
              <h2 className="font-heading font-bold tracking-[-0.02em] text-[clamp(1.75rem,3.5vw,2.5rem)] text-[#F2EDE9] mb-2">
                Intended Use Cases
              </h2>
              <p className="font-body text-[15px] text-[#B8B0AD]">
                Target scenarios we are designing and validating for—not live deployments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {scenarios.map((scenario, index) => (
                <article
                  key={scenario.title}
                  className={`rounded-xl p-6 sm:p-8 border transition-colors duration-200 ${
                    scenario.featured
                      ? 'bg-[#49131C]/35 border-[#FFB2B8]/30'
                      : 'bg-[#161213] border-[#3A2A2D]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-4">
                    <h3 className="font-heading font-semibold text-[21px] text-[#F2EDE9]">
                      {scenario.title}
                    </h3>
                    <span className="font-heading text-[12px] font-semibold tabular-nums text-[#C8934F]">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="font-heading font-semibold text-[11.5px] tracking-[0.1em] uppercase text-[#B8B0AD] mb-1.5">
                    Situation
                  </p>
                  <p className="font-body text-[15.5px] text-[#F2EDE9] leading-[1.6] mb-4">
                    {scenario.situation}
                  </p>
                  <div className="border-t border-[#3A2A2D]/80 my-4" />
                  <p className="font-heading font-semibold text-[11.5px] tracking-[0.1em] uppercase text-[#C8934F] mb-1.5">
                    How ARIA Helps
                  </p>
                  <p className="font-body text-[15.5px] text-[#D8D3D0] leading-[1.6]">
                    {scenario.designedTo}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pilot Readiness FAQ */}
        <section className="bg-[#0C0A0B] py-14 lg:py-20 px-5 sm:px-6 lg:px-10 border-b border-[#3A2A2D]/60">
          <div className="max-w-[900px] mx-auto">
            <h2 className="font-heading font-bold tracking-[-0.02em] text-[clamp(1.65rem,3vw,2.25rem)] text-[#F2EDE9] mb-8">
              Common Questions
            </h2>
            <dl className="divide-y divide-[#3A2A2D]">
              {faqs.map((item) => (
                <div key={item.q} className="py-6 first:pt-0">
                  <dt className="font-heading font-semibold text-[17px] md:text-[18px] text-[#F2EDE9] mb-2">
                    {item.q}
                  </dt>
                  <dd className="font-body text-[15.5px] text-[#D8D3D0] leading-[1.65] max-w-[68ch]">
                    {item.a}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 pt-6 border-t border-[#3A2A2D]">
              <Link
                to="/privacy-and-safety"
                className="inline-flex items-center gap-2 min-h-[44px] font-heading font-semibold text-[15px] text-[#FFB2B8] hover:text-[#F2EDE9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] rounded"
              >
                Read Privacy &amp; Safety details
                <span className="material-symbols-outlined !text-[18px] leading-none" aria-hidden="true">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-[#F2EDE9] text-[#0C0A0B] py-14 lg:py-16 px-5 sm:px-6 lg:px-10 text-center">
          <div className="max-w-[900px] mx-auto">
            <h2 className="font-heading font-bold leading-[1.18] mb-6 text-balance text-[clamp(1.75rem,3.4vw,2.75rem)]">
              Help us build the future{' '}
              <span className="text-[#5C1A24]">of emergency response.</span>
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link
                to="/partner-with-us"
                className="w-full sm:w-auto bg-[#5C1A24] text-[#F2EDE9] font-heading font-semibold text-[15px] px-7 min-h-[48px] rounded-full inline-flex items-center justify-center hover:bg-[#49131C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EDE9]"
              >
                Partner with us
              </Link>
              <Link
                to="/partner-with-us#contact"
                className="w-full sm:w-auto border border-[#5C1A24] text-[#5C1A24] font-heading font-semibold text-[15px] px-7 min-h-[48px] rounded-full inline-flex items-center justify-center hover:bg-[#5C1A24]/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EDE9]"
              >
                Contact the team
              </Link>
            </div>
            <button
              type="button"
              onClick={handleShare}
              title="Share this page"
              aria-label="Share ARIA How It Works page"
              className="inline-flex items-center justify-center gap-2 mt-6 min-h-[44px] px-4 rounded-full font-heading font-medium text-[14px] text-[#4A3E41] hover:bg-[#5C1A24]/10 hover:text-[#5C1A24] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24]"
            >
              <span className="material-symbols-outlined !text-[18px] leading-none" aria-hidden="true">share</span>
              Share this page
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
