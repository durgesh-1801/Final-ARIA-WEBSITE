import React, { useCallback, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Toast } from '../components/Toast';

const EMAIL = 'aria.safetytech@gmail.com';

const contacts = [
  {
    name: 'Anushka Singh',
    role: 'Co-Founder & COO · Primary',
    display: '+91 87657 94481',
    href: 'tel:+918765794481',
    raw: '+918765794481',
    icon: 'call',
  },
  {
    name: 'Durgesh Sharma',
    role: 'Co-Founder & CTO',
    display: '+91 99833 76352',
    href: 'tel:+919983376352',
    raw: '+919983376352',
    icon: 'call',
  },
  {
    name: 'Email ARIA',
    role: 'Partnerships & pilot inquiries',
    display: EMAIL,
    href: `mailto:${EMAIL}`,
    raw: EMAIL,
    icon: 'mail',
  },
];

const inquiryTopics = [
  {
    title: 'Pilot Partners',
    subject: 'Pilot Partnership Inquiry — ARIA',
    desc: 'Organizations, campuses, or communities interested in piloting ARIA in a real-world setting.',
  },
  {
    title: 'Institutions',
    subject: 'Institutional Collaboration — ARIA',
    desc: 'Universities, incubators, and safety-focused organizations open to supporting testing and validation.',
  },
  {
    title: 'Mentors',
    subject: 'Mentorship & Advisory — ARIA',
    desc: 'Experienced builders, founders, or domain experts willing to guide ARIA through its next stage.',
  },
  {
    title: 'Contributors',
    subject: 'Contributing to ARIA',
    desc: 'Engineers, designers, researchers, or students who want to contribute technically or operationally.',
  },
  {
    title: 'Early Users',
    subject: 'Early Access & Feedback — ARIA',
    desc: 'People who want to participate in early testing and share honest feedback as the product evolves.',
  },
];

