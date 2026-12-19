import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
  onScrollToSection: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onScrollToSection }) => {
  const handleAnchor = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (window.location.pathname !== '/') {
      onNavigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    onScrollToSection(id);
  };

  return (
    <footer className="mx-auto w-[min(1240px,calc(100%-40px))] border-t border-[#261e21]/20 py-8 text-xs text-[#655a59] sm:w-[min(1240px,calc(100%-64px))] lg:w-[min(1240px,calc(100%-96px))]">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-center gap-3.5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            aria-label="Jusmet — back to top"
            className="inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full"
          >
            <img
              src="/images/jusmet-logo.png"
              width={56}
              height={56}
              alt="Jusmet"
              className="h-full w-full object-contain mix-blend-multiply"
            />
          </a>
          <div>
            <p className="font-display text-sm font-extrabold text-[#261e21]">Jusmet</p>
            <p className="text-xs text-[#655a59]">For conversations worth having.</p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-bold text-[#261e21]"
        >
          <a href="#ways" onClick={(e) => handleAnchor(e, 'ways')} className="hover:text-[#f20a55]">
            Ways to connect
          </a>
          <a href="#care" onClick={(e) => handleAnchor(e, 'care')} className="inline-flex items-center gap-1 hover:text-[#f20a55]">
            A little care
            <ArrowUpRight className="h-3 w-3 text-[#f20a55]" />
          </a>
          <a
            href="/safety"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/safety');
            }}
            className="hover:text-[#f20a55]"
          >
            Safety
          </a>
          <a
            href="/child-safety"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/child-safety');
            }}
            className="hover:text-[#f20a55]"
          >
            Child Safety
          </a>
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy-policy');
            }}
            className="hover:text-[#f20a55]"
          >
            Privacy Policy
          </a>
          <a
            href="/terms-and-conditions"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/terms-and-conditions');
            }}
            className="hover:text-[#f20a55]"
          >
            Terms
          </a>
        </nav>
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-[#261e21]/10 pt-5 text-[11px] text-[#655a59] sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} Jusmet · ZUNO TEK SOLUTIONS PRIVATE LIMITED · Designed by{' '}
          <span className="font-semibold text-[#261e21]">DigitalRaiz Creative Solutions</span>
        </p>
        <p>Audio &amp; video calls available in the mobile app only · 18+</p>
      </div>
    </footer>
  );
};
