import React from 'react';
import { ArrowRight, FileText, KeyRound, Scale, UserCheck, Users } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  APP_NAME,
  DOMAIN,
  ENTITY_NAME,
  PolicyContactBlock,
  PolicyLayout,
} from '../components/PolicyLayout';

interface TermsPageProps {
  onNavigate: (path: string) => void;
}

const TERMS_HIGHLIGHTS = [
  {
    icon: UserCheck,
    badge: '18+ ADULTS',
    title: 'Eligibility Requirements',
    desc: 'You must be at least 18 years old and legally competent to enter into these terms and use our application.',
    cardBg: 'bg-[#f5d64a]',
  },
  {
    icon: Users,
    badge: 'CONDUCT',
    title: 'Community Code of Conduct',
    desc: 'Harassment, hate speech, spam, non-consensual media sharing, and abusive audio/video behaviors are strictly banned.',
    cardBg: 'bg-[#a9e7db]',
  },
  {
    icon: KeyRound,
    badge: 'SECURITY',
    title: 'Account Security',
    desc: 'Users are responsible for maintaining the confidentiality of their phone login sessions, credentials, and profile accounts.',
    cardBg: 'bg-[#cdebd9]',
  },
  {
    icon: Scale,
    badge: 'FAIR USE',
    title: 'Fair Usage & Disclaimers',
    desc: 'Our voice calling, video communication channels, and live room features are provided on an "as is" and "as available" basis.',
    cardBg: 'bg-white',
  },
];

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  return (
    <PolicyLayout currentRoute="/terms-and-conditions" onNavigate={onNavigate}>
      <article className="mt-8 space-y-10">
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-3xl bg-[#f20a55] p-8 text-white sm:p-11">
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
                <FileText className="h-3.5 w-3.5 text-[#f5d64a]" />
                Terms of Service
              </div>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-[-0.06em] sm:text-5xl">
                Terms &amp;{' '}
                <em className="font-serif font-normal not-italic text-[#f5d64a]">Conditions.</em>
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                Please review the universal terms of service governing your use of {APP_NAME} operated by {ENTITY_NAME}.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {TERMS_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`rounded-2xl border border-[#261e21]/10 ${item.cardBg} p-6 transition hover:-translate-y-1`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-[#261e21]/20 bg-[#f7f3e9] text-[#261e21]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="text-[9px] font-extrabold tracking-[0.12em] text-[#261e21]/70">
                      {item.badge}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-lg font-bold text-[#261e21]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#261e21]/80">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal variant="zoom">
          <div className="rounded-3xl border border-[#261e21]/15 bg-white p-7 sm:p-9">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <h2 className="font-display text-2xl font-bold tracking-[-0.04em] text-[#261e21] sm:text-3xl">
                Universal terms &amp; acceptable use
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('/privacy-policy')}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#f20a55] hover:text-[#c90949]"
              >
                Read Privacy Policy
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#655a59]">
              <div className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#261e21]">
                  1. Agreement to Terms &amp; Applicable Scope
                </h3>
                <p className="mt-1.5">
                  By accessing or using {APP_NAME} or {DOMAIN} operated by {ENTITY_NAME}, you agree to comply with and be bound by these Terms and Conditions. If you do not agree to all terms, you must not access or use any of our platforms.
                </p>
              </div>

              <div className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#261e21]">
                  2. User Eligibility &amp; Representation
                </h3>
                <p className="mt-1.5">
                  You represent and warrant that you are at least 18 years of age. {APP_NAME} strictly prohibits registration or usage by anyone under 18. By using our services, you confirm that you have the right, authority, and legal capacity to enter into this agreement.
                </p>
              </div>

              <div className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#261e21]">
                  3. Acceptable Use &amp; Conduct
                </h3>
                <p className="mt-1.5">
                  All users across {APP_NAME} must conduct themselves respectfully. The following behaviors are strictly forbidden and will result in immediate termination:
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  <li>Posting, sharing, or transmitting abusive, defamatory, obscene, pornographic, or non-consensual content;</li>
                  <li>Any harassment, stalking, hate speech, bullying, extortion, or intimidation during chats, audio calls, or video rooms;</li>
                  <li>Any solicitation, unlawful commercial advertising, or fraudulent activity;</li>
                  <li>Impersonating another person or creating fake identities to mislead others;</li>
                  <li>Any behavior that endangers minors or violates child protection statutes (such violations will be immediately reported to law enforcement agencies).</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#261e21]">
                  4. Virtual Coins, In-App Purchases &amp; Recharges
                </h3>
                <p className="mt-1.5">
                  Certain features within {APP_NAME} (such as gifts, private calling minutes, or premium memberships) may involve virtual credits or recharge packs. Virtual coins are non-transferable, possess no real-world currency value, and are final upon purchase unless required by statutory consumer law.
                </p>
              </div>

              <div className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#261e21]">
                  5. Intellectual Property Rights
                </h3>
                <p className="mt-1.5">
                  All trademarks, software source code, branding, logos, domain names, UI designs, and audio-visual assets associated with {ENTITY_NAME} and {APP_NAME} are the exclusive property of {ENTITY_NAME} and its licensors. You may not copy, reverse engineer, or exploit any portion without explicit written permission.
                </p>
              </div>

              <div className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#261e21]">
                  6. Account Termination &amp; Suspension
                </h3>
                <p className="mt-1.5">
                  We reserve the right to suspend, terminate, or ban accounts across {APP_NAME} or our web portals at our sole discretion, without prior notice, if you breach these terms or compromise community safety.
                </p>
              </div>

              <div className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#261e21]">
                  7. Contact &amp; Legal Notices
                </h3>
                <p className="mt-1.5">
                  For legal inquiries, dispute notices, or terms clarification concerning {APP_NAME}:
                </p>
              </div>
            </div>

            <PolicyContactBlock label="Legal Notice Contact" />
          </div>
        </Reveal>
      </article>
    </PolicyLayout>
  );
};
