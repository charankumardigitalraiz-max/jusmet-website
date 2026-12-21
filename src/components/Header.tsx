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
    <header className="relative z-30 mx-auto flex h-[78px] w-[min(1240px,calc(100%-40px))] items-center justify-between border-b border-[#00a6a6]/20 sm:h-[90px] sm:w-[min(1240px,calc(100%-64px))] lg:w-[min(1240px,calc(100%-96px))]">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          setMenuOpen(false);
          onNavigate('/');
        }}
        aria-label="JusMet home"
        className="inline-flex items-center transition hover:opacity-90"
      >
        <img
          src="/Justmet-logo.png"
          alt="JusMet logo"
          className="h-14 w-auto object-contain sm:h-[68px]"
        />
      </a>

      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        className="grid h-11 w-11 place-items-center rounded-full border border-[#00a6a6]/30 text-[#261e21] transition hover:bg-[#e7f4f3] md:hidden"
      >
        {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      <nav
        id="site-nav"
        aria-label="Main navigation"
        className={`${
          menuOpen ? 'flex animate-pop-in' : 'hidden'
        } absolute right-0 top-[72px] w-[min(290px,calc(100vw-40px))] flex-col items-stretch gap-1 rounded-2xl border border-[#00a6a6]/20 bg-[#f7f3e9] p-3.5 text-[13px] font-bold shadow-[0_14px_35px_rgba(38,30,33,0.13)] md:static md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none lg:gap-10`}
      >
        <a
          href="#ways"
          onClick={(e) => handleAnchor(e, 'ways')}
          className="rounded-xl px-3 py-2.5 text-[#261e21] transition hover:text-[#00868b] md:p-0"
        >
          Ways to connect
        </a>
        <a
          href="#how-it-works"
          onClick={(e) => handleAnchor(e, 'how-it-works')}
          className="rounded-xl px-3 py-2.5 text-[#261e21] transition hover:text-[#00868b] md:p-0"
        >
          How it works
        </a>
        <a
          href="#care"
          onClick={(e) => handleAnchor(e, 'care')}
          className="rounded-xl px-3 py-2.5 text-[#261e21] transition hover:text-[#f7084d] md:p-0"
        >
          A little care
        </a>
        <a
          href="#faq"
          onClick={(e) => handleAnchor(e, 'faq')}
          className="rounded-xl px-3 py-2.5 text-[#261e21] transition hover:text-[#00868b] md:p-0"
        >
          FAQ
        </a>
        <a
          href="/safety"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onNavigate('/safety');
          }}
          className={`rounded-xl px-3 py-2.5 transition hover:text-[#f7084d] md:p-0 ${
            pathname === '/safety' ? 'text-[#f7084d]' : 'text-[#261e21]'
          }`}
        >
          Safety
        </a>
        <a
          href="#download"
          onClick={(e) => handleAnchor(e, 'download')}
          className="mt-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#00a6a6] bg-[#00a6a6]/10 px-4 py-2.5 text-[#00696d] transition hover:-translate-y-0.5 hover:bg-[#00a6a6] hover:text-white md:mt-0"
        >
          Get JusMet
          <ArrowUpRight className="h-3.5 w-3.5 text-[#f7084d]" />
        </a>
      </nav>
    </header>
  );
};
