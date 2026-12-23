import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import type { SandboxTab, ThemeMode } from '../data/sandboxData';
import { LensLink, LensSegmentedControl, type SegmentedOption } from './OpticalControls';

const WORDMARK_SRC = '/assets/aistudio/wordmark_0679a19c.png';
const LOGO_MARK_SRC = '/assets/aistudio/logo-mark_c39c4004.png';

// 6-letter polygon clip-paths matching wordmark_0679a19c.png (4096x1024): t | W | i | n | p | y
const LETTER_SLICES: {
  id: string;
  clipPath: string;
  targetX: number;
}[] = [
  { id: 't', clipPath: 'polygon(0% 0%, 19.2% 0%, 19.2% 100%, 0% 100%)', targetX: 46 },
  { id: 'W', clipPath: 'polygon(19.2% 0%, 43.6% 0%, 43.6% 100%, 19.2% 100%)', targetX: 14 },
  { id: 'i', clipPath: 'polygon(43.6% 0%, 50.8% 0%, 50.8% 100%, 43.6% 100%)', targetX: 2 },
  { id: 'n', clipPath: 'polygon(50.8% 0%, 64.8% 0%, 64.8% 100%, 50.8% 100%)', targetX: -16 },
  { id: 'p', clipPath: 'polygon(64.8% 0%, 78.8% 0%, 78.8% 100%, 64.8% 100%)', targetX: -36 },
  { id: 'y', clipPath: 'polygon(78.8% 0%, 100% 0%, 100% 100%, 78.8% 100%)', targetX: -56 },
];

// Deterministic array of 8 tilted echo-logos flanking the center monogram (zero Math.random)
const ECHO_LOGOS: {
  id: string;
  xOffset: number;
  yOffset: number;
  rotate: number;
  scale: number;
  opacity: number;
  delay: number;
}[] = [
  { id: 'e1', xOffset: -108, yOffset: -9, rotate: -18, scale: 0.56, opacity: 0.24, delay: 0.02 },
  { id: 'e2', xOffset: -78, yOffset: 10, rotate: 14, scale: 0.68, opacity: 0.34, delay: 0.04 },
  { id: 'e3', xOffset: -54, yOffset: -11, rotate: -11, scale: 0.78, opacity: 0.44, delay: 0.06 },
  { id: 'e4', xOffset: -36, yOffset: 8, rotate: 8, scale: 0.62, opacity: 0.3, delay: 0.03 },
  { id: 'e5', xOffset: 36, yOffset: -10, rotate: -9, scale: 0.64, opacity: 0.32, delay: 0.03 },
  { id: 'e6', xOffset: 56, yOffset: 9, rotate: 13, scale: 0.78, opacity: 0.44, delay: 0.06 },
  { id: 'e7', xOffset: 82, yOffset: -8, rotate: -16, scale: 0.66, opacity: 0.34, delay: 0.04 },
  { id: 'e8', xOffset: 112, yOffset: 7, rotate: 21, scale: 0.54, opacity: 0.22, delay: 0.02 },
];

const SANDBOX_TABS: SegmentedOption<SandboxTab>[] = [
  { id: 'beta', label: 'Бета' },
  { id: 'themes', label: 'Темы' },
  { id: 'home', label: 'Главная' },
  { id: 'cassette', label: '3Д кассета', shortLabel: 'Кассета' },
  { id: 'profile', label: 'Профиль' },
];

interface TopControlBarProps {
  activeTab: SandboxTab;
  onTabChange: (next: SandboxTab) => void;
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
  haloPercent: number;
}

