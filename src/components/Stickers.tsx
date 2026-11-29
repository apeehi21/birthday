import React from 'react';
import { motion } from 'motion/react';
import { JanviPhoto } from '../data/photos';

/* 1. Retro Y2K Silver-White Digital Camera (Back View) with Janvi's photo on LCD */
export const RetroCameraFrame: React.FC<{ photo: JanviPhoto; className?: string }> = ({
  photo,
  className = '',
}) => (
  <div
    className={`relative select-none rounded-[26px] border-[2.5px] border-[#b7c0be] bg-gradient-to-br from-[#f2f6f4] via-[#dde5e2] to-[#c4cfcb] p-3.5 shadow-[0_18px_36px_rgba(116,74,94,0.22),inset_0_3px_6px_rgba(255,255,255,0.9),inset_0_-4px_8px_rgba(130,145,140,0.35)] sm:p-5 ${className}`}
  >
    {/* Top subtle ridge */}
    <div className="mb-2 flex items-center justify-between px-3">
      <div className="flex items-center gap-2">
        <span className="inline-block h-2 w-2 rounded-full bg-[#9aa8a4] shadow-inner" />
        <span className="inline-block h-2 w-2 rounded-full bg-[#9aa8a4] shadow-inner" />
        <span className="inline-block h-1.5 w-6 rounded-full bg-[#aebbb7] shadow-inner" />
      </div>
      <div className="flex items-center gap-2">
        <div className="h-3.5 w-9 rounded-full border border-[#8e9b97] bg-gradient-to-b from-[#f8fbfa] to-[#cfd9d6] shadow-inner" />
        <div className="h-3.5 w-14 rounded-full border border-[#8e9b97] bg-gradient-to-b from-[#f8fbfa] to-[#cfd9d6] shadow-inner" />
      </div>
      <div className="h-4 w-5 rounded border border-[#a4b1ad] bg-[#d0dad7] shadow-inner" />
    </div>

    {/* Main body layout: Left strip + LCD screen + Right control pad */}
    <div className="grid grid-cols-[26px_1fr_82px] items-center gap-2.5 sm:grid-cols-[36px_1fr_108px] sm:gap-3.5">
      {/* Left optical viewfinder + side strap bar */}
      <div className="flex h-full flex-col items-center justify-between py-1">
        <div className="flex h-12 w-6 items-center justify-center rounded-lg border border-[#4a5250] bg-gradient-to-b from-[#2b3030] to-[#121616] shadow-inner sm:h-14 sm:w-7">
          <div className="h-4 w-3 rounded-full bg-[#45565a]/70 ring-1 ring-white/25" />
        </div>
        <div className="h-14 w-3.5 rounded-full border border-[#96a39f] bg-gradient-to-b from-[#eef3f1] to-[#c2cdca] shadow-inner sm:h-16" />
        <div className="h-5 w-5 rounded-full border border-[#96a39f] bg-gradient-to-br from-[#f8fbfa] to-[#bcc7c3] shadow-sm" />
      </div>

      {/* LCD Screen displaying Janvi's photo */}
      <div className="relative overflow-hidden rounded-[10px] border-[3px] border-[#b0bcb8] bg-[#1e2324] shadow-[inset_0_2px_8px_rgba(0,0,0,0.45),0_2px_4px_rgba(255,255,255,0.7)]">
        <div className="aspect-[4/3.15] w-full overflow-hidden">
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            className={`h-full w-full ${photo.imgClassName}`}
          />
        </div>
        {/* Subtle glass screen sheen */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/8 to-white/20" />
      </div>

      {/* Right D-pad & shutter controls */}
      <div className="flex h-full flex-col items-center justify-between py-1">
        {/* Top indicator window */}
        <div className="flex w-full items-center justify-between px-1">
          <div className="h-5 w-7 rounded-sm border border-[#a1aeaa] bg-[#d6dfdc] shadow-inner" />
          <span className="h-2 w-2 rounded-full bg-[#e398b2]" />
        </div>

        {/* Metallic Circular D-Pad */}
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#7f8e8a] bg-gradient-to-br from-[#f5f8f7] via-[#cfd8d5] to-[#9aa8a4] shadow-[0_4px_10px_rgba(0,0,0,0.18),inset_0_2px_3px_rgba(255,255,255,0.8)] sm:h-22 sm:w-22">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#6c7b77] bg-gradient-to-br from-[#e7eeec] via-[#bcc6c3] to-[#879591] shadow-inner sm:h-11 sm:w-11">
            <div className="h-4 w-4 rounded-full bg-gradient-to-tr from-[#97a4a0] to-[#f4f8f7]" />
          </div>
          {/* Directional dots */}
          <span className="absolute top-1.5 h-1 w-1 rounded-full bg-[#64736f]" />
          <span className="absolute bottom-1.5 h-1 w-1 rounded-full bg-[#64736f]" />
          <span className="absolute left-1.5 h-1 w-1 rounded-full bg-[#64736f]" />
          <span className="absolute right-1.5 h-1 w-1 rounded-full bg-[#64736f]" />
        </div>

        {/* Bottom camera icon button */}
        <div className="flex h-6 w-10 items-center justify-center rounded-full border border-[#7c8a86] bg-gradient-to-b from-[#f6faf8] to-[#c4cfcb] shadow-sm sm:h-7 sm:w-12">
          <div className="h-3 w-4 rounded-[2px] border border-[#4c5855] flex items-center justify-center">
            <div className="h-1.5 w-1.5 rounded-full bg-[#4c5855]" />
          </div>
        </div>
      </div>
    </div>

    {/* Cute pastel rhinestone heart decals stuck onto camera body like reference */}
    <svg
      className="pointer-events-none absolute top-4 left-[18%] h-5 w-5 drop-shadow-sm sm:h-6 sm:w-6"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 21s-7.5-4.7-9.5-9C1 8.8 2.8 5 6.3 5c2.1 0 3.9 1.2 5.7 3.1C13.8 6.2 15.6 5 17.7 5 21.2 5 23 8.8 21.5 12c-2 4.3-9.5 9-9.5 9z"
        fill="#f2c4d6"
        stroke="#fff"
        strokeWidth="1.4"
      />
      <path
        d="M12 16.5s-4-2.5-5-4.8c-.8-1.7.2-3.7 2-3.7 1.1 0 2.1.6 3 1.7.9-1.1 1.9-1.7 3-1.7 1.8 0 2.8 2 2 3.7-1 2.3-5 4.8-5 4.8z"
        fill="#d989a7"
      />
    </svg>
    <svg
      className="pointer-events-none absolute top-3.5 right-[9%] h-5 w-5 drop-shadow-sm sm:h-6 sm:w-6"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 21s-7.5-4.7-9.5-9C1 8.8 2.8 5 6.3 5c2.1 0 3.9 1.2 5.7 3.1C13.8 6.2 15.6 5 17.7 5 21.2 5 23 8.8 21.5 12c-2 4.3-9.5 9-9.5 9z"
        fill="#e5a4be"
        stroke="#fff"
        strokeWidth="1.4"
      />
    </svg>
    <svg
      className="pointer-events-none absolute bottom-3.5 right-[6%] h-4 w-4 drop-shadow-sm"
      viewBox="0 0 24 24"
    >
      <path
        d="M12 21s-7.5-4.7-9.5-9C1 8.8 2.8 5 6.3 5c2.1 0 3.9 1.2 5.7 3.1C13.8 6.2 15.6 5 17.7 5 21.2 5 23 8.8 21.5 12c-2 4.3-9.5 9-9.5 9z"
        fill="#d7a7d6"
        stroke="#fff"
        strokeWidth="1.5"
      />
    </svg>
  </div>
);

/* 2. "Favorite Person" cream sticker with brown hand-drawn curved arrow */
export const FavoritePersonSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative inline-flex items-start select-none ${className}`}>
    <div className="relative rounded-[22px] bg-[#f3e6cf]/95 px-4 py-2 shadow-[0_3px_10px_rgba(116,74,94,0.12)]">
      <p className="font-script text-center text-2xl leading-[0.95] font-bold text-[#613b27] sm:text-3xl">
        Favorite
        <br />
        Person
      </p>
      <svg
        className="absolute -right-7 -bottom-6 h-12 w-12 text-[#613b27]"
        viewBox="0 0 60 60"
        fill="none"
      >
        <path
          d="M12 10 C 34 8, 44 26, 28 46"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M22 36 L 27 48 L 39 42"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  </div>
);

/* 3. Sheer Dusty-Pink Satin Ribbon Bow */
export const SheerPinkBowSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 140 120" className={`sticker-shadow select-none ${className}`} fill="none">
    <defs>
      <linearGradient id="sheerRibbon" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f8dce7" stopOpacity="0.92" />
        <stop offset="50%" stopColor="#e2b4c7" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#cfa0b4" stopOpacity="0.88" />
      </linearGradient>
    </defs>
    {/* Left & right tails */}
    <path
      d="M66 56 C52 74, 34 92, 22 108 L40 100 L44 114 C52 94, 62 76, 70 60 Z"
      fill="url(#sheerRibbon)"
      stroke="#b7859a"
      strokeWidth="1.2"
    />
    <path
      d="M74 56 C88 74, 102 92, 114 110 L98 102 L93 114 C86 94, 78 76, 70 60 Z"
      fill="url(#sheerRibbon)"
      stroke="#b7859a"
      strokeWidth="1.2"
    />
    {/* Left loop */}
    <path
      d="M66 52 C46 24, 10 22, 12 48 C14 70, 44 68, 66 56 Z"
      fill="url(#sheerRibbon)"
      stroke="#b7859a"
      strokeWidth="1.4"
    />
    <path d="M56 51 C38 38, 22 39, 24 49" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
    {/* Right loop */}
    <path
      d="M74 52 C94 24, 130 22, 128 48 C126 70, 96 68, 74 56 Z"
      fill="url(#sheerRibbon)"
      stroke="#b7859a"
      strokeWidth="1.4"
    />
    <path d="M84 51 C102 38, 118 39, 116 49" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
    {/* Center knot */}
    <rect
      x="61"
      y="44"
      width="18"
      height="18"
      rx="6"
      fill="#e5bacb"
      stroke="#b7859a"
      strokeWidth="1.4"
    />
  </svg>
);

/* 4. Mini Pastel Pink Envelope with Red Heart Seal */
export const MiniHeartEnvelopeSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 120 84" className={`sticker-shadow select-none ${className}`} fill="none">
    <rect
      x="6"
      y="8"
      width="108"
      height="68"
      rx="9"
      fill="#f5dde5"
      stroke="#ffffff"
      strokeWidth="3.5"
    />
    <path d="M10 12 L60 47 L110 12" stroke="#e4c2ce" strokeWidth="2.2" fill="#f9e6ed" />
    <path d="M10 72 L46 42 M110 72 L74 42" stroke="#e4c2ce" strokeWidth="1.8" />
    {/* Heart seal */}
    <path
      d="M60 56 C60 56 49 48.5 49 42 C49 38.2 52 36 55.2 36 C57.4 36 59 37.3 60 38.8 C61 37.3 62.6 36 64.8 36 C68 36 71 38.2 71 42 C71 48.5 60 56 60 56 Z"
      fill="#d8757a"
    />
  </svg>
);

/* 5. Fluffy Soft Pink Heart Sticker (Scene 1 bottom-right) */
export const FluffyPinkHeartSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 120 110" className={`select-none ${className}`} fill="none">
    <defs>
      <radialGradient id="fluffyHeart" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#fcebf1" />
        <stop offset="55%" stopColor="#e9bccb" />
        <stop offset="100%" stopColor="#d49eb0" />
      </radialGradient>
      <filter id="fuzz" x="-15%" y="-15%" width="130%" height="130%">
        <feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="5.5" />
      </filter>
    </defs>
    <path
      filter="url(#fuzz)"
      d="M60 96 C60 96 14 67 14 36 C14 19 27 10 41 10 C50 10 56.5 15.5 60 22 C63.5 15.5 70 10 79 10 C93 10 106 19 106 36 C106 67 60 96 60 96 Z"
      fill="url(#fluffyHeart)"
    />
  </svg>
);

/* 6. Glossy 3D Metallic Chrome Pink Heart (Scene 2) */
export const GlossyChromeHeartSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 120 110" className={`sticker-shadow select-none ${className}`} fill="none">
    <defs>
      <radialGradient id="chromeHeartGrad" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stopColor="#fff7fa" />
        <stop offset="22%" stopColor="#f8bfd1" />
        <stop offset="58%" stopColor="#cf7c98" />
        <stop offset="86%" stopColor="#9d516c" />
        <stop offset="100%" stopColor="#e59db5" />
      </radialGradient>
    </defs>
    <path
      d="M60 100 C60 100 10 68 10 36 C10 17.5 24.5 8 40 8 C50 8 56.8 14.2 60 21.5 C63.2 14.2 70 8 80 8 C95.5 8 110 17.5 110 36 C110 68 60 100 60 100 Z"
      fill="url(#chromeHeartGrad)"
      stroke="#8d4961"
      strokeWidth="2.5"
    />
    {/* Specular glass reflections */}
    <path
      d="M24 38 C22 25 32 16 44 17 C36 22 30 30 28 42 Z"
      fill="#ffffff"
      fillOpacity="0.82"
    />
    <path
      d="M78 18 C89 17 98 25 97 38 C92 30 85 24 76 22 Z"
      fill="#ffffff"
      fillOpacity="0.65"
    />
    <path
      d="M58 88 C74 76 92 61 98 44 C94 64 78 82 60 94 Z"
      fill="#ffdce8"
      fillOpacity="0.5"
    />
  </svg>
);

/* 7. Pastel Star Cluster Sticker (Scene 2 background) */
export const PastelStarCluster: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 110 90" className={`select-none ${className}`} fill="none">
    {/* Big soft pink star */}
    <path
      d="M36 10 L44 30 L65 32 L49 46 L54 67 L36 55 L18 67 L23 46 L7 32 L28 30 Z"
      fill="#f4ccd9"
      stroke="#c79dab"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Medium butter yellow star */}
    <path
      d="M84 8 L89 21 L103 22 L92 31 L95 45 L84 37 L73 45 L76 31 L65 22 L79 21 Z"
      fill="#f7efae"
      stroke="#c8bd7e"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    {/* Small baby blue/lavender star */}
    <path
      d="M68 50 L72 60 L83 61 L74 68 L77 79 L68 73 L59 79 L62 68 L53 61 L64 60 Z"
      fill="#d3e3f2"
      stroke="#9eb4c7"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

/* 8. Hot-Pink Double-Outline Hand-Drawn Star (Scene 3 top-left) */
export const HotPinkDoubleStar: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 110 110" className={`select-none ${className}`} fill="none">
    <path
      d="M55 8 L69 39 L102 43 L77 65 L84 98 L55 81 L26 98 L33 65 L8 43 L41 39 Z"
      fill="#f69bc0"
      stroke="#c4447c"
      strokeWidth="4.5"
      strokeLinejoin="round"
    />
    <path
      d="M55 24 L64 45 L86 48 L69 62 L74 84 L55 72 L36 84 L41 62 L24 48 L46 45 Z"
      fill="#ffd4e6"
      stroke="#c4447c"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);

/* 9. Sparkly Red Strawberry Die-Cut Sticker (Scene 3) */
export const SparklyStrawberrySticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 110 128" className={`sticker-shadow select-none ${className}`} fill="none">
    {/* White die-cut border */}
    <path
      d="M55 18 C36 18 16 32 18 58 C20 88 42 116 55 118 C68 116 90 88 92 58 C94 32 74 18 55 18 Z"
      fill="#ffffff"
      stroke="#ffffff"
      strokeWidth="12"
      strokeLinejoin="round"
    />
    {/* Berry body */}
    <defs>
      <radialGradient id="berryRed" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#ff746c" />
        <stop offset="55%" stopColor="#e12d39" />
        <stop offset="100%" stopColor="#9b1420" />
      </radialGradient>
    </defs>
    <path
      d="M55 26 C34 26 20 39 22 61 C24 88 44 112 55 113 C66 112 86 88 88 61 C90 39 76 26 55 26 Z"
      fill="url(#berryRed)"
    />
    {/* Green calyx leaves */}
    <path
      d="M55 28 C44 14 28 19 25 32 C36 28 45 31 55 34 C65 31 74 28 85 32 C82 19 66 14 55 28 Z"
      fill="#4c9a45"
      stroke="#2f6b2a"
      strokeWidth="1.5"
    />
    <path d="M55 28 L55 10" stroke="#3c7d36" strokeWidth="4" strokeLinecap="round" />
    {/* Seeds & glints */}
    {[
      [38, 48], [55, 45], [71, 49], [33, 64], [49, 63], [65, 65], [78, 63],
      [42, 81], [56, 80], [69, 82], [50, 96], [62, 95],
    ].map(([cx, cy], idx) => (
      <ellipse key={idx} cx={cx} cy={cy} rx="1.8" ry="2.8" fill="#ffe4b5" opacity="0.9" />
    ))}
    <circle cx="38" cy="41" r="4" fill="#ffffff" opacity="0.55" />
    <circle cx="44" cy="54" r="2.2" fill="#ffffff" opacity="0.5" />
  </svg>
);

/* 10. Pink Retro Point-and-Shoot Front Camera (Scene 3) */
export const PinkFrontCameraSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 180 118" className={`sticker-shadow select-none ${className}`} fill="none">
    <rect x="8" y="16" width="164" height="94" rx="16" fill="#ecc4d0" stroke="#b98a98" strokeWidth="2.5" />
    <rect x="26" y="8" width="32" height="10" rx="4" fill="#d9abb9" stroke="#b98a98" strokeWidth="2" />
    {/* Flash */}
    <rect x="24" y="30" width="36" height="16" rx="4" fill="#f9edf1" stroke="#b98a98" strokeWidth="1.8" />
    <line x1="34" y1="30" x2="34" y2="46" stroke="#dfc1ca" strokeWidth="1.2" />
    <line x1="48" y1="30" x2="48" y2="46" stroke="#dfc1ca" strokeWidth="1.2" />
    {/* Viewfinder */}
    <rect x="70" y="32" width="14" height="12" rx="3" fill="#6b525a" />
    {/* Telescopic metallic lens */}
    <circle cx="118" cy="64" r="35" fill="#f8f2f4" stroke="#b48a97" strokeWidth="2.5" />
    <circle cx="118" cy="64" r="27" fill="#dfd2d6" stroke="#9e7481" strokeWidth="2" />
    <circle cx="118" cy="64" r="18" fill="#c7b5bb" stroke="#855e6a" strokeWidth="1.8" />
    <circle cx="118" cy="64" r="10" fill="#46363c" />
    <circle cx="114" cy="60" r="3" fill="#ffffff" opacity="0.7" />
    {/* Floral decals on left side */}
    <circle cx="38" cy="76" r="5" fill="#fff7fa" opacity="0.9" />
    <circle cx="38" cy="76" r="2" fill="#e588a5" />
    <circle cx="58" cy="88" r="4" fill="#fff7fa" opacity="0.9" />
    <circle cx="58" cy="88" r="1.7" fill="#e588a5" />
    <circle cx="28" cy="92" r="3.5" fill="#fff7fa" opacity="0.85" />
  </svg>
);

/* 11. Disco-Ball Faceted Red-Pink Heart (Scene 3 top-right) */
export const DiscoHeartSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 120 112" className={`sticker-shadow select-none ${className}`} fill="none">
    <defs>
      <clipPath id="discoHeartClip">
        <path d="M60 98 C60 98 14 68 14 38 C14 21 27 12 41 12 C50 12 56.5 17.5 60 24 C63.5 17.5 70 12 79 12 C93 12 106 21 106 38 C106 68 60 98 60 98 Z" />
      </clipPath>
    </defs>
    {/* White die-cut sticker border */}
    <path
      d="M60 98 C60 98 14 68 14 38 C14 21 27 12 41 12 C50 12 56.5 17.5 60 24 C63.5 17.5 70 12 79 12 C93 12 106 21 106 38 C106 68 60 98 60 98 Z"
      fill="#ffffff"
      stroke="#ffffff"
      strokeWidth="10"
    />
    <g clipPath="url(#discoHeartClip)">
      <rect x="10" y="10" width="100" height="92" fill="#e86f7c" />
      {/* Faceted mirror mosaic grid */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((row) =>
        [0, 1, 2, 3, 4, 5, 6, 7, 8].map((col) => {
          const shades = ['#f6b4be', '#df4d5d', '#ffdfe5', '#cf3848', '#f18c98', '#ffffff'];
          const shade = shades[(row * 5 + col * 3) % shades.length];
          return (
            <rect
              key={`${row}-${col}`}
              x={12 + col * 11}
              y={10 + row * 11}
              width="10"
              height="10"
              fill={shade}
              stroke="#fff4f6"
              strokeWidth="0.6"
              opacity={0.85}
            />
          );
        })
      )}
    </g>
    {/* Sparkle glint */}
    <path d="M36 30 L38 22 L40 30 L48 32 L40 34 L38 42 L36 34 L28 32 Z" fill="#ffffff" />
  </svg>
);

/* 12. "All mine?" / "All yours." Heart Paper Sticker (Scene 3) */
export const AllMineHeartNote: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative inline-flex flex-col items-center justify-center select-none ${className}`}>
    <svg viewBox="0 0 150 138" className="h-28 w-32 sm:h-34 sm:w-38" fill="none">
      <path
        d="M75 126 C75 126 16 86 16 48 C16 24 34 14 52 18 C62 20 70 28 75 36 C82 22 98 10 116 14 C132 18 136 36 132 54 C126 84 75 126 75 126 Z"
        fill="#f0e1d7"
        stroke="#8d6255"
        strokeWidth="2.8"
      />
    </svg>
    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 pt-1">
      <span className="font-editorial -rotate-2 bg-[#f7efe9]/95 px-2.5 py-0.5 text-base font-bold text-[#3f2b27] shadow-xs sm:text-xl">
        "All mine?"
      </span>
      <span className="font-editorial rotate-2 bg-[#f7efe9]/95 px-2.5 py-0.5 text-base font-bold text-[#3f2b27] shadow-xs sm:text-xl">
        "All yours."
      </span>
    </div>
  </div>
);

