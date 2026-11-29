import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RotateCcw, X } from 'lucide-react';
import { JANVI_PHOTOS, JanviPhoto, STICKER_ASSETS } from '../data/photos';
import { PolaroidFrame } from './PolaroidFrame';
import {
  BandAidSticker,
  BirthdayMiniBunting,
  ChibiKissSticker,
  DoublePinkHeartsSticker,
  FlorkHeartSticker,
  MilkMochaBearsSticker,
  MiniHeartEnvelopeSticker,
  PurpleFlowerSticker,
  SheerPinkBowSticker,
  TwinGhostsSticker,
  WhiteLilySticker,
  YellowGinghamBowSticker,
} from './Stickers';

interface Scene6PrettyGirlGalleryProps {
  onReplay: () => void;
}

const FOIL_ROW_1 = 'MY PRETTY'.split('');
const FOIL_ROW_2 = 'GIRL'.split('');

export const Scene6PrettyGirlGallery: React.FC<Scene6PrettyGirlGalleryProps> = ({ onReplay }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<JanviPhoto | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section className="bg-pink-stripes-vertical relative min-h-screen w-full overflow-x-hidden px-4 pt-6 pb-20 sm:px-8 sm:pt-8">
      <div className="relative mx-auto w-full max-w-[1140px]">
        {/* ================= HEADER: Pink Lily + Foil Balloon "MY PRETTY GIRL" + Red Kiss + Purple Flower ================= */}
        <div className="relative flex items-center justify-center pt-4 pb-6 sm:pt-6 sm:pb-10">
          {/* Top-Left Pink Lily */}
          <motion.img
            src={STICKER_ASSETS.pinkLily}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, scale: 0.7, rotate: -18 }}
            animate={{ opacity: 1, scale: 1, rotate: -10 }}
            transition={{ duration: 0.65 }}
            className="sticker-shadow pointer-events-none absolute -top-6 -left-8 z-10 w-24 select-none sm:-top-8 sm:-left-10 sm:w-36 lg:-left-12 lg:w-44 animate-gentle-float"
          />

          {/* Center Glossy Foil Balloon Heading: MY PRETTY / GIRL */}
          <div className="relative z-30 pl-4 sm:pl-6 text-center select-none">
            <h1 className="flex flex-col items-center leading-[0.98]">
              <span className="flex flex-wrap items-center justify-center gap-0.5 sm:gap-1.5">
                {FOIL_ROW_1.map((ch, idx) => (
                  <motion.span
                    key={`r1-${idx}`}
                    initial={{ opacity: 0, y: -24, scale: 0.7 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.45, delay: 0.05 * idx, ease: [0.16, 1, 0.3, 1] }}
                    className={`foil-balloon-letter text-[42px] sm:text-[68px] lg:text-[84px] ${
                      ch === ' ' ? 'w-3 sm:w-6' : ''
                    }`}
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </motion.span>
                ))}
              </span>
              <span className="mt-1 flex items-center justify-center gap-1 sm:gap-2">
                {FOIL_ROW_2.map((ch, idx) => (
                  <motion.span
                    key={`r2-${idx}`}
                    initial={{ opacity: 0, y: -20, scale: 0.7 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.38 + 0.06 * idx,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="foil-balloon-letter text-[44px] sm:text-[72px] lg:text-[88px]"
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            </h1>
          </div>

          {/* Top-Right Red Kiss + Lavender Purple Flower */}
          <motion.img
            src={STICKER_ASSETS.redKiss}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1, rotate: -10 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="sticker-shadow pointer-events-none absolute top-14 right-14 z-20 hidden w-20 select-none sm:block md:top-16 md:right-24 lg:w-24 animate-gentle-wiggle"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: 20 }}
            animate={{ opacity: 1, scale: 1, rotate: 12 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="pointer-events-none absolute top-2 -right-2 z-20 w-24 sm:top-4 sm:right-0 sm:w-32 lg:w-36 animate-gentle-float"
          >
            <PurpleFlowerSticker className="h-auto w-full" />
          </motion.div>
        </div>

        {/* ================= ROW 1 OF POLAROIDS (matching frame_038.png) ================= */}
        <div className="relative z-10 mt-2 grid grid-cols-1 items-start justify-items-center gap-10 md:grid-cols-3 md:gap-6">
          {/* Row 1 Left: Polaroid 1 (Janvi yellowPose) + Band-Aid on top-left + "Happy Birthday" script sticker below */}
          <div className="relative flex flex-col items-center">
            <div className="relative w-[250px] sm:w-[275px]">
              {/* Heart Band-Aid taped diagonally over top-left corner */}
              <div className="pointer-events-none absolute -top-4 -left-7 z-30 w-28 -rotate-[32deg]">
                <BandAidSticker className="h-auto w-full" />
              </div>

              <PolaroidFrame
                photo={JANVI_PHOTOS.yellowPose}
                rotate={-3}
                delay={0.14}
                onClick={() => setSelectedPhoto(JANVI_PHOTOS.yellowPose)}
              />
            </div>

            {/* White-bordered cursive "Happy Birthday" sticker beneath left polaroid */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="mt-4 select-none text-center"
            >
              <span
                className="font-script block text-5xl leading-[0.88] font-bold text-[#3d3135] sm:text-6xl"
                style={{
                  textShadow:
                    '-3px -3px 0 #fff, 3px -3px 0 #fff, -3px 3px 0 #fff, 3px 3px 0 #fff, 0 5px 12px rgba(130,82,102,0.18)',
                }}
              >
                Happy
                <br />
                Birthday
              </span>
            </motion.div>
          </div>

          {/* Row 1 Center: Polaroid 2 (Janvi sweaterSmile) + Double Pink Hearts top-right + Flork holding heart bottom-right */}
          <div className="relative mt-0 md:mt-16">
            <div className="relative w-[250px] sm:w-[275px]">
              {/* Pair of glossy pastel pink hearts top-right */}
              <div className="pointer-events-none absolute -top-8 -right-8 z-30 w-24 animate-pulse-heart">
                <DoublePinkHeartsSticker className="h-auto w-full" />
              </div>

              <PolaroidFrame
                photo={JANVI_PHOTOS.sweaterSmile}
                rotate={1.5}
                delay={0.22}
                onClick={() => setSelectedPhoto(JANVI_PHOTOS.sweaterSmile)}
              />

              {/* Flork sock-puppet doodle holding tiny pink heart bottom-right */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.42 }}
                className="pointer-events-none absolute -right-4 -bottom-12 z-30 w-28 sm:w-32 animate-gentle-wiggle"
              >
                <FlorkHeartSticker className="h-auto w-full" />
              </motion.div>
            </div>
          </div>

          {/* Row 1 Right: Polaroid 3 (Janvi yellowWink) tilted +14deg + Kraft "I love you, forever and always" strips */}
          <div className="relative flex flex-col items-center">
            <div className="relative w-[245px] sm:w-[270px]">
              <PolaroidFrame
                photo={JANVI_PHOTOS.yellowWink}
                rotate={13}
                delay={0.28}
                onClick={() => setSelectedPhoto(JANVI_PHOTOS.yellowWink)}
              />
            </div>

            {/* Kraft label strips matching frame_038.png */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45 }}
              className="mt-8 flex flex-col items-center gap-1.5 select-none"
            >
              <span className="font-editorial rotate-[1deg] bg-[#ba9762] px-4 py-1 text-xl font-semibold text-[#2d1e12] shadow-sm sm:text-2xl">
                I love you,
              </span>
              <span className="font-editorial rotate-[2.5deg] bg-[#ba9762] px-5 py-1 text-xl font-semibold text-[#2d1e12] shadow-sm sm:text-2xl">
                forever and always
              </span>
            </motion.div>
          </div>
        </div>

        {/* ================= ROW 2 OF POLAROIDS (matching frame_042.png) ================= */}
        <div className="relative z-10 mt-14 grid grid-cols-1 items-start justify-items-center gap-12 md:mt-16 md:grid-cols-3 md:gap-6">
          {/* Row 2 Left: Polaroid 4 (Janvi yellowDupatta) + Twin Ghosts far-left + BIRTHDAY bunting + Double Pink Hearts top-right */}
          <div className="relative">
            {/* Twin blushing ghosts sticker on left */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="pointer-events-none absolute -left-14 bottom-6 z-30 hidden w-24 sm:block lg:-left-20 lg:w-28 animate-gentle-float"
            >
              <TwinGhostsSticker className="h-auto w-full" />
            </motion.div>

            <div className="relative w-[250px] sm:w-[275px]">
              {/* Double pink hearts top-right */}
              <div className="pointer-events-none absolute -top-9 -right-9 z-30 w-24 animate-pulse-heart">
                <DoublePinkHeartsSticker className="h-auto w-full" />
              </div>

              <PolaroidFrame
                photo={JANVI_PHOTOS.yellowDupatta}
                rotate={-5}
                delay={0.16}
                onClick={() => setSelectedPhoto(JANVI_PHOTOS.yellowDupatta)}
              >
                {/* Miniature pink B-I-R-T-H-D-A-Y banner along bottom polaroid border */}
                <div className="absolute right-0 bottom-1 left-0">
                  <BirthdayMiniBunting />
                </div>
              </PolaroidFrame>
            </div>
          </div>

          {/* Row 2 Center: White Lily overlapping top-left + Polaroid 5 (Janvi whitePout) + Mini Heart Envelope + Red Kiss */}
          <div className="relative mt-0 md:mt-20">
            {/* Tilted Mini Heart Envelope top-right */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="pointer-events-none absolute -top-20 -right-8 z-20 w-28 rotate-[30deg] sm:w-32 animate-gentle-float"
            >
              <MiniHeartEnvelopeSticker className="h-auto w-full" />
            </motion.div>

            <div className="relative w-[250px] sm:w-[275px]">
              {/* Cream-White Lily Flower overlapping top-left corner */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                className="pointer-events-none absolute -top-14 -left-14 z-30 w-32 sm:w-38 animate-gentle-wiggle"
              >
                <WhiteLilySticker className="h-auto w-full" />
              </motion.div>

              <PolaroidFrame
                photo={JANVI_PHOTOS.whitePout}
                rotate={8}
                delay={0.24}
                onClick={() => setSelectedPhoto(JANVI_PHOTOS.whitePout)}
              />

              {/* Red Glossy Kiss Print to the right of center polaroid */}
              <img
                src={STICKER_ASSETS.redKiss}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="sticker-shadow pointer-events-none absolute top-14 -right-14 z-30 hidden w-24 -rotate-6 select-none md:block"
              />
            </div>
          </div>

          {/* Row 2 Right: Polaroid 6 (Janvi mirrorWink) + Sheer Pink Bow bottom-left + Milk & Mocha Bears bottom-right */}
          <div className="relative">
            <div className="relative w-[250px] sm:w-[275px]">
              <PolaroidFrame
                photo={JANVI_PHOTOS.mirrorWink}
                rotate={-2}
                delay={0.3}
                onClick={() => setSelectedPhoto(JANVI_PHOTOS.mirrorWink)}
              />

              {/* Sheer pink satin ribbon bow overlapping bottom-left */}
              <div className="pointer-events-none absolute -bottom-10 -left-8 z-30 w-24 animate-gentle-wiggle sm:w-28">
                <SheerPinkBowSticker className="h-auto w-full" />
              </div>

              {/* Milk & Mocha hugging bears bottom-right */}
              <div className="pointer-events-none absolute -right-4 -bottom-10 z-30 w-24 sm:w-28 animate-gentle-float">
                <MilkMochaBearsSticker className="h-auto w-full" />
              </div>
            </div>
          </div>
        </div>

        {/* ================= ROW 3 OF POLAROIDS (matching frame_045.png) ================= */}
        <div className="relative z-10 mt-14 grid grid-cols-1 items-end justify-items-center gap-10 md:mt-10 md:grid-cols-3 md:gap-6">
          {/* Row 3 Left: Polaroid 7 (Janvi yellowWink warm close frame) + Yellow Gingham Bow on right */}
          <div className="relative">
            <div className="relative w-[250px] sm:w-[275px]">
              <PolaroidFrame
                photo={JANVI_PHOTOS.yellowWink}
                rotate={7}
                delay={0.18}
                customImgClass="object-cover object-[50%_20%] scale-[1.12]"
                onClick={() => setSelectedPhoto(JANVI_PHOTOS.yellowWink)}
              />

              {/* Yellow gingham plaid ribbon bow between bottom-left and center */}
              <div className="pointer-events-none absolute -top-10 -right-12 z-30 w-26 rotate-[8deg] sm:w-30 animate-gentle-wiggle">
                <YellowGinghamBowSticker className="h-auto w-full" />
              </div>
            </div>
          </div>

          {/* Row 3 Center: Cute White Line-Art Chibi Cheek-Kiss Doodle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col items-center justify-end pb-2"
          >
            <div className="w-40 sm:w-48 animate-gentle-float">
              <ChibiKissSticker className="h-auto w-full" />
            </div>
          </motion.div>

          {/* Row 3 Right: Pink Lily overlapping top-left + Polaroid 8 (Janvi sweaterSmile closer crop) */}
          <div className="relative">
            <div className="relative w-[250px] sm:w-[275px]">
              {/* Pink Stargazer Lily overlapping top-left of bottom-right polaroid */}
              <img
                src={STICKER_ASSETS.pinkLily}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="sticker-shadow pointer-events-none absolute -top-14 -left-14 z-30 w-32 -rotate-12 select-none sm:w-40 animate-gentle-float"
              />

              <PolaroidFrame
                photo={JANVI_PHOTOS.sweaterSmile}
                rotate={-8}
                delay={0.28}
                customImgClass="object-cover object-[52%_24%] scale-[1.14]"
                onClick={() => setSelectedPhoto(JANVI_PHOTOS.sweaterSmile)}
              />
            </div>
          </div>
        </div>

        {/* Subtle Replay Action at the bottom of the finished experience */}
        <div className="mt-16 flex justify-center">
          <button
            type="button"
            onClick={onReplay}
            className="font-handwriting inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d89eb3] bg-white/80 px-6 py-2.5 text-lg font-semibold text-[#6b4856] shadow-sm backdrop-blur-xs transition-all duration-150 hover:-translate-y-0.5 hover:bg-white hover:text-[#c44c77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c44c77] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Replay Surprise</span>
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox when clicking any Polaroid */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2a1820]/80 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.alt}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 10 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[440px] rounded-sm bg-white p-4 pb-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo"
                className="absolute -top-4 -right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#4d343e] shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c44c77]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[4/4.6] w-full overflow-hidden bg-[#f7e8ee]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full ${selectedPhoto.imgClassName}`}
                />
              </div>
              <p className="font-handwriting mt-4 text-center text-xl font-semibold text-[#563d47]">
                {selectedPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
