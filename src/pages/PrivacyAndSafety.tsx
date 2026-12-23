import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

const processedSignals = [
  {
    title: 'Voice & audio signals',
    desc: 'Processed when permitted to detect potential distress cues or emergency-related vocal patterns.',
  },
  {
    title: 'Accelerometer & gyroscope data',
    desc: 'Evaluated to identify unusual movement, sudden drops, impacts, or abrupt orientation changes.',
  },
  {
    title: 'Location information',
    desc: 'Accessed only when required during an active emergency workflow and permitted by the user.',
  },
  {
    title: 'Account & emergency contacts',
    desc: 'Stored strictly to notify the trusted contacts you choose and maintain the service.',
  },
];

const dataPractices = [
  'Secure encrypted communication between the application and backend.',
  'Restricted access to sensitive account and incident information.',
  'Minimal retention of raw audio and precise location data.',
  'Authentication and authorization controls on sensitive endpoints.',
  'Anonymized or aggregated data where appropriate for system improvement.',
];

const permissionControls = [
  { icon: 'mic', label: 'Microphone' },
  { icon: 'location_on', label: 'Location' },
  { icon: 'sensors', label: 'Motion Sensors' },
  { icon: 'notifications_active', label: 'Notifications' },
];

const limitations = [
  'Poor network connectivity',
  'Low battery or powered-off devices',
  'Sensor or GPS limitations',
  'Device or OS background restrictions',
  'Disabled permissions',
  'Incorrect AI predictions',
];

