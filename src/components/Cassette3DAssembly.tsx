import { motion, type MotionValue } from 'motion/react';
import { BLADE_RUNNER_CONTENT, type DemoLocale } from '../data/sandboxData';

const POSTER_IMAGE_URL = '/src/assets/images/cinema_rainy_silhouette_1797167871032.jpg';

interface Cassette3DAssemblyProps {
  demoLocale: DemoLocale;
  glowPercent: number;
  isSharpFlat: boolean;
  assemblyRotateY: MotionValue<number>;
  caseZ: MotionValue<number>;
  caseOpacity: MotionValue<number>;
  cassetteX: MotionValue<number>;
  cassetteZ: MotionValue<number>;
  reelScrollDeg: MotionValue<number>;
}

function TapeReel({
  glowAlpha,
  reelScrollDeg,
  reverse = false,
}: {
  glowAlpha: string;
  reelScrollDeg: MotionValue<number>;
  reverse?: boolean;
}) {
  return (
    <motion.div
      style={{ rotate: reelScrollDeg }}
      className="relative flex h-[116px] w-[116px] items-center justify-center rounded-full"
    >
      {/* Continuous smooth playback rotation */}
      <div
        className="relative flex h-full w-full items-center justify-center rounded-full animate-spin"
        style={{
          animationDuration: reverse ? '13s' : '10s',
          animationTimingFunction: 'linear',
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {/* Outer magnetic tape spool */}
        <div
          className="absolute inset-0 rounded-full border"
          style={{
            background:
              'repeating-radial-gradient(circle at center, #0e0a15 0px, #0e0a15 2px, #1a1226 3px, #120d1b 4px)',
            borderColor: 'rgba(232, 107, 168, 0.24)',
            boxShadow: 'inset 0 0 18px rgba(0, 0, 0, 0.85)',
          }}
        />

        {/* Subtle specular highlight on tape ribbon */}
        <div
          className="pointer-events-none absolute inset-1 rounded-full opacity-35"
          style={{
            background:
              'conic-gradient(from 35deg, transparent 0deg, rgba(242, 228, 238, 0.25) 35deg, transparent 70deg, transparent 180deg, rgba(232, 107, 168, 0.28) 215deg, transparent 255deg)',
          }}
        />

        {/* Inner white/powder-pink toothed gear hub */}
        <svg
          viewBox="0 0 100 100"
          className="relative h-[60px] w-[60px] drop-shadow-md"
          aria-hidden="true"
        >
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="#F2E4EE"
            fillOpacity="0.94"
            stroke="#1C1528"
            strokeWidth="2"
          />
          <circle cx="50" cy="50" r="34" fill="#1C1528" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 50 50)`}>
              <rect x="46" y="13" width="8" height="16" rx="2" fill="#F2E4EE" />
              <rect x="47.5" y="29" width="5" height="9" rx="1" fill="#E86BA8" />
            </g>
          ))}
          <circle
            cx="50"
            cy="50"
            r="14"
            fill="#120E1A"
            stroke="#E86BA8"
            strokeWidth="2.2"
          />
          <circle cx="50" cy="50" r="5" fill="#F2E4EE" />
        </svg>
      </div>

      {/* Subtle ambient rose reflection */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          boxShadow: `0 0 16px rgba(232, 107, 168, ${glowAlpha})`,
        }}
      />
    </motion.div>
  );
}

export function Cassette3DAssembly({
  demoLocale,
  glowPercent,
  isSharpFlat,
  assemblyRotateY,
  caseZ,
  caseOpacity,
  cassetteX,
  cassetteZ,
  reelScrollDeg,
}: Cassette3DAssemblyProps) {
  const content = BLADE_RUNNER_CONTENT[demoLocale];
  const glowAlpha = ((glowPercent / 100) * 0.36).toFixed(3);
  const strongGlowAlpha = ((glowPercent / 100) * 0.55).toFixed(3);

  // Outer slipcase dimensions: 368 x 536 x 56 (front at +28px, back at -28px, open right edge)
  const CASE_W = 368;
  const CASE_H = 536;
  const CASE_D = 56;
  const HALF_W = CASE_W / 2; // 184
  const HALF_H = CASE_H / 2; // 268
  const HALF_D = CASE_D / 2; // 28

  // Inner cassette dimensions: 356 x 524 x 22 (centered at Z=0, strictly between -28 and +28)
  const CASS_W = 356;
  const CASS_H = 524;
  const CASS_D = 22;
  const CASS_HALF_W = CASS_W / 2; // 178
  const CASS_HALF_H = CASS_H / 2; // 262
  const CASS_HALF_D = CASS_D / 2; // 11

  return (
    <motion.div
      className="relative flex items-center justify-center select-none"
      style={{
        width: CASE_W,
        height: CASE_H,
        transformStyle: isSharpFlat ? 'flat' : 'preserve-3d',
        rotateY: isSharpFlat ? 0 : assemblyRotateY,
      }}
    >
      {/* ==================== 1. COLLECTOR SLIPCASE (OPEN ON RIGHT EDGE) ==================== */}
      <motion.div
        className="absolute inset-0"
        style={{
          transformStyle: 'preserve-3d',
          z: caseZ,
          opacity: caseOpacity,
          pointerEvents: isSharpFlat ? 'none' : 'auto',
        }}
      >
        {/* Back Wall: strictly at translateZ(-28px) */}
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-xl border p-6"
          style={{
            transform: `translateZ(-${HALF_D}px)`,
            backgroundColor: '#161022',
            borderColor: 'rgba(232, 107, 168, 0.28)',
            boxShadow: 'inset 0 0 28px rgba(8, 5, 14, 0.9)',
          }}
        >
          <div
            className="flex items-center justify-between text-xs"
            style={{ fontFamily: 'var(--font-display)', color: '#A58CA8' }}
          >
            <span>EDITION № 2049</span>
            <span>TWINPY ARCHIVE</span>
          </div>
          <div
            className="text-center text-xs tracking-widest"
            style={{ fontFamily: 'var(--font-display)', color: '#A58CA8' }}
          >
            tWinpy · genuine and dear
          </div>
        </div>

        {/* Left Closed Spine */}
        <div
          className="absolute top-0 flex flex-col items-center justify-between rounded-l-md border py-5"
          style={{
            width: CASE_D,
            height: CASE_H,
            left: (CASE_W - CASE_D) / 2,
            transform: `rotateY(-90deg) translateZ(${HALF_W}px)`,
            background:
              'linear-gradient(180deg, rgba(35, 24, 52, 0.96) 0%, rgba(22, 15, 34, 0.96) 100%)',
            borderColor: 'rgba(232, 107, 168, 0.34)',
            boxShadow: `inset 0 0 14px rgba(232, 107, 168, ${glowAlpha})`,
          }}
        >
          <span
            className="text-[11px] font-bold tracking-[0.18em]"
            style={{
              fontFamily: 'var(--font-display)',
              color: '#E86BA8',
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
            }}
          >
            tWinpy
          </span>

          <span
            className="text-xs font-semibold tracking-[0.14em] whitespace-nowrap"
            style={{
              fontFamily: 'var(--font-display)',
              color: '#F2E4EE',
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
            }}
          >
            {content.title.toUpperCase()}
          </span>

          <span
            className="text-[10px] font-bold tabular-nums"
            style={{ fontFamily: 'var(--font-display)', color: '#A58CA8' }}
          >
            {content.year}
          </span>
        </div>

        {/* Top Closed Edge */}
        <div
          className="absolute left-0 border"
          style={{
            width: CASE_W,
            height: CASE_D,
            top: (CASE_H - CASE_D) / 2,
            transform: `rotateX(90deg) translateZ(${HALF_H}px)`,
            backgroundColor: 'rgba(32, 23, 48, 0.92)',
            borderColor: 'rgba(232, 107, 168, 0.3)',
          }}
        />

        {/* Bottom Closed Edge */}
        <div
          className="absolute left-0 border"
          style={{
            width: CASE_W,
            height: CASE_D,
            top: (CASE_H - CASE_D) / 2,
            transform: `rotateX(-90deg) translateZ(${HALF_H}px)`,
            backgroundColor: 'rgba(20, 14, 30, 0.94)',
            borderColor: 'rgba(232, 107, 168, 0.25)',
          }}
        />

        {/* Open Right Rim Accents (leaves center open so cassette slides out physically) */}
        <div
          className="pointer-events-none absolute top-0 right-0 h-full w-[5px] rounded-r-xl"
          style={{
            transform: `translateZ(${HALF_D}px)`,
            borderRight: '2px solid rgba(232, 107, 168, 0.45)',
            boxShadow: `inset -3px 0 8px rgba(232, 107, 168, ${glowAlpha})`,
          }}
        />
        <div
          className="pointer-events-none absolute top-0 right-0 h-full w-[5px] rounded-r-xl"
          style={{
            transform: `translateZ(-${HALF_D}px)`,
            borderRight: '2px solid rgba(232, 107, 168, 0.3)',
          }}
        />

        {/* Front Wall with Poster: strictly at translateZ(+28px) */}
        <div
          className="absolute inset-0 overflow-hidden rounded-xl border"
          style={{
            transform: `translateZ(${HALF_D}px)`,
            backgroundColor: '#1C1528',
            borderColor: 'rgba(232, 107, 168, 0.32)',
            boxShadow: `0 26px 60px rgba(8, 5, 14, 0.55), 0 0 32px rgba(232, 107, 168, ${glowAlpha})`,
            backfaceVisibility: 'hidden',
          }}
        >
          <img
            src={POSTER_IMAGE_URL}
            alt={content.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(18, 14, 26, 0.45) 0%, rgba(18, 14, 26, 0.08) 38%, rgba(28, 21, 40, 0.92) 82%, #1C1528 100%)',
            }}
          />

          {/* Translucent acrylic specular sheen */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(128deg, rgba(242, 228, 238, 0.16) 0%, transparent 32%, transparent 68%, rgba(232, 107, 168, 0.14) 100%)',
              boxShadow: 'inset 0 0 0 1px rgba(242, 228, 238, 0.12)',
            }}
          />

          {/* Slipcase Front Typography */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-4">
            <span
              className="text-sm font-bold tracking-[0.08em]"
              style={{ fontFamily: 'var(--font-display)', color: '#F2E4EE' }}
            >
              t<span style={{ color: '#E86BA8' }}>W</span>inpy
            </span>
            <span
              className="text-[11px] font-medium tracking-widest"
              style={{ fontFamily: 'var(--font-display)', color: '#A58CA8' }}
            >
              genuine and dear
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 space-y-2.5 p-5">
            <div
              className="flex items-center gap-2 text-xs"
              style={{ fontFamily: 'var(--font-display)', color: '#A58CA8' }}
            >
              <span>{content.year}</span>
              <span aria-hidden="true">·</span>
              <span>{content.director}</span>
            </div>

            <div className="flex items-end justify-between gap-4">
              <div>
                <h3
                  className="text-2xl font-bold leading-tight tracking-tight"
                  style={{ fontFamily: 'var(--font-display)', color: '#F2E4EE' }}
                >
                  {content.title}
                </h3>
                <p
                  className="mt-0.5 text-xs"
                  style={{ fontFamily: 'var(--font-display)', color: '#A58CA8' }}
                >
                  {content.originalTitle}
                </p>
              </div>

              <div className="shrink-0 text-right">
                <div
                  className="text-[10px] uppercase tracking-wider"
                  style={{ fontFamily: 'var(--font-display)', color: '#A58CA8' }}
                >
                  TWINPY
                </div>
                <div
                  className="text-2xl font-bold leading-none tabular-nums"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: '#E86BA8',
                    textShadow: `0 0 16px rgba(232, 107, 168, ${strongGlowAlpha})`,
                  }}
                >
                  {content.rating}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ==================== 2. THE CASSETTE INSIDE (CENTERED AT Z=0, SLIDES RIGHT) ==================== */}
      <motion.div
        className="absolute"
        style={{
          width: CASS_W,
          height: CASS_H,
          left: (CASE_W - CASS_W) / 2,
          top: (CASE_H - CASS_H) / 2,
          transformStyle: isSharpFlat ? 'flat' : 'preserve-3d',
          x: cassetteX,
          z: isSharpFlat ? 0 : cassetteZ,
        }}
      >
        {/* Cassette Front Body (flat at Z=0 when sharp, +11px during 3D phases) */}
        <div
          className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-xl border p-5 antialiased"
          style={{
            transform: isSharpFlat ? 'none' : `translateZ(${CASS_HALF_D}px)`,
            background:
              'linear-gradient(160deg, #211830 0%, #161022 58%, #1C1528 100%)',
            borderColor: 'rgba(232, 107, 168, 0.38)',
            boxShadow: `0 22px 52px rgba(8, 5, 14, 0.65), 0 0 28px rgba(232, 107, 168, ${glowAlpha}), inset 0 1px 0 rgba(242, 228, 238, 0.16)`,
            backfaceVisibility: 'hidden',
            textRendering: 'optimizeLegibility',
          }}
        >
          {/* Corner micro screws & top grip notch */}
          <div className="flex items-center justify-between px-1">
            <span className="h-2 w-2 rounded-full border border-[#A58CA8]/45 bg-[#120E1A]" />
            <div className="flex items-center gap-1.5">
              {[0, 1, 2, 3, 4].map((bar) => (
                <span key={bar} className="h-1 w-4 rounded-full bg-[#F2E4EE]/15" />
              ))}
            </div>
            <span className="h-2 w-2 rounded-full border border-[#A58CA8]/45 bg-[#120E1A]" />
          </div>

          {/* Neon-Pink Editorial Cassette Label */}
          <div
            className="relative overflow-hidden rounded-lg border px-4 py-3.5"
            style={{
              backgroundColor: '#E86BA8',
              borderColor: 'rgba(242, 228, 238, 0.45)',
              boxShadow: `0 0 24px rgba(232, 107, 168, ${strongGlowAlpha})`,
            }}
          >
            <div className="flex items-center justify-between border-b border-[#120E1A]/20 pb-1.5">
              <span
                className="text-xs font-bold tracking-[0.12em]"
                style={{ fontFamily: 'var(--font-display)', color: '#120E1A' }}
              >
                tWinpy · genuine and dear
              </span>
              <span
                className="text-xs font-bold tabular-nums"
                style={{ fontFamily: 'var(--font-display)', color: '#120E1A' }}
              >
                {content.rating}
              </span>
            </div>

            <div className="mt-2 flex items-baseline justify-between gap-2">
              <div
                className="truncate text-lg font-bold tracking-tight"
                style={{ fontFamily: 'var(--font-display)', color: '#120E1A' }}
              >
                {content.title}
              </div>
              <span
                className="shrink-0 text-[11px] font-semibold tabular-nums"
                style={{ fontFamily: 'var(--font-display)', color: '#1C1528' }}
              >
                {content.year}
              </span>
            </div>

            <div
              className="mt-0.5 flex items-center justify-between text-[11px] font-medium"
              style={{ fontFamily: 'var(--font-display)', color: '#1C1528' }}
            >
              <span>{content.director}</span>
              <span>{content.runtime} · HI-FI</span>
            </div>
          </div>

          {/* Central Smoked Acrylic Window with Two Spinning Tape Reels */}
          <div
            className="relative my-3.5 flex flex-1 flex-col items-center justify-evenly rounded-xl border px-4 py-3"
            style={{
              backgroundColor: 'rgba(12, 8, 18, 0.9)',
              borderColor: 'rgba(232, 107, 168, 0.28)',
              boxShadow:
                'inset 0 8px 24px rgba(0, 0, 0, 0.8), inset 0 0 0 1px rgba(242, 228, 238, 0.06)',
            }}
          >
            {/* Acrylic diagonal sheen across window */}
            <div
              className="pointer-events-none absolute inset-0 rounded-xl"
              style={{
                background:
                  'linear-gradient(135deg, rgba(242, 228, 238, 0.09) 0%, transparent 40%, rgba(232, 107, 168, 0.06) 100%)',
              }}
            />

            {/* Top Spinning Reel */}
            <TapeReel glowAlpha={glowAlpha} reelScrollDeg={reelScrollDeg} />

            {/* Middle tape tension bridge */}
            <div className="relative flex w-full items-center justify-between px-4">
              <span className="h-2.5 w-2.5 rounded-full border border-[#F2E4EE]/45 bg-[#2A203B]" />
              <div className="h-[1px] flex-1 bg-gradient-to-r from-[#E86BA8]/40 via-[#F2E4EE]/25 to-[#E86BA8]/40" />
              <span
                className="px-2.5 text-[10px] font-semibold tracking-[0.22em]"
                style={{ fontFamily: 'var(--font-display)', color: '#A58CA8' }}
              >
                MAGNETIC TAPE
              </span>
              <div className="h-[1px] flex-1 bg-gradient-to-r from-[#E86BA8]/40 via-[#F2E4EE]/25 to-[#E86BA8]/40" />
              <span className="h-2.5 w-2.5 rounded-full border border-[#F2E4EE]/45 bg-[#2A203B]" />
            </div>

            {/* Bottom Spinning Reel */}
            <TapeReel glowAlpha={glowAlpha} reelScrollDeg={reelScrollDeg} reverse />
          </div>

          {/* Bottom Tape Gate & Guide Rollers */}
          <div
            className="flex items-center justify-between rounded-md border px-3.5 py-2"
            style={{
              backgroundColor: '#120E1A',
              borderColor: 'rgba(232, 107, 168, 0.22)',
            }}
          >
            <span className="h-2 w-2 rounded-full border border-[#A58CA8]/45 bg-[#1C1528]" />
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-10 rounded-full bg-[#E86BA8]/45" />
              <span
                className="text-[10px] font-semibold tracking-widest"
                style={{ fontFamily: 'var(--font-display)', color: '#A58CA8' }}
              >
                A · 01
              </span>
              <span className="h-1.5 w-10 rounded-full bg-[#E86BA8]/45" />
            </div>
            <span className="h-2 w-2 rounded-full border border-[#A58CA8]/45 bg-[#1C1528]" />
          </div>
        </div>

        {/* Cassette 3D Thickness Faces (only mounted during 3D phases so Phase 4 stays crystal-clear flat) */}
        {!isSharpFlat && (
          <>
            <div
              className="absolute inset-0 rounded-xl border"
              style={{
                transform: `rotateY(180deg) translateZ(${CASS_HALF_D}px)`,
                backgroundColor: '#140F1E',
                borderColor: 'rgba(232, 107, 168, 0.22)',
              }}
            />

            <div
              className="absolute top-0 rounded-l-sm border"
              style={{
                width: CASS_D,
                height: CASS_H,
                left: (CASS_W - CASS_D) / 2,
                transform: `rotateY(-90deg) translateZ(${CASS_HALF_W}px)`,
                background: 'linear-gradient(180deg, #271C38 0%, #191226 100%)',
                borderColor: 'rgba(232, 107, 168, 0.35)',
              }}
            />

            <div
              className="absolute top-0 rounded-r-sm border"
              style={{
                width: CASS_D,
                height: CASS_H,
                left: (CASS_W - CASS_D) / 2,
                transform: `rotateY(90deg) translateZ(${CASS_HALF_W}px)`,
                background:
                  'linear-gradient(180deg, #2B2040 0%, #1C1528 50%, #271C38 100%)',
                borderColor: 'rgba(232, 107, 168, 0.45)',
                boxShadow: `inset 0 0 10px rgba(232, 107, 168, ${glowAlpha})`,
              }}
            />

            <div
              className="absolute left-0 border"
              style={{
                width: CASS_W,
                height: CASS_D,
                top: (CASS_H - CASS_D) / 2,
                transform: `rotateX(90deg) translateZ(${CASS_HALF_H}px)`,
                backgroundColor: '#251B36',
                borderColor: 'rgba(232, 107, 168, 0.35)',
              }}
            />

            <div
              className="absolute left-0 border"
              style={{
                width: CASS_W,
                height: CASS_D,
                top: (CASS_H - CASS_D) / 2,
                transform: `rotateX(-90deg) translateZ(${CASS_HALF_H}px)`,
                backgroundColor: '#120E1A',
                borderColor: 'rgba(232, 107, 168, 0.25)',
              }}
            />
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
