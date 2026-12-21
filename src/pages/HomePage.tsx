import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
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
        className="relative mx-auto grid w-[min(1240px,calc(100%-32px))] items-center gap-8 overflow-x-clip pb-12 pt-8 sm:w-[min(1240px,calc(100%-64px))] sm:gap-10 sm:pb-14 sm:pt-12 md:min-h-[620px] md:grid-cols-[0.98fr_1.02fr] md:gap-14 md:pb-16 md:pt-4 lg:w-[min(1240px,calc(100%-96px))] lg:gap-20"
      >
        <div className="relative z-10 max-w-[590px]">
          {/* <p className="mb-5 flex items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#655a59]">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-full bg-[#f20a55] shadow-[0_0_0_4px_rgba(242,10,85,0.12)]"
            />
            A little space for a lot to say
          </p> */}

          <h1
            id="hero-title"
            className="mb-5 max-w-[720px] font-display text-[clamp(38px,9vw,94px)] font-bold leading-[0.99] tracking-[-0.06em] text-[#261e21] sm:mb-6 sm:tracking-[-0.07em]"
          >
            Make room for a{' '}
            <em className="font-serif font-normal not-italic tracking-[-0.05em] text-[#f20a55] sm:tracking-[-0.06em]">
              real
            </em>{' '}
            conversation.
          </h1>

          <p className="mb-6 max-w-[440px] text-[14px] leading-[1.65] text-[#655a59] sm:mb-7 sm:text-base">
            Some things land better in a message. Others need a voice, a face, or a moment to listen. JusMet brings private chat and real-time audio and video calls into one place.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 sm:gap-5">
            <a
              href="#ways"
              onClick={(e) => {
                e.preventDefault();
                onScrollToSection('ways');
              }}
              className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-[#f7084d] px-5 text-[13px] font-extrabold text-white shadow-[0_10px_24px_rgba(247,8,77,0.24)] transition hover:-translate-y-0.5 hover:bg-[#d40641] sm:min-h-[52px] sm:gap-4 sm:px-6"
            >
              Find your way in
              <ArrowDown className="h-4 w-4" />
            </a>
            <span className="text-[11px] font-bold text-[#655a59]">Your words. Your pace.</span>
          </div>
        </div>

        {/* Editorial Hero Photo Frame — Mobile App Video Call */}
        <div className="relative mx-auto h-[320px] w-full max-w-[360px] sm:h-[430px] sm:max-w-[480px] md:h-[465px] md:max-w-none">
          <div className="absolute inset-x-3 bottom-8 top-3 rotate-[2deg] overflow-hidden rounded-b-[14px] rounded-t-[48%] bg-[#f5d64a] shadow-[0_16px_38px_rgba(72,45,50,0.13)] sm:inset-x-4 sm:bottom-9 sm:top-4">
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#2c1722]/15 via-transparent to-transparent" />
            <img
              src="/images/hero-app-call.jpg"
              alt="Young woman and young man smiling and talking live over a JusMet video call"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div
            aria-hidden="true"
            className="absolute right-0 top-0 z-20 flex h-20 w-20 rotate-[9deg] flex-col items-center justify-center rounded-full bg-[#a9e7db] text-center font-serif text-[14px] leading-[1.05] text-[#261e21] shadow-sm sm:top-1 sm:h-32 sm:w-32 sm:text-[21px]"
          >
            <span className="absolute right-3 top-2 font-sans text-base text-[#f20a55] sm:right-6 sm:top-3 sm:text-2xl">
              ✳
            </span>
            listen
            <br />
            closely
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-8 left-0 z-20 grid h-[78px] w-[78px] -rotate-[12deg] place-items-center rounded-full border-2 border-dashed border-[#f20a55] bg-[#f7f3e9] text-center text-[8.5px] font-bold uppercase leading-[1.1] text-[#261e21] sm:-left-2 sm:bottom-9 sm:h-[116px] sm:w-[116px] sm:text-xs"
          >
            <span>
              there's
              <br />
              room for
              <br />
              <b className="font-serif text-lg font-normal lowercase text-[#f20a55] sm:text-2xl">
                you
              </b>
            </span>
          </div>

          <div className="absolute bottom-0 right-1 z-20 flex items-center gap-1.5 text-[9px] font-bold tracking-[0.02em] text-[#655a59] sm:bottom-1 sm:gap-2 sm:text-[10px]">
            <span className="text-base text-[#f20a55] sm:text-lg">✳</span>
            Connection starts with showing up.
          </div>
        </div>

        {/* <div
          aria-hidden="true"
          className="col-span-full mt-1 flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.14em] text-[#655a59] sm:mt-2"
        >
          <span>Say it</span>
          <span className="inline-block h-px w-12 bg-[#f20a55] sm:w-16" />
          <span>Hear it</span>
          <span className="ml-1 text-sm text-[#f20a55]">✳</span>
        </div> */}
      </section>

      {/* Tilted Raspberry Ticker with 3D Avatars */}
      <div
        aria-label="Message, listen, connect"
        className="mb-10 mt-2 w-full -rotate-[1.2deg] scale-[1.02] overflow-hidden bg-[#f20a55] py-3 text-white shadow-[0_14px_30px_-14px_rgba(242,10,85,0.45)] sm:mb-12 sm:py-3.5"
      >
        <div className="flex w-max animate-ticker items-center gap-6 font-display text-sm font-extrabold tracking-[0.015em] sm:gap-8 sm:text-base">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
            (word, idx) => {
              const avatars = [
                '/images/avatar-3d-chat.jpg',
                '/images/avatar-3d-audio.jpg',
                '/images/avatar-3d-video.jpg',
                '/images/avatar-3d-extra.jpg',
              ];
              const avatarSrc = avatars[idx % avatars.length];
              const tilt = idx % 2 === 0 ? '-rotate-6' : 'rotate-6';
              return (
                <React.Fragment key={`${word}-${idx}`}>
                  <span className="inline-flex items-center gap-3.5">
                    <img
                      src={avatarSrc}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className={`h-9 w-9 shrink-0 rounded-full border-2 border-[#f5d64a] bg-[#f7f3e9] object-cover object-top shadow-md sm:h-10 sm:w-10 ${tilt}`}
                    />
                    <span>{word}</span>
                  </span>
                  <i aria-hidden="true" className="not-italic text-[#f5d64a]">
                    ✳
                  </i>
                </React.Fragment>
              );
            }
          )}
        </div>
      </div>

      {/* Ways to Connect */}
      <Reveal>
        <section
          id="ways"
          aria-labelledby="ways-title"
          className="mx-auto w-[min(1240px,calc(100%-40px))] pb-14 pt-2 sm:w-[min(1240px,calc(100%-64px))] sm:pb-16 lg:w-[min(1240px,calc(100%-96px))] lg:pb-20"
        >
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[650px]">
              {/* <p className="mb-3.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#655a59]">
                Three ways to be there
              </p> */}
              <h2
                id="ways-title"
                className="mb-4 font-display text-[clamp(38px,5.4vw,68px)] font-bold leading-[1.04] tracking-[-0.06em] text-[#261e21]"
              >
                Choose what feels{' '}
                <em className="font-serif font-normal not-italic text-[#f20a55]">like you.</em>
              </h2>
              <p className="max-w-[460px] text-sm leading-relaxed text-[#655a59] sm:text-base">
                Start small, say hello out loud, or let a face say what words can't. The conversation can take its own shape.
              </p>
            </div>

            {/* Real Human Community Avatar Strip */}
            <div className="inline-flex items-center gap-3 self-start rounded-full border border-[#00a6a6]/25 bg-white/85 px-4 py-2 shadow-sm md:self-auto">
              <div className="flex -space-x-2.5">
                {['/images/avatar-3d-chat.jpg', '/images/avatar-3d-audio.jpg', '/images/avatar-3d-video.jpg', '/images/avatar-3d-extra.jpg'].map(
                  (src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt={`JusMet community member ${idx + 1}`}
                      loading="lazy"
                      decoding="async"
                      className="h-9 w-9 rounded-full border-2 border-white object-cover object-top shadow-sm"
                    />
                  )
                )}
              </div>
              <div className="leading-tight">
                <p className="font-display text-[11px] font-extrabold text-[#261e21]">
                  Real voices &amp; faces
                </p>
                <p className="text-[10px] font-semibold text-[#006f73]">18+ verified space</p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {/* 01 Chat */}
            <article className="group relative flex flex-col overflow-hidden rounded-3xl bg-[#f5d64a] p-4 shadow-[0_14px_34px_-18px_rgba(38,30,33,0.28)] transition duration-300 hover:-translate-y-1.5">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="/images/way-chat-3d.jpg"
                  alt="Smiling 3D avatar in teal sweater texting private messages with floating chat bubbles"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
                {/* <span className="absolute left-3 top-3 rounded-full bg-[#261e21]/85 px-3 py-1 text-[9px] font-extrabold tracking-[0.12em] text-[#f5d64a] backdrop-blur-sm">
                  01 — TYPE IT
                </span> */}
              </div>
              <div className="relative flex flex-1 flex-col px-2 pb-2 pt-5">
                <h3 className="mb-1.5 font-display text-2xl font-bold tracking-[-0.04em] text-[#261e21]">
                  Private messages
                </h3>
                <p className="max-w-[290px] pr-8 text-[13px] leading-[1.6] text-[#261e21]/85">
                  Send a thought, share a little moment, and keep the conversation going in private chat.
                </p>
                <ArrowUpRight className="absolute bottom-1 right-1 h-5 w-5 text-[#261e21] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </article>

            {/* 02 Audio */}
            <article className="group relative flex flex-col overflow-hidden rounded-3xl bg-[#a9e7db] p-4 shadow-[0_14px_34px_-18px_rgba(0,111,115,0.28)] transition duration-300 hover:-translate-y-1.5">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="/images/way-audio-3d.jpg"
                  alt="Smiling 3D avatar with earbuds talking on a live audio call with glowing soundwaves"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
                {/* <span className="absolute left-3 top-3 rounded-full bg-[#006f73]/90 px-3 py-1 text-[9px] font-extrabold tracking-[0.12em] text-white backdrop-blur-sm">
                  02 — SAY IT
                </span> */}
              </div>
              <div className="relative flex flex-1 flex-col px-2 pb-2 pt-5">
                <h3 className="mb-1.5 font-display text-2xl font-bold tracking-[-0.04em] text-[#261e21]">
                  Real-time audio
                </h3>
                <p className="max-w-[290px] pr-8 text-[13px] leading-[1.6] text-[#261e21]/85">
                  Hear the pauses, the laughs, the little things a text can't quite carry.
                </p>
                <ArrowUpRight className="absolute bottom-1 right-1 h-5 w-5 text-[#261e21] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </article>

            {/* 03 Video */}
            <article className="group relative flex flex-col overflow-hidden rounded-3xl bg-[#ff7159] p-4 shadow-[0_14px_34px_-18px_rgba(247,8,77,0.26)] transition duration-300 hover:-translate-y-1.5">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="/images/way-video-3d.jpg"
                  alt="Smiling 3D avatar waving cheerfully on a live smartphone video call"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
                {/* <span className="absolute left-3 top-3 rounded-full bg-[#261e21]/85 px-3 py-1 text-[9px] font-extrabold tracking-[0.12em] text-[#ffab9a] backdrop-blur-sm">
                  03 — SHOW UP
                </span> */}
              </div>
              <div className="relative flex flex-1 flex-col px-2 pb-2 pt-5">
                <h3 className="mb-1.5 font-display text-2xl font-bold tracking-[-0.04em] text-[#261e21]">
                  Real-time video
                </h3>
                <p className="max-w-[290px] pr-8 text-[13px] leading-[1.6] text-[#261e21]/85">
                  When you're ready, bring the conversation face to face, in real time.
                </p>
                <ArrowUpRight className="absolute bottom-1 right-1 h-5 w-5 text-[#261e21] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </article>
          </div>
        </section>
      </Reveal>

      {/* Rhythm Mint Section */}
      <Reveal variant="zoom">
        <section
          aria-labelledby="rhythm-title"
          className="overflow-hidden bg-[#cdebd9] px-6 py-14 sm:px-12 sm:py-16 lg:px-[max(48px,calc((100vw-1240px)/2))] lg:py-18"
        >
          <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-20">
            <div className="relative mx-auto flex w-full max-w-[490px] items-end justify-center">
              <img
                src="/images/rhythm-call-3d.png"
                alt="Smiling 3D avatar holding a smartphone on a relaxed call with soundwaves"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-contain drop-shadow-[0_18px_28px_rgba(38,30,33,0.08)]"
              />
              <div
                aria-hidden="true"
                className="absolute right-2 top-0 grid h-20 w-20 rotate-[8deg] place-content-center rounded-full bg-[#f20a55] text-center font-serif text-sm italic leading-[1.05] text-white shadow-md sm:right-4 sm:h-24 sm:w-24 sm:text-base"
              >
                easy
                <br />
                does it
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-2 left-0 grid h-24 w-24 -rotate-[8deg] place-content-center rounded-full border border-[#261e21] bg-[#f7f3e9] text-center text-[8px] font-extrabold uppercase leading-[1.45] tracking-[0.1em] text-[#261e21] shadow-sm sm:h-28 sm:w-28 sm:text-[9px]"
              >
                <span className="text-lg leading-none text-[#f20a55]">✳</span>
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
                Maybe you begin with a message. Maybe you jump into a call. There's no one right way to connect—just the way that works for this moment.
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

      {/* A Little Care — Soft Rose-Pink Full-Bleed Band */}
      <Reveal>
        <section
          id="care"
          aria-labelledby="care-title"
          className="bg-[radial-gradient(ellipse_55%_65%_at_18%_25%,rgba(247,8,77,0.12),transparent_65%),linear-gradient(135deg,#ffe9f0_0%,#ffdce8_55%,#fff1f5_100%)] px-6 py-14 sm:px-12 sm:py-16 lg:px-[max(48px,calc((100vw-1240px)/2))] lg:py-18"
        >
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16 lg:gap-24">
            <div className="max-w-[450px]">
              <p className="mb-3.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#b8073d]">
                A little care goes a long way
              </p>
              <h2
                id="care-title"
                className="mb-4 font-display text-[clamp(38px,4.8vw,61px)] font-bold leading-[1.04] tracking-[-0.06em] text-[#261e21]"
              >
                Good connection begins with{' '}
                <em className="font-serif font-normal not-italic text-[#f7084d]">respect.</em>
              </h2>
              <p className="text-sm leading-relaxed text-[#5c4850] sm:text-base">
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
                  className={`grid grid-cols-[44px_1fr] gap-4 border-b border-[#f7084d]/20 py-5 ${idx === 0 ? 'pt-0' : ''
                    }`}
                >
                  <span className="font-serif text-[17px] italic text-[#f7084d]">{note.num}</span>
                  <div>
                    <h3 className="mb-1 font-display text-[17px] font-bold tracking-[-0.03em] text-[#261e21]">
                      {note.title}
                    </h3>
                    <p className="max-w-[445px] text-[13px] leading-[1.6] text-[#5c4850]">
                      {note.desc}
                    </p>
                  </div>
                </article>
              ))}

              <p className="mt-6 max-w-[460px] border-l-2 border-[#f7084d] pl-3.5 text-[11px] leading-relaxed text-[#5c4850]">
                Audio &amp; video calls are available exclusively inside the JusMet mobile app (18+). Read our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('/safety')}
                  className="font-bold text-[#261e21] underline decoration-[#f7084d]/50 underline-offset-2 hover:text-[#f7084d]"
                >
                  Safety Guidelines
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('/child-safety')}
                  className="font-bold text-[#261e21] underline decoration-[#f7084d]/50 underline-offset-2 hover:text-[#f7084d]"
                >
                  Child Safety Policy
                </button>
                .
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* How It Works — 3 Simple Steps */}
      <Reveal>
        <section
          id="how-it-works"
          aria-labelledby="steps-title"
          className="mx-auto w-[min(1240px,calc(100%-40px))] py-14 sm:w-[min(1240px,calc(100%-64px))] sm:py-16 lg:w-[min(1240px,calc(100%-96px))] lg:py-18"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-[580px]">
              <p className="mb-3 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#00868b]">
                Simple from the first tap
              </p>
              <h2
                id="steps-title"
                className="font-display text-[clamp(36px,4.8vw,60px)] font-bold leading-[1.04] tracking-[-0.06em] text-[#261e21]"
              >
                How{' '}
                <em className="font-serif font-normal not-italic text-[#f7084d]">JusMet</em>{' '}
                works.
              </h2>
            </div>
            <p className="max-w-[380px] text-sm leading-relaxed text-[#655a59]">
              Three gentle steps to start a real conversation inside the JusMet mobile app.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                num: '01',
                icon: Smartphone,
                title: 'Get the app & verify 18+',
                desc: 'Sign up with quick adult eligibility checks designed to keep the community safe and authentic.',
                bg: 'bg-[#e6f6f5]',
                badge: 'bg-[#00a6a6] text-white',
              },
              {
                num: '02',
                icon: MessageCircle,
                title: 'Pick your comfort mode',
                desc: 'Open with a private message, switch to crystal-clear audio, or move to HD video whenever you feel ready.',
                bg: 'bg-[#fff3f6]',
                badge: 'bg-[#f7084d] text-white',
              },
              {
                num: '03',
                icon: CheckCircle2,
                title: 'Talk at your own pace',
                desc: 'Enjoy respectful real-time conversations backed by instant mute, block, report, and daily safety checks.',
                bg: 'bg-[#f5f0e2]',
                badge: 'bg-[#261e21] text-[#f5d64a]',
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.num}
                  className={`flex flex-col justify-between rounded-2xl border border-[#261e21]/10 ${step.bg} p-6 transition hover:-translate-y-1 sm:p-7`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${step.badge}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-serif text-xl italic text-[#00868b]">{step.num}</span>
                  </div>
                  <div className="mt-8">
                    <h3 className="font-display text-xl font-bold tracking-[-0.03em] text-[#261e21]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#655a59]">{step.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* Trust & Daily Audits — Teal Editorial Band */}
      <Reveal variant="zoom">
        <section
          aria-labelledby="trust-title"
          className="bg-[#006f73] px-6 py-12 text-white sm:px-12 sm:py-14 lg:px-[max(48px,calc((100vw-1240px)/2))] lg:py-16"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#f5d64a]">
                <ClipboardCheck className="h-3.5 w-3.5" />
                Community Guidelines &amp; Audits
              </div>
              <h2
                id="trust-title"
                className="mt-4 font-display text-[clamp(32px,4.4vw,54px)] font-bold leading-[1.06] tracking-[-0.05em]"
              >
                Real conversations deserve{' '}
                <em className="font-serif font-normal not-italic text-[#f5d64a]">real care.</em>
              </h2>
              <p className="mt-3 max-w-[540px] text-sm leading-relaxed text-white/90 sm:text-base">
                To keep JusMet respectful and compliant with our community guidelines, our Trust &amp; Safety team randomly reviews <strong>20 to 30 calls per day</strong> for safety compliance—strictly confidential, safety-only.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/safety')}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#006f73] transition hover:-translate-y-0.5 hover:bg-[#f5d64a] hover:text-[#261e21]"
                >
                  <ShieldCheck className="h-4 w-4 text-[#f7084d]" />
                  Safety Guidelines
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/child-safety')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-white/20"
                >
                  Child Safety (18+)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
              {[
                { val: '20–30', label: 'Random calls audited daily' },
                { val: '18+', label: 'Strictly verified adults' },
                { val: '24/7', label: 'Rapid report & block' },
                { val: 'App Only', label: 'Audio & HD video calls' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm"
                >
                  <p className="font-display text-2xl font-extrabold text-[#f5d64a]">{stat.val}</p>
                  <p className="mt-1 text-xs text-white/85">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Before You Explore — Full-Width Editorial Section */}
      <Reveal variant="zoom">
        <section
          id="before-you-explore"
          aria-labelledby="jusmet-explore-heading"
          className="relative overflow-hidden bg-[radial-gradient(ellipse_55%_70%_at_15%_50%,rgba(0,166,166,0.12),transparent_65%),radial-gradient(ellipse_50%_65%_at_88%_30%,rgba(247,8,77,0.08),transparent_65%),linear-gradient(180deg,#eff8f7_0%,#f7f3e9_100%)] px-6 py-14 sm:px-12 sm:py-16 lg:px-[max(48px,calc((100vw-1240px)/2))] lg:py-18"
        >
          <div className="grid items-center gap-12 md:grid-cols-[0.6fr_1.4fr] lg:gap-20">
            {/* Left 3D Safety Shield Avatar (transparent PNG) */}
            <div className="flex flex-col items-center">
              <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[320px]">
                <img
                  src="/images/safety-shield-3d.png"
                  alt="Smiling 3D avatar holding a glowing teal safety shield with padlock"
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-contain drop-shadow-[0_20px_30px_rgba(0,111,115,0.16)]"
                />
              </div>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#00a6a6]/30 bg-white/95 px-4 py-1.5 text-[10px] font-extrabold tracking-[0.1em] text-[#006f73] shadow-sm">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#f7084d]" />
                SAFE &amp; 18+ · 20–30 CALLS AUDITED DAILY
              </span>
            </div>

            {/* Right Open Editorial Copy */}
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#f7084d]">
                Before You Explore
              </span>
              <h2
                id="jusmet-explore-heading"
                className="mt-3 font-display text-[clamp(36px,5vw,62px)] font-bold leading-[1.02] tracking-[-0.055em] text-[#261e21]"
              >
                A bright idea.
                <br />
                <em className="font-serif font-normal not-italic text-[#00a6a6]">
                  Clear about what it is.
                </em>
              </h2>
              <p className="mt-4 max-w-[620px] text-sm leading-[1.75] text-[#5c5354] sm:text-base">
                JusMet is built for real-time audio, HD video calling, and private messaging inside the mobile app with strict community standards and transparent safety checks.
              </p>

              <ul className="mt-7 max-w-[650px] border-t border-[#261e21]/15">
                {[
                  {
                    num: '01',
                    text: 'Audio and HD video calls happen exclusively inside the JusMet mobile app.',
                  },
                  {
                    num: '02',
                    text: 'Random daily call quality & safety reviews (20–30 calls/day) uphold community standards.',
                  },
                  {
                    num: '03',
                    text: 'Strict 18+ age verification and zero-tolerance child safety enforcement.',
                  },
                ].map((item) => (
                  <li
                    key={item.num}
                    className="flex items-start gap-4 border-b border-[#261e21]/15 py-4 text-sm font-medium leading-relaxed text-[#261e21]"
                  >
                    <span className="font-serif text-base italic text-[#f7084d]">{item.num}</span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/safety')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#261e21] px-6 py-3 text-xs font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#00a6a6]"
                >
                  Explore Safety Guidelines
                  <ArrowUpRight size={15} className="text-[#f5d64a]" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/child-safety')}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#006f73] underline decoration-[#00a6a6]/40 underline-offset-4 transition hover:text-[#f7084d]"
                >
                  Read Child Safety Policy
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Availability & Mobile App Download — Unified Raspberry Banner */}
      <Reveal variant="zoom">
        <section
          id="availability"
          aria-labelledby="availability-title"
          className="relative overflow-hidden bg-[#f20a55] px-6 py-12 text-white sm:px-12 sm:py-14 lg:px-[max(48px,calc((100vw-1240px)/2))] lg:py-16"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-4 -top-8 -rotate-[15deg] select-none font-display text-[190px] leading-none text-white/10 sm:left-[6%] sm:text-[280px]"
          >
            ✳
          </span>

          <div
            id="download"
            className="relative z-10 flex flex-col items-center justify-between gap-10 lg:flex-row lg:items-center"
          >
            {/* Left Copy */}
            <div className="max-w-[560px] text-center lg:text-left">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#f5d64a]" />
                A note from JusMet · 18+
              </p>
              <h2
                id="availability-title"
                className="mb-4 font-display text-[clamp(34px,5vw,60px)] font-bold leading-[1.03] tracking-[-0.055em] text-white"
              >
                Bring JusMet to your{' '}
                <em className="font-serif font-normal not-italic text-[#f5d64a]">pocket.</em>
              </h2>
              <p className="mx-auto mb-6 max-w-[490px] text-sm leading-relaxed text-white/90 sm:text-base lg:mx-0">
                Audio &amp; HD video calls are supported exclusively inside the JusMet mobile app. Download on Android or watch for iOS rolling out soon.
              </p>
              {/* <a
                href="#faq"
                onClick={(e) => {
                  e.preventDefault();
                  onScrollToSection('faq');
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-[#f7f3e9] px-6 text-[13px] font-extrabold text-[#261e21] transition hover:-translate-y-0.5 hover:bg-white"
              >
                A few things to know
                <ArrowDown className="h-4 w-4" />
              </a> */}
            </div>

            {/* Right Store Buttons + QR Card */}
            <div className="flex shrink-0 flex-wrap items-center justify-center gap-4 sm:gap-5">
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href="https://play.google.com/store/apps/details?id=com.jusmet.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-2xl bg-[#f5d64a] px-5 py-3 text-[#261e21] shadow-[0_12px_26px_rgba(38,30,33,0.22)] transition hover:-translate-y-0.5 hover:bg-[#ffe15c]"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0">
                    <path
                      fill="#00A1FF"
                      d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92z"
                    />
                    <path
                      fill="#00E676"
                      d="M17.206 8.586L14.5 11.293 4.864 1.657a1.02 1.02 0 0 1 .63.095l11.712 6.834z"
                    />
                    <path
                      fill="#FF3D00"
                      d="M17.206 15.414L5.494 22.248a1.02 1.02 0 0 1-.63.095L14.5 12.707l2.706 2.707z"
                    />
                    <path
                      fill="#FFC107"
                      d="M20.68 10.616a1.6 1.6 0 0 1 0 2.768l-2.753 1.606-2.72-2.99 2.72-2.99 2.753 1.606z"
                    />
                  </svg>
                  <div className="text-left">
                    <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-[#261e21]/75">
                      Available on
                    </p>
                    <p className="font-display text-xs font-extrabold leading-tight">
                      Google Play
                    </p>
                  </div>
                </a>

                <div className="inline-flex items-center gap-3 rounded-2xl border border-white/30 bg-[#261e21]/30 px-5 py-3 text-white backdrop-blur-sm">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-white"
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.05.62-2.71 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.07-.52 2.71-1.3z" />
                  </svg>
                  <div className="text-left">
                    <p className="text-[8px] uppercase tracking-[0.12em] text-white/80">
                      Coming soon
                    </p>
                    <p className="font-display text-xs font-bold leading-tight">App Store</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center rounded-2xl border-2 border-[#f5d64a] bg-white p-2.5 shadow-[0_16px_38px_rgba(38,30,33,0.28)]">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=4&color=261e21&bgcolor=ffffff&data=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.jusmet.app"
                  alt="Scan to open JusMet on Google Play"
                  width={104}
                  height={104}
                  className="h-[104px] w-[104px] rounded-xl object-contain"
                />
                <span className="mt-1.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#261e21]">
                  Scan to Get App
                </span>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 right-[5%] hidden -rotate-[9deg] gap-2.5 xl:flex"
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
          className="mx-auto grid w-[min(1240px,calc(100%-40px))] gap-10 py-14 sm:w-[min(1240px,calc(100%-64px))] sm:py-16 md:grid-cols-[0.75fr_1.25fr] md:gap-14 lg:w-[min(1240px,calc(100%-96px))] lg:gap-20 lg:py-18"
        >
          <div className="md:sticky md:top-28 md:self-start">
            {/* <p className="mb-3.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#655a59]">
              The short version
            </p> */}
            <h2
              id="faq-title"
              className="mb-4 font-display text-[clamp(42px,5.2vw,68px)] font-bold leading-[1.04] tracking-[-0.06em] text-[#261e21]"
            >
              Good to{' '}
              <em className="font-serif font-normal not-italic text-[#f20a55]">know.</em>
            </h2>
            {/* <p className="text-sm text-[#655a59] sm:text-base">Clear answers, no big speech.</p> */}

            {/* Friendly 3D FAQ Avatar (true transparent PNG) */}
            <div className="mt-5 hidden max-w-[265px] md:block">
              <img
                src="/images/faq-avatar-3d.png"
                alt="Smiling JusMet 3D avatar gesturing toward the FAQ answers"
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-contain drop-shadow-[0_18px_28px_rgba(38,30,33,0.08)]"
              />
            </div>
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
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#261e21]/20 text-[#c90949] transition duration-200 ${isOpen ? 'rotate-180 bg-[#f5d64a]' : 'bg-transparent'
                        }`}
                    >
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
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
          className="relative mx-auto mb-12 flex min-h-[280px] w-[min(1240px,calc(100%-28px))] flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#a9e7db] px-6 py-12 text-center sm:min-h-[300px] sm:w-[min(1240px,calc(100%-64px))] sm:py-14 lg:w-[min(1240px,calc(100%-96px))]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[6%] top-3 rotate-[17deg] select-none font-display text-5xl text-[#f20a55] sm:right-[10%] sm:top-5 sm:text-7xl"
          >
            ✳
          </span>
          <p className="mb-3.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#4b5d57]">
            Whenever you're ready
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
