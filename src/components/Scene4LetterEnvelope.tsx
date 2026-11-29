import React, { useState } from 'react';
import { motion } from 'motion/react';
import { STICKER_ASSETS } from '../data/photos';
import {
  FrangipaniFlowerSticker,
  PartyBuntingFlags,
  PuffyPinkHeartSticker,
  SakuraFlowerSticker,
} from './Stickers';

interface Scene4LetterEnvelopeProps {
  onOpenLetter: () => void;
}

export const Scene4LetterEnvelope: React.FC<Scene4LetterEnvelopeProps> = ({ onOpenLetter }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleClickEnvelope = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onOpenLetter();
    }, 520);
  };

  return (
    <section className="bg-pink-stripes-vertical relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-10 sm:px-8">
      {/* Top-Left Pastel Birthday Bunting Flags */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute top-0 left-0 z-10 w-56 sm:w-72 lg:w-80"
      >
        <PartyBuntingFlags className="h-auto w-full" />
      </motion.div>

      {/* Main Centered Composition */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1080px] flex-col items-center justify-center gap-8 pt-10 lg:flex-row lg:gap-6 lg:pt-4">
        {/* Left: Adorable Birthday Party Orange Tabby Kitten holding Cake & Bouquet */}
        <motion.div
          initial={{ opacity: 0, x: -50, scale: 0.85 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-center justify-center"
        >
          <img
            src={STICKER_ASSETS.partyCat}
            alt="Cute birthday kitten wearing a pink party hat holding cake and roses"
            referrerPolicy="no-referrer"
            className="sticker-shadow w-60 select-none sm:w-72 lg:w-[315px] animate-gentle-float"
          />
        </motion.div>

        {/* Right: Interactive Open Envelope + "LETTER FOR YOU" Floral Card + "click" curved arrow */}
        <div className="relative flex flex-col items-center">
          <motion.button
            type="button"
            onClick={handleClickEnvelope}
            initial={{ opacity: 0, scale: 0.86, y: 20 }}
            animate={{
              opacity: 1,
              scale: isOpening ? 1.07 : 1,
              y: isOpening ? -10 : 0,
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Open your birthday letter"
            className="group relative flex cursor-pointer items-center focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#d46f92]"
          >
            {/* Open Cream Envelope on Left */}
            <div className="relative z-20 w-[230px] sm:w-[295px] lg:w-[325px]">
              <svg viewBox="0 0 340 270" className="h-auto w-full drop-shadow-[0_14px_24px_rgba(130,86,104,0.18)]" fill="none">
                {/* Back inner blush triangle flap */}
                <motion.path
                  d="M14 114 L170 16 L326 114 Z"
                  fill="#f7e3e4"
                  stroke="#ebe2dc"
                  strokeWidth="2"
                  animate={isOpening ? { y: -12 } : { y: 0 }}
                  transition={{ duration: 0.35 }}
                />
                {/* Envelope main body */}
                <rect x="14" y="114" width="312" height="142" rx="10" fill="#f3f3ec" />
                {/* Soft inner blush pocket shading */}
                <path d="M18 114 L170 182 L322 114 L170 28 Z" fill="#f7e5e6" opacity="0.72" />
                {/* Left & right side flaps */}
                <path d="M14 114 L170 198 L14 252 Z" fill="#f8f8f2" stroke="#e4e4dc" strokeWidth="1.5" />
                <path d="M326 114 L170 198 L326 252 Z" fill="#f6f6ef" stroke="#e4e4dc" strokeWidth="1.5" />
                {/* Bottom fold */}
                <path d="M14 256 L170 172 L326 256 Z" fill="#f1f1e9" stroke="#e2e2d8" strokeWidth="1.5" />
                {/* Coral-pink heart seal */}
                <g className="origin-center transition-transform duration-200 group-hover:scale-110">
                  <path
                    d="M170 194 C170 194 146 177 146 162 C146 153 153 148 160 148 C164.5 148 168 150.8 170 154 C172 150.8 175.5 148 180 148 C187 148 194 153 194 162 C194 177 170 194 170 194 Z"
                    fill="#de8584"
                    stroke="#b75e5f"
                    strokeWidth="2"
                  />
                </g>
              </svg>
            </div>

            {/* Cream "LETTER FOR YOU" Card Peeking Out to the Right + Floral Border */}
            <motion.div
              animate={isOpening ? { x: 26, rotate: 3 } : { x: 0, rotate: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 -ml-10 flex h-[175px] w-[175px] flex-col items-center justify-center rounded-sm bg-[#e6e5d5] px-4 shadow-[0_10px_22px_rgba(126,85,102,0.16)] sm:-ml-12 sm:h-[220px] sm:w-[235px] lg:h-[245px] lg:w-[255px]"
            >
              <span className="font-bubble text-center text-2xl leading-tight font-bold tracking-wide text-[#2c2524] sm:text-3xl lg:text-[34px]">
                LETTER
                <br />
                FOR YOU
              </span>

              {/* Decorative Floral Border around the Letter Card matching frame_029.png */}
              <div className="pointer-events-none absolute -top-7 -left-5 w-14 sm:w-18">
                <SakuraFlowerSticker className="h-auto w-full -rotate-12" />
              </div>
              <div className="pointer-events-none absolute -top-7 left-[38%] w-12 sm:w-16">
                <FrangipaniFlowerSticker className="h-auto w-full rotate-6" />
              </div>
              <div className="pointer-events-none absolute -top-6 -right-6 w-14 sm:w-18">
                <SakuraFlowerSticker className="h-auto w-full rotate-12" />
              </div>
              <div className="pointer-events-none absolute top-[44%] -right-7 w-12 sm:w-16">
                <FrangipaniFlowerSticker className="h-auto w-full -rotate-12" />
              </div>
              <div className="pointer-events-none absolute -bottom-6 left-2 w-12 sm:w-16">
                <FrangipaniFlowerSticker className="h-auto w-full rotate-12" />
              </div>
              <div className="pointer-events-none absolute -bottom-8 left-[40%] w-14 sm:w-18">
                <SakuraFlowerSticker className="h-auto w-full -rotate-6" />
              </div>
              <div className="pointer-events-none absolute -right-4 -bottom-5 w-11 sm:w-14">
                <PuffyPinkHeartSticker className="h-auto w-full rotate-6" />
              </div>
            </motion.div>
          </motion.button>

          {/* Handwritten "click" + curved arrow pointing up to the envelope */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="mt-2 flex items-end gap-1.5 self-start pl-6 sm:pl-10"
          >
            <span className="font-handwriting text-2xl font-semibold text-[#5a4e53] sm:text-3xl">
              click
            </span>
            <svg
              viewBox="0 0 110 72"
              className="mb-1 h-14 w-24 text-[#5a4e53] sm:h-16 sm:w-28"
              fill="none"
            >
              <path
                d="M6 54 C 46 64, 88 46, 90 10"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M80 20 L 90 8 L 99 21"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
