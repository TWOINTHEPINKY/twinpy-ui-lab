import type { ThemeMode } from '../data/sandboxData';

interface AtmosphereOverlayProps {
  theme: ThemeMode;
  grainPercent: number;
  vhsFilmPercent: number;
  haloPercent: number;
}

type FrameSketchKind =
  | 'eye'
  | 'pine'
  | 'coffee'
  | 'pinkies'
  | 'moon'
  | 'owl'
  | 'reel'
  | 'ticket'
  | 'spiral';

const STRIP_FRAMES_LEFT: { kind: FrameSketchKind; flash?: 'a' | 'b' | 'c' }[] = [
  { kind: 'eye' },
  { kind: 'pine', flash: 'a' },
  { kind: 'coffee' },
  { kind: 'pinkies', flash: 'b' },
  { kind: 'moon' },
  { kind: 'owl' },
  { kind: 'reel', flash: 'c' },
  { kind: 'ticket' },
  { kind: 'spiral' },
];

const STRIP_FRAMES_RIGHT: { kind: FrameSketchKind; flash?: 'a' | 'b' | 'c' }[] = [
  { kind: 'owl', flash: 'b' },
  { kind: 'ticket' },
  { kind: 'pinkies' },
  { kind: 'spiral', flash: 'a' },
  { kind: 'coffee' },
  { kind: 'eye', flash: 'c' },
  { kind: 'pine' },
  { kind: 'moon' },
  { kind: 'reel' },
];

function FrameSketchSvg({ kind }: { kind: FrameSketchKind }) {
  switch (kind) {
    case 'eye':
      return (
        <svg viewBox="0 0 48 32" className="h-7 w-10" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 16C9 8.5 16.5 5.5 24 5.5C31.5 5.5 39 8.5 44 16C39 23.5 31.5 26.5 24 26.5C16.5 26.5 9 23.5 4 16Z" />
          <circle cx="24" cy="16" r="5" />
          <circle cx="24" cy="16" r="1.6" fill="currentColor" />
        </svg>
      );
    case 'pine':
      return (
        <svg viewBox="0 0 48 36" className="h-8 w-10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M24 4L14 15H20L11 25H37L28 15H34L24 4Z" />
          <path d="M24 25V33" strokeLinecap="round" />
        </svg>
      );
    case 'coffee':
      return (
        <svg viewBox="0 0 48 36" className="h-8 w-10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M12 15H31V24C31 28 27.5 30.5 21.5 30.5C15.5 30.5 12 28 12 24V15Z" />
          <path d="M31 17H34.5C36.5 17 37.5 18.4 37.5 20.2C37.5 22 36.5 23.5 34.5 23.5H31" />
          <path d="M17 11C17 9 19 8 19 6M22.5 11C22.5 9 24.5 8 24.5 6M28 11C28 9 30 8 30 6" />
        </svg>
      );
    case 'pinkies':
      return (
        <svg viewBox="0 0 48 36" className="h-8 w-10" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <path d="M7 9L14 27C16 20 20 13 24 14C27 14.5 29 19 27 22" />
          <path d="M41 9L34 27C32 20 28 13 24 14C21 14.5 19 19 21 22" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 48 36" className="h-8 w-10" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M29 6.5A12 12 0 1 0 36 27.5A9.5 9.5 0 1 1 29 6.5Z" />
        </svg>
      );
    case 'owl':
      return (
        <svg viewBox="0 0 48 36" className="h-8 w-10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M8 10L24 27L40 10L32 13L24 8L16 13L8 10Z" />
          <circle cx="19" cy="17" r="2.2" />
          <circle cx="29" cy="17" r="2.2" />
        </svg>
      );
    case 'reel':
      return (
        <svg viewBox="0 0 48 36" className="h-8 w-10" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="24" cy="18" r="11" />
          <circle cx="24" cy="18" r="3" />
          <circle cx="24" cy="11.5" r="1.5" />
          <circle cx="29.6" cy="21.2" r="1.5" />
          <circle cx="18.4" cy="21.2" r="1.5" />
        </svg>
      );
    case 'ticket':
      return (
        <svg viewBox="0 0 48 36" className="h-8 w-10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M8 11H40V15.5A2.5 2.5 0 0 0 40 20.5V25H8V20.5A2.5 2.5 0 0 0 8 15.5V11Z" />
          <path d="M18 12V24" strokeDasharray="2.5 2.5" />
        </svg>
      );
    case 'spiral':
      return (
        <svg viewBox="0 0 48 36" className="h-8 w-10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M24 18C24 16.2 25.8 15 27.2 16C29.2 17.4 28.4 20.8 25.8 21.6C21.8 22.8 18.2 19.2 19 15C20 9.6 26.8 7.5 31.5 10.6C37 14.2 36.2 23.4 30.2 27C23 31.2 13.5 26 13 17.5" />
        </svg>
      );
  }
}

