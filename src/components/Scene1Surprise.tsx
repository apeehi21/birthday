import React from 'react';
import { motion } from 'motion/react';
import { JANVI_PHOTOS, STICKER_ASSETS } from '../data/photos';
import {
  FavoritePersonSticker,
  FluffyPinkHeartSticker,
  MiniHeartEnvelopeSticker,
  RetroCameraFrame,
  SheerPinkBowSticker,
} from './Stickers';

interface Scene1SurpriseProps {
  onYes: () => void;
  onNo: () => void;
}

export const Scene1Surprise: React.FC<Scene1SurpriseProps> = ({ onYes, onNo }) => {
  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#F7E8EE] px-4 py-10 sm:px-8">
      {/* Top-left Pink Lily Flower */}
      <motion.img
        src={STICKER_ASSETS.pinkLily}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        initial={{ opacity: 0, scale: 0.7, rotate: -18 }}
        animate={{ opacity: 1, scale: 1, rotate: -10 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute -top-6 -left-6 z-10 w-32 select-none sm:-top-8 sm:-left-6 sm:w-48 lg:w-56 animate-gentle-float"
      />

      {/* Mid-left Sheer Pink Satin Bow */}
      <motion.div
        initial={{ opacity: 0, x: -30, rotate: -14 }}
        animate={{ opacity: 1, x: 0, rotate: -6 }}
        transition={{ duration: 0.6, delay: 0.16 }}
        className="pointer-events-none absolute top-[32%] -left-2 z-10 w-20 sm:top-[33%] sm:left-3 sm:w-28 lg:w-32 animate-gentle-wiggle"
      >
        <SheerPinkBowSticker className="h-auto w-full" />
      </motion.div>

      {/* Bottom-right Pink Lily Flower peeking in */}
      <motion.img
        src={STICKER_ASSETS.pinkLily}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        initial={{ opacity: 0, scale: 0.75, rotate: 24 }}
        animate={{ opacity: 1, scale: 1, rotate: 16 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="pointer-events-none absolute -right-10 -bottom-10 z-10 w-36 select-none sm:-right-8 sm:-bottom-10 sm:w-48 lg:w-56"
      />

      {/* Main Content Stage matching 16:9 laptop frame proportions */}
      <div className="relative z-20 mx-auto w-full max-w-[1160px]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:gap-6">
          {/* LEFT STAGE: Favorite Person badge + Red Kiss + Retro Digital Camera + Bouquet + Bottom Envelope & Quote */}
          <div className="relative mx-auto flex w-full max-w-[640px] flex-col items-center pt-14 sm:pt-20 lg:mx-0">
            {/* "Favorite Person" + Curved Arrow above camera */}
            <motion.div
              initial={{ opacity: 0, y: -22, rotate: -6 }}
              animate={{ opacity: 1, y: 0, rotate: -3 }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-0 left-[22%] z-30 sm:left-[24%]"
            >
              <FavoritePersonSticker />
            </motion.div>

            {/* Glossy Red Lipstick Kiss Print above right side of camera */}
            <motion.img
              src={STICKER_ASSETS.redKiss}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: -8 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="sticker-shadow pointer-events-none absolute -top-2 right-[6%] z-30 w-24 select-none sm:top-0 sm:right-[4%] sm:w-32 lg:w-36 animate-gentle-wiggle"
            />

            {/* Retro Digital Camera sliding in from the left at exact -6deg tilt */}
            <motion.div
              initial={{ opacity: 0, x: -110, rotate: -12 }}
              animate={{ opacity: 1, x: 0, rotate: -6 }}
              transition={{ duration: 0.72, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-20 w-[92%] max-w-[540px]"
            >
              <RetroCameraFrame photo={JANVI_PHOTOS.sweaterSmile} />

              {/* Mini wrapped bouquet overlapping right-bottom edge of camera */}
              <motion.img
                src={STICKER_ASSETS.pinkRosesBouquet}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 0.7, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.45 }}
                className="sticker-shadow pointer-events-none absolute -right-5 -bottom-9 z-30 w-24 rotate-[12deg] select-none sm:-right-8 sm:-bottom-12 sm:w-32 lg:w-36"
              />
            </motion.div>

            {/* Bottom-left mini envelope + typewriter quote */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5 }}
              className="mt-7 flex w-full items-center gap-4 pl-2 sm:mt-10 sm:gap-6 sm:pl-4"
            >
              <div className="-rotate-[16deg] animate-gentle-float">
                <MiniHeartEnvelopeSticker className="w-20 sm:w-28" />
              </div>
              <p className="font-typewriter text-xs leading-relaxed text-[#6b5d62] sm:text-sm">
                &ldquo;You are my sun,
                <br />
                my moon,
                <br />
                and all of my
                <br />
                stars.&rdquo;
              </p>
            </motion.div>
          </div>

          {/* RIGHT STAGE: "DO YOU WANT A SURPRISE??" + Fluffy Heart + YES!! & NO!! buttons */}
          <div className="relative flex flex-col items-center lg:items-start lg:pl-4">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full text-center lg:text-left"
            >
              <h1 className="font-display-italic text-[42px] leading-[1.1] tracking-wide text-[#e592a9] uppercase drop-shadow-[0_2px_0_rgba(255,255,255,0.65)] sm:text-[56px] lg:text-[62px]">
                <span className="block">DO YOU</span>
                <span className="block">WANT A</span>
                <span className="block">SURPRISE??</span>
              </h1>

              {/* Fluffy pastel pink heart below right of heading */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.48 }}
                className="pointer-events-none mx-auto mt-1 w-24 sm:w-28 lg:absolute lg:-bottom-20 lg:right-6 lg:mx-0 animate-pulse-heart"
              >
                <FluffyPinkHeartSticker className="h-auto w-full rotate-[8deg]" />
              </motion.div>
            </motion.div>

            {/* Tactile 3D YES!! and NO!! Pill Buttons positioned just like reference */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center justify-center gap-5 sm:gap-7 lg:mt-24 lg:-ml-36 lg:flex-nowrap"
            >
              <button
                type="button"
                onClick={onYes}
                className="blush-3d-btn font-display-italic min-w-[180px] cursor-pointer rounded-full px-10 py-3.5 text-2xl tracking-wider text-white underline decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c96286] sm:min-w-[235px] sm:py-4 sm:text-3xl whitespace-nowrap shrink-0"
              >
                YES !!
              </button>

              <button
                type="button"
                onClick={onNo}
                className="blush-3d-btn font-display-italic min-w-[180px] cursor-pointer rounded-full px-10 py-3.5 text-2xl tracking-wider text-white underline decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c96286] sm:min-w-[235px] sm:py-4 sm:text-3xl whitespace-nowrap shrink-0"
              >
                NO!!
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
