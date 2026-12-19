import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  Lock,
  Shield,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  APP_NAME,
  ENTITY_NAME,
  PolicyContactBlock,
  PolicyLayout,
} from '../components/PolicyLayout';

interface SafetyPageProps {
  onNavigate: (path: string) => void;
}

const SAFETY_PILLARS = [
  {
    icon: UserCheck,
    badge: 'AUTHENTICITY',
    title: 'Photo & Profile Verification',
    desc: 'Liveness checks and verification processes ensure authentic profiles across our platform.',
    cardBg: 'bg-[#f5d64a]',
  },
  {
    icon: ShieldAlert,
    badge: 'REAL-TIME AI',
    title: 'AI & Keyword Moderation',
    desc: 'Real-time automated scanning filters harmful text, abusive language, and non-consensual media.',
    cardBg: 'bg-[#a9e7db]',
  },
  {
    icon: Eye,
    badge: 'CONTROL',
    title: 'Granular Privacy Controls',
    desc: 'Block lists, stealth mode, and profile visibility toggles give you total control.',
    cardBg: 'bg-[#cdebd9]',
  },
  {
    icon: Lock,
    badge: 'ENCRYPTION',
    title: 'End-to-End Security',
    desc: 'Encrypted signaling, secure chat transport, and hardened backend APIs keep audio and video interactions private.',
    cardBg: 'bg-white',
  },
  {
    icon: Shield,
    badge: '24/7 SUPPORT',
    title: 'Rapid Report & Block',
    desc: `One-tap reporting in ${APP_NAME} with dedicated human moderators handling escalations.`,
    cardBg: 'bg-[#ff7159]',
  },
  {
    icon: CheckCircle2,
    badge: 'PROTECTION',
    title: 'Identity Protection',
    desc: 'Protection against unauthorized screen recordings, media watermarking, and zero-tolerance impersonation.',
    cardBg: 'bg-[#eee8d9]',
  },
];

const TRUST_STEPS = [
  { num: '01', title: 'Profile Creation & 18+ Check', desc: 'Confirm adult eligibility before joining.' },
  { num: '02', title: 'Photo & Liveness Check', desc: 'Verify every profile belongs to a real person.' },
  { num: '03', title: 'Automated Safety Review', desc: 'AI filters check for policy compliance.' },
  { num: '04', title: 'Verified Badge Issued', desc: 'Connect with added confidence and trust.' },
];

export const SafetyPage: React.FC<SafetyPageProps> = ({ onNavigate }) => {
  return (
    <PolicyLayout currentRoute="/safety" onNavigate={onNavigate}>
      <article className="mt-8 space-y-10">
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-3xl bg-[#f20a55] p-8 text-white sm:p-11">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-16 select-none font-display text-[220px] leading-none text-white/10"
            >
              ✳
            </span>
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
                <ShieldCheck className="h-3.5 w-3.5 text-[#f5d64a]" />
                Safety Guidelines · 18+ Community
              </div>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-[-0.06em] sm:text-5xl">
                Your safety is{' '}
                <em className="font-serif font-normal not-italic text-[#f5d64a]">our priority.</em>
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                {ENTITY_NAME} combines cutting-edge moderation technology with dedicated trust and safety teams to protect users across {APP_NAME}. Our safety infrastructure, automated filters, and reporting mechanisms operate seamlessly across our entire ecosystem.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#655a59]">
              Built-in protections
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.05em] text-[#261e21]">
              Six layers of care on every conversation
            </h2>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SAFETY_PILLARS.map((item) => {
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
                    <h3 className="font-display text-lg font-bold tracking-[-0.03em] text-[#261e21]">
                      {item.title}
                    </h3>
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
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#655a59]">
                  How verification works
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.04em] text-[#261e21] sm:text-3xl">
                  Verification &amp; Trust Flow
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/child-safety')}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#f20a55] hover:text-[#c90949]"
              >
                Read Child Safety Policy
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TRUST_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5"
                >
                  <span className="font-serif text-lg italic text-[#f20a55]">{step.num}</span>
                  <h3 className="mt-2 font-display text-sm font-bold text-[#261e21]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#655a59]">{step.desc}</p>
                </div>
              ))}
            </div>

            <PolicyContactBlock label="Contact Trust & Safety Team" />
          </div>
        </Reveal>

        <Reveal variant="up">
          <div className="rounded-3xl border border-[#261e21]/15 bg-[#cdebd9] p-7 sm:p-9">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#f7f3e9] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#f20a55]">
                  <ClipboardCheck className="h-3.5 w-3.5" />
                  Community Guidelines &amp; Audits
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.04em] text-[#261e21] sm:text-3xl">
                  Random daily call quality &amp; safety checks
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4b5d57]">
                  To keep {APP_NAME} respectful, safe, and compliant with our community guidelines, our Trust &amp; Safety team randomly reviews and tracks{' '}
                  <strong className="font-bold text-[#261e21]">20 to 30 calls per day</strong> for
                  safety compliance and quality assurance. Any interaction that violates community standards is promptly flagged for moderation action or account review.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                <div className="rounded-2xl border border-[#261e21]/15 bg-[#f7f3e9] px-5 py-4">
                  <p className="font-display text-2xl font-extrabold text-[#f20a55]">20–30</p>
                  <p className="mt-0.5 text-xs font-medium text-[#655a59]">
                    Random calls reviewed daily
                  </p>
                </div>
                <div className="rounded-2xl border border-[#261e21]/15 bg-[#f7f3e9] px-5 py-4">
                  <p className="font-display text-sm font-bold text-[#261e21]">
                    Safety-Only Review
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#655a59]">
                    Strict confidentiality &amp; compliance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </article>
    </PolicyLayout>
  );
};