function FilmStripColumn({
  frames,
  slow = false,
  theme,
  className = '',
}: {
  frames: { kind: FrameSketchKind; flash?: 'a' | 'b' | 'c' }[];
  slow?: boolean;
  theme: ThemeMode;
  className?: string;
}) {
  const repeated = [...frames, ...frames];
  const strokeColor = theme === 'dark' ? 'rgba(232, 107, 168, 0.55)' : 'rgba(38, 26, 48, 0.42)';
  const frameBg = theme === 'dark' ? 'rgba(28, 21, 40, 0.42)' : 'rgba(38, 26, 48, 0.08)';
  const sprocketBg = theme === 'dark' ? 'rgba(242, 228, 238, 0.14)' : 'rgba(38, 26, 48, 0.16)';

  return (
    <div className={`pointer-events-none relative h-full w-[92px] overflow-hidden ${className}`}>
      <div className={slow ? 'twinpy-film-strip-track-slow' : 'twinpy-film-strip-track'}>
        {repeated.map((frame, index) => {
          const flashClass =
            frame.flash === 'a'
              ? 'twinpy-film-frame-flash-a'
              : frame.flash === 'b'
                ? 'twinpy-film-frame-flash-b'
                : frame.flash === 'c'
                  ? 'twinpy-film-frame-flash-c'
                  : '';
          return (
            <div
              key={`${frame.kind}-${index}`}
              className="relative mx-auto mb-2.5 flex h-[74px] w-[86px] items-center justify-between px-1.5 py-1.5"
              style={{
                backgroundColor: frameBg,
                borderRadius: '6px',
              }}
            >
              {/* Left Sprocket Holes */}
              <div className="flex h-full flex-col justify-between py-1">
                {[0, 1, 2, 3].map((hole) => (
                  <span
                    key={hole}
                    className="h-2 w-1.5 rounded-[1.5px]"
                    style={{ backgroundColor: sprocketBg }}
                  />
                ))}
              </div>

              {/* Inner Frame with Vector Sketch */}
              <div
                className={`flex h-full w-[54px] items-center justify-center rounded-[4px] ${flashClass}`}
                style={{
                  color: strokeColor,
                  boxShadow: `inset 0 0 0 1px ${
                    theme === 'dark' ? 'rgba(232, 107, 168, 0.16)' : 'rgba(38, 26, 48, 0.12)'
                  }`,
                }}
              >
                <FrameSketchSvg kind={frame.kind} />
              </div>

              {/* Right Sprocket Holes */}
              <div className="flex h-full flex-col justify-between py-1">
                {[0, 1, 2, 3].map((hole) => (
                  <span
                    key={hole}
                    className="h-2 w-1.5 rounded-[1.5px]"
                    style={{ backgroundColor: sprocketBg }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function AtmosphereOverlay({
  theme,
  grainPercent,
  vhsFilmPercent,
  haloPercent,
}: AtmosphereOverlayProps) {
  const haloRatio = haloPercent / 100;
  const rosePrimaryAlpha = (theme === 'dark' ? 0.18 * haloRatio : 0.22 * haloRatio).toFixed(3);
  const lilacSecondaryAlpha = (theme === 'dark' ? 0.15 * haloRatio : 0.24 * haloRatio).toFixed(3);
  const roseCenterAlpha = (theme === 'dark' ? 0.11 * haloRatio : 0.14 * haloRatio).toFixed(3);

  const grainOpacity =
    theme === 'dark'
      ? Math.min(0.32, grainPercent / 100).toFixed(3)
      : Math.min(0.22, (grainPercent * 0.727) / 100).toFixed(3);

  const warmRoseGlazeAlpha =
    theme === 'dark' ? ((grainPercent / 100) * 0.16).toFixed(4) : '0';

  const stripOpacity = ((vhsFilmPercent / 100) * (theme === 'dark' ? 0.44 : 0.34)).toFixed(3);

  const lightVelourLayers = [
    `radial-gradient(64vw 56vh at 14% 12%, rgba(232, 107, 168, ${rosePrimaryAlpha}) 0%, rgba(232, 107, 168, 0) 72%)`,
    `radial-gradient(62vw 58vh at 86% 24%, rgba(196, 170, 186, ${lilacSecondaryAlpha}) 0%, rgba(196, 170, 186, 0) 74%)`,
    `radial-gradient(72vw 62vh at 50% 84%, rgba(232, 107, 168, ${roseCenterAlpha}) 0%, rgba(232, 107, 168, 0) 76%)`,
    'linear-gradient(148deg, #F3ECEE 0%, #ECE3E6 52%, #E3D7DF 100%)',
  ];

  const darkAmbientLayers = [
    `radial-gradient(66vw 56vh at 14% 12%, rgba(232, 107, 168, ${rosePrimaryAlpha}) 0%, rgba(232, 107, 168, 0) 72%)`,
    `radial-gradient(62vw 58vh at 86% 24%, rgba(165, 140, 168, ${lilacSecondaryAlpha}) 0%, rgba(165, 140, 168, 0) 74%)`,
    `radial-gradient(72vw 62vh at 50% 84%, rgba(232, 107, 168, ${roseCenterAlpha}) 0%, rgba(232, 107, 168, 0) 76%)`,
  ];

  return (
    <>
      {/* Wide, soft rose-plum radial ambient halo layer + creamy-lilac velour gradient */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          backgroundImage: (theme === 'dark' ? darkAmbientLayers : lightVelourLayers).join(', '),
        }}
        aria-hidden="true"
      />

      {/* Vertical VHS / 35mm Film Strips with Perforations & Vector Sketches (zero CSS filter on body) */}
      {vhsFilmPercent > 0 && (
        <div
          className="pointer-events-none fixed inset-0 z-0 flex justify-between overflow-hidden px-1 transition-opacity duration-300 sm:px-6 lg:px-10"
          style={{ opacity: stripOpacity }}
          aria-hidden="true"
        >
          <FilmStripColumn frames={STRIP_FRAMES_LEFT} theme={theme} />
          <FilmStripColumn
            frames={STRIP_FRAMES_RIGHT}
            slow
            theme={theme}
            className="hidden sm:block"
          />
        </div>
      )}

      {/* Subtle warm rose glaze in dark mode */}
      {theme === 'dark' && grainPercent > 0 && (
        <div
          className="pointer-events-none fixed inset-0 z-30"
          style={{
            backgroundColor: `rgba(232, 107, 168, ${warmRoseGlazeAlpha})`,
            mixBlendMode: 'screen',
          }}
          aria-hidden="true"
        />
      )}

      {/* Visible 35mm static SVG noise (dark: screen, velour light: #2E1E3A multiply) */}
      {grainPercent > 0 && (
        <div
          className="twinpy-film-grain pointer-events-none fixed inset-0 z-30"
          style={{ opacity: grainOpacity }}
          aria-hidden="true"
        />
      )}
    </>
  );
}
