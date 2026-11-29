import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Lock, Sparkles } from 'lucide-react';
import { STICKER_ASSETS } from '../data/photos';
import {
  DoublePinkHeartsSticker,
  PastelStarCluster,
  SheerPinkBowSticker,
} from './Stickers';

interface Scene0CountdownLockProps {
  onComplete: () => void;
}

const TOTAL_SECONDS = 10;

export const Scene0CountdownLock: React.FC<Scene0CountdownLockProps> = ({ onComplete }) => {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);

  useEffect(() => {
    const start = performance.now();
    const interval = window.setInterval(() => {
      const elapsed = (performance.now() - start) / 1000;
      const remaining = Math.max(0, Math.ceil(TOTAL_SECONDS - elapsed));
      setSecondsLeft(remaining);

      if (elapsed >= TOTAL_SECONDS) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          onComplete();
        }, 350);
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [onComplete]);

  const progressPct = ((TOTAL_SECONDS - secondsLeft) / TOTAL_SECONDS) * 100;
  const circleRadius = 72;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference - (progressPct / 100) * circumference;

  return (
    <section className="bg-pink-stripes-vertical relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-10 sm:px-8">
      {/* Top-Left Pink Lily Flower */}
      <motion.img
        src={STICKER_ASSETS.pinkLily}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        initial={{ opacity: 0, scale: 0.7, rotate: -16 }}
        animate={{ opacity: 1, scale: 1, rotate: -8 }}
        transition={{ duration: 0.6 }}
        className="sticker-shadow pointer-events-none absolute -top-6 -left-6 z-10 w-32 select-none sm:w-44 animate-gentle-float"
      />

      {/* Top-Right Pastel Star Cluster */}
      <div className="pointer-events-none absolute top-6 right-8 z-10 w-24 sm:w-32 animate-sparkle">
        <PastelStarCluster className="h-auto w-full" />
      </div>

      {/* Bottom-Left Sheer Pink Satin Bow */}
      <div className="pointer-events-none absolute bottom-8 left-6 z-10 w-24 sm:left-12 sm:w-32 animate-gentle-wiggle">
        <SheerPinkBowSticker className="h-auto w-full" />
      </div>

      {/* Bottom-Right Double Pink Hearts */}
      <div className="pointer-events-none absolute right-8 bottom-8 z-10 w-24 sm:right-14 sm:w-28 animate-pulse-heart">
        <DoublePinkHeartsSticker className="h-auto w-full" />
      </div>

      {/* Center Lock & 10-Second Countdown Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto flex w-full max-w-[490px] flex-col items-center rounded-[32px] border-[3px] border-[#d99cb4] bg-white/90 px-6 py-9 text-center shadow-[0_20px_50px_rgba(148,84,112,0.22)] backdrop-blur-xs sm:px-10 sm:py-11"
      >
        {/* Top Lock Badge */}
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e5b5c8] bg-[#fdf1f6] px-4 py-1.5 text-xs font-bold tracking-wider text-[#b95279] uppercase">
          <Lock className="h-3.5 w-3.5" />
          <span>Surprise Locked For Bathinaaa</span>
        </div>

        <h1 className="font-display-italic text-2xl leading-tight tracking-wide text-[#e0799b] uppercase sm:text-4xl">
          Hold On Cutie!!
        </h1>

        <p className="font-handwriting mt-1.5 text-base font-semibold text-[#6b4e58] sm:text-lg">
          Tumhara special birthday surprise unlock ho raha hai...
        </p>

        {/* Circular 10-Second Countdown Ring */}
        <div className="relative my-6 flex h-44 w-44 items-center justify-center">
          <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 170 170">
            <circle
              cx="85"
              cy="85"
              r={circleRadius}
              stroke="#f6dde7"
              strokeWidth="11"
              fill="#fff9fb"
            />
            <circle
              cx="85"
              cy="85"
              r={circleRadius}
              stroke="#df6c93"
              strokeWidth="11"
              strokeLinecap="round"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-300 ease-out"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              key={secondsLeft}
              initial={{ scale: 1.28, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="font-display-italic text-5xl text-[#d65783] tabular-nums sm:text-6xl"
            >
              {secondsLeft}
            </motion.span>
            <span className="font-bubble mt-0.5 text-xs font-bold tracking-widest text-[#9d687b] uppercase">
              Seconds
            </span>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="font-bubble inline-flex items-center gap-2 rounded-full bg-[#fbe6ef] px-5 py-2 text-sm font-bold text-[#b84c74]">
          <Sparkles className="h-4 w-4 animate-spin" />
          <span>
            {secondsLeft > 0
              ? `Opening automatically in ${secondsLeft}s...`
              : 'Unlocked! Opening surprise...'}
          </span>
        </div>
      </motion.div>
    </section>
  );
};
