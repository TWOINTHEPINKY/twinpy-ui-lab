import { motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import type { DemoLocale, SandboxTab, ThemeMode } from '../data/sandboxData';

interface TopControlBarProps {
  activeTab: SandboxTab;
  onTabChange: (next: SandboxTab) => void;
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
  haloPercent: number;
  demoLocale: DemoLocale;
  onDemoLocaleChange: (next: DemoLocale) => void;
}

const TABS: { id: SandboxTab; label: string }[] = [
  { id: 'atmosphere', label: '1. Атмосфера' },
  { id: 'optics', label: '2. Оптика и VHS' },
  { id: 'cards', label: '3. Карточки и UI' },
  { id: 'cassette', label: '4. 3D-Кассета' },
];

export function TopControlBar({
  activeTab,
  onTabChange,
  theme,
  onThemeChange,
  haloPercent,
  demoLocale,
  onDemoLocaleChange,
}: TopControlBarProps) {
  const haloRatio = haloPercent / 100;
  const glowAlpha = (haloRatio * 0.56).toFixed(3);

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300"
      style={{
        backgroundColor: 'rgba(24, 18, 35, 0.88)',
        borderColor: 'rgba(232, 107, 168, 0.12)',
        boxShadow: `0 10px 32px rgba(8, 5, 14, 0.34), 0 0 28px rgba(232, 107, 168, ${(
          haloRatio * 0.16
        ).toFixed(3)})`,
      }}
    >
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-4 gap-y-2.5 px-4 py-2.5 sm:px-6 lg:flex-nowrap">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => {
            onTabChange('atmosphere');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="shrink-0 whitespace-nowrap text-[22px] font-bold tracking-[0.06em] select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E86BA8]"
          style={{
            fontFamily: 'var(--font-display)',
            color: '#F2E4EE',
          }}
          aria-label="tWinpy"
        >
          t
          <span
            className="inline-block transition-all duration-200"
            style={{
              color: '#E86BA8',
              textShadow: `0 0 20px rgba(232, 107, 168, ${glowAlpha}), 0 0 7px rgba(232, 107, 168, ${glowAlpha})`,
            }}
          >
            W
          </span>
          inpy
        </button>

        {/* Unified Glass Dock Navigation (4 Tabs with Gliding Pink Glass Capsule) */}
        <nav
          className="twinpy-lens-group order-3 w-full justify-between overflow-x-auto sm:w-auto lg:order-2"
          aria-label="Вкладки песочницы TWINPY"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className="relative z-10 flex-1 whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-[0.03em] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8] sm:flex-initial sm:px-4"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: isActive ? '#F2E4EE' : '#A58CA8',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="top-dock-glass-capsule"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="twinpy-lens-indicator absolute inset-0 -z-10"
                  />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Theme + RU/EN */}
        <div className="order-2 flex shrink-0 items-center gap-2.5 lg:order-3">
          {/* Theme Switcher */}
          <div
            className="twinpy-lens-group"
            role="group"
            aria-label="Переключатель темы"
          >
            <button
              type="button"
              onClick={() => onThemeChange('dark')}
              aria-pressed={theme === 'dark'}
              className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
              style={{
                fontFamily: 'var(--font-display)',
                color: theme === 'dark' ? '#F2E4EE' : '#A58CA8',
              }}
            >
              {theme === 'dark' && (
                <motion.span
                  layoutId="top-theme-glass-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="twinpy-lens-indicator absolute inset-0 -z-10"
                />
              )}
              <Moon
                className="h-3.5 w-3.5"
                style={{ color: theme === 'dark' ? '#E86BA8' : 'currentColor' }}
              />
              <span className="hidden sm:inline">Тёмная</span>
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('light')}
              aria-pressed={theme === 'light'}
              className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
              style={{
                fontFamily: 'var(--font-display)',
                color: theme === 'light' ? '#F2E4EE' : '#A58CA8',
              }}
            >
              {theme === 'light' && (
                <motion.span
                  layoutId="top-theme-glass-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="twinpy-lens-indicator absolute inset-0 -z-10"
                />
              )}
              <Sun
                className="h-3.5 w-3.5"
                style={{ color: theme === 'light' ? '#E86BA8' : 'currentColor' }}
              />
              <span className="hidden sm:inline">Светлая</span>
            </button>
          </div>

          {/* Demo Locale Toggle */}
          <div
            className="twinpy-lens-group"
            role="group"
            aria-label="Язык карточек"
          >
            {(['ru', 'en'] as const).map((loc) => {
              const isSelected = demoLocale === loc;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => onDemoLocaleChange(loc)}
                  aria-pressed={isSelected}
                  className="relative z-10 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-bold uppercase transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: isSelected ? '#F2E4EE' : '#A58CA8',
                  }}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="top-locale-glass-pill"
                      transition={{ type: 'spring', stiffness: 440, damping: 30 }}
                      className="twinpy-lens-indicator absolute inset-0 -z-10"
                    />
                  )}
                  <span>{loc}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
