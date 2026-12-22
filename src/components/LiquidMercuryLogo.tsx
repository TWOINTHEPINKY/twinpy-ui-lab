import { useId, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { ThemeMode } from '../data/sandboxData';

export const MERCURY_CLEAN_IMG = '/assets/aistudio/twinpy-mercury-clean_335d187f.jpg';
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
  imgClassName = 'scale-[1.34]',
  screenBlend = true,
  radialMask = true,
  alt = 'Жидкая ртутная монограмма tWinpy',
}: MercuryRenderImageProps) {
  const src = variant === 'clean' ? MERCURY_CLEAN_IMG : MERCURY_AVATAR_IMG;
  const maskStyle = radialMask
    ? {
        WebkitMaskImage:
          'radial-gradient(circle at 50% 50%, #000 44%, rgba(0,0,0,0.88) 58%, transparent 78%)',
        maskImage:
          'radial-gradient(circle at 50% 50%, #000 44%, rgba(0,0,0,0.88) 58%, transparent 78%)',
      }
    : undefined;

  return (
    <div
      className={`pointer-events-none relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        ...(screenBlend ? { mixBlendMode: 'screen' as const } : {}),
        ...maskStyle,
      }}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`h-full w-full object-cover object-center select-none ${imgClassName}`}
      />
    </div>
  );
}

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
  const uid = useId().replace(/:/g, '');
  const gradId = `word-chrome-${uid}`;
  const specFilterId = `word-spec-${uid}`;

  const tRef = useRef<SVGTextElement | null>(null);
  const wRef = useRef<SVGTextElement | null>(null);
  const inpyRef = useRef<SVGTextElement | null>(null);

  const isHero = size === 'hero';
  const fontSize = isHero ? 36 : 29;
  const vbWidth = isHero ? 160 : 136;
  const vbHeight = isHero ? 58 : 48;
  const baselineY = isHero ? 38 : 32;

  const [widths, setWidths] = useState<{ t: number; w: number; inpy: number }>(() =>
    isHero ? { t: 12.6, w: 34.4, inpy: 67.8 } : { t: 10.2, w: 27.8, inpy: 54.6 }
  );

  useLayoutEffect(() => {
    const measure = () => {
      if (!tRef.current || !wRef.current || !inpyRef.current) return;
      const wt = tRef.current.getComputedTextLength();
      const ww = wRef.current.getComputedTextLength();
      const wi = inpyRef.current.getComputedTextLength();
      if (wt > 0 && ww > 0 && wi > 0) {
        setWidths({ t: wt, w: ww, inpy: wi });
      }
    };

    measure();
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      let active = true;
      document.fonts.ready.then(() => {
        if (active) measure();
      });
      return () => {
        active = false;
      };
    }
    return undefined;
  }, [fontSize]);

  // Tightly kerned seamless spacing across t | W | inpy (zero gap between tW and inpy)
  const kernTW = isHero ? -0.9 : -0.7;
  const kernWI = isHero ? -1.4 : -1.1;
  const totalWidth = widths.t + kernTW + widths.w + kernWI + widths.inpy;
  const xT = (vbWidth - totalWidth) / 2;
  const xW = xT + widths.t + kernTW;
  const xInpy = xW + widths.w + kernWI;

  const hitboxClass = isHero
    ? 'relative flex h-[56px] w-[184px] sm:w-[220px] items-center justify-center py-2 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86BA8]'
    : 'relative flex h-[44px] w-[144px] items-center justify-center py-1 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86BA8]';

  const tShift = isHero ? 26 : 19;
  const inpyShift = isHero ? -36 : -26;
  const glowAlpha = (0.45 + 0.35 * haloRatio).toFixed(2);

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
      {/* Resting unified tWinpy wordmark with real SVG feSpecularLighting liquid mercury filter */}
      <svg
        viewBox={`0 0 ${vbWidth} ${vbHeight}`}
        fill="none"
        className={`pointer-events-none overflow-visible ${
          isHero ? 'h-[52px] w-[156px]' : 'h-[40px] w-[124px]'
        }`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="0"
            y1="8"
            x2="0"
            y2={String(vbHeight - 8)}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="28%" stopColor="#F5DCEB" />
            <stop offset="62%" stopColor="#E86BA8" />
            <stop offset="86%" stopColor="#8F3F6E" />
            <stop offset="100%" stopColor="#F5DCEB" />
          </linearGradient>

          <filter id={specFilterId} x="-45%" y="-45%" width="190%" height="190%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.75" result="bump" />
            <feSpecularLighting
              in="bump"
              surfaceScale="4.5"
              specularConstant="1.4"
              specularExponent="26"
              lightingColor="#FFFFFF"
              result="spec"
            >
              <fePointLight x={vbWidth * 0.45} y="-28" z="82" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceAlpha" operator="in" result="specClip" />

            <feOffset in="SourceAlpha" dx="0.6" dy="2.1" result="shadowOff" />
            <feFlood floodColor="#1C1528" floodOpacity="0.88" result="plumColor" />
            <feComposite in="plumColor" in2="shadowOff" operator="in" result="plumShadow" />

            <feGaussianBlur in="SourceAlpha" stdDeviation="3.1" result="pinkBlur" />
            <feFlood floodColor="#E86BA8" floodOpacity="0.54" result="pinkColor" />
            <feComposite in="pinkColor" in2="pinkBlur" operator="in" result="pinkGlow" />

            <feMerge>
              <feMergeNode in="pinkGlow" />
              <feMergeNode in="plumShadow" />
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="specClip" />
            </feMerge>
          </filter>
        </defs>

        {/* Left "t" */}
        <motion.g
          initial={false}
          animate={{
            x: hovered ? tShift : 0,
            opacity: hovered ? 0 : 1,
            filter: hovered ? 'blur(3px)' : 'blur(0px)',
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 26, mass: 0.85 }}
          className="pointer-events-none"
        >
          <text
            ref={tRef}
            x={xT}
            y={baselineY}
            fill={`url(#${gradId})`}
            filter={`url(#${specFilterId})`}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize,
              fontWeight: 700,
            }}
          >
            t
          </text>
        </motion.g>

        {/* Center "W" */}
        <motion.g
          initial={false}
          animate={{
            scale: hovered ? 0.8 : 1,
            opacity: hovered ? 0 : 1,
            filter: hovered ? 'blur(2.5px)' : 'blur(0px)',
          }}
          transition={{ type: 'spring', stiffness: 330, damping: 26 }}
          style={{ transformOrigin: `${xW + widths.w / 2}px ${baselineY - 12}px` }}
          className="pointer-events-none"
        >
          <text
            ref={wRef}
            x={xW}
            y={baselineY}
            fill={`url(#${gradId})`}
            filter={`url(#${specFilterId})`}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize,
              fontWeight: 700,
            }}
          >
            W
          </text>
        </motion.g>

        {/* Right "inpy" */}
        <motion.g
          initial={false}
          animate={{
            x: hovered ? inpyShift : 0,
            opacity: hovered ? 0 : 1,
            filter: hovered ? 'blur(3px)' : 'blur(0px)',
          }}
          transition={{ type: 'spring', stiffness: 320, damping: 26, mass: 0.85 }}
          className="pointer-events-none"
        >
          <text
            ref={inpyRef}
            x={xInpy}
            y={baselineY}
            fill={`url(#${gradId})`}
            filter={`url(#${specFilterId})`}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize,
              fontWeight: 700,
            }}
          >
            inpy
          </text>
        </motion.g>
      </svg>

      {/* Folded center render: official clean liquid-mercury render (NO droplets, screen blend + radial mask) */}
      <motion.div
        initial={false}
        animate={{
          scale: hovered ? 1.06 : 0.72,
          opacity: hovered ? 1 : 0,
          filter: hovered
            ? `blur(0px) drop-shadow(0 0 16px rgba(232, 107, 168, ${glowAlpha}))`
            : 'blur(3px) drop-shadow(0 0 0px rgba(232, 107, 168, 0))',
        }}
        transition={{ type: 'spring', stiffness: 340, damping: 25, mass: 0.8 }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <MercuryRenderImage
          variant="clean"
          className={isHero ? 'h-[54px] w-[72px]' : 'h-[40px] w-[52px]'}
          imgClassName="scale-[1.36]"
          screenBlend
          radialMask
        />
      </motion.div>
    </button>
  );
}
