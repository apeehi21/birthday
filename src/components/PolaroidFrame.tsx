import React from 'react';
import { motion } from 'motion/react';
import { JanviPhoto } from '../data/photos';

interface PolaroidFrameProps {
  photo: JanviPhoto;
  rotate?: number;
  className?: string;
  imageAspect?: string;
  onClick?: () => void;
  children?: React.ReactNode;
  delay?: number;
  customImgClass?: string;
}

export const PolaroidFrame: React.FC<PolaroidFrameProps> = ({
  photo,
  rotate = 0,
  className = '',
  imageAspect = 'aspect-[4/4.2]',
  onClick,
  children,
  delay = 0.15,
  customImgClass,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, rotate: rotate - 5, y: 22 }}
      animate={{ opacity: 1, scale: 1, rotate, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.035, rotate: rotate * 0.4, zIndex: 35 }}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`polaroid-card relative select-none p-2.5 pb-9 sm:p-3 sm:pb-11 ${
        onClick ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D86A92]' : ''
      } ${className}`}
    >
      <div className={`relative w-full overflow-hidden bg-[#f4e4eb] ${imageAspect}`}>
        <img
          src={photo.src}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          className={`h-full w-full ${customImgClass ?? photo.imgClassName}`}
        />
      </div>
      {children}
    </motion.div>
  );
};
