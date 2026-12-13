import { Moon, Sun } from 'lucide-react';
import type { DemoLocale, FontMode, SandboxTab, ThemeMode } from '../data/sandboxData';

interface TopControlBarProps {
  activeTab: SandboxTab;
  onTabChange: (next: SandboxTab) => void;
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
  fontMode: FontMode;
  onFontModeChange: (next: FontMode) => void;
  glowPercent: number;
  onGlowPercentChange: (next: number) => void;
  demoLocale: DemoLocale;
  onDemoLocaleChange: (next: DemoLocale) => void;
}

export function TopControlBar({
  activeTab,
  onTabChange,
  theme,
  onThemeChange,
  fontMode,
  onFontModeChange,
  glowPercent,
  onGlowPercentChange,
  demoLocale,
  onDemoLocaleChange,
}: TopControlBarProps) {
  const glowAlpha = ((glowPercent / 100) * 0.48).toFixed(3);

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor: 'rgba(28, 21, 40, 0.94)',
        borderColor: 'var(--border)',
        boxShadow: `0 6px 28px rgba(8, 5, 12, 0.25), 0 0 24px rgba(232, 107, 168, ${
          ((glowPercent / 100) * 0.14).toFixed(3)
        })`,
      }}
    >
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-4 gap-y-2.5 px-4 py-2.5 sm:px-6 xl:flex-nowrap">
        {/* Brand Wordmark + Primary View Tabs */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <button
            type="button"
            onClick={() => {
              onTabChange('palette');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0 whitespace-nowrap text-[22px] font-bold tracking-[0.06em] select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E86BA8]"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--text-primary)',
            }}
            aria-label="tWinpy"
          >
            t
            <span
              className="inline-block transition-all duration-200"
              style={{
                color: 'var(--accent)',
                textShadow: `0 0 18px rgba(232, 107, 168, ${glowAlpha}), 0 0 6px rgba(232, 107, 168, ${glowAlpha})`,
              }}
            >
              W
            </span>
            inpy
          </button>

          <nav
            className="inline-flex items-center rounded-lg border p-0.5"
            style={{
              backgroundColor: '#120E1A',
              borderColor: 'var(--border)',
            }}
            aria-label="Разделы песочницы"
          >
            <button
              type="button"
              onClick={() => onTabChange('palette')}
              aria-current={activeTab === 'palette' ? 'page' : undefined}
              className="whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
              style={{
                fontFamily: 'var(--font-display)',
                backgroundColor:
                  activeTab === 'palette' ? 'var(--bg-surface-elevated)' : 'transparent',
                color: activeTab === 'palette' ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow:
                  activeTab === 'palette'
                    ? `inset 0 0 0 1px rgba(232, 107, 168, 0.35), 0 0 12px rgba(232, 107, 168, ${((glowPercent / 100) * 0.22).toFixed(3)})`
                    : 'none',
              }}
            >
              Палитра и Шрифт
            </button>
            <button
              type="button"
              onClick={() => onTabChange('cassette')}
              aria-current={activeTab === 'cassette' ? 'page' : undefined}
              className="whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
              style={{
                fontFamily: 'var(--font-display)',
                backgroundColor:
                  activeTab === 'cassette' ? 'var(--bg-surface-elevated)' : 'transparent',
                color: activeTab === 'cassette' ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow:
                  activeTab === 'cassette'
                    ? `inset 0 0 0 1px rgba(232, 107, 168, 0.35), 0 0 12px rgba(232, 107, 168, ${((glowPercent / 100) * 0.22).toFixed(3)})`
                    : 'none',
              }}
            >
              Карточка-Кассета
            </button>
          </nav>
        </div>

        {/* Sandbox Controls */}
        <div className="flex flex-1 flex-wrap items-center justify-end gap-2.5 sm:gap-3">
          {/* Theme Switcher */}
          <div
            className="inline-flex items-center rounded-lg border p-0.5"
            style={{
              backgroundColor: '#120E1A',
              borderColor: 'var(--border)',
            }}
            role="group"
            aria-label="Переключатель темы"
          >
            <button
              type="button"
              onClick={() => onThemeChange('dark')}
              aria-pressed={theme === 'dark'}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
              style={{
                fontFamily: 'var(--font-display)',
                backgroundColor: theme === 'dark' ? 'var(--bg-surface-elevated)' : 'transparent',
                color: theme === 'dark' ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow:
                  theme === 'dark'
                    ? `inset 0 0 0 1px rgba(232, 107, 168, 0.32), 0 0 12px rgba(232, 107, 168, ${((glowPercent / 100) * 0.2).toFixed(3)})`
                    : 'none',
              }}
            >
              <Moon className="h-3.5 w-3.5" style={{ color: theme === 'dark' ? 'var(--accent)' : 'currentColor' }} />
              <span>Тёмная</span>
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('light')}
              aria-pressed={theme === 'light'}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
              style={{
                fontFamily: 'var(--font-display)',
                backgroundColor: theme === 'light' ? 'var(--bg-surface-elevated)' : 'transparent',
                color: theme === 'light' ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow:
                  theme === 'light'
                    ? `inset 0 0 0 1px rgba(232, 107, 168, 0.32), 0 0 12px rgba(232, 107, 168, ${((glowPercent / 100) * 0.2).toFixed(3)})`
                    : 'none',
              }}
            >
              <Sun className="h-3.5 w-3.5" style={{ color: theme === 'light' ? 'var(--accent)' : 'currentColor' }} />
              <span>Светлая</span>
            </button>
          </div>

          {/* Font Mode Switcher */}
          <div
            className="inline-flex items-center rounded-lg border p-0.5"
            style={{
              backgroundColor: '#120E1A',
              borderColor: 'var(--border)',
            }}
            role="group"
            aria-label="Режим шрифта"
          >
            <button
              type="button"
              onClick={() => onFontModeChange('jura-only')}
              aria-pressed={fontMode === 'jura-only'}
              className="whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
              style={{
                fontFamily: 'var(--font-display)',
                backgroundColor:
                  fontMode === 'jura-only' ? 'var(--bg-surface-elevated)' : 'transparent',
                color: fontMode === 'jura-only' ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow:
                  fontMode === 'jura-only'
                    ? 'inset 0 0 0 1px rgba(232, 107, 168, 0.32)'
                    : 'none',
              }}
            >
              Везде Jura
            </button>
            <button
              type="button"
              onClick={() => onFontModeChange('jura-manrope')}
              aria-pressed={fontMode === 'jura-manrope'}
              className="whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
              style={{
                fontFamily: 'var(--font-display)',
                backgroundColor:
                  fontMode === 'jura-manrope' ? 'var(--bg-surface-elevated)' : 'transparent',
                color: fontMode === 'jura-manrope' ? 'var(--text-primary)' : 'var(--text-muted)',
                boxShadow:
                  fontMode === 'jura-manrope'
                    ? 'inset 0 0 0 1px rgba(232, 107, 168, 0.32)'
                    : 'none',
              }}
            >
              Jura + Manrope
            </button>
          </div>

          {/* Glow Intensity Slider */}
          <label className="flex items-center gap-2.5 rounded-lg border px-3 py-1.5" style={{ backgroundColor: '#120E1A', borderColor: 'var(--border)' }}>
            <span
              className="whitespace-nowrap text-xs font-medium"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-muted)' }}
            >
              Свечение
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={glowPercent}
              onChange={(e) => onGlowPercentChange(Number(e.target.value))}
              aria-label="Интенсивность неонового свечения"
              className="twinpy-slider w-20 sm:w-24"
              style={{
                background: `linear-gradient(to right, #E86BA8 0%, #E86BA8 ${glowPercent}%, #281E38 ${glowPercent}%, #281E38 100%)`,
              }}
            />
            <span
              className="w-9 text-right text-xs font-semibold tabular-nums"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--accent)' }}
            >
              {glowPercent}%
            </span>
          </label>

          {/* Demo Card Locale Toggle */}
          <div
            className="inline-flex items-center rounded-lg border p-0.5"
            style={{
              backgroundColor: '#120E1A',
              borderColor: 'var(--border)',
            }}
            role="group"
            aria-label="Язык демо-текстов"
          >
            <button
              type="button"
              onClick={() => onDemoLocaleChange('ru')}
              aria-pressed={demoLocale === 'ru'}
              className="whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
              style={{
                fontFamily: 'var(--font-display)',
                backgroundColor: demoLocale === 'ru' ? 'var(--accent)' : 'transparent',
                color: demoLocale === 'ru' ? '#120E1A' : 'var(--text-muted)',
              }}
            >
              RU
            </button>
            <button
              type="button"
              onClick={() => onDemoLocaleChange('en')}
              aria-pressed={demoLocale === 'en'}
              className="whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
              style={{
                fontFamily: 'var(--font-display)',
                backgroundColor: demoLocale === 'en' ? 'var(--accent)' : 'transparent',
                color: demoLocale === 'en' ? '#120E1A' : 'var(--text-muted)',
              }}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
