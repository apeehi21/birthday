/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { QrCode, Volume2, VolumeX } from 'lucide-react';
import { Scene0CountdownLock } from './components/Scene0CountdownLock';
import { Scene1Surprise } from './components/Scene1Surprise';
import { Scene2TryAgain } from './components/Scene2TryAgain';
import { Scene3BirthdayCollage } from './components/Scene3BirthdayCollage';
import { SceneCakeBlow } from './components/SceneCakeBlow';
import { Scene4LetterEnvelope } from './components/Scene4LetterEnvelope';
import { Scene5PersonalLetter } from './components/Scene5PersonalLetter';
import { Scene6PrettyGirlGallery } from './components/Scene6PrettyGirlGallery';
import { QrScannerModal } from './components/QrScannerModal';

type SceneId =
  | 'countdown'
  | 'surprise'
  | 'try-again'
  | 'collage'
  | 'cake'
  | 'envelope'
  | 'letter'
  | 'gallery';

const BGM_AUDIO_SRC = '/assets/aistudio/ReelAudio-81828_291fa337.mp3';

export default function App() {
  const [scene, setScene] = useState<SceneId>('countdown');
  const [musicStarted, setMusicStarted] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [scene]);

  // Keep the background song playing on infinite loop
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;

    const handleEnded = () => {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    };

    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const handleYesClick = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.loop = true;
      audio
        .play()
        .then(() => {
          setMusicStarted(true);
          setIsMusicPlaying(true);
        })
        .catch(() => {
          setMusicStarted(true);
        });
    }
    setScene('collage');
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMusicPlaying) {
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      audio.loop = true;
      audio
        .play()
        .then(() => {
          setMusicStarted(true);
          setIsMusicPlaying(true);
        })
        .catch(() => {});
    }
  };

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#F7E8EE]">
      {/* Persistent Looping Background Audio */}
      <audio ref={audioRef} src={BGM_AUDIO_SRC} loop preload="auto" />

      {/* Top-Right Floating Action Controls: QR Scanner Card Button + Song ON/OFF Toggle */}
      <div className="fixed top-3 right-3 z-40 flex items-center gap-2 sm:top-4 sm:right-5">
        <button
          type="button"
          onClick={() => setIsQrModalOpen(true)}
          aria-label="Open website QR code scanner card"
          className="font-bubble inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#b57a93] bg-white/90 px-3.5 py-2 text-xs font-bold text-[#6c4254] shadow-[0_4px_14px_rgba(138,86,110,0.22)] backdrop-blur-xs transition-transform duration-150 hover:scale-105 active:scale-95 sm:px-4 sm:py-2 sm:text-sm whitespace-nowrap shrink-0"
        >
          <QrCode className="h-4 w-4 text-[#d85c88]" />
          <span>QR Scanner</span>
        </button>

        {musicStarted && (
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={isMusicPlaying ? 'Turn off background song' : 'Turn on background song'}
            className="font-bubble inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#b57a93] bg-white/90 px-3.5 py-2 text-xs font-bold text-[#6c4254] shadow-[0_4px_14px_rgba(138,86,110,0.22)] backdrop-blur-xs transition-transform duration-150 hover:scale-105 active:scale-95 sm:px-4 sm:py-2 sm:text-sm whitespace-nowrap shrink-0"
          >
            {isMusicPlaying ? (
              <>
                <Volume2 className="h-4 w-4 text-[#d85c88] animate-pulse" />
                <span>Song: ON</span>
              </>
            ) : (
              <>
                <VolumeX className="h-4 w-4 text-[#8c6b79]" />
                <span>Song: OFF</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Shareable Google Scanner QR Code Modal */}
      <QrScannerModal isOpen={isQrModalOpen} onClose={() => setIsQrModalOpen(false)} />

      <AnimatePresence mode="wait">
        <motion.div
          key={scene}
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="min-h-screen w-full"
        >
          {scene === 'countdown' && (
            <Scene0CountdownLock onComplete={() => setScene('surprise')} />
          )}

          {scene === 'surprise' && (
            <Scene1Surprise
              onYes={handleYesClick}
              onNo={() => setScene('try-again')}
            />
          )}

          {scene === 'try-again' && (
            <Scene2TryAgain onBack={() => setScene('surprise')} />
          )}

          {scene === 'collage' && (
            <Scene3BirthdayCollage onNext={() => setScene('cake')} />
          )}

          {scene === 'cake' && (
            <SceneCakeBlow onNext={() => setScene('envelope')} />
          )}

          {scene === 'envelope' && (
            <Scene4LetterEnvelope onOpenLetter={() => setScene('letter')} />
          )}

          {scene === 'letter' && (
            <Scene5PersonalLetter onNext={() => setScene('gallery')} />
          )}

          {scene === 'gallery' && (
            <Scene6PrettyGirlGallery onReplay={() => setScene('countdown')} />
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