export function TopControlBar({
  activeTab,
  onTabChange,
  theme,
  onThemeChange,
  haloPercent,
}: TopControlBarProps) {
  const [logoHovered, setLogoHovered] = useState(false);
  const [wordmarkBroken, setWordmarkBroken] = useState(false);
  const [markBroken, setMarkBroken] = useState(false);

  const haloRatio = haloPercent / 100;
  const silkEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <div className="sticky top-0 z-40">
      {/* Main Symmetric 3-Column Header (h-[82px] sm:h-[92px], matte #1C1528, zero flat gray border) */}
      <header
        className="backdrop-blur-xl transition-colors duration-300"
        style={{
          backgroundColor: 'rgba(28, 21, 40, 0.92)',
          boxShadow: `inset 0 1px 0 rgba(242, 228, 238, 0.1), inset 0 -1px 0 rgba(232, 107, 168, 0.14), 0 14px 36px rgba(8, 5, 14, 0.42), 0 0 32px rgba(232, 107, 168, ${(
            haloRatio * 0.2
          ).toFixed(3)})`,
        }}
      >
        <div className="mx-auto grid h-[82px] max-w-[1320px] grid-cols-[auto_1fr_auto] items-center gap-2 px-3 sm:h-[92px] sm:gap-4 sm:px-6">
          {/* Left Column: UI LAB · BETA badge + Live Site Lens Link */}
          <div className="flex items-center gap-2 sm:gap-3">
            <span
              className="hidden items-center rounded-full bg-[#120E1A]/85 px-3 py-1.5 text-[11px] font-bold tracking-[0.12em] text-[#E86BA8] sm:inline-flex"
              style={{
                boxShadow:
                  'inset 0 1px 0 rgba(242, 228, 238, 0.1), 0 0 16px rgba(232, 107, 168, 0.16)',
              }}
            >
              UI LAB · BETA
            </span>

            <LensLink
              href="https://twinpy-web.vercel.app"
              ariaLabel="Открыть живой сайт tWinpy"
              className="h-10 w-10 rounded-full p-0 text-xs font-semibold md:h-auto md:w-auto md:px-4 md:py-2"
            >
              <span className="hidden md:inline">Живой сайт</span>
              <ArrowUpRight className="h-4 w-4 text-[#E86BA8]" />
            </LensLink>
          </div>

          {/* Center Column (1fr): Large Interactive tWinpy Brand Logo with 6-Letter Collapse + 8 Echo Logos */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onMouseEnter={() => setLogoHovered(true)}
              onMouseLeave={() => setLogoHovered(false)}
              onFocus={() => setLogoHovered(true)}
              onBlur={() => setLogoHovered(false)}
              onClick={() => {
                onTabChange('beta');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="tWinpy — на главную вкладку песочницы"
              className="relative flex h-[66px] w-[196px] items-center justify-center py-1 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86BA8] sm:h-[74px] sm:w-[270px]"
            >
              {/* Wide #E86BA8 Neon Aura on Hover (strictly pointer-events-none) */}
              <motion.div
                initial={false}
                animate={{
                  opacity: logoHovered ? 1 : 0,
                  scale: logoHovered ? 1.06 : 0.72,
                }}
                transition={{ duration: 0.48, ease: silkEase }}
                className="pointer-events-none absolute top-1/2 left-1/2 h-[60px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-md sm:w-[290px]"
                style={{
                  background: `radial-gradient(ellipse 52% 48% at 50% 50%, rgba(232, 107, 168, ${(
                    0.46 +
                    0.34 * haloRatio
                  ).toFixed(2)}) 0%, rgba(232, 107, 168, ${(
                    0.2 +
                    0.2 * haloRatio
                  ).toFixed(2)}) 46%, rgba(232, 107, 168, 0) 76%)`,
                }}
                aria-hidden="true"
              />

              {/* 8 Deterministic Tilted Echo-Logos flanking center (strictly pointer-events-none) */}
              {ECHO_LOGOS.map((echo) => (
                <motion.div
                  key={echo.id}
                  initial={false}
                  animate={{
                    opacity: logoHovered ? echo.opacity : 0,
                    x: logoHovered ? echo.xOffset : 0,
                    y: logoHovered ? echo.yOffset : 0,
                    rotate: logoHovered ? echo.rotate : 0,
                    scale: logoHovered ? echo.scale : 0.35,
                  }}
                  transition={{
                    duration: 0.56,
                    delay: logoHovered ? echo.delay : 0,
                    ease: silkEase,
                  }}
                  className="pointer-events-none absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 sm:block"
                  aria-hidden="true"
                >
                  {!markBroken ? (
                    <img
                      src={LOGO_MARK_SRC}
                      alt=""
                      onError={() => setMarkBroken(true)}
                      className="h-9 w-9 object-contain select-none"
                    />
                  ) : (
                    <span className="text-lg font-bold text-[#E86BA8]/65">W</span>
                  )}
                </motion.div>
              ))}

              {/* Resting 6-Letter Sliced Wordmark: t | W | i | n | p | y */}
              {!wordmarkBroken ? (
                <div className="pointer-events-none relative h-[46px] w-[184px] sm:h-[56px] sm:w-[224px]">
                  {LETTER_SLICES.map((slice) => (
                    <motion.div
                      key={slice.id}
                      initial={false}
                      animate={{
                        x: logoHovered ? slice.targetX : 0,
                        opacity: logoHovered ? 0 : 1,
                        scale: logoHovered ? 0.78 : 1,
                        filter: logoHovered ? 'blur(4px)' : 'blur(0px)',
                      }}
                      transition={{ duration: 0.5, ease: silkEase }}
                      className="pointer-events-none absolute inset-0"
                      style={{ clipPath: slice.clipPath }}
                    >
                      <img
                        src={WORDMARK_SRC}
                        alt={slice.id === 'W' ? 'tWinpy' : ''}
                        onError={() => setWordmarkBroken(true)}
                        className="h-full w-full object-contain object-center select-none"
                      />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <motion.span
                  animate={{ opacity: logoHovered ? 0 : 1, scale: logoHovered ? 0.8 : 1 }}
                  transition={{ duration: 0.45, ease: silkEase }}
                  className="pointer-events-none text-3xl font-bold tracking-tight text-[#F2E4EE]"
                >
                  t<span className="text-[#E86BA8]">W</span>inpy
                </motion.span>
              )}

              {/* Center Manifesting Luminous Monogram (strictly pointer-events-none) */}
              <motion.div
                initial={false}
                animate={{
                  scale: logoHovered ? 1.06 : 0.65,
                  opacity: logoHovered ? 1 : 0,
                  filter: logoHovered
                    ? `blur(0px) drop-shadow(0 0 18px rgba(232, 107, 168, ${(
                        0.55 +
                        0.35 * haloRatio
                      ).toFixed(2)}))`
                    : 'blur(4px) drop-shadow(0 0 0px rgba(232, 107, 168, 0))',
                }}
                transition={{ duration: 0.5, ease: silkEase }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                {!markBroken ? (
                  <img
                    src={LOGO_MARK_SRC}
                    alt="Монограмма tWinpy"
                    onError={() => setMarkBroken(true)}
                    className="h-[52px] w-auto object-contain select-none sm:h-[64px]"
                  />
                ) : (
                  <span className="text-4xl font-bold text-[#E86BA8]">W</span>
                )}
              </motion.div>
            </button>
          </div>

          {/* Right Column: Theme Switcher (Dark #120E1A / Velour Light #ECE3E6) */}
          <div className="flex items-center justify-end">
            <div
              className="twinpy-lens-group"
              role="group"
              aria-label="Переключатель темы"
            >
              <button
                type="button"
                onClick={() => onThemeChange('dark')}
                aria-pressed={theme === 'dark'}
                className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8] sm:px-3.5"
                style={{ color: theme === 'dark' ? '#F2E4EE' : '#A58CA8' }}
              >
                {theme === 'dark' && (
                  <motion.span
                    layoutId="header-theme-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="twinpy-lens-indicator absolute inset-0 -z-10"
                  />
                )}
                <Moon className="h-3.5 w-3.5 text-[#E86BA8]" />
                <span className="hidden sm:inline">Тёмная</span>
              </button>

              <button
                type="button"
                onClick={() => onThemeChange('light')}
                aria-pressed={theme === 'light'}
                className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8] sm:px-3.5"
                style={{ color: theme === 'light' ? '#F2E4EE' : '#A58CA8' }}
              >
                {theme === 'light' && (
                  <motion.span
                    layoutId="header-theme-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="twinpy-lens-indicator absolute inset-0 -z-10"
                  />
                )}
                <Sun className="h-3.5 w-3.5 text-[#E86BA8]" />
                <span className="hidden sm:inline">Велюр</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sandbox 4-Tab Navigation Dock (Sliding LensSegmentedControl with iOS Spring layoutId) */}
      <nav
        aria-label="Разделы UI-песочницы TWINPY"
        className="mx-auto flex max-w-[1320px] justify-center px-3 pt-3 sm:px-6"
      >
        <div className="max-w-full overflow-x-auto pb-1">
          <LensSegmentedControl
            options={SANDBOX_TABS}
            value={activeTab}
            onChange={onTabChange}
            layoutId="sandbox-main-tabs-pill"
            ariaLabel="Переключатель вкладок песочницы"
            onCanvas={theme === 'light'}
            itemClassName="px-3.5 py-2 text-xs sm:px-5"
          />
        </div>
      </nav>
    </div>
  );
}
