import React from 'react';
import { ArrowLeft, Mail, MapPin, Phone } from 'lucide-react';

export const APP_NAME = 'Jusmet';
export const ENTITY_NAME = 'ZUNO TEK SOLUTIONS PRIVATE LIMITED';
export const DOMAIN = 'zunoteksolutions.com';
export const ADDRESS =
  'Sy.No-1051/P, &1060, Manjeera Retail Holdings, Kukatpally, Tirumalagiri, Hyderabad- 500072, Telangana';
export const EMAIL = 'info@zunoteksolutions.com';
export const PHONE = '9392687504';

export type PolicyRoute =
  | '/child-safety'
  | '/privacy-policy'
  | '/terms-and-conditions'
  | '/safety';

const NAV_ITEMS: { route: PolicyRoute; label: string }[] = [
  { route: '/safety', label: 'Safety' },
  { route: '/child-safety', label: 'Child Safety' },
  { route: '/privacy-policy', label: 'Privacy Policy' },
  { route: '/terms-and-conditions', label: 'Terms & Conditions' },
];

interface PolicyLayoutProps {
  currentRoute: PolicyRoute;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

export const PolicyContactBlock: React.FC<{ label: string }> = ({ label }) => (
  <div className="mt-8 rounded-2xl border border-[#261e21]/15 bg-[#f7f3e9] p-6 text-sm text-[#261e21]">
    <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#f20a55]">{label}</p>
    <p className="mt-2 font-display text-base font-bold text-[#261e21]">{ENTITY_NAME}</p>
    <div className="mt-3 space-y-2 text-xs text-[#655a59]">
      <p className="flex items-start gap-2">
        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f20a55]" />
        <span>{ADDRESS}</span>
      </p>
      <p className="flex items-center gap-2">
        <Mail className="h-3.5 w-3.5 shrink-0 text-[#f20a55]" />
        <a href={`mailto:${EMAIL}`} className="font-semibold text-[#261e21] hover:text-[#f20a55]">
          {EMAIL}
        </a>
      </p>
      <p className="flex items-center gap-2">
        <Phone className="h-3.5 w-3.5 shrink-0 text-[#f20a55]" />
        <a href={`tel:${PHONE}`} className="font-semibold text-[#261e21] hover:text-[#f20a55]">
          {PHONE}
        </a>
      </p>
    </div>
  </div>
);

export const PolicyLayout: React.FC<PolicyLayoutProps> = ({
  currentRoute,
  onNavigate,
  children,
}) => (
  <main className="mx-auto w-[min(1040px,calc(100%-40px))] py-12 sm:w-[min(1040px,calc(100%-64px))] sm:py-16">
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#261e21]/15 pb-6">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-2 rounded-full border border-[#261e21]/20 bg-white/70 px-4 py-2 text-xs font-bold text-[#261e21] transition hover:border-[#261e21] hover:bg-white"
      >
        <ArrowLeft className="h-3.5 w-3.5 text-[#f20a55]" />
        Back to Home
      </button>

      <nav className="flex flex-wrap gap-2" aria-label="Policy navigation">
        {NAV_ITEMS.map((item) => {
          const active = item.route === currentRoute;
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => onNavigate(item.route)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                active
                  ? 'bg-[#f20a55] text-white'
                  : 'border border-[#261e21]/15 bg-white/60 text-[#261e21] hover:border-[#261e21]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>

    {children}
  </main>
);
