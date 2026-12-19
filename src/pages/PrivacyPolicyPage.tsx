import React from 'react';
import { ArrowRight, EyeOff, Lock, SlidersHorizontal, UserCog } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import {
  APP_NAME,
  DOMAIN,
  ENTITY_NAME,
  PolicyContactBlock,
  PolicyLayout,
} from '../components/PolicyLayout';

interface PrivacyPolicyPageProps {
  onNavigate: (path: string) => void;
}

const PRIVACY_HIGHLIGHTS = [
  {
    icon: Lock,
    badge: 'TLS & AES-256',
    title: 'Data Encryption',
    desc: 'Industry-standard TLS encryption in transit and AES-256 at rest safeguard your personal information across all our applications.',
    cardBg: 'bg-[#a9e7db]',
  },
  {
    icon: SlidersHorizontal,
    badge: 'CONTROL',
    title: 'Privacy By Design',
    desc: 'You control what is shared. We give you granular settings over profile visibility, audio/video settings, and communications.',
    cardBg: 'bg-[#f5d64a]',
  },
  {
    icon: EyeOff,
    badge: 'NO SELLING',
    title: 'No Data Brokering',
    desc: 'We never sell or rent your personal information to third-party data brokers or advertisers across any of our platforms.',
    cardBg: 'bg-[#cdebd9]',
  },
  {
    icon: UserCog,
    badge: 'YOUR RIGHTS',
    title: 'Your Rights & Access',
    desc: 'You can request data export, modification, or account deletion across our application at any time.',
    cardBg: 'bg-white',
  },
];

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  return (
    <PolicyLayout currentRoute="/privacy-policy" onNavigate={onNavigate}>
      <article className="mt-8 space-y-10">
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-3xl bg-[#f20a55] p-8 text-white sm:p-11">
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
                <Lock className="h-3.5 w-3.5 text-[#f5d64a]" />
                Last updated: November 2026
              </div>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-[-0.06em] sm:text-5xl">
                Privacy{' '}
                <em className="font-serif font-normal not-italic text-[#f5d64a]">Policy.</em>
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                This Privacy Policy applies universally to all software, mobile applications, websites, audio/video rooms, APIs, and digital services operated by {ENTITY_NAME} for {APP_NAME}.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {PRIVACY_HIGHLIGHTS.map((item) => {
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
                How we collect, use &amp; protect data
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('/terms-and-conditions')}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#f20a55] hover:text-[#c90949]"
              >
                Read Terms &amp; Conditions
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#655a59]">
              <div className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#261e21]">
                  1. Scope of This Policy
                </h3>
                <p className="mt-1.5">
                  This Privacy Policy governs the collection, processing, storage, and transfer of personal data by {ENTITY_NAME} (collectively referred to as &quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) when you access or use {APP_NAME} — our voice, audio rooms, and live HD video calling platform — as well as {DOMAIN}, associated subdomains, client portals, APIs, and customer support channels.
                </p>
              </div>

              <div className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#261e21]">
                  2. Information We Collect
                </h3>
                <ul className="mt-2 list-disc space-y-2 pl-5">
                  <li>
                    <strong className="text-[#261e21]">Account &amp; Profile Information:</strong> Phone number, email address, display name, age/birthdate (to strictly enforce 18+ eligibility), profile pictures, biographical details, and language/topic preferences.
                  </li>
                  <li>
                    <strong className="text-[#261e21]">Communication &amp; Interactions:</strong> Encrypted text chat messages, real-time audio/video signaling metadata, gift logs, and connection histories necessary to deliver live calls and rooms.
                  </li>
                  <li>
                    <strong className="text-[#261e21]">Device &amp; Technical Data:</strong> Operating system, app version, unique device identifiers, IP address, connection telemetry, and crash logs to monitor stability and prevent fraud.
                  </li>
                  <li>
                    <strong className="text-[#261e21]">Verification Data:</strong> Selfie checks or photo verification where required to guarantee genuine human users and eliminate fake profiles or bots.
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#261e21]">
                  3. How We Use Your Information
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  <li>Provide core audio/video calling rooms, 1-on-1 calls, and messaging features;</li>
                  <li>Authenticate your identity and manage application security;</li>
                  <li>Enforce strict community safety standards and prevent harassment, impersonation, or abuse;</li>
                  <li>Deliver customer support and respond to user requests;</li>
                  <li>Comply with applicable statutory and regulatory obligations.</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#261e21]">
                  4. Information Sharing &amp; Disclosure
                </h3>
                <p className="mt-1.5">
                  We never sell or rent your personal information to third parties. We only share information with:
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  <li>
                    <strong className="text-[#261e21]">Infrastructure &amp; Service Providers:</strong> Trusted cloud hosting, real-time media streaming, SMS verification, and payment gateways operating under strict non-disclosure and security covenants;
                  </li>
                  <li>
                    <strong className="text-[#261e21]">Legal Authorities:</strong> When strictly mandated by valid legal process, court orders, or applicable law to protect individual safety or report illegal activity.
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#261e21]">
                  5. Data Security &amp; Retention
                </h3>
                <p className="mt-1.5">
                  We maintain physical, technical, and organizational safeguards designed to protect personal data against unauthorized access, loss, or misuse across all our services. User data is retained only for as long as necessary to provide active application services or fulfill legal and regulatory obligations.
                </p>
              </div>

              <div className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#261e21]">
                  6. User Rights &amp; Data Deletion
                </h3>
                <p className="mt-1.5">
                  You have the right to access, update, correct, or request the permanent deletion of your account and personal data from {APP_NAME} at any time. Account deletion requests can be initiated within the app settings or by writing directly to our Grievance Officer.
                </p>
              </div>

              <div className="rounded-2xl border border-[#261e21]/10 bg-[#f7f3e9] p-5 sm:p-6">
                <h3 className="font-display text-base font-bold text-[#261e21]">
                  7. Contact Information &amp; Grievance Redressal
                </h3>
                <p className="mt-1.5">
                  For any privacy questions, data requests, or grievances concerning {APP_NAME}, please contact our designated Grievance Officer:
                </p>
              </div>
            </div>

            <PolicyContactBlock label="Grievance Officer Details" />
          </div>
        </Reveal>
      </article>
    </PolicyLayout>
  );
};
