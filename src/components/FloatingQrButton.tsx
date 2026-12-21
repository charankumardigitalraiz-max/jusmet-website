import React, { useEffect, useState } from 'react';
import { QrCode, Smartphone, X } from 'lucide-react';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.jusmet.app';
const QR_IMAGE_URL = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=6&color=261e21&bgcolor=ffffff&data=${encodeURIComponent(
  PLAY_STORE_URL
)}`;

export const FloatingQrButton: React.FC = () => {
  const [open, setOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center">
      {/* Default-Open Compact QR Card (No Backdrop) */}
      {open && (
        <div
          role="dialog"
          aria-label="Scan QR to download JusMet Android app"
          className="pointer-events-auto relative w-[236px] animate-pop-in rounded-[26px] border border-[#00a6a6]/30 bg-white/95 p-4 text-center shadow-[0_22px_55px_-12px_rgba(38,30,33,0.32)] backdrop-blur-xl"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close QR popup"
            className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full bg-[#f7f3e9] text-[#261e21] transition hover:bg-[#f7084d] hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f6f5] px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#006f73]">
            <Smartphone className="h-3 w-3 text-[#f7084d]" />
            Get JusMet App
          </div>

          <div className="mx-auto mt-3 w-[132px] overflow-hidden rounded-2xl border border-[#00a6a6]/25 bg-white p-1.5 shadow-inner">
            <img
              src={QR_IMAGE_URL}
              alt="Scan to open JusMet on Google Play"
              width={120}
              height={120}
              className="mx-auto h-[120px] w-[120px] rounded-xl object-contain"
            />
          </div>

          <p className="mt-2.5 font-display text-xs font-extrabold text-[#261e21]">
            Scan to download
          </p>
          <p className="mt-0.5 text-[10px] font-medium text-[#655a59]">
            Android app · Audio &amp; HD video · 18+
          </p>
        </div>
      )}

      {/* Center-Bottom Floating Apple Siri-Style Animated Round Orb */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open app download QR code"
          title="Scan QR for JusMet App"
          className="pointer-events-auto group relative grid h-16 w-16 animate-siri-pulse place-items-center overflow-hidden rounded-full bg-[#101820] p-[3px] transition duration-300 hover:scale-110 active:scale-95"
        >
          {/* Rotating multi-color Siri-style energy layers */}
          <span
            aria-hidden="true"
            className="absolute inset-[-35%] animate-siri-spin rounded-full bg-[conic-gradient(from_0deg,#00f2ea,#00a6a6,#7b33ff,#f7084d,#f5d64a,#00f2ea)] opacity-95 blur-[3px]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-[-25%] animate-siri-spin-rev rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(0,242,234,0.9),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(247,8,77,0.9),transparent_55%),radial-gradient(circle_at_70%_25%,rgba(245,214,74,0.85),transparent_50%)] mix-blend-screen blur-[4px]"
          />
          {/* Inner glossy glass core */}
          <span className="relative z-10 grid h-full w-full place-items-center rounded-full border border-white/45 bg-[radial-gradient(circle_at_32%_28%,rgba(255,255,255,0.45),rgba(18,22,30,0.45)_62%,rgba(12,14,20,0.72)_100%)] text-white shadow-[inset_0_2px_10px_rgba(255,255,255,0.45)] backdrop-blur-sm">
            <QrCode className="h-6 w-6 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] transition group-hover:scale-110" />
          </span>
        </button>
      )}
    </div>
  );
};
