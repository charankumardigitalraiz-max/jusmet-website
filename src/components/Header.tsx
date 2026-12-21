import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  HeartHandshake,
  HelpCircle,
  Menu,
  MessageCircleHeart,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

interface HeaderProps {
  pathname: string;
  onNavigate: (path: string) => void;
  onScrollToSection: (id: string) => void;
}

const SECTION_LINKS = [
  {
    id: 'ways',
    label: 'Ways to connect',
    icon: MessageCircleHeart,
    iconBg: 'bg-[#fff0f4]',
    iconColor: 'text-[#f7084d]',
    activeBg: 'bg-[#f7084d] text-white shadow-[0_8px_18px_-8px_rgba(247,8,77,0.55)]',
  },
  {
    id: 'how-it-works',
    label: 'How it works',
    icon: Sparkles,
    iconBg: 'bg-[#e6f6f5]',
    iconColor: 'text-[#00868b]',
    activeBg: 'bg-[#00868b] text-white shadow-[0_8px_18px_-8px_rgba(0,134,139,0.55)]',
  },
  {
    id: 'care',
    label: 'Respect & care',
    icon: HeartHandshake,
    iconBg: 'bg-[#fff1ec]',
    iconColor: 'text-[#e0563f]',
    activeBg: 'bg-[#e0563f] text-white shadow-[0_8px_18px_-8px_rgba(224,86,63,0.55)]',
  },
  {
    id: 'faq',
    label: 'FAQ',
    icon: HelpCircle,
    iconBg: 'bg-[#fdf7d8]',
    iconColor: 'text-[#a37d00]',
    activeBg: 'bg-[#261e21] text-white shadow-[0_8px_18px_-8px_rgba(38,30,33,0.45)]',
  },
];

export const Header: React.FC<HeaderProps> = ({ pathname, onNavigate, onScrollToSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('');
      return;
    }

    const targets = SECTION_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [pathname]);

  const handleAnchor = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (pathname !== '/') {
      onNavigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    setActiveSection(id);
    onScrollToSection(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#f7f3e9]/95 shadow-[0_10px_30px_-18px_rgba(38,30,33,0.22)] backdrop-blur-lg'
          : 'bg-transparent shadow-none backdrop-blur-none'
      }`}
    >
      <div className="mx-auto flex h-[68px] w-[min(1240px,calc(100%-32px))] items-center justify-between sm:h-[82px] sm:w-[min(1240px,calc(100%-64px))] lg:w-[min(1240px,calc(100%-96px))]">
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onNavigate('/');
          }}
          aria-label="JusMet home"
          className="inline-flex shrink-0 items-center transition hover:opacity-90"
        >
          <img
            src="/Justmet-logo.png"
            alt="JusMet logo"
            className="h-11 w-auto object-contain sm:h-14"
          />
        </a>

        {/* Editorial Desktop Navigation with Tinted Icon Badges */}
        <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex">
          {SECTION_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === '/' && activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleAnchor(e, link.id)}
                className={`group inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 font-display text-[12.5px] font-semibold tracking-[-0.01em] transition-all duration-200 ${
                  isActive
                    ? link.activeBg
                    : 'text-[#261e21] hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-[0_6px_16px_-10px_rgba(38,30,33,0.25)]'
                }`}
              >
                <span
                  className={`grid h-7 w-7 place-items-center rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : `${link.iconBg} ${link.iconColor} group-hover:scale-105`
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                </span>
                <span>{link.label}</span>
              </a>
            );
          })}

          <span aria-hidden="true" className="mx-1.5 h-5 w-px bg-[#261e21]/15" />

          <a
            href="/safety"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              onNavigate('/safety');
            }}
            className={`group inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 font-display text-[12.5px] font-semibold tracking-[-0.01em] transition-all duration-200 ${
              pathname === '/safety'
                ? 'bg-[#f7084d] text-white shadow-[0_8px_18px_-8px_rgba(247,8,77,0.55)]'
                : 'text-[#261e21] hover:-translate-y-0.5 hover:bg-[#fff0f4] hover:text-[#f7084d]'
            }`}
          >
            <span
              className={`grid h-7 w-7 place-items-center rounded-full transition-all duration-200 ${
                pathname === '/safety'
                  ? 'bg-white/20 text-white'
                  : 'bg-[#fff0f4] text-[#f7084d] group-hover:scale-105'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.2} />
            </span>
            <span>Safety</span>
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="#download"
            onClick={(e) => handleAnchor(e, 'download')}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#261e21] to-[#3c2d34] px-3.5 py-2 text-[11px] font-extrabold text-white shadow-[0_10px_22px_-10px_rgba(38,30,33,0.45)] transition hover:-translate-y-0.5 hover:from-[#00868b] hover:to-[#00a6a6] sm:px-4 sm:py-2 sm:text-[12px]"
          >
            <span>Get JusMet</span>
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#f5d64a] text-[#261e21] transition group-hover:rotate-12">
              <ArrowUpRight className="h-3 w-3" strokeWidth={2.5} />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="site-nav-mobile"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#261e21]/15 bg-white/80 text-[#261e21] transition hover:border-[#00a6a6]/50 hover:text-[#006f73] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Brand Accent Line */}
      <div
        aria-hidden="true"
        className={`h-[2px] w-full bg-gradient-to-r from-[#00a6a6]/40 via-[#f5d64a]/50 to-[#f7084d]/40 transition-opacity duration-300 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Clean Full-Width Mobile Sheet with Icon Badges */}
      {menuOpen && (
        <nav
          id="site-nav-mobile"
          aria-label="Mobile navigation"
          className="animate-pop-in border-b border-[#261e21]/10 bg-[#f7f3e9]/98 px-5 pb-5 pt-3 shadow-[0_20px_40px_-18px_rgba(38,30,33,0.22)] backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto flex max-w-[1240px] flex-col gap-1.5">
            {SECTION_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === '/' && activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleAnchor(e, link.id)}
                  className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 font-display text-[14px] font-semibold transition ${
                    isActive
                      ? link.activeBg
                      : 'text-[#261e21] hover:bg-white'
                  }`}
                >
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-xl ${
                      isActive ? 'bg-white/20 text-white' : `${link.iconBg} ${link.iconColor}`
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                  <span className="flex-1">{link.label}</span>
                  <ArrowUpRight className={`h-4 w-4 ${isActive ? 'text-white' : 'text-[#261e21]/35'}`} />
                </a>
              );
            })}
            <a
              href="/safety"
              onClick={(e) => {
                e.preventDefault();
                setMenuOpen(false);
                onNavigate('/safety');
              }}
              className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 font-display text-[14px] font-semibold transition ${
                pathname === '/safety'
                  ? 'bg-[#f7084d] text-white'
                  : 'text-[#261e21] hover:bg-[#fff0f4]'
              }`}
            >
              <span
                className={`grid h-9 w-9 place-items-center rounded-xl ${
                  pathname === '/safety' ? 'bg-white/20 text-white' : 'bg-[#fff0f4] text-[#f7084d]'
                }`}
              >
                <ShieldCheck className="h-4 w-4" strokeWidth={2.2} />
              </span>
              <span className="flex-1">Safety</span>
              <ArrowUpRight className={`h-4 w-4 ${pathname === '/safety' ? 'text-white' : 'text-[#f7084d]'}`} />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
