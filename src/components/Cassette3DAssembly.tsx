import { useState } from 'react';
import { motion, type MotionValue } from 'motion/react';
import { CASSETTE_DOSSIER } from '../data/sandboxData';

const POSTER_IMAGE_URL = '/src/assets/images/cinema_rainy_silhouette_1797167871032.jpg';
const VHS_CASSETTE_SRC = '/assets/aistudio/vhs-cassette_2dfc88b1.png';

interface Cassette3DAssemblyProps {
  glowPercent: number;
  isSharpFlat: boolean;
  liveScore?: string;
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
      className="relative flex h-[78px] w-[78px] items-center justify-center rounded-full"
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
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'repeating-radial-gradient(circle at center, rgba(14,10,21,0.92) 0px, rgba(14,10,21,0.92) 2px, rgba(28,21,40,0.9) 3px, rgba(18,13,27,0.92) 4px)',
            boxShadow: `inset 0 0 14px rgba(0, 0, 0, 0.85), 0 0 10px rgba(232, 107, 168, ${glowAlpha})`,
          }}
        />

        {/* Specular highlight on tape ribbon */}
        <div
          className="pointer-events-none absolute inset-1 rounded-full opacity-40"
          style={{
            background:
              'conic-gradient(from 35deg, transparent 0deg, rgba(242, 228, 238, 0.28) 35deg, transparent 70deg, transparent 180deg, rgba(232, 107, 168, 0.34) 215deg, transparent 255deg)',
          }}
        />

        {/* Toothed hub gear */}
        <svg viewBox="0 0 100 100" className="relative h-[44px] w-[44px]" aria-hidden="true">
          <circle cx="50" cy="50" r="42" fill="#F2E4EE" fillOpacity="0.9" />
          <circle cx="50" cy="50" r="32" fill="#1C1528" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 50 50)`}>
              <rect x="46" y="13" width="8" height="15" rx="2" fill="#F2E4EE" />
              <rect x="47.5" y="29" width="5" height="8" rx="1" fill="#E86BA8" />
            </g>
          ))}
          <circle cx="50" cy="50" r="13" fill="#120E1A" stroke="#E86BA8" strokeWidth="2.4" />
          <circle cx="50" cy="50" r="4.5" fill="#F2E4EE" />
        </svg>
      </div>
    </motion.div>
  );
}

export function Cassette3DAssembly({
  glowPercent,
  isSharpFlat,
  liveScore = '4.80',
  assemblyRotateY,
  caseZ,
  caseOpacity,
  cassetteX,
  cassetteZ,
  reelScrollDeg,
}: Cassette3DAssemblyProps) {
  const [cassetteImgBroken, setCassetteImgBroken] = useState(false);

  const glowAlpha = ((glowPercent / 100) * 0.36).toFixed(3);
  const strongGlowAlpha = ((glowPercent / 100) * 0.55).toFixed(3);

  // Outer slipcase dimensions: 368 x 546 x 56 (front at +28px, back at -28px, open right edge)
  const CASE_W = 368;
  const CASE_H = 546;
  const CASE_D = 56;
  const HALF_W = CASE_W / 2; // 184
  const HALF_H = CASE_H / 2; // 273
  const HALF_D = CASE_D / 2; // 28

  // Inner cassette dimensions: 356 x 534 (exact 2:3 matching 1664x2496 render), Z=0 inside slipcase
  const CASS_W = 356;
  const CASS_H = 534;
  const CASS_D = 22;
  const CASS_HALF_W = CASS_W / 2; // 178
  const CASS_HALF_H = CASS_H / 2; // 267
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
        {/* Back Wall: translateZ(-28px) */}
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-xl p-6"
          style={{
            transform: `translateZ(-${HALF_D}px)`,
            backgroundColor: '#161022',
            boxShadow:
              'inset 0 0 28px rgba(8, 5, 14, 0.9), inset 0 1px 0 rgba(242, 228, 238, 0.1)',
          }}
        >
          <div className="flex items-center justify-between text-xs text-[#A58CA8]">
            <span>EDITION № 2049</span>
            <span>TWINPY ARCHIVE</span>
          </div>
          <div className="text-center text-xs tracking-widest text-[#A58CA8]">
            tWinpy · genuine and dear
          </div>
        </div>

        {/* Left Closed Spine */}
        <div
          className="absolute top-0 flex flex-col items-center justify-between rounded-l-md py-5"
          style={{
            width: CASE_D,
            height: CASE_H,
            left: (CASE_W - CASE_D) / 2,
            transform: `rotateY(-90deg) translateZ(${HALF_W}px)`,
            background:
              'linear-gradient(180deg, rgba(35, 24, 52, 0.96) 0%, rgba(22, 15, 34, 0.96) 100%)',
            boxShadow: `inset 0 1px 0 rgba(242, 228, 238, 0.12), inset 0 0 16px rgba(232, 107, 168, ${glowAlpha})`,
          }}
        >
          <span
            className="text-[11px] font-bold tracking-[0.18em] text-[#E86BA8]"
            style={{
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
            }}
          >
            tWinpy
          </span>

          <span
            className="text-xs font-semibold tracking-[0.14em] whitespace-nowrap text-[#F2E4EE]"
            style={{
              writingMode: 'vertical-rl',
              transform: 'rotate(180deg)',
            }}
          >
            {CASSETTE_DOSSIER.title.toUpperCase()}
          </span>

          <span className="text-[10px] font-bold tabular-nums text-[#A58CA8]">
            {CASSETTE_DOSSIER.year}
          </span>
        </div>

        {/* Top Closed Edge */}
        <div
          className="absolute left-0"
          style={{
            width: CASE_W,
            height: CASE_D,
            top: (CASE_H - CASE_D) / 2,
            transform: `rotateX(90deg) translateZ(${HALF_H}px)`,
            backgroundColor: 'rgba(32, 23, 48, 0.94)',
            boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.12)',
          }}
        />

        {/* Bottom Closed Edge */}
        <div
          className="absolute left-0"
          style={{
            width: CASE_W,
            height: CASE_D,
            top: (CASE_H - CASE_D) / 2,
            transform: `rotateX(-90deg) translateZ(${HALF_H}px)`,
            backgroundColor: 'rgba(20, 14, 30, 0.96)',
            boxShadow: 'inset 0 -1px 0 rgba(232, 107, 168, 0.18)',
          }}
        />

        {/* Open Right Rim Accents */}
        <div
          className="pointer-events-none absolute top-0 right-0 h-full w-[5px] rounded-r-xl"
          style={{
            transform: `translateZ(${HALF_D}px)`,
            borderRight: '2px solid rgba(232, 107, 168, 0.46)',
            boxShadow: `inset -3px 0 10px rgba(232, 107, 168, ${glowAlpha})`,
          }}
        />
        <div
          className="pointer-events-none absolute top-0 right-0 h-full w-[5px] rounded-r-xl"
          style={{
            transform: `translateZ(-${HALF_D}px)`,
            borderRight: '2px solid rgba(232, 107, 168, 0.28)',
          }}
        />

        {/* Front Wall with Poster: translateZ(+28px) */}
        <div
          className="twinpy-matte-plastic absolute inset-0 overflow-hidden rounded-xl"
          style={{
            transform: `translateZ(${HALF_D}px)`,
            boxShadow: `0 26px 60px rgba(8, 5, 14, 0.6), 0 0 34px rgba(232, 107, 168, ${glowAlpha}), inset 0 1px 0 rgba(242, 228, 238, 0.16)`,
            backfaceVisibility: 'hidden',
          }}
        >
          <img
            src={POSTER_IMAGE_URL}
            alt={CASSETTE_DOSSIER.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(18, 14, 26, 0.48) 0%, rgba(18, 14, 26, 0.08) 38%, rgba(28, 21, 40, 0.92) 82%, #1C1528 100%)',
            }}
          />

          {/* Translucent acrylic specular sheen */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(128deg, rgba(242, 228, 238, 0.16) 0%, transparent 32%, transparent 68%, rgba(232, 107, 168, 0.16) 100%)',
            }}
          />

          {/* Slipcase Front Typography */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-4">
            <span className="text-sm font-bold tracking-[0.08em] text-[#F2E4EE]">
              t<span className="text-[#E86BA8]">W</span>inpy
            </span>
            <span className="text-[11px] font-medium tracking-widest text-[#A58CA8]">
              genuine and dear
            </span>
          </div>

          <div className="absolute inset-x-0 bottom-0 space-y-2.5 p-5">
            <div className="flex items-center gap-2 text-xs text-[#A58CA8]">
              <span>{CASSETTE_DOSSIER.year}</span>
              <span aria-hidden="true">·</span>
              <span>{CASSETTE_DOSSIER.director}</span>
            </div>

            <div className="flex items-end justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold leading-tight tracking-tight text-[#F2E4EE]">
                  {CASSETTE_DOSSIER.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#A58CA8]">
                  Blade Runner 2049 · {CASSETTE_DOSSIER.runtime}
                </p>
              </div>

              <div className="shrink-0 text-right">
                <div className="text-[10px] tracking-wider text-[#A58CA8]">ОЦЕНКА</div>
                <div
                  className="text-2xl font-bold leading-none tabular-nums text-[#E86BA8]"
                  style={{
                    textShadow: `0 0 16px rgba(232, 107, 168, ${strongGlowAlpha})`,
                  }}
                >
                  {liveScore}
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
        {/* Cassette Front Face: authentic 2:3 translucent VHS shell + top/bottom spinning reels + horizontal lined label */}
        <div
          className="absolute inset-0 overflow-hidden rounded-2xl antialiased"
          style={{
            transform: isSharpFlat ? 'none' : `translateZ(${CASS_HALF_D}px)`,
            boxShadow: `0 24px 56px rgba(8, 5, 14, 0.72), 0 0 34px rgba(232, 107, 168, ${glowAlpha})`,
            backfaceVisibility: 'hidden',
            textRendering: 'optimizeLegibility',
          }}
        >
          {/* Base matte dark housing behind transparent window areas */}
          <div
            className="absolute inset-2 rounded-xl"
            style={{
              background:
                'radial-gradient(circle at 50% 27%, rgba(16, 11, 24, 0.96), rgba(14, 10, 21, 0.98) 55%)',
            }}
          />

          {/* Top D-Window Spinning Tape Reel (centered at 50%, 27.5%) */}
          <div
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: '50%', top: '27.5%' }}
          >
            <TapeReel glowAlpha={glowAlpha} reelScrollDeg={reelScrollDeg} />
          </div>

          {/* Bottom D-Window Spinning Tape Reel (centered at 50%, 72.5%) */}
          <div
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: '50%', top: '72.5%' }}
          >
            <TapeReel glowAlpha={glowAlpha} reelScrollDeg={reelScrollDeg} reverse />
          </div>

          {/* Real Photorealistic VHS Cassette PNG Render (transparent D-windows reveal reels underneath!) */}
          {!cassetteImgBroken ? (
            <img
              src={VHS_CASSETTE_SRC}
              alt={`VHS-кассета ${CASSETTE_DOSSIER.title}`}
              onError={() => setCassetteImgBroken(true)}
              className="pointer-events-none relative z-10 h-full w-full object-contain select-none"
            />
          ) : (
            <div
              className="relative z-10 flex h-full w-full flex-col justify-between rounded-2xl p-5"
              style={{
                background: 'linear-gradient(160deg, #211830 0%, #161022 58%, #1C1528 100%)',
                boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.16)',
              }}
            />
          )}

          {/* Horizontal Lined Paper Label Centered Over Cassette Middle */}
          <div
            className="pointer-events-none absolute z-20 flex flex-col justify-between overflow-hidden rounded-lg px-3.5 py-2.5"
            style={{
              left: '17%',
              right: '17%',
              top: '41.5%',
              height: '17%',
              background:
                'linear-gradient(180deg, rgba(244, 235, 241, 0.96) 0%, rgba(236, 224, 232, 0.96) 100%)',
              boxShadow:
                'inset 0 1px 0 rgba(255, 255, 255, 0.85), 0 6px 16px rgba(10, 6, 18, 0.45)',
            }}
          >
            {/* Ruled horizontal lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-6 bottom-2 opacity-25"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to bottom, transparent 0px, transparent 15px, #8F6E8B 15px, #8F6E8B 16px)',
              }}
            />

            <div className="relative flex items-center justify-between text-[10px] font-bold tracking-[0.1em] text-[#7A355B]">
              <span>tWinpy · ARCHIVE</span>
              <span className="tabular-nums">{CASSETTE_DOSSIER.year}</span>
            </div>

            <div className="relative text-center text-[15px] font-bold leading-tight tracking-tight text-[#1C1528]">
              {CASSETTE_DOSSIER.title}
            </div>

            <div className="relative flex items-center justify-between text-[10px] font-semibold text-[#3B2A4A]">
              <span>{CASSETTE_DOSSIER.director}</span>
              <span className="tabular-nums">{CASSETTE_DOSSIER.runtime}</span>
            </div>
          </div>
        </div>

        {/* Cassette 3D Thickness Faces (mounted during 3D phases so Phase 4 stays flat crisp) */}
        {!isSharpFlat && (
          <>
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                transform: `rotateY(180deg) translateZ(${CASS_HALF_D}px)`,
                backgroundColor: '#140F1E',
                boxShadow: 'inset 0 1px 0 rgba(232, 107, 168, 0.2)',
              }}
            />

            <div
              className="absolute top-0 rounded-l-sm"
              style={{
                width: CASS_D,
                height: CASS_H,
                left: (CASS_W - CASS_D) / 2,
                transform: `rotateY(-90deg) translateZ(${CASS_HALF_W}px)`,
                background: 'linear-gradient(180deg, #271C38 0%, #191226 100%)',
              }}
            />

            <div
              className="absolute top-0 rounded-r-sm"
              style={{
                width: CASS_D,
                height: CASS_H,
                left: (CASS_W - CASS_D) / 2,
                transform: `rotateY(90deg) translateZ(${CASS_HALF_W}px)`,
                background:
                  'linear-gradient(180deg, #2B2040 0%, #1C1528 50%, #271C38 100%)',
                boxShadow: `inset 0 0 10px rgba(232, 107, 168, ${glowAlpha})`,
              }}
            />

            <div
              className="absolute left-0"
              style={{
                width: CASS_W,
                height: CASS_D,
                top: (CASS_H - CASS_D) / 2,
                transform: `rotateX(90deg) translateZ(${CASS_HALF_H}px)`,
                backgroundColor: '#251B36',
              }}
            />

            <div
              className="absolute left-0"
              style={{
                width: CASS_W,
                height: CASS_D,
                top: (CASS_H - CASS_D) / 2,
                transform: `rotateX(-90deg) translateZ(${CASS_HALF_H}px)`,
                backgroundColor: '#120E1A',
              }}
            />
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
