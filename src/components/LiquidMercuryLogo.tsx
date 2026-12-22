import { useState } from 'react';
import { motion } from 'motion/react';
import type { ThemeMode } from '../data/sandboxData';

export const MERCURY_WORDMARK_IMG = '/assets/aistudio/twinpy-wordmark_01214512.jpg';
export const MERCURY_CLEAN_TRANSPARENT_PNG =
  '/assets/aistudio/twinpy-mercury-clean-transparent_c39c4004.png';
export const MERCURY_AVATAR_IMG = '/assets/aistudio/twinpy-mercury-avatar_3233f3b2.jpg';

// Continuous single-line liquid mercury monogram path (kept for SVG code export)
export const MERCURY_MONOGRAM_D =
  'M 12 26 C 17 16, 24 13, 27.5 16.5 C 30.5 19.5, 22 25.5, 17 25.5 C 21 25.5, 22.5 34, 24.5 47.5 C 25.4 53.5, 29.5 53.5, 32.5 46 C 36.5 36, 40.5 26, 44.5 25 C 48.5 24, 51.5 35, 55 46.5 C 57.5 54, 62 53.5, 65.5 44 C 69 34.5, 72 26.5, 76 26.5 C 79.5 26.5, 78.5 38, 74.5 50.5 C 70.5 63, 62 72, 51 71.5 C 45.5 71.2, 42 68, 43.5 63.5';

const TOP_DROPLET_D =
  'M 19.2 4.6 C 21.3 4.6, 22.8 6.4, 22.2 8.4 C 21.7 10.0, 19.8 10.8, 18.2 10.1 C 16.5 9.3, 16.4 6.7, 17.8 5.2 C 18.2 4.8, 18.7 4.6, 19.2 4.6 Z';
const TAIL_DROPLET_D =
  'M 37.6 58.8 C 39.4 58.8, 40.7 60.3, 40.2 62.0 C 39.8 63.4, 38.1 64.0, 36.8 63.4 C 35.4 62.7, 35.3 60.5, 36.5 59.3 C 36.8 59.0, 37.2 58.8, 37.6 58.8 Z';

