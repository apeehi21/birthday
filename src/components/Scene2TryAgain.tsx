import React from 'react';
import { motion } from 'motion/react';
import { STICKER_ASSETS } from '../data/photos';
import { GlossyChromeHeartSticker, PastelStarCluster } from './Stickers';

interface Scene2TryAgainProps {
  onBack: () => void;
}

const STAR_POSITIONS = [
  'top-5 left-[8%] w-20 sm:w-28',
  'top-6 left-[34%] w-20 sm:w-26',
  'top-5 right-[10%] w-20 sm:w-28',
  'top-[42%] left-[37%] w-16 sm:w-22',
  'bottom-4 left-[4%] w-18 sm:w-24',
  'bottom-3 left-[31%] w-20 sm:w-26',
  'bottom-4 right-[8%] w-20 sm:w-26',
];

export const Scene2TryAgain: React.FC<Scene2TryAgainProps> = ({ onBack }) => {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#F7E8EE] px-4 py-12 sm:px-8">
      {/* Scattered pastel star cluster stickers matching frame_007.png */}
      {STAR_POSITIONS.map((pos, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 0.9, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08 * idx }}
          className={`pointer-events-none absolute ${pos} animate-sparkle`}
          style={{ animationDelay: `${idx * 0.4}s` }}
        >
          <PastelStarCluster className="h-auto w-full" />
        </motion.div>
      ))}

      {/* Center Stage: Left Angry Cat Sticker + Right NOOOO!!! TRY AGAIN + Hearts + <<BACKK */}
      <div className="relative z-20 mx-auto grid w-full max-w-[1060px] grid-cols-1 items-center gap-8 md:grid-cols-[0.92fr_1.08fr] md:gap-10">
        {/* Left: Grumpy Tabby Cat Die-Cut Sticker with red flower & pink bow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.65, rotate: -14 }}
          animate={{ opacity: 1, scale: 1, rotate: -6 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex items-center justify-center"
        >
          <img
            src={STICKER_ASSETS.angryCat}
            alt="Grumpy cat wearing a red flower and pink bow"
            referrerPolicy="no-referrer"
            className="sticker-shadow w-64 select-none sm:w-80 lg:w-[370px] animate-angry-shake"
          />
        </motion.div>

        {/* Right: NOOOO!!! TRY AGAIN + Glossy 3D Hearts flanking <<BACKK button */}
        <div className="flex flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: -24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="font-display-italic text-[44px] leading-[1.14] tracking-wide text-[#e690a8] uppercase drop-shadow-[0_2px_0_rgba(255,255,255,0.6)] sm:text-[58px] lg:text-[66px]"
          >
            <span className="block">NOOOO!!!</span>
            <span className="block">TRY AGAIN</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="mt-8 flex items-center justify-center gap-3 sm:mt-10 sm:gap-5"
          >
            <div className="w-16 -rotate-6 sm:w-24 animate-pulse-heart">
              <GlossyChromeHeartSticker className="h-auto w-full" />
            </div>

            <button
              type="button"
              onClick={onBack}
              className="blush-3d-btn font-display-italic cursor-pointer rounded-full px-7 py-3 text-xl tracking-wider text-white underline decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c96286] sm:px-11 sm:py-4 sm:text-3xl whitespace-nowrap shrink-0"
            >
              &lt;&lt;BACKK
            </button>

            <div
              className="w-16 rotate-6 sm:w-24 animate-pulse-heart"
              style={{ animationDelay: '0.4s' }}
            >
              <GlossyChromeHeartSticker className="h-auto w-full" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
