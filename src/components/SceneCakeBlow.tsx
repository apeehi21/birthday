import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles, Wind } from 'lucide-react';
import { STICKER_ASSETS } from '../data/photos';
import {
  DoublePinkHeartsSticker,
  FrangipaniFlowerSticker,
  PartyBuntingFlags,
  SakuraFlowerSticker,
  SheerPinkBowSticker,
} from './Stickers';

interface SceneCakeBlowProps {
  onNext: () => void;
}

const BLOW_DURATION_SEC = 6;

const CONFETTI_PIECES = Array.from({ length: 34 }, (_, i) => {
  const angle = (i / 34) * Math.PI * 2;
  const distance = 120 + (i % 5) * 48;
  const colors = ['#f472b6', '#fb7185', '#facc15', '#c084fc', '#f9a8d4', '#fda4af'];
  return {
    id: i,
    tx: Math.cos(angle) * distance,
    ty: Math.sin(angle) * distance - 50,
    rot: (i * 67) % 360,
    color: colors[i % colors.length],
    delay: (i % 6) * 0.04,
    isHeart: i % 3 === 0,
  };
});

export const SceneCakeBlow: React.FC<SceneCakeBlowProps> = ({ onNext }) => {
  const [phase, setPhase] = useState<'ready' | 'blowing' | 'blown'>('ready');
  const [secondsLeft, setSecondsLeft] = useState(BLOW_DURATION_SEC);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const startBlowing = () => {
    if (phase !== 'ready') return;
    setPhase('blowing');
    setSecondsLeft(BLOW_DURATION_SEC);
    setProgress(0);
    startTimeRef.current = performance.now();

    timerRef.current = window.setInterval(() => {
      if (!startTimeRef.current) return;
      const elapsedSec = (performance.now() - startTimeRef.current) / 1000;
      const remaining = Math.max(0, Math.ceil(BLOW_DURATION_SEC - elapsedSec));
      const pct = Math.min(100, (elapsedSec / BLOW_DURATION_SEC) * 100);

      setSecondsLeft(remaining);
      setProgress(pct);

      if (elapsedSec >= BLOW_DURATION_SEC) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setPhase('blown');
      }
    }, 60);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  return (
    <section className="bg-pink-stripes-horizontal relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-8 sm:px-8">
      {/* Top-Left Party Bunting Flags */}
      <motion.div
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute top-0 left-0 z-10 w-52 sm:w-72"
      >
        <PartyBuntingFlags className="h-auto w-full" />
      </motion.div>

      {/* Top-Right Pink Lily Flower */}
      <motion.img
        src={STICKER_ASSETS.pinkLily}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        initial={{ opacity: 0, scale: 0.7, rotate: 18 }}
        animate={{ opacity: 1, scale: 1, rotate: 12 }}
        transition={{ duration: 0.65 }}
        className="sticker-shadow pointer-events-none absolute -top-6 -right-6 z-10 w-32 select-none sm:w-44 animate-gentle-float"
      />

      {/* Bottom-Left Sheer Pink Satin Bow */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="pointer-events-none absolute bottom-6 left-4 z-10 w-24 sm:left-10 sm:w-32 animate-gentle-wiggle"
      >
        <SheerPinkBowSticker className="h-auto w-full" />
      </motion.div>

      {/* Bottom-Right Double Pink Hearts */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="pointer-events-none absolute right-6 bottom-8 z-10 w-24 sm:right-12 sm:w-28 animate-pulse-heart"
      >
        <DoublePinkHeartsSticker className="h-auto w-full" />
      </motion.div>

      {/* Main Centered Cake Stage */}
      <div className="relative z-20 mx-auto flex w-full max-w-[880px] flex-col items-center text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-2"
        >
          <h1 className="font-display-italic text-3xl tracking-wide text-[#df7b9b] uppercase drop-shadow-[0_2px_0_rgba(255,255,255,0.8)] sm:text-5xl">
            {phase === 'blown'
              ? 'YAYYY!! HAPPY BIRTHDAY BATHINAAA!!'
              : 'MAKE A WISH & BLOW THE CANDLE!!'}
          </h1>
          <p className="font-handwriting mt-1 text-base font-semibold text-[#6b4c57] sm:text-xl">
            {phase === 'ready' && 'Tap the cake or button below to blow the candle for 6 seconds!'}
            {phase === 'blowing' && `Keep blowing... ${secondsLeft}s left!`}
            {phase === 'blown' && 'Wishes made & candle blown! Time for your special birthday letter!'}
          </p>
        </motion.div>

        {/* Center Birthday Cake + Animated Candle, Flame & Celebration Confetti */}
        <div className="relative my-3 flex items-center justify-center sm:my-5">
          {/* Celebration Confetti & Hearts Burst when candle is blown out */}
          <AnimatePresence>
            {phase === 'blown' && (
              <div className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center">
                {CONFETTI_PIECES.map((piece) => (
                  <motion.span
                    key={piece.id}
                    initial={{ opacity: 1, x: 0, y: -20, scale: 0.3, rotate: 0 }}
                    animate={{
                      opacity: [1, 1, 0],
                      x: piece.tx,
                      y: [0, piece.ty, piece.ty + 90],
                      scale: [0.4, 1.15, 0.9],
                      rotate: piece.rot,
                    }}
                    transition={{
                      duration: 2.2,
                      delay: piece.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{ color: piece.color }}
                    className="absolute select-none text-lg font-bold sm:text-2xl"
                  >
                    {piece.isHeart ? '♥' : '✦'}
                  </motion.span>
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Decorative floating flowers around the cake */}
          <div className="pointer-events-none absolute -top-4 -left-10 w-14 sm:-left-16 sm:w-18 animate-gentle-wiggle">
            <SakuraFlowerSticker className="h-auto w-full" />
          </div>
          <div className="pointer-events-none absolute top-6 -right-10 w-12 sm:-right-16 sm:w-16 animate-gentle-float">
            <FrangipaniFlowerSticker className="h-auto w-full" />
          </div>

          {/* Warm ambient glow behind candle when lit */}
          <AnimatePresence>
            {phase !== 'blown' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: phase === 'blowing' ? [0.45, 0.8, 0.35, 0.7] : [0.55, 0.75, 0.55],
                  scale: phase === 'blowing' ? [0.95, 1.12, 0.9, 1.05] : [1, 1.08, 1],
                }}
                exit={{ opacity: 0, scale: 0.3 }}
                transition={{ duration: phase === 'blowing' ? 0.45 : 1.8, repeat: Infinity }}
                className="pointer-events-none absolute -top-12 z-10 h-32 w-32 rounded-full bg-amber-300/45 blur-2xl sm:h-40 sm:w-40"
              />
            )}
          </AnimatePresence>

          {/* Cake Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            onClick={phase === 'ready' ? startBlowing : undefined}
            className={`relative flex flex-col items-center ${
              phase === 'ready' ? 'cursor-pointer' : ''
            }`}
          >
            {/* Birthday Candle positioned atop the center of the heart cake */}
            <div className="relative z-30 -mb-16 flex flex-col items-center sm:-mb-20">
              {/* Flame OR Smoke puffs */}
              <div className="relative flex h-14 w-14 items-end justify-center">
                <AnimatePresence mode="wait">
                  {phase !== 'blown' ? (
                    <motion.div
                      key="flame"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={
                        phase === 'blowing'
                          ? {
                              rotate: [-18, 22, -26, 19, -22],
                              scaleX: [0.85, 1.15, 0.75, 1.1, 0.8],
                              scaleY: [0.9, 0.7, 1.05, 0.65, 0.85],
                              x: [0, 4, -5, 6, -3],
                            }
                          : {
                              rotate: [-3, 3, -2, 4, -3],
                              scaleY: [1, 1.08, 0.96, 1.05, 1],
                            }
                      }
                      exit={{ opacity: 0, scale: 0, y: -12 }}
                      transition={{
                        duration: phase === 'blowing' ? 0.32 : 1.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="origin-bottom"
                    >
                      <svg
                        viewBox="0 0 48 64"
                        className="h-12 w-10 drop-shadow-[0_0_12px_rgba(255,185,40,0.95)] sm:h-14 sm:w-11"
                      >
                        <defs>
                          <radialGradient id="flameOuter" cx="50%" cy="65%" r="55%">
                            <stop offset="0%" stopColor="#fff7cc" />
                            <stop offset="45%" stopColor="#ffb72b" />
                            <stop offset="85%" stopColor="#ff5e1a" />
                            <stop offset="100%" stopColor="#ff3b00" stopOpacity="0" />
                          </radialGradient>
                        </defs>
                        <path
                          d="M24 4 C24 4 42 26 40 44 C38 56 31 61 24 61 C17 61 10 56 8 44 C6 26 24 4 24 4 Z"
                          fill="url(#flameOuter)"
                        />
                        <path
                          d="M24 22 C24 22 33 35 32 47 C31 54 28 58 24 58 C20 58 17 54 16 47 C15 35 24 22 24 22 Z"
                          fill="#fff6b8"
                        />
                        <ellipse cx="24" cy="53" rx="3.5" ry="4.5" fill="#fff" />
                      </svg>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="smoke"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="relative flex h-14 w-14 items-center justify-center"
                    >
                      {[0, 1, 2, 3].map((i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0.75, y: 12, x: 0, scale: 0.5 }}
                          animate={{
                            opacity: [0.75, 0.45, 0],
                            y: [-4, -26 - i * 10, -48 - i * 12],
                            x: [0, (i % 2 === 0 ? 1 : -1) * (8 + i * 4)],
                            scale: [0.6, 1.25, 1.75],
                          }}
                          transition={{
                            duration: 2.1,
                            delay: i * 0.18,
                            ease: 'easeOut',
                          }}
                          className="absolute h-4 w-4 rounded-full bg-[#b9a7af]/65 blur-[2px]"
                        />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Wick */}
              <div
                className={`h-2.5 w-1 rounded-t-full transition-colors ${
                  phase === 'blown' ? 'bg-[#382e31]' : 'bg-[#5c3c24]'
                }`}
              />

              {/* Striped Coquette Pink & Cream Birthday Candle Body */}
              <div className="relative h-16 w-5 overflow-hidden rounded-t-md rounded-b-lg border-2 border-[#c86a89] bg-[#fff8fa] shadow-[0_6px_12px_rgba(120,64,84,0.25)] sm:h-20 sm:w-6">
                <div
                  className="h-full w-full"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(135deg, #f49cbb 0px, #f49cbb 7px, #fff8fa 7px, #fff8fa 14px)',
                  }}
                />
                <div className="absolute right-0 bottom-0 left-0 h-2.5 rounded-full bg-[#fce4ec]" />
              </div>
            </div>

            {/* Vintage Piped Heart Birthday Cake Sticker */}
            <img
              src={STICKER_ASSETS.vintageHeartCake}
              alt="Vintage heart-shaped birthday cake with a candle in the center"
              referrerPolicy="no-referrer"
              className="sticker-shadow w-60 select-none sm:w-76 lg:w-84"
            />

            {/* Wind gusts animated across the candle while blowing */}
            <AnimatePresence>
              {phase === 'blowing' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute -top-2 left-1/2 z-40 -translate-x-1/2"
                >
                  {[0, 1, 2].map((idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -65, y: idx * 8 - 8 }}
                      animate={{ opacity: [0, 0.85, 0], x: [-65, 0, 65] }}
                      transition={{
                        duration: 0.85,
                        delay: idx * 0.25,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="text-[#d96b90]"
                    >
                      <Wind className="h-6 w-6 sm:h-7 sm:w-7" />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Interactive Controls / 6-Second Progress Bar / Celebration Next>> */}
        <div className="mt-2 flex min-h-[78px] w-full flex-col items-center justify-center">
          {phase === 'ready' && (
            <motion.button
              type="button"
              onClick={startBlowing}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="blush-3d-btn font-display-italic inline-flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-3.5 text-xl tracking-wider text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c96286] sm:px-10 sm:py-4 sm:text-2xl whitespace-nowrap shrink-0"
            >
              <Wind className="h-6 w-6" />
              <span>BLOW CANDLE (6s)</span>
            </motion.button>
          )}

          {phase === 'blowing' && (
            <div className="flex w-full max-w-xs flex-col items-center gap-2 sm:max-w-sm">
              <div className="h-4 w-full overflow-hidden rounded-full border-2 border-[#b57a93] bg-white/85 p-0.5 shadow-inner">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#f39ab7] via-[#e46c95] to-[#d14d7b]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="font-bubble text-base font-bold text-[#9c4c6a] sm:text-lg">
                Blowing candle... {secondsLeft}s
              </span>
            </div>
          )}

          {phase === 'blown' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="flex flex-col items-center gap-3 sm:flex-row sm:gap-6"
            >
              <div className="font-bubble inline-flex items-center gap-2 rounded-full bg-white/90 px-5 py-2 text-base font-bold text-[#c44c77] shadow-sm">
                <Sparkles className="h-5 w-5" />
                <span>Happy Birthday Bathinaaa! Wish locked in!</span>
              </div>

              <button
                type="button"
                onClick={onNext}
                className="blush-3d-btn font-display-italic cursor-pointer rounded-full px-8 py-3 text-xl tracking-wider text-white underline decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c96286] sm:text-2xl whitespace-nowrap shrink-0"
              >
                Next&gt;&gt;
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
