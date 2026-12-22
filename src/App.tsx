import { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { TopControlBar } from './components/TopControlBar';
import { AtmosphereOverlay } from './components/AtmosphereOverlay';
import { AtmosphereTab } from './components/AtmosphereTab';
import { OpticsTab } from './components/OpticsTab';
import { CardsUiTab } from './components/CardsUiTab';
import { CassettePage } from './components/CassettePage';
import type { DemoLocale, SandboxTab, ThemeMode } from './data/sandboxData';

export default function App() {
  const [activeTab, setActiveTab] = useState<SandboxTab>('atmosphere');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [demoLocale, setDemoLocale] = useState<DemoLocale>('ru');

  // Unified Phase 2A site-wide filter & optical lens parameters
  const [grainPercent, setGrainPercent] = useState<number>(11);
  const [haloPercent, setHaloPercent] = useState<number>(55);
  const [lensDepthPercent, setLensDepthPercent] = useState<number>(75);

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
    setHaloPercent(55);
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

  // Sync Phase 2A live atmosphere, halo & optical CSS variables across all 4 tabs
  useEffect(() => {
    const root = document.documentElement;
    const haloRatio = (haloPercent / 100).toFixed(2);
    root.style.setProperty('--grain-percent', String(grainPercent));
    root.style.setProperty('--halo-intensity', haloRatio);
    root.style.setProperty('--glow-intensity', haloRatio);
    root.style.setProperty('--lens-depth', (lensDepthPercent / 100).toFixed(2));
  }, [grainPercent, haloPercent, lensDepthPercent]);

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
      // Clipboard fallback ignored if blocked by sandbox policy; still show visual copy state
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
      {/* Unified fullscreen rose-plum radial glow & 35mm SVG grain across ALL 4 tabs */}
      <AtmosphereOverlay
        theme={theme}
        grainPercent={grainPercent}
        haloPercent={haloPercent}
      />

      <TopControlBar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        theme={theme}
        onThemeChange={setTheme}
        haloPercent={haloPercent}
        demoLocale={demoLocale}
        onDemoLocaleChange={setDemoLocale}
      />

      <main className="relative z-10">
        {activeTab === 'atmosphere' && (
          <AtmosphereTab
            theme={theme}
            onThemeChange={setTheme}
            grainPercent={grainPercent}
            onGrainPercentChange={setGrainPercent}
            haloPercent={haloPercent}
            onHaloPercentChange={setHaloPercent}
            onResetAtmosphere={handleResetAtmosphere}
            copiedToken={copiedState?.tokenId ?? null}
            onCopyValue={handleCopyValue}
          />
        )}

        {activeTab === 'optics' && (
          <OpticsTab
            theme={theme}
            demoLocale={demoLocale}
            haloPercent={haloPercent}
            lensDepthPercent={lensDepthPercent}
            onLensDepthPercentChange={setLensDepthPercent}
            onOpenCassetteTab={() => handleTabChange('cassette')}
          />
        )}

        {activeTab === 'cards' && (
          <CardsUiTab
            theme={theme}
            demoLocale={demoLocale}
            haloPercent={haloPercent}
            onOpenCassetteTab={() => handleTabChange('cassette')}
          />
        )}

        {activeTab === 'cassette' && (
          <CassettePage
            theme={theme}
            haloPercent={haloPercent}
            demoLocale={demoLocale}
          />
        )}
      </main>

      {activeTab !== 'cassette' && (
        <footer
          className="relative z-10 mt-10 border-t py-8 transition-colors duration-300"
          style={{ borderColor: 'var(--border-on-canvas)' }}
        >
          <div
            className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-3 px-4 text-xs sm:flex-row sm:items-center sm:px-6"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--text-muted-on-canvas)',
            }}
          >
            <span>tWinpy · genuine and dear</span>
            <span>Единая дизайн-система: 35-мм плёнка, оптика кинообъектива и Jura</span>
          </div>
        </footer>
      )}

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
                {copiedState.value.startsWith('<svg')
                  ? 'SVG-код логотипа tWinpy'
                  : copiedState.value}
              </strong>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
