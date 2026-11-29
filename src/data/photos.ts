export interface JanviPhoto {
  id: string;
  src: string;
  alt: string;
  /** Framing utility class to preserve Janvi's face & crop out any raw screenshot borders cleanly */
  imgClassName: string;
  caption: string;
}

export const JANVI_PHOTOS: Record<
  'sweaterSmile' | 'yellowWink' | 'yellowPose' | 'whitePout' | 'mirrorWink' | 'yellowDupatta',
  JanviPhoto
> = {
  sweaterSmile: {
    id: 'sweaterSmile',
    src: '/assets/aistudio/Screenshot_2026-11-29_6.37.54_PM_873434ed.png',
    alt: 'Janvi smiling softly in pastel blue knit sweater',
    imgClassName: 'object-cover object-[50%_26%]',
    caption: 'That softest, warmest smile ✨',
  },
  yellowWink: {
    id: 'yellowWink',
    src: '/assets/aistudio/Screenshot_2026-11-29_6.38.03_PM_48540da2.png',
    alt: 'Janvi winking playfully in yellow floral kurta',
    imgClassName: 'object-cover object-[50%_25%]',
    caption: 'The cutest little wink 💛',
  },
  yellowPose: {
    id: 'yellowPose',
    src: '/assets/aistudio/Screenshot_2026-11-29_6.38.14_PM_4be4cac2.png',
    alt: 'Janvi posing in yellow floral embroidered kurta',
    // Cleanly frames only the left ~68% clean portrait, completely avoiding the right-side pixel artifact
    imgClassName: 'object-cover object-[24%_14%] scale-[1.42] origin-[24%_16%]',
    caption: 'Effortlessly pretty always 🌸',
  },
  whitePout: {
    id: 'whitePout',
    src: '/assets/aistudio/Screenshot_2026-11-29_6.38.28_PM_60027018.png',
    alt: 'Janvi making an adorable pout in white sweater',
    imgClassName: 'object-cover object-[50%_20%]',
    caption: 'Adorable little pout 🤍',
  },
  mirrorWink: {
    id: 'mirrorWink',
    src: '/assets/aistudio/Screenshot_2026-11-29_6.38.39_PM_585bf93d.png',
    alt: 'Janvi mirror selfie winking in yellow floral kurta',
    // Centers nicely on Janvi's face and pose on the left-center of the mirror shot
    imgClassName: 'object-cover object-[24%_18%] scale-[1.24] origin-[24%_20%]',
    caption: 'Cute mirror wink moments ✨',
  },
  yellowDupatta: {
    id: 'yellowDupatta',
    src: '/assets/aistudio/Screenshot_2026-11-29_6.38.54_PM_c6b11f1f.png',
    alt: 'Janvi smiling over her shoulder in lemon yellow suit with pink dupatta',
    // Zooms gently past the narrow side frame borders
    imgClassName: 'object-cover object-[48%_14%] scale-[1.18] origin-[48%_18%]',
    caption: 'Looking like a dream 💗',
  },
};

export const STICKER_ASSETS = {
  angryCat: '/assets/stickers/angry_cat.png',
  partyCat: '/assets/stickers/party_cat.png',
  vintageHeartCake: '/assets/stickers/vintage_heart_cake.png',
  pinkRosesBouquet: '/assets/stickers/pink_roses_bouquet.png',
  pinkLily: '/assets/stickers/pink_lily.png',
  redKiss: '/assets/stickers/red_kiss.png',
} as const;