export function getMercuryMonogramSvgMarkup(withDroplets: boolean): string {
  const idSuffix = withDroplets ? 'drop' : 'clean';
  const dropletsShadow = withDroplets
    ? `
    <path d="${TOP_DROPLET_D}" fill="#1C1528" opacity="0.82" transform="translate(0.8, 1.8)" />
    <path d="${TAIL_DROPLET_D}" fill="#1C1528" opacity="0.82" transform="translate(0.8, 1.8)" />`
    : '';
  const dropletsBody = withDroplets
    ? `
    <path d="${TOP_DROPLET_D}" fill="url(#twinpy-mercury-${idSuffix})" />
    <path d="${TAIL_DROPLET_D}" fill="url(#twinpy-mercury-${idSuffix})" />`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 84" fill="none">
  <defs>
    <linearGradient id="twinpy-mercury-${idSuffix}" x1="10" y1="8" x2="88" y2="76" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="28%" stop-color="#F5DCEB" />
      <stop offset="60%" stop-color="#E86BA8" />
      <stop offset="86%" stop-color="#8F3F6E" />
      <stop offset="100%" stop-color="#F5DCEB" />
    </linearGradient>
    <filter id="twinpy-mercury-spec-${idSuffix}" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.9" result="bump" />
      <feSpecularLighting in="bump" surfaceScale="4.6" specularConstant="1.35" specularExponent="24" lighting-color="#FFFFFF" result="spec">
        <fePointLight x="48" y="-20" z="72" />
      </feSpecularLighting>
      <feComposite in="spec" in2="SourceAlpha" operator="in" result="specClip" />
      <feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="pinkBlur" />
      <feFlood flood-color="#E86BA8" flood-opacity="0.54" result="pinkColor" />
      <feComposite in="pinkColor" in2="pinkBlur" operator="in" result="pinkGlow" />
      <feMerge>
        <feMergeNode in="pinkGlow" />
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="specClip" />
      </feMerge>
    </filter>
  </defs>
  <g filter="url(#twinpy-mercury-spec-${idSuffix})">${dropletsShadow}
    <path d="${MERCURY_MONOGRAM_D}" stroke="url(#twinpy-mercury-${idSuffix})" stroke-width="6.8" stroke-linecap="round" stroke-linejoin="round" />${dropletsBody}
  </g>
</svg>`;
}

interface MercuryRenderImageProps {
  variant: 'clean' | 'avatar';
  className?: string;
  imgClassName?: string;
  screenBlend?: boolean;
  radialMask?: boolean;
  alt?: string;
}

export function MercuryRenderImage({
  variant,
  className = 'h-12 w-14',
  imgClassName = 'scale-[1.26]',
  screenBlend = false,
  radialMask = false,
  alt = 'Жидкая ртутная монограмма tWinpy',
}: MercuryRenderImageProps) {
  const src = variant === 'clean' ? MERCURY_CLEAN_TRANSPARENT_PNG : MERCURY_AVATAR_IMG;
  const maskStyle = radialMask
    ? {
        WebkitMaskImage:
          'radial-gradient(circle at 50% 50%, #000 50%, rgba(0,0,0,0.88) 64%, transparent 86%)',
        maskImage:
          'radial-gradient(circle at 50% 50%, #000 50%, rgba(0,0,0,0.88) 64%, transparent 86%)',
      }
    : undefined;

  return (
    <div
      className={`pointer-events-none relative flex items-center justify-center ${className}`}
      style={{
        ...(screenBlend ? { mixBlendMode: 'screen' as const } : {}),
        ...maskStyle,
      }}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`h-full w-full object-contain object-center select-none ${imgClassName}`}
      />
    </div>
  );
}

// Seamless 3-part polygon clip-paths matching twinpy-wordmark_01214512.jpg letter contours:
// Left "t" (0..23.6%), Middle "W" including upper-right sweep above "i" dot (23.6..51.5% top / 45.2% bottom), Right "inpy" (remaining)
const WORDMARK_SLICE_T = 'polygon(0% 0%, 23.6% 0%, 23.6% 100%, 0% 100%)';
const WORDMARK_SLICE_W =
  'polygon(23.6% 0%, 51.5% 0%, 51.5% 28.5%, 45.2% 33%, 45.2% 100%, 23.6% 100%)';
const WORDMARK_SLICE_INPY =
  'polygon(51.5% 0%, 100% 0%, 100% 100%, 45.2% 100%, 45.2% 33%, 51.5% 28.5%)';

const OVAL_MASK_STYLE = {
  WebkitMaskImage:
    'radial-gradient(ellipse 46% 42% at 50% 50%, #000 62%, rgba(0,0,0,0.85) 75%, transparent 94%)',
  maskImage:
    'radial-gradient(ellipse 46% 42% at 50% 50%, #000 62%, rgba(0,0,0,0.85) 75%, transparent 94%)',
};

interface MercuryInteractiveWordmarkProps {
  size?: 'hero' | 'navbar';
  theme?: ThemeMode;
  haloRatio?: number;
  onClick?: () => void;
  ariaLabel?: string;
}

export function MercuryInteractiveWordmark({
  size = 'hero',
  haloRatio = 0.55,
  onClick,
  ariaLabel = 'tWinpy — логотип',
}: MercuryInteractiveWordmarkProps) {
  const [hovered, setHovered] = useState(false);

  const isHero = size === 'hero';

  // Stationary hitbox covering the full central zone of the header
  const hitboxClass = isHero
    ? 'relative flex h-[66px] w-[204px] sm:h-[74px] sm:w-[258px] md:w-[288px] items-center justify-center py-1 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86BA8]'
    : 'relative flex h-[44px] w-[144px] items-center justify-center py-1 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86BA8]';

  // Aspect-locked (~2.35:1) render wrapper so all 3 clipped parts cover the center cleanly without squishing
  const renderBoxClass = isHero
    ? 'pointer-events-none relative h-[84px] w-[198px] sm:h-[98px] sm:w-[230px] md:h-[108px] md:w-[254px] shrink-0'
    : 'pointer-events-none relative h-[56px] w-[132px] shrink-0';

  const tShift = isHero ? 36 : 20;
  const inpyShift = isHero ? -46 : -26;
  const haloAlphaStrong = (0.44 + 0.34 * haloRatio).toFixed(2);
  const haloAlphaMid = (0.20 + 0.20 * haloRatio).toFixed(2);

  return (
    <button
      type="button"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onClick={() => {
        if (onClick) {
          onClick();
        } else {
          setHovered((prev) => !prev);
        }
      }}
      className={hitboxClass}
      aria-label={ariaLabel}
    >
      {/* Wide soft #E86BA8 pink halo blooming across the full width of the retracted wordmark */}
      <motion.div
        initial={false}
        animate={{
          opacity: hovered ? 1 : 0,
          scale: hovered ? 1.04 : 0.72,
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-md ${
          isHero
            ? 'h-[62px] w-[220px] sm:h-[70px] sm:w-[276px]'
            : 'h-[40px] w-[138px]'
        }`}
        style={{
          background: `radial-gradient(ellipse 52% 48% at 50% 50%, rgba(232, 107, 168, ${haloAlphaStrong}) 0%, rgba(232, 107, 168, ${haloAlphaMid}) 46%, rgba(232, 107, 168, 0) 76%)`,
        }}
        aria-hidden="true"
      />

      {/* Wide 3D liquid-mercury wordmark render (screen blend + soft oval mask, split by clip-path into t | W | inpy) */}
      <div
        className={renderBoxClass}
        style={{
          mixBlendMode: 'screen',
          ...OVAL_MASK_STYLE,
        }}
      >
        {/* Slice 1: "t" sliding RIGHT into center on hover */}
        <motion.div
          initial={false}
          animate={{
            x: hovered ? tShift : 0,
            opacity: hovered ? 0 : 1,
            scale: hovered ? 0.88 : 1,
            filter: hovered ? 'blur(4px)' : 'blur(0px)',
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 26, mass: 0.85 }}
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: WORDMARK_SLICE_T }}
        >
          <img
            src={MERCURY_WORDMARK_IMG}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain object-center select-none"
          />
        </motion.div>

        {/* Slice 2: "W" dissolving smoothly in the center */}
        <motion.div
          initial={false}
          animate={{
            scale: hovered ? 0.82 : 1,
            opacity: hovered ? 0 : 1,
            filter: hovered ? 'blur(3px)' : 'blur(0px)',
          }}
          transition={{ type: 'spring', stiffness: 330, damping: 26 }}
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: WORDMARK_SLICE_W }}
        >
          <img
            src={MERCURY_WORDMARK_IMG}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain object-center select-none"
          />
        </motion.div>

        {/* Slice 3: "inpy" sliding LEFT into center on hover */}
        <motion.div
          initial={false}
          animate={{
            x: hovered ? inpyShift : 0,
            opacity: hovered ? 0 : 1,
            scale: hovered ? 0.88 : 1,
            filter: hovered ? 'blur(4px)' : 'blur(0px)',
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 26, mass: 0.85 }}
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: WORDMARK_SLICE_INPY }}
        >
          <img
            src={MERCURY_WORDMARK_IMG}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain object-center select-none"
          />
        </motion.div>
      </div>

      {/* Folded center mark: Transparent PNG monogram at full header height */}
      <motion.div
        initial={false}
        animate={{
          scale: hovered ? 1.04 : 0.72,
          opacity: hovered ? 1 : 0,
          filter: hovered
            ? `blur(0px) drop-shadow(0 0 14px rgba(232, 107, 168, ${haloAlphaStrong}))`
            : 'blur(3px) drop-shadow(0 0 0px rgba(232, 107, 168, 0))',
        }}
        transition={{ type: 'spring', stiffness: 340, damping: 25, mass: 0.8 }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <img
          src={MERCURY_CLEAN_TRANSPARENT_PNG}
          alt="Монограмма tWinpy"
          referrerPolicy="no-referrer"
          className={`pointer-events-none w-auto object-contain select-none ${
            isHero ? 'h-[58px] sm:h-[66px]' : 'h-[38px]'
          }`}
        />
      </motion.div>
    </button>
  );
}