/* 13. Scalloped Kraft Dream Note (Scene 3 top-center-right) */
export const ScallopedDreamNote: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`relative select-none rounded-[26px] border-2 border-dashed border-[#c3a281] bg-[#dec4a6] px-4 py-3.5 text-center shadow-md ${className}`}
    style={{
      borderRadius: '38% 62% 52% 48% / 26% 24% 76% 74%',
    }}
  >
    <span className="absolute top-2 right-3 text-xs text-[#6d452c]">♥</span>
    <p className="font-handwriting text-[11px] leading-[1.35] font-semibold text-[#543522] sm:text-xs">
      "She looks
      <br />
      just like a
      <br />
      dream. ♥
      <br />
      The prettiest
      <br />
      girl I&apos;ve
      <br />
      ever seen."
    </p>
    <span className="mt-0.5 block text-[10px] text-[#6d452c]">♥</span>
  </div>
);

/* 14. Lavender-Pink Cloud Note: "Making memories with you..." (Scene 3) */
export const MemoriesCloudNote: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
    <svg viewBox="0 0 210 155" className="h-32 w-44 drop-shadow-sm sm:h-36 sm:w-48" fill="none">
      <path
        d="M52 24 C78 14, 134 18, 160 28 C192 40, 196 86, 170 106 C154 118, 160 144, 122 142 C86 140, 50 132, 34 114 C12 88, 16 38, 52 24 Z"
        fill="#dfbdd0"
      />
    </svg>
    <p className="font-handwriting pointer-events-none absolute px-6 text-center text-xs leading-snug font-bold text-[#3f2c35] sm:text-sm">
      Making memories
      <br />
      with you is
      <br />
      my favorite
      <br />
      thing to do.
    </p>
  </div>
);

