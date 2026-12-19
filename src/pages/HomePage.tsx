import React, { useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Minus, Plus } from 'lucide-react';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onScrollToSection: (id: string) => void;
}

const FAQS = [
  {
    q: 'What is Jusmet?',
    a: 'Jusmet is a mobile-first social conversation app for private messaging and real-time audio and video calls—a few different ways to make room for a conversation.',
  },
  {
    q: 'How can I connect on Jusmet?',
    a: 'The experience is built around private chat, audio calls, and video calls inside the Jusmet mobile app. Choose the format that suits the conversation you want to have.',
  },
  {
    q: 'Do I need to use video?',
    a: 'No single format is presented as the only way to connect. Private messaging and audio calling are part of the experience too.',
  },
  {
    q: 'Is Jusmet available to download?',
    a: 'App availability and store links are rolling out soon. Keep an eye on this page for the latest updates about Jusmet.',
  },
  {
    q: 'Where can I read about app privacy and safety?',
    a: 'You can review our full Safety Guidelines, Child Safety Policy, Privacy Policy, and Terms & Conditions linked in the header and footer of this site.',
  },
];

const TICKER_ITEMS = ['Message', 'Listen', 'Connect', 'Message', 'Listen', 'Connect'];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onScrollToSection }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main id="main">
      {/* Hero Section */}
      <section
        id="top"
        aria-labelledby="hero-title"
        className="relative mx-auto grid w-[min(1240px,calc(100%-40px))] items-center gap-10 pb-16 pt-12 sm:w-[min(1240px,calc(100%-64px))] md:min-h-[620px] md:grid-cols-[0.98fr_1.02fr] md:gap-14 md:pb-16 md:pt-14 lg:w-[min(1240px,calc(100%-96px))] lg:gap-20"
      >
        <div className="relative z-10 max-w-[590px]">
          <p className="mb-5 flex items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#655a59]">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-full bg-[#f20a55] shadow-[0_0_0_4px_rgba(242,10,85,0.12)]"
            />
            A little space for a lot to say
          </p>

          <h1
            id="hero-title"
            className="mb-6 max-w-[720px] font-display text-[clamp(52px,7vw,94px)] font-bold leading-[0.99] tracking-[-0.07em] text-[#261e21]"
          >
            Make room for a{' '}
            <em className="font-serif font-normal not-italic tracking-[-0.06em] text-[#f20a55]">
              real
            </em>{' '}
            conversation.
          </h1>

          <p className="mb-7 max-w-[440px] text-[15px] leading-[1.65] text-[#655a59] sm:text-base">
            Some things land better in a message. Others need a voice, a face, or a moment to listen. Jusmet brings private chat and real-time audio and video calls into one place.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#ways"
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection('ways');
              }}
              className="inline-flex min-h-[52px] items-center justify-center gap-4 rounded-full bg-[#f20a55] px-6 text-[13px] font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#c90949]"
            >
              Find your way in
              <ArrowDown className="h-4 w-4" />
            </a>
            <span className="text-[11px] font-bold text-[#655a59]">Your words. Your pace.</span>
          </div>
        </div>

        {/* Editorial Hero Photo Frame */}
        <div className="relative mx-auto h-[350px] w-full max-w-[480px] sm:h-[430px] md:h-[465px] md:max-w-none">
          <div className="absolute inset-x-4 bottom-9 top-4 rotate-[2deg] overflow-hidden rounded-b-[14px] rounded-t-[48%] bg-[#f5d64a] shadow-[0_16px_38px_rgba(72,45,50,0.13)]">
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#2c1722]/15 via-transparent to-transparent" />
            <img
              src="/images/hero-friends.jpg"
              alt="Two friends sharing a relaxed conversation over coffee"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div
            aria-hidden="true"
            className="absolute right-0 top-1 z-20 flex h-24 w-24 rotate-[9deg] flex-col items-center justify-center rounded-full bg-[#a9e7db] text-center font-serif text-[17px] leading-[1.05] text-[#261e21] shadow-sm sm:h-32 sm:w-32 sm:text-[21px]"
          >
            <span className="absolute right-4 top-2.5 font-sans text-lg text-[#f20a55] sm:right-6 sm:top-3 sm:text-2xl">
              ✳
            </span>
            listen
            <br />
            closely
          </div>

          <div
            aria-hidden="true"
            className="absolute -left-2 bottom-9 z-20 grid h-24 w-24 -rotate-[12deg] place-items-center rounded-full border-2 border-dashed border-[#f20a55] bg-[#f7f3e9] text-center text-[10px] font-bold uppercase leading-[1.1] text-[#261e21] sm:h-[116px] sm:w-[116px] sm:text-xs"
          >
            <span>
              there&apos;s
              <br />
              room for
              <br />
              <b className="font-serif text-xl font-normal lowercase text-[#f20a55] sm:text-2xl">
                you
              </b>
            </span>
          </div>

          <div className="absolute bottom-1 right-1 z-20 flex items-center gap-2 text-[10px] font-bold tracking-[0.02em] text-[#655a59]">
            <span className="text-lg text-[#f20a55]">✳</span>
            Connection starts with showing up.
          </div>
        </div>

        <div
          aria-hidden="true"
          className="col-span-full mt-2 flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.14em] text-[#655a59]"
        >
          <span>Say it</span>
          <span className="inline-block h-px w-16 bg-[#f20a55]" />
          <span>Hear it</span>
          <span className="ml-1 text-sm text-[#f20a55]">✳</span>
        </div>
      </section>

      {/* Tilted Raspberry Ticker */}
      <div
        aria-label="Message, listen, connect"
        className="mb-16 mt-2 w-full -rotate-[1.2deg] scale-[1.02] overflow-hidden bg-[#f20a55] py-3.5 text-white sm:mb-20"
      >
        <div className="flex w-max animate-ticker items-center gap-8 font-display text-sm font-extrabold tracking-[0.015em] sm:text-base">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
            (word, idx) => (
              <React.Fragment key={`${word}-${idx}`}>
                <span>{word}</span>
                <i aria-hidden="true" className="not-italic text-[#f5d64a]">
                  ✳
                </i>
              </React.Fragment>
            )
          )}
        </div>
      </div>

      {/* Ways to Connect */}
      <Reveal>
        <section
          id="ways"
          aria-labelledby="ways-title"
          className="mx-auto w-[min(1240px,calc(100%-40px))] pb-20 pt-2 sm:w-[min(1240px,calc(100%-64px))] sm:pb-28 lg:w-[min(1240px,calc(100%-96px))]"
        >
          <div className="mb-10 max-w-[670px]">
            <p className="mb-3.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#655a59]">
              Three ways to be there
            </p>
            <h2
              id="ways-title"
              className="mb-4 font-display text-[clamp(38px,5.4vw,68px)] font-bold leading-[1.04] tracking-[-0.06em] text-[#261e21]"
            >
              Choose what feels{' '}
              <em className="font-serif font-normal not-italic text-[#f20a55]">like you.</em>
            </h2>
            <p className="max-w-[460px] text-sm leading-relaxed text-[#655a59] sm:text-base">
              Start small, say hello out loud, or let a face say what words can&apos;t. The conversation can take its own shape.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {/* 01 Chat */}
            <article className="group relative flex min-h-[260px] flex-col overflow-hidden rounded-xl bg-[#f5d64a] p-6 transition hover:-translate-y-1 sm:min-h-[291px]">
              <div className="text-[9px] font-extrabold tracking-[0.12em] text-[#261e21]/70">
                01 <span className="px-1 opacity-55">—</span> TYPE IT
              </div>
              <div
                aria-hidden="true"
                className="absolute right-6 top-11 grid h-10 w-[50px] place-items-center rounded-full border-2 border-[#261e21]"
              >
                <span className="-mt-1.5 text-xl tracking-[2px]">···</span>
                <span className="absolute -bottom-0.5 left-2 h-2.5 w-2.5 rotate-45 bg-[#261e21]" />
              </div>
              <div className="mt-auto max-w-[295px]">
                <h3 className="mb-2 font-display text-2xl font-bold tracking-[-0.05em] text-[#261e21]">
                  Private messages
                </h3>
                <p className="max-w-[275px] text-[13px] leading-[1.55] text-[#261e21]/80">
                  Send a thought, share a little moment, and keep the conversation going in private chat.
                </p>
              </div>
              <ArrowUpRight className="absolute bottom-5 right-5 h-5 w-5 text-[#261e21] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </article>

            {/* 02 Audio */}
            <article className="group relative flex min-h-[260px] flex-col overflow-hidden rounded-xl bg-[#a9e7db] p-6 transition hover:-translate-y-1 sm:min-h-[291px]">
              <div className="text-[9px] font-extrabold tracking-[0.12em] text-[#261e21]/70">
                02 <span className="px-1 opacity-55">—</span> SAY IT
              </div>
              <div
                aria-hidden="true"
                className="absolute right-6 top-11 flex h-12 w-14 items-center justify-center gap-1"
              >
                <span className="h-[18px] w-[3px] rounded-full bg-[#261e21]" />
                <span className="h-[32px] w-[3px] rounded-full bg-[#261e21]" />
                <span className="h-[43px] w-[3px] rounded-full bg-[#261e21]" />
                <span className="h-[32px] w-[3px] rounded-full bg-[#261e21]" />
                <span className="h-[18px] w-[3px] rounded-full bg-[#261e21]" />
              </div>
              <div className="mt-auto max-w-[295px]">
                <h3 className="mb-2 font-display text-2xl font-bold tracking-[-0.05em] text-[#261e21]">
                  Real-time audio
                </h3>
                <p className="max-w-[275px] text-[13px] leading-[1.55] text-[#261e21]/80">
                  Hear the pauses, the laughs, the little things a text can&apos;t quite carry.
                </p>
              </div>
              <ArrowUpRight className="absolute bottom-5 right-5 h-5 w-5 text-[#261e21] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </article>

            {/* 03 Video */}
            <article className="group relative flex min-h-[260px] flex-col overflow-hidden rounded-xl bg-[#ff7159] p-6 transition hover:-translate-y-1 sm:min-h-[291px]">
              <div className="text-[9px] font-extrabold tracking-[0.12em] text-[#261e21]/70">
                03 <span className="px-1 opacity-55">—</span> SHOW UP
              </div>
              <div
                aria-hidden="true"
                className="absolute right-8 top-12 h-[34px] w-[42px] rounded-[10px] border-2 border-[#261e21]"
              >
                <span className="absolute left-[41px] top-[7px] h-0 w-0 border-y-[8px] border-l-[11px] border-y-transparent border-l-[#261e21]" />
              </div>
              <div className="mt-auto max-w-[295px]">
                <h3 className="mb-2 font-display text-2xl font-bold tracking-[-0.05em] text-[#261e21]">
                  Real-time video
                </h3>
                <p className="max-w-[275px] text-[13px] leading-[1.55] text-[#261e21]/80">
                  When you&apos;re ready, bring the conversation face to face, in real time.
                </p>
              </div>
              <ArrowUpRight className="absolute bottom-5 right-5 h-5 w-5 text-[#261e21] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </article>
          </div>
        </section>
      </Reveal>

      {/* Rhythm Mint Section */}
      <Reveal variant="zoom">
        <section
          aria-labelledby="rhythm-title"
          className="overflow-hidden bg-[#cdebd9] px-6 py-16 sm:px-12 sm:py-20 lg:px-[max(48px,calc((100vw-1240px)/2))]"
        >
          <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-20">
            <div className="relative mx-auto min-h-[300px] w-full max-w-[490px] sm:min-h-[360px]">
              <img
                src="/images/rhythm-call.jpg"
                alt="Smiling person holding a smartphone on a relaxed call by a sunlit window"
                className="h-[290px] w-full -rotate-[2deg] rounded-bl-[45%] rounded-br-[15px] rounded-tl-[15px] rounded-tr-[45%] object-cover shadow-[0_14px_32px_rgba(38,30,33,0.12)] sm:h-[345px]"
              />
              <div
                aria-hidden="true"
                className="absolute right-4 -top-4 grid h-24 w-24 rotate-[8deg] place-content-center rounded-full bg-[#f20a55] text-center font-serif text-base italic leading-[1.05] text-white sm:right-6 sm:h-28 sm:w-28 sm:text-[19px]"
              >
                easy
                <br />
                does it
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-2 left-0 grid h-28 w-28 -rotate-[8deg] place-content-center rounded-full border border-[#261e21] bg-[#f7f3e9] text-center text-[8px] font-extrabold uppercase leading-[1.45] tracking-[0.1em] text-[#261e21] sm:h-32 sm:w-32 sm:text-[9px]"
              >
                <span className="text-xl leading-none text-[#f20a55]">✳</span>
                make a little
                <br />
                space
              </div>
            </div>

            <div className="max-w-[510px]">
              <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#4b5d57]">
                No script required
              </p>
              <h2
                id="rhythm-title"
                className="mb-5 font-display text-[clamp(38px,5vw,64px)] font-bold leading-[1.04] tracking-[-0.06em] text-[#261e21]"
              >
                A good conversation has its own{' '}
                <em className="font-serif font-normal not-italic text-[#f20a55]">rhythm.</em>
              </h2>
              <p className="mb-6 max-w-[435px] text-sm leading-[1.7] text-[#4b5d57] sm:text-base">
                Maybe you begin with a message. Maybe you jump into a call. There&apos;s no one right way to connect—just the way that works for this moment.
              </p>
              <a
                href="#availability"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToSection('availability');
                }}
                className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[#261e21] underline decoration-[#261e21]/50 underline-offset-4 transition hover:text-[#c90949]"
              >
                See what Jusmet is about
                <ArrowUpRight className="h-4 w-4 text-[#c90949]" />
              </a>
            </div>
          </div>
        </section>
      </Reveal>

      {/* A Little Care */}
      <Reveal>
        <section
          id="care"
          aria-labelledby="care-title"
          className="mx-auto grid w-[min(1240px,calc(100%-40px))] gap-10 py-20 sm:w-[min(1240px,calc(100%-64px))] sm:py-28 md:grid-cols-[0.8fr_1.2fr] md:gap-16 lg:w-[min(1240px,calc(100%-96px))] lg:gap-24"
        >
          <div className="max-w-[450px]">
            <p className="mb-3.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#655a59]">
              A little care goes a long way
            </p>
            <h2
              id="care-title"
              className="mb-4 font-display text-[clamp(38px,4.8vw,61px)] font-bold leading-[1.04] tracking-[-0.06em] text-[#261e21]"
            >
              Good connection begins with{' '}
              <em className="font-serif font-normal not-italic text-[#f20a55]">respect.</em>
            </h2>
            <p className="text-sm leading-relaxed text-[#655a59] sm:text-base">
              Every good conversation leaves space for both people in it.
            </p>
          </div>

          <div>
            {[
              {
                num: '01',
                title: 'Listen with care',
                desc: 'Give the other person room to finish a thought—and let them know when you need a moment.',
              },
              {
                num: '02',
                title: 'Keep your boundaries',
                desc: "Share at a pace that feels right. It's okay to pause or end a conversation.",
              },
              {
                num: '03',
                title: 'Be thoughtful with details',
                desc: 'Take care with personal information, and treat what someone shares with discretion.',
              },
            ].map((note, idx) => (
              <article
                key={note.num}
                className={`grid grid-cols-[44px_1fr] gap-4 border-b border-[#261e21]/20 py-5 ${
                  idx === 0 ? 'pt-0' : ''
                }`}
              >
                <span className="font-serif text-[17px] italic text-[#f20a55]">{note.num}</span>
                <div>
                  <h3 className="mb-1 font-display text-[17px] font-bold tracking-[-0.03em] text-[#261e21]">
                    {note.title}
                  </h3>
                  <p className="max-w-[445px] text-[13px] leading-[1.6] text-[#655a59]">
                    {note.desc}
                  </p>
                </div>
              </article>
            ))}

            <p className="mt-6 max-w-[460px] border-l-2 border-[#f5d64a] pl-3.5 text-[11px] leading-relaxed text-[#655a59]">
              Audio &amp; video calls are available exclusively inside the Jusmet mobile app (18+). Read our{' '}
              <button
                type="button"
                onClick={() => onNavigate('/safety')}
                className="font-bold text-[#261e21] underline decoration-[#f20a55]/50 underline-offset-2 hover:text-[#f20a55]"
              >
                Safety Guidelines
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('/child-safety')}
                className="font-bold text-[#261e21] underline decoration-[#f20a55]/50 underline-offset-2 hover:text-[#f20a55]"
              >
                Child Safety Policy
              </button>
              .
            </p>
          </div>
        </section>
      </Reveal>

      {/* Availability Raspberry Banner */}
      <Reveal variant="zoom">
        <section
          id="availability"
          aria-labelledby="availability-title"
          className="relative flex min-h-[430px] items-center justify-center overflow-hidden bg-[#f20a55] px-6 py-16 text-center text-white sm:min-h-[450px]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-4 -top-8 -rotate-[15deg] select-none font-display text-[190px] leading-none text-white/10 sm:left-[8%] sm:text-[280px]"
          >
            ✳
          </span>

          <div className="relative z-10 w-[min(680px,100%)]">
            <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[0.13em] text-white/80">
              A note from Jusmet
            </p>
            <h2
              id="availability-title"
              className="mx-auto mb-5 max-w-[640px] font-display text-[clamp(38px,5.4vw,68px)] font-bold leading-[1.04] tracking-[-0.06em] text-white"
            >
              We&apos;re making space for what&apos;s{' '}
              <em className="font-serif font-normal not-italic text-[#f5d64a]">next.</em>
            </h2>
            <p className="mx-auto mb-7 max-w-[490px] text-sm leading-relaxed text-white/85 sm:text-base">
              App availability details are rolling out soon. Keep an eye on this space for updates about Jusmet.
            </p>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection('faq');
              }}
              className="inline-flex min-h-[52px] items-center justify-center gap-4 rounded-full bg-[#f7f3e9] px-6 text-[13px] font-extrabold text-[#261e21] transition hover:-translate-y-0.5 hover:bg-white"
            >
              A few things to know
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-7 right-[5%] hidden -rotate-[9deg] gap-2.5 sm:flex lg:right-[8%]"
          >
            <span className="inline-flex h-8 items-center rounded-full bg-[#f5d64a] px-3.5 text-[10px] font-extrabold text-[#261e21]">
              chat
            </span>
            <span className="inline-flex h-8 -translate-y-4 rotate-[7deg] items-center rounded-full bg-[#a9e7db] px-3.5 text-[10px] font-extrabold text-[#261e21]">
              call
            </span>
            <span className="inline-flex h-8 translate-y-2.5 rotate-[12deg] items-center rounded-full bg-[#f7f3e9] px-3.5 text-[10px] font-extrabold text-[#261e21]">
              connect
            </span>
          </div>
        </section>
      </Reveal>

      {/* FAQ Section */}
      <Reveal>
        <section
          id="faq"
          aria-labelledby="faq-title"
          className="mx-auto grid w-[min(1240px,calc(100%-40px))] gap-10 py-20 sm:w-[min(1240px,calc(100%-64px))] sm:py-28 md:grid-cols-[0.75fr_1.25fr] md:gap-14 lg:w-[min(1240px,calc(100%-96px))] lg:gap-20"
        >
          <div className="md:sticky md:top-10 md:self-start">
            <p className="mb-3.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#655a59]">
              The short version
            </p>
            <h2
              id="faq-title"
              className="mb-4 font-display text-[clamp(42px,5.2vw,68px)] font-bold leading-[1.04] tracking-[-0.06em] text-[#261e21]"
            >
              Good to{' '}
              <em className="font-serif font-normal not-italic text-[#f20a55]">know.</em>
            </h2>
            <p className="text-sm text-[#655a59] sm:text-base">Clear answers, no big speech.</p>
          </div>

          <div className="border-t border-[#261e21]/20">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="border-b border-[#261e21]/20">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left font-display text-base font-bold tracking-[-0.025em] text-[#261e21] sm:text-[17px]"
                  >
                    <span>{item.q}</span>
                    <span
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#261e21]/20 text-[#c90949] transition duration-200 ${
                        isOpen ? 'rotate-180 bg-[#f5d64a]' : 'bg-transparent'
                      }`}
                    >
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[590px] pb-5 pr-8 text-sm leading-[1.7] text-[#655a59]">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* Closing Aqua Card */}
      <Reveal variant="zoom">
        <section
          aria-labelledby="closing-title"
          className="relative mx-auto mb-14 flex min-h-[340px] w-[min(1240px,calc(100%-28px))] flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#a9e7db] px-6 py-16 text-center sm:min-h-[382px] sm:w-[min(1240px,calc(100%-64px))] lg:w-[min(1240px,calc(100%-96px))]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[6%] top-3 rotate-[17deg] select-none font-display text-5xl text-[#f20a55] sm:right-[10%] sm:top-5 sm:text-7xl"
          >
            ✳
          </span>
          <p className="mb-3.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#4b5d57]">
            Whenever you&apos;re ready
          </p>
          <h2
            id="closing-title"
            className="mb-6 max-w-[680px] font-display text-[clamp(38px,5.4vw,68px)] font-bold leading-[1.04] tracking-[-0.06em] text-[#261e21]"
          >
            Let the conversation{' '}
            <em className="font-serif font-normal not-italic text-[#f20a55]">begin.</em>
          </h2>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onScrollToSection('top');
            }}
            className="inline-flex min-h-[52px] items-center justify-center gap-4 rounded-full bg-[#f20a55] px-6 text-[13px] font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#c90949]"
          >
            Back to the beginning
            <ArrowUp className="h-4 w-4" />
          </a>
          <p className="mt-4 text-[11px] font-bold text-[#4b5d57]">
            More about Jusmet, as it takes shape.
          </p>
        </section>
      </Reveal>
    </main>
  );
};
