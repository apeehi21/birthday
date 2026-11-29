import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { JANVI_PHOTOS, STICKER_ASSETS } from '../data/photos';
import { PolaroidFrame } from './PolaroidFrame';

interface Scene5PersonalLetterProps {
  onNext: () => void;
}

const HINGLISH_LETTER =
  "Happy Birthday to my absolute favorite person, Bathinaaa!! Sach bolun toh tum sirf cute nahi ho, tum poori vibe ho. Pata nahi kaise, par tumhari aankhein itni pyaari aur deep hain ki unmein dekhte hi sab bhool jata hoon. Aur woh tumhare khule hue baal jab face par aate hain, uff, dil wahi ruk jata hai. Tumhari smile dekh kar mera poora din ban jata hai, aur woh tumhare soft soft cheeks… mann karta hai bas pyaar se kheench loon! Plus tumhare yeh chhote-chhote cute expressions — kabhi wink, kabhi woh adorable sa pout — honestly, tumse zyada charming koi ho hi nahi sakta. Hamesha aise hi hasti rehna, Bathinaaa. You mean way more to me than words can ever say.";

export const Scene5PersonalLetter: React.FC<Scene5PersonalLetterProps> = ({ onNext }) => {
  const [typedCount, setTypedCount] = useState(0);
  const isFinished = typedCount >= HINGLISH_LETTER.length;

  useEffect(() => {
    let interval: number | undefined;
    const startDelay = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setTypedCount((prev) => {
          if (prev >= HINGLISH_LETTER.length) {
            if (interval !== undefined) window.clearInterval(interval);
            return prev;
          }
          return prev + 2;
        });
      }, 28);
    }, 380);

    return () => {
      window.clearTimeout(startDelay);
      if (interval !== undefined) window.clearInterval(interval);
    };
  }, []);

  const revealAll = () => {
    if (!isFinished) {
      setTypedCount(HINGLISH_LETTER.length);
    }
  };

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#F5E3EB] px-4 py-10 sm:px-8">
      {/* Top-right Pink Lily Petal Peeking In */}
      <motion.img
        src={STICKER_ASSETS.pinkLily}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="pointer-events-none absolute top-4 -right-14 z-10 w-32 -rotate-12 select-none sm:top-6 sm:-right-16 sm:w-44"
      />

      {/* Main Content Stage */}
      <div className="relative z-20 mx-auto w-full max-w-[1160px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
          {/* LEFT SIDE: Floating Mini Hearts + 2 Overlapping Tilted Janvi Polaroids + Rose Bouquet + Vintage Heart Cake + Red Kiss */}
          <div className="relative mx-auto flex min-h-[470px] w-full max-w-[490px] items-center justify-center sm:min-h-[550px]">
            {/* Top-left floating mini pastel hearts */}
            <motion.svg
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              viewBox="0 0 110 70"
              className="pointer-events-none absolute -top-2 left-4 z-30 w-24 animate-gentle-float sm:left-6 sm:w-28"
              fill="none"
            >
              <path
                d="M36 48 C36 48 16 35 16 21 C16 14 21.5 9.5 28 9.5 C31.8 9.5 34.6 11.8 36 14.5 C37.4 11.8 40.2 9.5 44 9.5 C50.5 9.5 56 14 56 21 C56 35 36 48 36 48 Z"
                fill="#f4ccd9"
              />
              <path
                d="M72 34 C72 34 61 27 61 19.5 C61 15.5 64 13 67.5 13 C69.6 13 71.2 14.2 72 15.8 C72.8 14.2 74.4 13 76.5 13 C80 13 83 15.5 83 19.5 C83 27 72 34 72 34 Z"
                fill="#ee8da8"
              />
              <path
                d="M22 62 C22 62 12 55 12 49 C12 45.8 14.5 43.5 17.5 43.5 C19.5 43.5 21 44.5 22 46 C23 44.5 24.5 43.5 26.5 43.5 C29.5 43.5 32 45.8 32 49 C32 55 22 62 22 62 Z"
                fill="#f6d5e0"
              />
            </motion.svg>

            {/* Upper Left Polaroid (tilted -6deg) -> Janvi photo5 (mirror wink) */}
            <div className="absolute top-2 left-3 z-10 w-[220px] sm:left-6 sm:w-[270px]">
              <PolaroidFrame photo={JANVI_PHOTOS.mirrorWink} rotate={-6} delay={0.14} />
            </div>

            {/* Wrapped Bouquet of Pink Roses overlapping upper-right between polaroids */}
            <motion.img
              src={STICKER_ASSETS.pinkRosesBouquet}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 0.7, rotate: 8 }}
              animate={{ opacity: 1, scale: 1, rotate: -14 }}
              transition={{ duration: 0.58, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="sticker-shadow pointer-events-none absolute top-1 right-1 z-30 w-32 select-none sm:top-2 sm:right-2 sm:w-44 animate-gentle-wiggle"
            />

            {/* Lower Overlapping Polaroid (tilted +9deg) -> Janvi photo1 (soft sweater smile) */}
            <div className="absolute right-4 bottom-8 z-20 w-[225px] sm:right-6 sm:bottom-6 sm:w-[275px]">
              <PolaroidFrame photo={JANVI_PHOTOS.sweaterSmile} rotate={9} delay={0.26} />
            </div>

            {/* Bottom-Left Coquette Vintage Heart Birthday Cake */}
            <motion.img
              src={STICKER_ASSETS.vintageHeartCake}
              alt="Vintage pink piped heart birthday cake"
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 0.7, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="sticker-shadow pointer-events-none absolute -bottom-2 -left-2 z-30 w-32 select-none sm:-bottom-4 sm:-left-6 sm:w-44 animate-gentle-float"
            />

            {/* Bottom-Center Glossy Red Lipstick Kiss Print overlapping lower polaroid */}
            <motion.img
              src={STICKER_ASSETS.redKiss}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 0.4, rotate: -15 }}
              animate={{ opacity: 1, scale: 1, rotate: 6 }}
              transition={{ duration: 0.5, delay: 0.48 }}
              className="sticker-shadow pointer-events-none absolute right-2 -bottom-4 z-30 w-24 select-none sm:right-4 sm:-bottom-5 sm:w-30"
            />
          </div>

          {/* RIGHT SIDE: Pale Sage-Cream Tilted Letter Sheet with Typewriter Hinglish Letter + Next>> */}
          <div className="relative flex flex-col items-center lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 26, rotate: 4 }}
              animate={{ opacity: 1, y: 0, rotate: 2.2 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={revealAll}
              className="relative w-full max-w-[540px] cursor-pointer rounded-[4px] bg-[#edf0e4] px-6 py-7 shadow-[0_14px_30px_rgba(124,78,98,0.14)] sm:px-9 sm:py-9"
              title={!isFinished ? 'Click to show full letter' : undefined}
            >
              <p className="font-handwriting min-h-[320px] text-[17px] leading-[1.72] tracking-[0.015em] text-[#3d3937] sm:min-h-[385px] sm:text-[19.5px]">
                {HINGLISH_LETTER.slice(0, typedCount)}
                {!isFinished && (
                  <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-[#c96f8f] align-middle" />
                )}
              </p>
            </motion.div>

            {/* Bottom-right underlined Next>> link matching frame_036.png */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-5 flex w-full max-w-[540px] items-center justify-end pr-2"
            >
              <button
                type="button"
                onClick={onNext}
                className="font-handwriting cursor-pointer rounded-md px-3 py-1.5 text-2xl font-bold text-[#4a3940] underline decoration-[#5a4a50] decoration-2 underline-offset-4 transition-transform duration-150 hover:translate-x-1.5 hover:text-[#c44c77] hover:decoration-[#c44c77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c44c77] sm:text-3xl whitespace-nowrap shrink-0"
              >
                Next&gt;&gt;
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
