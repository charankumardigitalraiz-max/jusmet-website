import React from 'react';
import {
  ArrowRight,
  Ban,
  BookOpen,
  Flag,
  Scale,
  ScanEye,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  APP_NAME,
  ENTITY_NAME,
  PolicyContactBlock,
  PolicyLayout,
} from '../components/PolicyLayout';

interface ChildSafetyPageProps {
  onNavigate: (path: string) => void;
}

const CHILD_SAFETY_PILLARS = [
  {
    icon: Ban,
    badge: 'ZERO TOLERANCE',
    title: 'Zero Tolerance Policy',
    desc: `We enforce an absolute zero-tolerance policy against child sexual abuse material (CSAM), grooming, sexual exploitation, or endangerment of minors across ${APP_NAME} and all related systems.`,
    cardBg: 'bg-[#ff7159]',
  },
  {
    icon: UserCheck,
    badge: '18+ ONLY',
    title: 'Strict 18+ Age Restriction',
    desc: 'All our applications are strictly reserved for adults aged 18 and older. Any user discovered to be underage will have their account immediately terminated across our entire network.',
    cardBg: 'bg-[#f5d64a]',
  },
  {
    icon: ScanEye,
    badge: 'MONITORING',
    title: 'Proactive Content Monitoring',
    desc: 'We utilize automated content moderation, AI keyword scanning, and image hashing alongside dedicated human reviewers to detect and intercept inappropriate interactions.',
    cardBg: 'bg-[#a9e7db]',
  },
  {
    icon: Scale,
    badge: 'COMPLIANCE',
    title: 'Law Enforcement Cooperation',
    desc: 'We promptly report confirmed or suspected child exploitation material or illegal conduct involving minors to relevant national and international law enforcement bodies.',
    cardBg: 'bg-[#cdebd9]',
  },
  {
    icon: Flag,
    badge: 'ESCALATION',
    title: 'Immediate Reporting Channels',
    desc: 'Users and visitors can report suspicious accounts, solicitation, or harmful behavior at any time. Reports are prioritized for instant escalation and review.',
    cardBg: 'bg-white',
  },
  {
    icon: BookOpen,
    badge: 'RESOURCES',
    title: 'Support & Educational Resources',
    desc: 'We provide clear safety guidelines, advisory tips on recognizing exploitation, and links to global protective organizations to keep our community safe.',
    cardBg: 'bg-[#eee8d9]',
  },
];

const COMMITMENTS = [
  {
    num: '01',
    title: '1. Age Verification & Account Access',
    body: `Users must be at least 18 years old to access or create an account on ${APP_NAME}. We employ profile checks, phone-based verification, and behavioral analysis to prevent minors from entering or using our calling and communication services.`,
  },
  {
    num: '02',
    title: '2. Zero Tolerance for CSAM / CSAE',
    body: 'The production, dissemination, solicitation, or facilitation of Child Sexual Abuse Material (CSAM) or Child Sexual Exploitation and Abuse (CSAE) is strictly prohibited across all text, audio, and video channels. Any related content is purged immediately, accounts are permanently banned, and offending details are forwarded to statutory law enforcement authorities.',
  },
  {
    num: '03',
    title: '3. How to Report Violations & Contact Us',
    body: `If you encounter any behavior, profile, or message that violates child protection guidelines within ${APP_NAME} or our website, report it through the in-app reporting button or contact our Trust & Safety team directly:`,
  },
];

export const ChildSafetyPage: React.FC<ChildSafetyPageProps> = ({ onNavigate }) => {
  return (
    <PolicyLayout currentRoute="/child-safety" onNavigate={onNavigate}>
      <article className="mt-8 space-y-10">
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-3xl bg-[#f20a55] p-8 text-white sm:p-11">
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
                <ShieldAlert className="h-3.5 w-3.5 text-[#f5d64a]" />
                Strict 18+ Enforcement
              </div>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-[-0.06em] sm:text-5xl">
                Child Safety{' '}
                <em className="font-serif font-normal not-italic text-[#f5d64a]">Policy.</em>
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                {ENTITY_NAME} maintains an uncompromising commitment to child protection across {APP_NAME} and all related audio and video calling services.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CHILD_SAFETY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex flex-col justify-between rounded-2xl border border-[#261e21]/10 ${item.cardBg} p-6 transition hover:-translate-y-1`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-[#261e21]/20 bg-[#f7f3e9] text-[#261e21]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="text-[9px] font-extrabold tracking-[0.12em] text-[#261e21]/70">
                      {item.badge}
                    </span>
                  </div>
                  <div className="mt-6">
                    <h2 className="font-display text-lg font-bold tracking-[-0.03em] text-[#261e21]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#261e21]/80">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal variant="zoom">
          <div className="rounded-3xl border border-[#261e21]/15 bg-white p-7 sm:p-9">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <h2 className="font-display text-2xl font-bold tracking-[-0.04em] text-[#261e21] sm:text-3xl">
                Our Commitments &amp; Actions
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('/safety')}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#f20a55] hover:text-[#c90949]"
              >
                Read Safety Guidelines
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {COMMITMENTS.map((section) => (
                <div
                  key={section.num}
                  className="flex gap-4 rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6"
                >
                  <span className="font-serif text-lg italic text-[#f20a55]">{section.num}</span>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#261e21]">
                      {section.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#655a59]">{section.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <PolicyContactBlock label="Trust & Safety Contact" />
          </div>
        </Reveal>
      </article>
    </PolicyLayout>
  );
};