/* 15. Magazine Cutout Ransom-Note HAPPY BIRTHDAY (Scene 3 bottom-right) */
const HAPPY_LETTERS = [
  { char: 'H', bg: '#f7d959', color: '#e6788e', border: '#d9b532', rot: -4, font: 'font-editorial font-bold' },
  { char: 'A', bg: '#7f8cc8', color: '#ffffff', border: '#6673b0', rot: 3, font: 'font-display-italic not-italic font-extrabold' },
  { char: 'P', bg: '#9591c4', color: '#ffffff', border: '#7b77ab', rot: -3, font: 'font-bubble font-bold' },
  { char: 'P', bg: '#c087a7', color: '#ffffff', border: '#a36e8c', rot: 4, font: 'font-editorial font-bold' },
  { char: 'y', bg: '#3e53a4', color: '#f9e386', border: '#2e418a', rot: -5, font: 'font-script font-bold text-4xl sm:text-5xl' },
];

const BIRTHDAY_LETTERS = [
  { char: 'B', bg: '#f9f4f6', color: '#7b5d99', border: '#7b5d99', rot: -3, font: 'font-bubble font-extrabold' },
  { char: 'i', bg: '#e88296', color: '#ffffff', border: '#d1697e', rot: 4, font: 'font-bubble font-bold' },
  { char: 'R', bg: '#f6d453', color: '#d87051', border: '#d4b336', rot: -4, font: 'font-display-italic not-italic font-black' },
  { char: 'T', bg: '#cfe5dc', color: '#ffffff', border: '#a8c8bb', rot: 2, font: 'font-editorial font-bold' },
  { char: 'h', bg: '#ffd93d', color: '#2b8a89', border: '#e3bb22', rot: -4, font: 'font-script font-bold text-4xl sm:text-5xl' },
  { char: 'd', bg: '#f5ece1', color: '#45352d', border: '#d4c3b0', rot: 3, font: 'font-editorial font-bold' },
  { char: 'A', bg: '#9088bd', color: '#ffffff', border: '#736ba3', rot: -3, font: 'font-bubble font-extrabold' },
  { char: 'Y', bg: '#d9534f', color: '#fff8ec', border: '#b83c38', rot: 5, font: 'font-display-italic not-italic font-black' },
];

