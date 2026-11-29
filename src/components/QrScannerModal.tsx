import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Download, QrCode, X } from 'lucide-react';
import QRCode from 'qrcode';
import { STICKER_ASSETS } from '../data/photos';

interface QrScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PUBLIC_SHARED_APP_URL =
  'https://ais-pre-gblszcunsp7q4v6j4shavz-214934935224.asia-southeast1.run.app';

const DEFAULT_SHARE_URL =
  typeof window !== 'undefined'
    ? window.location.hostname.startsWith('ais-dev-')
      ? PUBLIC_SHARED_APP_URL
      : window.location.origin + window.location.pathname
    : PUBLIC_SHARED_APP_URL;

export const QrScannerModal: React.FC<QrScannerModalProps> = ({ isOpen, onClose }) => {
  const [targetUrl, setTargetUrl] = useState(DEFAULT_SHARE_URL);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!targetUrl.trim()) return;
    let active = true;

    QRCode.toDataURL(targetUrl.trim(), {
      width: 560,
      margin: 2,
      color: {
        dark: '#4a2535',
        light: '#fff9fb',
      },
      errorCorrectionLevel: 'H',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [targetUrl]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl.trim());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleDownloadPosterCard = () => {
    if (!qrDataUrl) return;
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 1160;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Soft pink striped background card
    ctx.fillStyle = '#fdf6f9';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let x = 0; x < canvas.width; x += 72) {
      ctx.fillStyle = '#f9dce6';
      ctx.fillRect(x, 0, 36, canvas.height);
    }

    // White inner card
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#d99cb4';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(70, 70, 760, 1020, 42);
    ctx.fill();
    ctx.stroke();

    // Title
    ctx.fillStyle = '#d95f88';
    ctx.font = 'italic 800 50px Rubik, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SURPRISE FOR BATHINAAA', 450, 175);

    ctx.fillStyle = '#6b4c57';
    ctx.font = '600 28px sans-serif';
    ctx.fillText('Scan with Google Lens / Phone Camera to open!', 450, 232);

    const img = new Image();
    img.onload = () => {
      // Pink frame around QR
      ctx.fillStyle = '#fff5f8';
      ctx.strokeStyle = '#e5a4be';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(190, 285, 520, 520, 28);
      ctx.fill();
      ctx.stroke();

      ctx.drawImage(img, 215, 310, 470, 470);

      ctx.fillStyle = '#b84c74';
      ctx.font = 'bold 30px sans-serif';
      ctx.fillText('10s Countdown -> Birthday Surprise Inside ♥', 450, 885);

      ctx.fillStyle = '#8b6c78';
      ctx.font = '500 20px monospace';
      const shortUrl =
        targetUrl.length > 52 ? targetUrl.slice(0, 52) + '...' : targetUrl;
      ctx.fillText(shortUrl, 450, 955);

      const link = document.createElement('a');
      link.download = 'Bathinaaa-Surprise-Scanner-QR.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.src = qrDataUrl;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2a1820]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Website QR Scanner Card"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[440px] rounded-3xl border-[3px] border-[#d99cb4] bg-[#fff9fb] p-6 text-center shadow-2xl sm:p-7"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close QR scanner modal"
              className="absolute top-3.5 right-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#f8e1ea] text-[#5e3a48] transition-transform hover:scale-105"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Decorative Lily */}
            <img
              src={STICKER_ASSETS.pinkLily}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute -top-6 -left-6 w-20 -rotate-12 select-none"
            />

            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#fbe4ee] px-3.5 py-1 text-xs font-bold text-[#c14d77]">
              <QrCode className="h-3.5 w-3.5" />
              <span>Google Scanner / Camera QR</span>
            </div>

            <h2 className="font-display-italic mt-2 text-2xl tracking-wide text-[#de6b92] uppercase">
              Scan To Open Surprise
            </h2>
            <p className="font-handwriting mt-0.5 text-sm font-semibold text-[#6b4c57]">
              Download this QR card & send it to Janvi — scanning on Google Scanner opens the
              10-second lock countdown!
            </p>

            {/* QR Code Preview Frame */}
            <div className="mx-auto my-4 flex h-56 w-56 items-center justify-center rounded-2xl border-2 border-[#e5b2c6] bg-white p-3 shadow-inner">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="QR code for Bathinaaa Birthday Surprise website"
                  className="h-full w-full object-contain"
                />
              ) : (
                <span className="text-xs text-[#9c7886]">Generating QR...</span>
              )}
            </div>

            {/* Editable Link Input (in case user hosts on GitHub Pages and wants QR for that link) */}
            <div className="mb-4 text-left">
              <label
                htmlFor="qr-url-input"
                className="font-bubble mb-1 block text-xs font-bold text-[#7d5565]"
              >
                Website Link (Current or your GitHub Pages URL):
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  id="qr-url-input"
                  type="url"
                  value={targetUrl}
                  onChange={(e) => setTargetUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-[#dfb4c5] bg-white px-3 py-2 text-xs text-[#4a323c] focus:border-[#c95b82] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-[#dfb4c5] bg-[#fdf1f6] px-3 py-2 text-xs font-bold text-[#7a485b] hover:bg-[#fae2ec] whitespace-nowrap"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Download QR Card Button */}
            <button
              type="button"
              onClick={handleDownloadPosterCard}
              className="blush-3d-btn font-display-italic inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-base tracking-wider text-white whitespace-nowrap shrink-0"
            >
              <Download className="h-5 w-5" />
              <span>DOWNLOAD QR SCANNER CARD</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