export const PartnerWithUs: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState(inquiryTopics[0]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const copyText = useCallback((value: string, label: string) => {
    navigator.clipboard
      .writeText(value)
      .then(() => setToastMessage(`${label} copied.`))
      .catch(() => setToastMessage(`Could not copy ${label.toLowerCase()}.`));
  }, []);

  const mailtoWithSubject = `mailto:${EMAIL}?subject=${encodeURIComponent(selectedTopic.subject)}`;

  return (
    <div className="bg-[#151314] text-[#F2EDE9] min-h-screen flex flex-col font-body-md">
      <Navbar onPartnerClick={scrollToContact} />

      {toastMessage && (
        <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      )}

      <main id="main-content" className="flex-grow">
        {/* Hero */}
        <section className="w-full bg-[#F2EDE9] text-[#0C0A0B] py-14 lg:py-20 px-5 sm:px-6 lg:px-10 text-center">
          <div className="max-w-[880px] mx-auto">
            <h1 className="font-heading font-bold tracking-[-0.025em] leading-[1.1] text-[#0C0A0B] text-balance text-[clamp(2.1rem,5.5vw,3.5rem)] mb-5">
              Help us build safer{' '}
              <span className="text-[#5C1A24]">emergency response.</span>
            </h1>
            <p className="font-body text-[17px] md:text-[20px] text-[#4A3E41] leading-[1.65] max-w-[60ch] mx-auto">
              ARIA is a working MVP moving toward pilot deployment—the exact stage where partners, institutions, mentors, and contributors matter most.
            </p>
          </div>
        </section>

        {/* Audience List — clean editorial rows (replaces orphaned 3+2 & 2-2-1 icon-tile grids) */}
        <section className="py-14 lg:py-20 px-5 sm:px-6 lg:px-10 max-w-[1160px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-10 lg:gap-16 items-start">
            <div>
              <h2 className="font-heading font-bold tracking-[-0.02em] leading-[1.18] text-[#F2EDE9] text-[clamp(1.75rem,3vw,2.35rem)] mb-4">
                Who we&apos;re looking to connect with
              </h2>
              <p className="font-body text-[15.5px] text-[#D8D3D0] leading-[1.65] mb-6">
                Pick the category closest to you below to start a pre-addressed email, or call a co-founder directly for partnership inquiries.
              </p>
              <a
                href={mailtoWithSubject}
                className="min-h-[46px] inline-flex items-center gap-2 px-6 rounded-full bg-[#5C1A24] hover:bg-[#7A2B37] text-[#F2EDE9] font-heading font-semibold text-[14.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8]"
              >
                <span className="material-symbols-outlined !text-[18px] leading-none" aria-hidden="true">mail</span>
                Email about {selectedTopic.title}
              </a>
            </div>

            <div className="divide-y divide-[#3A2A2D] border-t border-b border-[#3A2A2D]">
              {inquiryTopics.map((item) => {
                const isSelected = selectedTopic.title === item.title;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setSelectedTopic(item)}
                    className={`w-full text-left py-5 px-3 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] ${
                      isSelected ? 'bg-[#49131C]/35' : 'hover:bg-[#161213]'
                    }`}
                    aria-pressed={isSelected}
                  >
                    <div className="min-w-0 pr-4">
                      <h3 className={`font-heading font-semibold text-[18px] mb-1 ${isSelected ? 'text-[#FFB2B8]' : 'text-[#F2EDE9]'}`}>
                        {item.title}
                      </h3>
                      <p className="font-body text-[14.5px] md:text-[15.5px] text-[#D8D3D0] leading-[1.55]">
                        {item.desc}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-[12px] font-heading font-semibold px-3 py-1 rounded-full self-start sm:self-center border ${
                        isSelected
                          ? 'border-[#FFB2B8]/60 bg-[#5C1A24] text-[#F2EDE9]'
                          : 'border-[#3A2A2D] text-[#B8B0AD]'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Select'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="bg-[#0C0A0B] text-[#F2EDE9] py-14 lg:py-20 w-full scroll-mt-[72px]" id="contact">
          <div className="w-full max-w-[1080px] mx-auto px-5 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading font-bold tracking-[-0.02em] text-[clamp(1.9rem,4vw,2.75rem)] leading-[1.15] mb-3">
              Get in Touch
            </h2>
            <p className="font-body text-[15.5px] md:text-[17.5px] text-[#D8D3D0] leading-[1.6] max-w-[58ch] mx-auto mb-8">
              Reach out directly—we respond personally to every message.
            </p>

            <div className="rounded-xl border border-[#3A2A2D] bg-[#161213] overflow-hidden">
              <div className="contact-grid">
                {contacts.map((contact) => (
                  <div
                    key={contact.raw}
                    className="flex flex-col items-center justify-between gap-3 px-5 py-7 text-center min-w-0"
                  >
                    <div className="flex flex-col items-center gap-1.5 min-w-0">
                      <span className="material-symbols-outlined text-[#C8934F] !text-[22px] leading-none" aria-hidden="true">
                        {contact.icon}
                      </span>
                      <p className="font-heading font-semibold text-[15px] text-[#F2EDE9] mt-1">
                        {contact.name}
                      </p>
                      <p className="font-body text-[12.5px] text-[#C8934F]">
                        {contact.role}
                      </p>
                      <a
                        href={contact.href}
                        className="mt-1 font-heading font-semibold text-[#F2EDE9] hover:text-[#FFB2B8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8] rounded break-words max-w-full"
                        style={{ fontSize: 'clamp(0.95rem, 1.3vw, 1.12rem)' }}
                      >
                        {contact.display}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(contact.display, contact.icon === 'mail' ? 'Email' : 'Phone number')}
                      className="min-h-[36px] px-3.5 rounded-full border border-[#3A2A2D] hover:border-[#FFB2B8]/70 text-[12.5px] font-heading font-medium text-[#D8D3D0] hover:text-[#FFB2B8] inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB2B8]"
                    >
                      <span className="material-symbols-outlined !text-[15px] leading-none" aria-hidden="true">content_copy</span>
                      Copy
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <p className="font-body text-[14.5px] text-[#D8D3D0] leading-[1.6] max-w-[64ch] mx-auto mt-5">
              Best reached via email for partnership and pilot inquiries; call for time-sensitive coordination.
            </p>
            <p className="font-body text-[13.5px] text-[#FFB2B8] leading-[1.6] max-w-[64ch] mx-auto mt-2">
              These are partnership contacts, not an emergency helpline. In an emergency, call{' '}
              <a href="tel:112" className="font-semibold underline underline-offset-2">
                112
              </a>{' '}
              or{' '}
              <a href="tel:181" className="font-semibold underline underline-offset-2">
                181
              </a>
              .
            </p>

            <div className="w-full max-w-[640px] h-px mx-auto bg-[#3A2A2D] my-10" />
            <h3 className="font-heading font-semibold text-[22px] text-[#F2EDE9] mb-2">
              Reaching Out?
            </h3>
            <p className="font-body text-[15.5px] text-[#D8D3D0] leading-[1.65] max-w-[60ch] mx-auto">
              Let us know a bit about who you are and how you&apos;d like to collaborate—pilot partnership, mentorship, contribution, or early testing—so we can respond with the right next step.
            </p>
          </div>
        </section>

        {/* Closing Statement */}
        <section className="bg-[#F2EDE9] text-[#0C0A0B] py-14 lg:py-16 px-5 sm:px-6 lg:px-10 text-center w-full">
          <div className="max-w-[920px] mx-auto">
            <p className="font-heading font-bold leading-[1.2] tracking-[-0.02em] text-balance text-[clamp(1.65rem,3.3vw,2.6rem)] mb-7">
              Safety technology gets stronger with the{' '}
              <span className="text-[#5C1A24]">right people around it.</span>{' '}
              We&apos;d like you to be one of them.
            </p>
            <button
              type="button"
              onClick={scrollToContact}
              className="min-h-[48px] px-7 rounded-full bg-[#5C1A24] hover:bg-[#49131C] text-[#F2EDE9] font-heading font-semibold text-[15px] inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5C1A24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EDE9]"
            >
              Start a conversation
              <span className="material-symbols-outlined !text-[18px] leading-none" aria-hidden="true">arrow_upward</span>
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
