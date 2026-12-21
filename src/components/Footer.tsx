import React from 'react';
import {
  ArrowUpRight,
  FileText,
  HelpCircle,
  HeartHandshake,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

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
    <footer className="relative overflow-hidden bg-[radial-gradient(ellipse_55%_70%_at_10%_15%,rgba(0,166,166,0.34),transparent_60%),radial-gradient(ellipse_50%_65%_at_92%_85%,rgba(247,8,77,0.22),transparent_60%),linear-gradient(135deg,#042e33_0%,#06434a_52%,#0d2228_100%)] pb-8 pt-14 text-xs text-[#cde8e7]">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#7ae6df]/15" />

      <div className="relative mx-auto w-[min(1240px,calc(100%-40px))] sm:w-[min(1240px,calc(100%-64px))] lg:w-[min(1240px,calc(100%-96px))]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_0.75fr_1.25fr]">
          {/* Brand */}
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              aria-label="JusMet — back to top"
              className="inline-flex items-center gap-3 transition hover:opacity-90"
            >
              <span className="inline-flex items-center justify-center rounded-2xl bg-white p-1.5 shadow-md">
                <img
                  src="/Justmet-logo.png"
                  alt="JusMet"
                  className="h-11 w-auto object-contain"
                />
              </span>
              <div>
                <p className="font-display text-base font-extrabold leading-tight text-white">
                  <span className="text-[#5eead4]">Jus</span>
                  <span className="text-[#ff5c8a]">Met</span>
                </p>
                <p className="text-[11px] font-medium text-[#b5dcda]">
                  For conversations worth having.
                </p>
              </div>
            </a>
            <p className="mt-4 max-w-[280px] text-[12.5px] leading-relaxed text-[#b8dedc]">
              Private chat, real-time audio, and HD video calling — available exclusively inside the JusMet mobile app.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#5eead4]">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-[12.5px] font-semibold text-white/95">
              <li>
                <a
                  href="#ways"
                  onClick={(e) => handleAnchor(e, 'ways')}
                  className="group inline-flex items-center gap-2 transition hover:translate-x-0.5 hover:text-[#f5d64a]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#5eead4] transition group-hover:text-[#f5d64a]" />
                  Ways to connect
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => handleAnchor(e, 'how-it-works')}
                  className="group inline-flex items-center gap-2 transition hover:translate-x-0.5 hover:text-[#f5d64a]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#f5d64a]" />
                  How it works
                </a>
              </li>
              <li>
                <a
                  href="#care"
                  onClick={(e) => handleAnchor(e, 'care')}
                  className="group inline-flex items-center gap-2 transition hover:translate-x-0.5 hover:text-[#ff7ca1]"
                >
                  <HeartHandshake className="h-3.5 w-3.5 text-[#ff7ca1]" />
                  A little care
                  <ArrowUpRight className="h-3 w-3 text-[#ff7ca1]" />
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleAnchor(e, 'faq')}
                  className="group inline-flex items-center gap-2 transition hover:translate-x-0.5 hover:text-[#f5d64a]"
                >
                  <HelpCircle className="h-3.5 w-3.5 text-[#5eead4] transition group-hover:text-[#f5d64a]" />
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#5eead4]">
              Policies
            </h4>
            <ul className="mt-4 space-y-2.5 text-[12.5px] font-semibold text-white/95">
              <li>
                <a
                  href="/safety"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/safety');
                  }}
                  className="group inline-flex items-center gap-2 transition hover:translate-x-0.5 hover:text-[#f5d64a]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#5eead4] transition group-hover:text-[#f5d64a]" />
                  Safety Guidelines
                </a>
              </li>
              <li>
                <a
                  href="/child-safety"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/child-safety');
                  }}
                  className="group inline-flex items-center gap-2 transition hover:translate-x-0.5 hover:text-[#ff7ca1]"
                >
                  <ShieldAlert className="h-3.5 w-3.5 text-[#ff7ca1]" />
                  Child Safety (18+)
                </a>
              </li>
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/privacy-policy');
                  }}
                  className="group inline-flex items-center gap-2 transition hover:translate-x-0.5 hover:text-[#f5d64a]"
                >
                  <Lock className="h-3.5 w-3.5 text-[#f5d64a]" />
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-and-conditions"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/terms-and-conditions');
                  }}
                  className="group inline-flex items-center gap-2 transition hover:translate-x-0.5 hover:text-[#ff7ca1]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#5eead4] transition group-hover:text-[#ff7ca1]" />
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Reach Us */}
          <div>
            <h4 className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#5eead4]">
              Reach Us
            </h4>
            <address className="mt-4 space-y-3 not-italic text-[12.5px] leading-relaxed text-white">
              <p className="flex items-start gap-2.5">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#5eead4]/20 text-[#5eead4]">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <span className="font-medium text-white">
                  Sy.No-1051/P, &amp;1060, Manjeera Retail Holdings,
                  <br />
                  Kukatpally, Tirumalagiri,
                  <br />
                  Hyderabad- 500072, Telangana
                </span>
              </p>
              <a
                href="mailto:info@zunoteksolutions.com"
                className="flex items-center gap-2.5 font-semibold text-white transition hover:text-[#f5d64a]"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#f7084d]/25 text-[#ff7ca1]">
                  <Mail className="h-3.5 w-3.5" />
                </span>
                info@zunoteksolutions.com
              </a>
              <a
                href="tel:9392687504"
                className="flex items-center gap-2.5 font-semibold text-white transition hover:text-[#f5d64a]"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#f5d64a]/20 text-[#f5d64a]">
                  <Phone className="h-3.5 w-3.5" />
                </span>
                9392687504
              </a>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/15 pt-5 text-[11px] text-[#a7d2d0] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} JusMet · ZUNO TEK SOLUTIONS PRIVATE LIMITED · Designed by{' '}
            <span className="font-semibold text-white">DigitalRaiz Creative Solutions</span>
          </p>
          <p>Audio &amp; video calls available in the mobile app only · 18+</p>
        </div>
      </div>
    </footer>
  );
};
