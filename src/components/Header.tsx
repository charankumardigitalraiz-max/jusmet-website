import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  pathname: string;
  onNavigate: (path: string) => void;
  onScrollToSection: (id: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ pathname, onNavigate, onScrollToSection }) => {
  const [menuOpen, setMenuOpen] = useState(false);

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
    onScrollToSection(id);
  };

  return (
    <header className="relative z-30 mx-auto flex h-[76px] w-[min(1240px,calc(100%-40px))] items-center justify-between border-b border-[#261e21]/20 sm:h-[88px] sm:w-[min(1240px,calc(100%-64px))] lg:w-[min(1240px,calc(100%-96px))]">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          setMenuOpen(false);
          onNavigate('/');
        }}
        aria-label="Jusmet home"
        className="inline-flex items-center gap-2.5 transition hover:opacity-90"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full sm:h-16 sm:w-16">
          <img
            src="/images/jusmet-logo.png"
            width={68}
            height={68}
            alt="Jusmet logo"
            className="h-full w-full object-contain mix-blend-multiply"
          />
        </span>
        <span className="font-display text-lg font-extrabold tracking-[-0.04em] text-[#261e21] sm:text-xl">
          Jusmet
        </span>
      </a>

      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        className="grid h-11 w-11 place-items-center rounded-full border border-[#261e21]/20 text-[#261e21] transition hover:bg-[#eee8d9] md:hidden"
      >
        {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <nav
        id="site-nav"
        aria-label="Main navigation"
        className={`${
          menuOpen ? 'flex animate-pop-in' : 'hidden'
        } absolute right-0 top-[70px] w-[min(290px,calc(100vw-40px))] flex-col items-stretch gap-1 rounded-2xl border border-[#261e21]/20 bg-[#f7f3e9] p-3.5 text-[13px] font-bold shadow-[0_14px_35px_rgba(38,30,33,0.13)] md:static md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none lg:gap-11`}
      >
        <a
          href="#ways"
          onClick={(e) => handleAnchor(e, 'ways')}
          className="rounded-xl px-3 py-2.5 text-[#261e21] transition hover:text-[#c90949] md:p-0"
        >
          Ways to connect
        </a>
        <a
          href="#care"
          onClick={(e) => handleAnchor(e, 'care')}
          className="rounded-xl px-3 py-2.5 text-[#261e21] transition hover:text-[#c90949] md:p-0"
        >
          A little care
        </a>
        <a
          href="#faq"
          onClick={(e) => handleAnchor(e, 'faq')}
          className="rounded-xl px-3 py-2.5 text-[#261e21] transition hover:text-[#c90949] md:p-0"
        >
          Good to know
        </a>
        <a
          href="/safety"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onNavigate('/safety');
          }}
          className={`rounded-xl px-3 py-2.5 transition hover:text-[#c90949] md:p-0 ${
            pathname === '/safety' ? 'text-[#f20a55]' : 'text-[#261e21]'
          }`}
        >
          Safety
        </a>
        <a
          href="#availability"
          onClick={(e) => handleAnchor(e, 'availability')}
          className="mt-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#261e21] px-4 py-2.5 text-[#261e21] transition hover:-translate-y-0.5 hover:bg-[#261e21] hover:text-[#f7f3e9] md:mt-0"
        >
          Meet Jusmet
          <ArrowUpRight className="h-3.5 w-3.5 text-[#f20a55]" />
        </a>
      </nav>
    </header>
  );
};
