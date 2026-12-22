import type { ThemeMode } from '../data/sandboxData';

interface AtmosphereOverlayProps {
  theme: ThemeMode;
  grainPercent: number;
  haloPercent: number;
}

export function AtmosphereOverlay({
  theme,
  grainPercent,
  haloPercent,
}: AtmosphereOverlayProps) {
  const haloRatio = haloPercent / 100;
  const rosePrimaryAlpha = (theme === 'dark' ? 0.18 * haloRatio : 0.22 * haloRatio).toFixed(3);
  const lilacSecondaryAlpha = (theme === 'dark' ? 0.15 * haloRatio : 0.24 * haloRatio).toFixed(3);
  const roseCenterAlpha = (theme === 'dark' ? 0.10 * haloRatio : 0.14 * haloRatio).toFixed(3);

  // Visible soft analog 35mm grain:
  // Dark mode: screen blend at ~10–12% (at default 11%) with subtle warm rose tint
  // Light mode: dedicated dark-plum #2E1E3A SVG noise in multiply blend (~0.08 at default 11%)
  const grainOpacity =
    theme === 'dark'
      ? Math.min(0.32, grainPercent / 100).toFixed(3)
      : Math.min(0.22, (grainPercent * 0.727) / 100).toFixed(3);

  const warmRoseGlazeAlpha =
    theme === 'dark' ? ((grainPercent / 100) * 0.18).toFixed(4) : '0';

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
      {/* Wide, soft rose-plum radial ambient halo layer (+ warm creamy-lilac velour gradient in light theme) */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          backgroundImage: (theme === 'dark' ? darkAmbientLayers : lightVelourLayers).join(', '),
        }}
        aria-hidden="true"
      />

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

      {/* Visible 35mm static SVG noise (dark: screen, light: dark-plum #2E1E3A multiply ~0.08) */}
      {grainPercent > 0 && (
        <div
          className="twinpy-film-grain pointer-events-none fixed inset-0 z-30"
          style={{
            opacity: grainOpacity,
          }}
          aria-hidden="true"
        />
      )}
    </>
  );
}