export const RansomHappyBirthday: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex flex-col items-center gap-2 select-none ${className}`}>
    <div className="flex items-center gap-1.5 sm:gap-2">
      {HAPPY_LETTERS.map((item, i) => (
        <motion.span
          key={`h-${i}`}
          initial={{ opacity: 0, y: 24, scale: 0.6, rotate: item.rot * 2 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: item.rot }}
          transition={{ duration: 0.42, delay: 0.25 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.14, rotate: 0 }}
          style={{
            backgroundColor: item.bg,
            color: item.color,
            borderColor: item.border,
          }}
          className={`inline-flex h-12 w-10 items-center justify-center border-2 text-3xl shadow-[2px_4px_8px_rgba(95,55,75,0.2)] sm:h-16 sm:w-14 sm:text-4xl ${item.font}`}
        >
          {item.char}
        </motion.span>
      ))}
    </div>
    <div className="flex items-center gap-1 sm:gap-1.5">
      {BIRTHDAY_LETTERS.map((item, i) => (
        <motion.span
          key={`b-${i}`}
          initial={{ opacity: 0, y: 24, scale: 0.6, rotate: item.rot * 2 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: item.rot }}
          transition={{ duration: 0.42, delay: 0.58 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.14, rotate: 0 }}
          style={{
            backgroundColor: item.bg,
            color: item.color,
            borderColor: item.border,
          }}
          className={`inline-flex h-11 w-8 items-center justify-center border-2 text-2xl shadow-[2px_4px_8px_rgba(95,55,75,0.2)] sm:h-15 sm:w-12 sm:text-4xl ${item.font}`}
        >
          {item.char}
        </motion.span>
      ))}
    </div>
  </div>
);

/* 16. Pastel Birthday Party Bunting Flags (Scene 4 top-left) */
export const PartyBuntingFlags: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 280 120" className={`select-none ${className}`} fill="none">
    <path d="M8 62 Q 135 66, 252 6" stroke="#b99da9" strokeWidth="2.4" fill="none" />
    {[
      { pts: '18,62 56,60 40,104', fill: '#c8dfcf' },
      { pts: '62,59 98,53 86,98', fill: '#f4c7a9' },
      { pts: '104,51 140,42 132,87', fill: '#d6cbe0' },
      { pts: '146,40 180,28 176,74', fill: '#c7dfe2' },
      { pts: '186,25 218,12 218,58', fill: '#f5cbac' },
      { pts: '222,10 248,2 252,44', fill: '#ddd7dc' },
    ].map((flag, i) => (
      <g key={i}>
        <polygon points={flag.pts} fill={flag.fill} stroke="#ffffff" strokeWidth="1.2" />
        <circle
          cx={38 + i * 41}
          cy={74 - i * 10}
          r="2.8"
          fill="#ffffff"
          opacity="0.8"
        />
      </g>
    ))}
  </svg>
);

/* 17. Sakura Pink Blossom & Yellow Frangipani Stickers (Scene 4) */
export const SakuraFlowerSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 80 80" className={`sticker-shadow select-none ${className}`} fill="none">
    {[0, 72, 144, 216, 288].map((angle) => (
      <g key={angle} transform={`rotate(${angle} 40 40)`}>
        <path
          d="M40 40 C30 26 28 12 36 8 C39 7 40 13 40 13 C40 13 41 7 44 8 C52 12 50 26 40 40 Z"
          fill="#f2b2be"
          stroke="#ffffff"
          strokeWidth="2.5"
        />
        <path d="M40 36 L40 18" stroke="#d97f93" strokeWidth="1.2" opacity="0.6" />
      </g>
    ))}
    <circle cx="40" cy="40" r="5" fill="#e87a8f" />
    <circle cx="40" cy="40" r="2.2" fill="#ffe7ad" />
  </svg>
);

export const FrangipaniFlowerSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 80 80" className={`sticker-shadow select-none ${className}`} fill="none">
    {[0, 72, 144, 216, 288].map((angle) => (
      <g key={angle} transform={`rotate(${angle} 40 40)`}>
        <path
          d="M40 40 C28 32 25 14 38 10 C48 8 53 24 40 40 Z"
          fill="#fffef5"
          stroke="#e8e1c8"
          strokeWidth="1.5"
        />
        <path
          d="M40 40 C34 34 34 22 40 20 C45 21 46 32 40 40 Z"
          fill="#f7d336"
          opacity="0.9"
        />
      </g>
    ))}
    <circle cx="40" cy="40" r="4" fill="#ebad1f" />
  </svg>
);

export const PuffyPinkHeartSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 80 74" className={`sticker-shadow select-none ${className}`} fill="none">
    <path
      d="M40 66 C40 66 8 46 8 24 C8 13 17 7 27 7 C33 7 37.5 11 40 15.5 C42.5 11 47 7 53 7 C63 7 72 13 72 24 C72 46 40 66 40 66 Z"
      fill="#edd0d8"
      stroke="#b78f9b"
      strokeWidth="2.5"
    />
    <path
      d="M40 58 C40 58 15 41 15 24 C15 16.5 21 12.5 27.5 12.5 C32.5 12.5 37 16 40 20.5 C43 16 47.5 12.5 52.5 12.5 C59 12.5 65 16.5 65 24 C65 41 40 58 40 58 Z"
      fill="none"
      stroke="#ffffff"
      strokeWidth="1.8"
      strokeOpacity="0.8"
    />
  </svg>
);

/* 18. Scene 6 Stickers: Band-Aid, Purple Flower, White Lily, Yellow Gingham Bow, Flork, Twin Ghosts, Milk & Mocha Bears, Chibi Kiss */
export const BandAidSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 110 38" className={`sticker-shadow select-none ${className}`} fill="none">
    <rect x="2" y="4" width="106" height="30" rx="15" fill="#e5c8a2" stroke="#c8a87e" strokeWidth="1.5" />
    <rect x="34" y="5" width="42" height="28" rx="3" fill="#f2dfc2" />
    {/* Tiny holes */}
    {[14, 22, 88, 96].map((x) =>
      [13, 25].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.4" fill="#c39f72" />)
    )}
    {/* Little dark brown heart in center */}
    <path
      d="M55 24 C55 24 49.5 20.5 49.5 17 C49.5 15.2 51 14 52.6 14 C53.7 14 54.5 14.6 55 15.4 C55.5 14.6 56.3 14 57.4 14 C59 14 60.5 15.2 60.5 17 C60.5 20.5 55 24 55 24 Z"
      fill="#6b4432"
    />
  </svg>
);

export const PurpleFlowerSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 100 100" className={`sticker-shadow select-none ${className}`} fill="none">
    {[0, 72, 144, 216, 288].map((a) => (
      <g key={a} transform={`rotate(${a} 50 50)`}>
        <path
          d="M50 50 C34 36 30 12 46 8 C58 6 66 28 50 50 Z"
          fill="#c48fc7"
          stroke="#a26ba6"
          strokeWidth="1.4"
          opacity="0.92"
        />
        <path d="M50 45 L49 20" stroke="#e9cdeb" strokeWidth="1.5" opacity="0.7" />
      </g>
    ))}
    <circle cx="50" cy="50" r="6" fill="#9a5c9e" />
    <circle cx="50" cy="50" r="2.5" fill="#f7e7aa" />
  </svg>
);

export const WhiteLilySticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 130 130" className={`sticker-shadow select-none ${className}`} fill="none">
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <g key={a} transform={`rotate(${a} 65 65)`}>
        <path
          d="M65 65 C48 52 46 18 65 8 C84 18 82 52 65 65 Z"
          fill="#fbfbf6"
          stroke="#dde0cc"
          strokeWidth="1.6"
        />
        <path d="M65 62 C61 48 61 32 65 24 C69 32 69 48 65 62 Z" fill="#e5eb9e" opacity="0.7" />
      </g>
    ))}
    {[0, 72, 144, 216, 288].map((a) => (
      <g key={a} transform={`rotate(${a} 65 65)`}>
        <line x1="65" y1="65" x2="65" y2="46" stroke="#b9c96c" strokeWidth="1.5" />
        <ellipse cx="65" cy="44" rx="2.6" ry="4" fill="#c9853b" />
      </g>
    ))}
    <circle cx="65" cy="65" r="4.5" fill="#a8bd5c" />
  </svg>
);

export const DoublePinkHeartsSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 116 86" className={`sticker-shadow select-none ${className}`} fill="none">
    <g transform="rotate(-12 36 42)">
      <path
        d="M36 68 C36 68 8 50 8 30 C8 19 16 13 25 13 C30.5 13 34 16.5 36 20.5 C38 16.5 41.5 13 47 13 C56 13 64 19 64 30 C64 50 36 68 36 68 Z"
        fill="#f3cedb"
        stroke="#ffffff"
        strokeWidth="3.5"
      />
      <ellipse cx="22" cy="25" rx="5" ry="3" fill="#ffffff" opacity="0.65" transform="rotate(-25 22 25)" />
    </g>
    <g transform="translate(36 8) rotate(14 36 42)">
      <path
        d="M36 68 C36 68 8 50 8 30 C8 19 16 13 25 13 C30.5 13 34 16.5 36 20.5 C38 16.5 41.5 13 47 13 C56 13 64 19 64 30 C64 50 36 68 36 68 Z"
        fill="#f7d8e3"
        stroke="#ffffff"
        strokeWidth="3.5"
      />
      <ellipse cx="22" cy="25" rx="5" ry="3" fill="#ffffff" opacity="0.65" transform="rotate(-25 22 25)" />
    </g>
  </svg>
);

export const FlorkHeartSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 120 120" className={`sticker-shadow select-none ${className}`} fill="none">
    {/* Floating mini hearts above */}
    <path
      d="M92 32 C92 32 82 25 82 19 C82 15.5 85 13.5 88 13.5 C90 13.5 91.2 14.8 92 16 C92.8 14.8 94 13.5 96 13.5 C99 13.5 102 15.5 102 19 C102 25 92 32 92 32 Z"
      fill="#efb6c5"
      stroke="#ffffff"
      strokeWidth="2.5"
    />
    {/* Sock-puppet body */}
    <path
      d="M42 114 C40 86 42 54 46 42 C50 30 78 28 84 44 C89 58 92 88 94 114 Z"
      fill="#ffffff"
      stroke="#363234"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    {/* Cute eyes & mouth */}
    <circle cx="57" cy="52" r="2.6" fill="#363234" />
    <circle cx="71" cy="51" r="2.6" fill="#363234" />
    <path d="M58 58 Q64 62 70 57" stroke="#363234" strokeWidth="2.2" strokeLinecap="round" />
    {/* Blush */}
    <ellipse cx="52" cy="56" rx="4" ry="2.2" fill="#f7b7c8" opacity="0.7" />
    <ellipse cx="76" cy="55" rx="4" ry="2.2" fill="#f7b7c8" opacity="0.7" />
    {/* Little outstretched arms holding a pink heart */}
    <path d="M50 74 L26 68" stroke="#363234" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M58 84 L28 77" stroke="#363234" strokeWidth="2.8" strokeLinecap="round" />
    <path
      d="M22 80 C22 80 12 73 12 67 C12 63.5 15 61.5 18 61.5 C20 61.5 21.2 62.8 22 64 C22.8 62.8 24 61.5 26 61.5 C29 61.5 32 63.5 32 67 C32 73 22 80 22 80 Z"
      fill="#f39cb5"
      stroke="#363234"
      strokeWidth="1.8"
    />
  </svg>
);

export const TwinGhostsSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 116 84" className={`sticker-shadow select-none ${className}`} fill="none">
    {/* Left ghost */}
    <path
      d="M14 68 L14 36 C14 20 26 12 36 12 C48 12 56 22 56 36 L56 68 Q49 74 42 68 Q35 74 28 68 Q21 74 14 68 Z"
      fill="#ffffff"
      stroke="#c77792"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <circle cx="30" cy="36" r="2.3" fill="#4a353c" />
    <circle cx="42" cy="36" r="2.3" fill="#4a353c" />
    <ellipse cx="26" cy="41" rx="3.2" ry="1.8" fill="#f5a5be" />
    <ellipse cx="46" cy="41" rx="3.2" ry="1.8" fill="#f5a5be" />
    {/* Right ghost */}
    <path
      d="M58 70 L58 38 C58 22 69 14 80 14 C92 14 102 24 102 38 L102 70 Q94 76 87 70 Q80 76 73 70 Q65 76 58 70 Z"
      fill="#ffffff"
      stroke="#c77792"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <circle cx="74" cy="38" r="2.3" fill="#4a353c" />
    <circle cx="86" cy="38" r="2.3" fill="#4a353c" />
    <ellipse cx="70" cy="43" rx="3.2" ry="1.8" fill="#f5a5be" />
    <ellipse cx="90" cy="43" rx="3.2" ry="1.8" fill="#f5a5be" />
  </svg>
);

export const YellowGinghamBowSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 130 110" className={`sticker-shadow select-none ${className}`} fill="none">
    <defs>
      <pattern id="yellowGingham" width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" fill="#fff7cc" />
        <rect width="6" height="12" fill="#f3d46b" fillOpacity="0.55" />
        <rect width="12" height="6" fill="#f3d46b" fillOpacity="0.55" />
      </pattern>
    </defs>
    {/* Tails */}
    <path d="M58 56 L36 100 L52 94 L58 104 L66 60 Z" fill="url(#yellowGingham)" stroke="#d2b046" strokeWidth="1.6" />
    <path d="M72 56 L94 100 L78 94 L72 104 L64 60 Z" fill="url(#yellowGingham)" stroke="#d2b046" strokeWidth="1.6" />
    {/* Loops */}
    <path d="M62 48 C44 18 12 20 14 48 C16 70 46 68 62 56 Z" fill="url(#yellowGingham)" stroke="#d2b046" strokeWidth="1.8" />
    <path d="M68 48 C86 18 118 20 116 48 C114 70 84 68 68 56 Z" fill="url(#yellowGingham)" stroke="#d2b046" strokeWidth="1.8" />
    <rect x="57" y="42" width="16" height="18" rx="5" fill="#f4d468" stroke="#d2b046" strokeWidth="1.8" />
  </svg>
);

export const MilkMochaBearsSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 120 96" className={`sticker-shadow select-none ${className}`} fill="none">
    {/* Brown bear (Mocha) */}
    <circle cx="24" cy="24" r="9" fill="#c7954a" stroke="#6c4d20" strokeWidth="2.2" />
    <circle cx="52" cy="24" r="9" fill="#c7954a" stroke="#6c4d20" strokeWidth="2.2" />
    <ellipse cx="38" cy="44" rx="22" ry="19" fill="#d4a254" stroke="#6c4d20" strokeWidth="2.4" />
    <ellipse cx="38" cy="70" rx="18" ry="18" fill="#d4a254" stroke="#6c4d20" strokeWidth="2.4" />
    <circle cx="34" cy="42" r="2" fill="#4b3211" />
    <circle cx="46" cy="42" r="2" fill="#4b3211" />
    <path d="M38 47 Q41 49 44 47" stroke="#4b3211" strokeWidth="1.8" strokeLinecap="round" />
    {/* White bear (Milk) */}
    <circle cx="66" cy="28" r="8.5" fill="#ffffff" stroke="#6a6568" strokeWidth="2.2" />
    <circle cx="94" cy="28" r="8.5" fill="#ffffff" stroke="#6a6568" strokeWidth="2.2" />
    <ellipse cx="80" cy="47" rx="21" ry="18" fill="#ffffff" stroke="#6a6568" strokeWidth="2.4" />
    <ellipse cx="78" cy="72" rx="18" ry="17" fill="#ffffff" stroke="#6a6568" strokeWidth="2.4" />
    <circle cx="72" cy="45" r="2" fill="#474144" />
    <circle cx="84" cy="45" r="2" fill="#474144" />
    <ellipse cx="68" cy="50" rx="3.2" ry="1.8" fill="#f7b2c4" />
    <ellipse cx="88" cy="50" rx="3.2" ry="1.8" fill="#f7b2c4" />
    {/* Hugging paw */}
    <ellipse cx="60" cy="65" rx="10" ry="6" fill="#d4a254" stroke="#6c4d20" strokeWidth="2.2" />
  </svg>
);

export const ChibiKissSticker: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 156 122" className={`sticker-shadow select-none ${className}`} fill="none">
    {/* Left blushing chibi */}
    <ellipse cx="48" cy="46" rx="32" ry="27" fill="#ffffff" stroke="#3c3a3e" strokeWidth="2.8" />
    <path d="M30 71 C26 94 28 112 38 114 L58 114 C68 112 68 92 66 72" fill="#ffffff" stroke="#3c3a3e" strokeWidth="2.8" strokeLinejoin="round" />
    {/* Happy squint eyes & cute smile */}
    <path d="M34 44 Q38 40 42 44" stroke="#3c3a3e" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M52 44 Q56 40 60 44" stroke="#3c3a3e" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M44 51 Q47 54 50 51" stroke="#3c3a3e" strokeWidth="2.2" strokeLinecap="round" />
    <ellipse cx="32" cy="52" rx="5" ry="2.6" fill="#f8b7c9" opacity="0.8" />
    <ellipse cx="62" cy="52" rx="5" ry="2.6" fill="#f8b7c9" opacity="0.8" />
    {/* Right chibi leaning in for sweet cheek kiss */}
    <ellipse cx="104" cy="44" rx="28" ry="25" fill="#ffffff" stroke="#3c3a3e" strokeWidth="2.8" />
    <path d="M84 68 C82 92 84 112 94 114 L116 114 C124 112 124 90 120 68" fill="#ffffff" stroke="#3c3a3e" strokeWidth="2.8" strokeLinejoin="round" />
    <path d="M88 42 Q92 38 96 42" stroke="#3c3a3e" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M77 49 Q81 47 78 53" stroke="#3c3a3e" strokeWidth="2.2" strokeLinecap="round" />
    {/* Arms hugging */}
    <path d="M88 78 Q72 82 64 75" stroke="#3c3a3e" strokeWidth="2.8" strokeLinecap="round" fill="none" />
  </svg>
);

export const BirthdayMiniBunting: React.FC<{ className?: string }> = ({ className = '' }) => {
  const letters = ['B', 'I', 'R', 'T', 'H', 'D', 'A', 'Y'];
  return (
    <div className={`flex items-start justify-center gap-0.5 select-none ${className}`}>
      {letters.map((ch, idx) => (
        <span
          key={idx}
          style={{
            backgroundColor: idx % 2 === 0 ? '#e8b9ca' : '#d89fb4',
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)',
          }}
          className="inline-flex h-7 w-5 items-start justify-center pt-0.5 text-[11px] font-bold text-white shadow-xs sm:h-8 sm:w-6 sm:text-xs"
        >
          {ch}
        </span>
      ))}
    </div>
  );
};