export const PrivacyAndSafety: React.FC = () => {
  return (
    <div className="bg-[#151314] text-[#F2EDE9] antialiased selection:bg-[#5C1A24] selection:text-[#F2EDE9] min-h-screen flex flex-col">
      <Navbar />

      <main id="main-content" className="w-full flex-grow">
        {/* Hero — decorative shield anchored safely on right, never muddying headline text */}
        <header className="w-full bg-[#F2EDE9] text-[#0C0A0B] py-14 lg:py-20 relative overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10 relative z-10 grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-8 items-center">
            <div>
              <h1 className="font-heading font-bold text-[#0C0A0B] mb-5 tracking-[-0.025em] leading-[1.12] text-balance text-[clamp(2rem,5.2vw,3.4rem)]">
                Built for safety.
                <br />
                <span className="text-[#5C1A24]">Designed with privacy in mind.</span>
              </h1>
              <p className="font-body text-[17px] md:text-[20px] text-[#4A3E41] max-w-[60ch] leading-[1.65]">
                ARIA is designed to detect potential emergencies when a user cannot manually trigger an SOS—without unnecessarily collecting or exposing personal data.
              </p>
            </div>
            <div className="hidden lg:flex justify-end" aria-hidden="true">
              <img
                alt=""
                width="240"
                height="240"
                className="w-[220px] h-[220px] object-contain opacity-[0.14] select-none pointer-events-none"
                src="/images/privacy-decorative.png"
                style={{ filter: 'sepia(1) saturate(3) hue-rotate(315deg) brightness(0.65)' }}
              />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-10">
          {/* What ARIA May Process — editorial 2x2 hairline grid */}
          <section className="py-14 lg:py-20 border-b border-[#3A2A2D]/70" aria-labelledby="what-aria-processes">
            <h2
              id="what-aria-processes"
              className="font-heading font-bold tracking-[-0.02em] text-[#F2EDE9] mb-3 scroll-mt-[76px] sm:scroll-mt-16 text-[clamp(1.75rem,3vw,2.25rem)]"
            >
              What ARIA May Process
            </h2>
            <p className="font-body text-[15.5px] md:text-[17.5px] text-[#D8D3D0] leading-[1.6] max-w-[65ch] mb-10">
              Depending on the features you enable and permissions you grant, ARIA may process:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 border-t border-[#3A2A2D] pt-8">
              {processedSignals.map((item) => (
                <div key={item.title} className="min-w-0">
                  <h3 className="font-heading font-semibold text-[18px] text-[#F2EDE9] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="font-body text-[15px] md:text-[16px] text-[#D8D3D0] leading-[1.65]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-10 bg-[#49131C]/45 border border-[#FFB2B8]/25 rounded-xl py-5 px-6 flex items-start gap-3.5">
              <span className="material-symbols-outlined text-[#FFB2B8] text-[22px] shrink-0 mt-0.5" aria-hidden="true">shield</span>
              <p className="font-body text-[15.5px] text-[#F2EDE9] leading-[1.6]">
                We follow a data-minimization approach—collecting and retaining only what is needed for active safety workflows.
              </p>
            </div>
          </section>

          {/* How We Handle Data */}
          <section className="py-14 border-b border-[#3A2A2D]/70" aria-labelledby="how-we-handle-data">
            <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-14 items-start">
              <div>
                <h2
                  id="how-we-handle-data"
                  className="font-heading font-bold tracking-[-0.02em] text-[#F2EDE9] mb-3 scroll-mt-[76px] sm:scroll-mt-16 text-[clamp(1.75rem,3vw,2.25rem)]"
                >
                  How We Handle Data
                </h2>
                <p className="font-body text-[15.5px] text-[#D8D3D0] leading-[1.65]">
                  Where third-party infrastructure or AI services are required, only the minimum information necessary for that function is shared.
                </p>
              </div>
              <ul className="divide-y divide-[#3A2A2D] list-none m-0 p-0">
                {dataPractices.map((item) => (
                  <li key={item} className="flex items-start gap-3.5 py-4 first:pt-0">
                    <span className="material-symbols-outlined text-[#FFB2B8] !text-[20px] shrink-0 mt-0.5" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-body text-[15.5px] leading-[1.6] text-[#D8D3D0]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* User Control — honest "User-controlled" status pills instead of faux interactive toggles */}
          <section className="py-14 border-b border-[#3A2A2D]/70" aria-labelledby="user-control">
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-center">
              <div>
                <h2
                  id="user-control"
                  className="font-heading font-bold tracking-[-0.02em] text-[#F2EDE9] mb-4 scroll-mt-[76px] sm:scroll-mt-16 text-[clamp(1.75rem,3vw,2.25rem)]"
                >
                  User Control
                </h2>
                <p className="font-body text-[15.5px] md:text-[17.5px] leading-[1.65] text-[#D8D3D0] max-w-[62ch] mb-4">
                  ARIA&apos;s features require explicit device permissions such as microphone, location, motion sensors, and notifications. You remain in control of every permission in your OS settings.
                </p>
                <p className="font-body text-[15.5px] md:text-[17.5px] leading-[1.65] text-[#D8D3D0] max-w-[62ch]">
                  Permission to enable one feature is never treated as permission to collect unrelated information.
                </p>
              </div>
              <div className="bg-[#161213] border border-[#3A2A2D] rounded-xl overflow-hidden">
                <ul className="divide-y divide-[#3A2A2D]/80 list-none m-0 p-0">
                  {permissionControls.map((item) => (
                    <li key={item.label} className="flex items-center justify-between gap-3 px-5 py-3.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="material-symbols-outlined text-[#C8934F] !text-[20px] leading-none shrink-0" aria-hidden="true">
                          {item.icon}
                        </span>
                        <span className="font-heading font-medium text-[15px] text-[#F2EDE9]">
                          {item.label}
                        </span>
                      </div>
                      <span className="shrink-0 font-heading text-[11.5px] font-medium text-[#FFB2B8] bg-[#49131C]/60 border border-[#5C1A24] px-2.5 py-1 rounded-full">
                        User-controlled
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="px-5 py-2.5 bg-[#0C0A0B]/70 border-t border-[#3A2A2D]/80">
                  <p className="text-[12.5px] text-[#B8B0AD] font-body text-center">
                    Managed directly in your device&apos;s privacy settings.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Responsible AI */}
          <section className="py-14 border-b border-[#3A2A2D]/70" aria-labelledby="responsible-ai">
            <h2
              id="responsible-ai"
              className="font-heading font-bold tracking-[-0.02em] text-[#F2EDE9] mb-8 scroll-mt-[76px] sm:scroll-mt-16 text-[clamp(1.75rem,3vw,2.25rem)]"
            >
              Responsible AI
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl p-6 md:p-8 bg-[#161213] border border-[#3A2A2D]">
                <p className="font-heading font-semibold text-[12px] text-[#C8934F] tracking-[0.12em] uppercase mb-3">
                  The limitation
                </p>
                <p className="font-body text-[16px] md:text-[17.5px] text-[#D8D3D0] leading-[1.65]">
                  ARIA&apos;s AI-assisted detection is <strong className="text-[#F2EDE9] font-semibold">not infallible</strong>. Both false positives and false negatives are possible in real-world conditions.
                </p>
              </div>
              <div className="rounded-xl p-6 md:p-8 bg-[#49131C]/35 border border-[#FFB2B8]/25">
                <p className="font-heading font-semibold text-[12px] text-[#FFB2B8] tracking-[0.12em] uppercase mb-3">
                  How we reduce it
                </p>
                <p className="font-body text-[16px] md:text-[17.5px] text-[#F2EDE9]/90 leading-[1.65]">
                  We fuse multiple signals—voice, movement, and context—rather than trusting a single indicator, and continuously refine thresholds during testing and validation.
                </p>
              </div>
            </div>
          </section>

          {/* Known Limitations */}
          <section className="py-14 border-b border-[#3A2A2D]/70" aria-labelledby="known-limitations">
            <h2
              id="known-limitations"
              className="font-heading font-bold tracking-[-0.02em] text-[#F2EDE9] mb-3 scroll-mt-[76px] sm:scroll-mt-16 text-[clamp(1.75rem,3vw,2.25rem)]"
            >
              Known Limitations
            </h2>
            <p className="font-body text-[15.5px] text-[#D8D3D0] mb-6 max-w-[65ch]">
              ARIA&apos;s ability to detect and respond to an emergency can be affected by:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 list-none m-0 p-0">
              {limitations.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-[15.5px] font-body text-[#D8D3D0]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C8934F] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Emergency Services Disclaimer */}
          <section className="py-12" aria-labelledby="disclaimer">
            <div className="w-full bg-[#49131C]/50 rounded-xl p-6 md:p-8 border border-[#FFB2B8]/25">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <span className="material-symbols-outlined text-[#FFB2B8] text-[24px] shrink-0 mt-0.5" aria-hidden="true">warning</span>
                <div>
                  <h2
                    id="disclaimer"
                    className="font-heading font-semibold text-[21px] md:text-[24px] text-[#F2EDE9] leading-[1.3] mb-3 scroll-mt-[76px] sm:scroll-mt-16"
                  >
                    ARIA Does Not Replace Emergency Services
                  </h2>
                  <p className="font-body text-[15.5px] leading-[1.65] text-[#F2EDE9]/90 max-w-[70ch] mb-3">
                    ARIA is an assistance layer, not a replacement for official emergency responders. It cannot guarantee that every emergency will be detected or resolved.
                  </p>
                  <p className="font-body text-[15.5px] leading-[1.65] text-[#F2EDE9] font-medium">
                    In an immediate emergency, call{' '}
                    <a href="tel:112" className="text-[#FFB2B8] underline underline-offset-2 font-semibold">
                      112
                    </a>{' '}
                    (National Emergency) or{' '}
                    <a href="tel:181" className="text-[#FFB2B8] underline underline-offset-2 font-semibold">
                      181
                    </a>{' '}
                    (Women Helpline).
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Closing principle band */}
        <section className="w-full bg-[#F2EDE9] text-[#0C0A0B] py-14">
          <div className="max-w-[1000px] mx-auto px-5 sm:px-6 lg:px-10 text-center">
            <h2 className="font-heading text-[26px] md:text-[36px] font-bold text-[#0C0A0B] leading-[1.18] text-balance">
              Our principle:{' '}
              <span className="text-[#5C1A24]">Collect less. Protect better.</span>{' '}
              Give users control.
            </h2>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
