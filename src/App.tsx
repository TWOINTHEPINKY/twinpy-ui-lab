import { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { TopControlBar } from './components/TopControlBar';
import { AtmosphereOverlay } from './components/AtmosphereOverlay';
import { BetaTab } from './components/BetaTab';
import { ThemesTab } from './components/ThemesTab';
import { HomeTab } from './components/HomeTab';
import { CassetteScoringTab } from './components/CassetteScoringTab';
import { ProfilePulseTab } from './components/ProfilePulseTab';
import type { SandboxTab, ThemeMode } from './data/sandboxData';

export default function App() {
  const [activeTab, setActiveTab] = useState<SandboxTab>('beta');
  const [theme, setTheme] = useState<ThemeMode>('dark');

  // Unified Phase 2A site-wide live atmosphere & VHS sliders
  const [grainPercent, setGrainPercent] = useState<number>(11);
  const [vhsFilmPercent, setVhsFilmPercent] = useState<number>(65);
  const [haloPercent, setHaloPercent] = useState<number>(60);

  const [copiedState, setCopiedState] = useState<{
    tokenId: string;
    value: string;
  } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const handleTabChange = useCallback((nextTab: SandboxTab) => {
    setActiveTab(nextTab);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleResetAtmosphere = useCallback(() => {
    setGrainPercent(11);
    setVhsFilmPercent(65);
    setHaloPercent(60);
  }, []);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Sync Phase 2A live atmosphere & optical CSS variables across all 5 tabs
  useEffect(() => {
    const root = document.documentElement;
    const haloRatio = (haloPercent / 100).toFixed(2);
    root.style.setProperty('--grain-percent', String(grainPercent));
    root.style.setProperty('--vhs-film-opacity', (vhsFilmPercent / 100).toFixed(2));
    root.style.setProperty('--halo-intensity', haloRatio);
    root.style.setProperty('--glow-intensity', haloRatio);
  }, [grainPercent, vhsFilmPercent, haloPercent]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleCopyValue = useCallback(async (tokenId: string, value: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } catch {
      // Clipboard fallback ignored if blocked by sandbox policy
    }

    setCopiedState({ tokenId, value });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setCopiedState(null);
    }, 2200);
  }, []);

  return (
    <div id="top" className="relative min-h-screen transition-colors duration-300">
      {/* Unified fullscreen living VHS strips, radial rose halo & 35mm SVG grain */}
      <AtmosphereOverlay
        theme={theme}
        grainPercent={grainPercent}
        vhsFilmPercent={vhsFilmPercent}
        haloPercent={haloPercent}
      />

      <TopControlBar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        theme={theme}
        onThemeChange={setTheme}
        haloPercent={haloPercent}
      />

      <main className="relative z-10">
        {activeTab === 'beta' && (
          <BetaTab theme={theme} haloPercent={haloPercent} />
        )}

        {activeTab === 'themes' && (
          <ThemesTab
            theme={theme}
            onThemeChange={setTheme}
            grainPercent={grainPercent}
            onGrainPercentChange={setGrainPercent}
            vhsFilmPercent={vhsFilmPercent}
            onVhsFilmPercentChange={setVhsFilmPercent}
            haloPercent={haloPercent}
            onHaloPercentChange={setHaloPercent}
            onResetAtmosphere={handleResetAtmosphere}
            copiedToken={copiedState?.tokenId ?? null}
            onCopyValue={handleCopyValue}
          />
        )}

        {activeTab === 'home' && (
          <HomeTab
            theme={theme}
            haloPercent={haloPercent}
            onOpenCassetteTab={() => handleTabChange('cassette')}
          />
        )}

        {activeTab === 'cassette' && (
          <CassetteScoringTab theme={theme} haloPercent={haloPercent} />
        )}

        {activeTab === 'profile' && (
          <ProfilePulseTab theme={theme} haloPercent={haloPercent} />
        )}
      </main>

      <footer
        className="relative z-10 mt-10 border-t py-8 transition-colors duration-300"
        style={{ borderColor: 'var(--border-on-canvas)' }}
      >
        <div
          className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-3 px-4 text-xs sm:flex-row sm:items-center sm:px-6"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--text-muted-on-canvas)',
          }}
        >
          <span>tWinpy · genuine and dear</span>
          <span>UI-песочница · дизайн-система Фазы 2A (моковые данные)</span>
        </div>
      </footer>

      {/* Copy Toast Notification */}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed right-5 bottom-5 z-50 transition-all duration-200 ${
          copiedState
            ? 'translate-y-0 opacity-100'
            : 'translate-y-2 opacity-0'
        }`}
      >
        {copiedState && (
          <div
            className="twinpy-matte-plastic flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-medium text-[#F2E4EE]"
            style={{
              boxShadow:
                'inset 0 1px 0 rgba(242, 228, 238, 0.14), 0 16px 36px rgba(8, 5, 14, 0.55), 0 0 28px rgba(232, 107, 168, 0.35)',
              fontFamily: 'var(--font-display)',
            }}
          >
            <Check className="h-4 w-4 shrink-0 text-[#E86BA8]" />
            <span className="max-w-[280px] truncate">
              Скопировано:{' '}
              <strong className="font-semibold text-[#E86BA8]">
                {copiedState.value}
              </strong>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
