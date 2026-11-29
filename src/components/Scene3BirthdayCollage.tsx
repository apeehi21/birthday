import React from 'react';
import { motion } from 'motion/react';
import { JANVI_PHOTOS, STICKER_ASSETS } from '../data/photos';
import { PolaroidFrame } from './PolaroidFrame';
import {
  AllMineHeartNote,
  DiscoHeartSticker,
  HotPinkDoubleStar,
  MemoriesCloudNote,
  PinkFrontCameraSticker,
  RansomHappyBirthday,
  ScallopedDreamNote,
  SparklyStrawberrySticker,
} from './Stickers';

interface Scene3BirthdayCollageProps {
  onNext: () => void;
}

export const Scene3BirthdayCollage: React.FC<Scene3BirthdayCollageProps> = ({ onNext }) => {
  return (
    <section className="bg-pink-stripes-horizontal relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-8 sm:px-8">
      {/* Top-Left Organic Torn Hot-Pink Scrapbook Paper Corner */}
      <motion.svg
        initial={{ opacity: 0, x: -40, y: -30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        viewBox="0 0 380 340"
        className="pointer-events-none absolute top-0 left-0 z-0 h-56 w-64 sm:h-72 sm:w-80 lg:h-[360px] lg:w-[410px]"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 0 H370 C355 58, 300 94, 244 134 C190 172, 178 242, 118 286 C70 322, 30 330, 0 336 Z"
          fill="#f295b5"
        />
      </motion.svg>

      {/* Bottom-Right Organic Torn Hot-Pink Scrapbook Paper Corner */}
      <motion.svg
        initial={{ opacity: 0, x: 40, y: 30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        viewBox="0 0 420 340"
        className="pointer-events-none absolute right-0 bottom-0 z-0 h-56 w-72 sm:h-72 sm:w-96 lg:h-[350px] lg:w-[460px]"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M420 340 H28 C58 272, 112 222, 186 196 C252 172, 314 106, 376 34 C394 14, 408 4, 420 0 Z"
          fill="#f295b5"
        />
      </motion.svg>

      {/* Main Scrapbook Stage */}
      <div className="relative z-10 mx-auto w-full max-w-[1160px] py-2">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* LEFT COLUMN: Star + Strawberry + Pink Front Camera + "All mine? All yours." + Quote + Next>> */}
          <div className="relative flex flex-col items-center gap-6 lg:col-span-4 lg:items-start">
            {/* Top cluster over pink torn paper */}
            <div className="relative h-56 w-full max-w-[360px] sm:h-64">
              {/* Double-outline hot-pink star */}
              <motion.div
                initial={{ opacity: 0, scale: 0.4, rotate: -35 }}
                animate={{ opacity: 1, scale: 1, rotate: -14 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="absolute top-12 left-1 w-20 sm:w-24 animate-gentle-wiggle"
              >
                <HotPinkDoubleStar className="h-auto w-full" />
              </motion.div>

              {/* Sparkly Red Strawberry */}
              <motion.div
                initial={{ opacity: 0, y: -24, scale: 0.7 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute top-0 left-[24%] z-20 w-20 rotate-[8deg] sm:w-24 animate-gentle-float"
              >
                <SparklyStrawberrySticker className="h-auto w-full" />
              </motion.div>

              {/* "All mine?" / "All yours." Heart Note */}
              <motion.div
                initial={{ opacity: 0, scale: 0.75, rotate: 8 }}
                animate={{ opacity: 1, scale: 1, rotate: 4 }}
                transition={{ duration: 0.55, delay: 0.26 }}
                className="absolute top-8 right-0 z-20 sm:right-2"
              >
                <AllMineHeartNote />
              </motion.div>

              {/* Pastel Pink Front-View Digital Camera */}
              <motion.div
                initial={{ opacity: 0, x: -30, rotate: -20 }}
                animate={{ opacity: 1, x: 0, rotate: -12 }}
                transition={{ duration: 0.55, delay: 0.3 }}
                className="absolute bottom-0 left-3 z-20 w-40 sm:w-48"
              >
                <PinkFrontCameraSticker className="h-auto w-full" />
              </motion.div>
            </div>

            {/* Bottom-left Quote + Next>> button */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48 }}
              className="mt-2 flex flex-col items-center text-center lg:mt-14 lg:items-start lg:pl-4 lg:text-left"
            >
              <p className="font-typewriter text-sm leading-relaxed text-[#5d4e54] sm:text-base">
                &ldquo;You are my sun,
                <br />
                my moon,
                <br />
                and all of my
                <br />
                stars.&rdquo;
              </p>

              <button
                type="button"
                onClick={onNext}
                className="font-handwriting group mt-5 inline-flex cursor-pointer items-center gap-1 rounded-md px-3 py-1.5 text-2xl font-bold text-[#4a3940] underline decoration-[#d67a99] decoration-2 underline-offset-4 transition-transform duration-150 hover:translate-x-1.5 hover:text-[#c44c77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c44c77] sm:text-3xl whitespace-nowrap shrink-0"
              >
                <span>Next&gt;&gt;</span>
              </button>
            </motion.div>
          </div>

          {/* CENTER + RIGHT COLUMNS: 2 Tilted Polaroids + Bouquet + Dream Note + Disco Heart + Cloud Note + HAPPY BIRTHDAY */}
          <div className="relative flex flex-col items-center gap-8 lg:col-span-8">
            {/* Upper Row: Top-center Polaroid + Dream Note + Disco Heart */}
            <div className="relative flex w-full flex-wrap items-start justify-center gap-5 lg:justify-between lg:pl-14">
              {/* Top-center Polaroid (tilted +7deg) -> Janvi photo4 */}
              <div className="w-[215px] sm:w-[245px]">
                <PolaroidFrame photo={JANVI_PHOTOS.whitePout} rotate={7} delay={0.18} />
              </div>

              {/* Right-side decorative notes & disco heart */}
              <div className="relative flex flex-col items-center gap-4 sm:items-end lg:flex-1 lg:pr-2">
                <div className="flex items-start justify-center gap-4 sm:gap-6">
                  {/* Scalloped Kraft Dream Note */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.75, rotate: -8 }}
                    animate={{ opacity: 1, scale: 1, rotate: -3 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="w-32 sm:w-36"
                  >
                    <ScallopedDreamNote />
                  </motion.div>

                  {/* Disco Ball Red-Pink Heart */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.6, rotate: 18 }}
                    animate={{ opacity: 1, scale: 1, rotate: 10 }}
                    transition={{ duration: 0.55, delay: 0.36 }}
                    className="w-24 sm:w-28 animate-pulse-heart"
                  >
                    <DiscoHeartSticker className="h-auto w-full" />
                  </motion.div>
                </div>

                {/* Lavender Cloud Note: "Making memories with you..." */}
                <motion.div
                  initial={{ opacity: 0, y: 16, rotate: 4 }}
                  animate={{ opacity: 1, y: 0, rotate: 2 }}
                  transition={{ duration: 0.55, delay: 0.42 }}
                  className="self-center lg:self-end lg:pr-4"
                >
                  <MemoriesCloudNote />
                </motion.div>
              </div>
            </div>

            {/* Lower Row: Lower-left Polaroid + Overlapping Bouquet + Magazine Cutout HAPPY BIRTHDAY */}
            <div className="relative flex w-full flex-col items-center justify-between gap-8 sm:flex-row sm:items-end lg:-mt-16">
              {/* Center-left Polaroid (tilted -5deg) -> Janvi photo2 + Bouquet overlapping right edge */}
              <div className="relative -ml-0 w-[215px] sm:w-[238px] lg:-ml-20">
                <PolaroidFrame photo={JANVI_PHOTOS.yellowWink} rotate={-5} delay={0.28} />
                <motion.img
                  src={STICKER_ASSETS.pinkRosesBouquet}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 0.75, rotate: -10 }}
                  animate={{ opacity: 1, scale: 1, rotate: -14 }}
                  transition={{ duration: 0.6, delay: 0.44 }}
                  className="sticker-shadow pointer-events-none absolute -right-14 -bottom-8 z-30 w-32 select-none sm:-right-18 sm:-bottom-10 sm:w-40"
                />
              </div>

              {/* Bottom-Right: Magazine-Cutout Ransom-Note HAPPY BIRTHDAY */}
              <div className="z-20 pt-6 sm:pt-0 sm:pr-2">
                <RansomHappyBirthday />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
