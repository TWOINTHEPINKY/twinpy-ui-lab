import { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { TopControlBar } from './components/TopControlBar';
import { PaletteSection } from './components/PaletteSection';
import { FilmShowcaseSection } from './components/FilmShowcaseSection';
import { ScoringCalculatorSection } from './components/ScoringCalculatorSection';
import { CassettePage } from './components/CassettePage';
import type { DemoLocale, FontMode, SandboxTab, ThemeMode } from './data/sandboxData';

export default function App() {
  const [activeTab, setActiveTab] = useState<SandboxTab>('palette');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [fontMode, setFontMode] = useState<FontMode>('jura-only');
  const [glowPercent, setGlowPercent] = useState<number>(60);
  const [demoLocale, setDemoLocale] = useState<DemoLocale>('ru');
  const [copiedState, setCopiedState] = useState<{
    tokenId: string;
    value: string;
  } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const handleTabChange = useCallback((nextTab: SandboxTab) => {
    setActiveTab(nextTab);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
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

  // Sync dynamic glow intensity CSS variable
  useEffect(() => {
    document.documentElement.style.setProperty(
      '--glow-intensity',
      (glowPercent / 100).toFixed(2)
    );
  }, [glowPercent]);

  // Sync font mode CSS variable
  useEffect(() => {
    const bodyFont =
      fontMode === 'jura-only'
        ? "'Jura', system-ui, -apple-system, sans-serif"
        : "'Manrope', system-ui, -apple-system, sans-serif";
    document.documentElement.style.setProperty('--font-body', bodyFont);
  }, [fontMode]);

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
    <div id="top" className="min-h-screen transition-colors duration-300">
      <TopControlBar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        theme={theme}
        onThemeChange={setTheme}
        fontMode={fontMode}
        onFontModeChange={setFontMode}
        glowPercent={glowPercent}
        onGlowPercentChange={setGlowPercent}
        demoLocale={demoLocale}
        onDemoLocaleChange={setDemoLocale}
      />

      {activeTab === 'palette' ? (
        <>
          <main className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16">
            {/* Editorial Sandbox Intro */}
            <section className="mb-16 max-w-2xl space-y-4 sm:mb-20">
              <p
                className="text-sm font-medium tracking-[0.14em]"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--text-muted-on-canvas)',
                }}
              >
                UI-песочница · genuine and dear
              </p>
              <h1
                className="text-3xl font-bold tracking-tight sm:text-5xl"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--text-on-canvas)',
                  textWrap: 'balance',
                }}
              >
                Визуальная система киносервиса TWINPY
              </h1>
              <p
                className="text-base leading-relaxed sm:text-lg"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-muted-on-canvas)',
                }}
              >
                Киберпанк-артхаус без вырвиглазной кислотности: мягкий сливовый полумрак, тёплый розовый неон, геометрическая точность Jura и взвешенная система личных оценок.
              </p>
            </section>

            <div className="space-y-20 sm:space-y-24">
              <PaletteSection
                theme={theme}
                glowPercent={glowPercent}
                copiedToken={copiedState?.tokenId ?? null}
                onCopyValue={handleCopyValue}
              />

              <FilmShowcaseSection
                demoLocale={demoLocale}
                fontMode={fontMode}
                glowPercent={glowPercent}
              />

              <ScoringCalculatorSection
                demoLocale={demoLocale}
                glowPercent={glowPercent}
              />
            </div>
          </main>

          <footer
            className="mt-16 border-t py-8 transition-colors duration-300"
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
              <span>Интерактивный стенд дизайн-токенов, типографики и шкалы оценки</span>
            </div>
          </footer>
        </>
      ) : (
        <main>
          <CassettePage
            theme={theme}
            fontMode={fontMode}
            glowPercent={glowPercent}
            demoLocale={demoLocale}
          />
        </main>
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
            className="flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-xs font-medium shadow-xl"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--accent)',
              color: 'var(--text-primary)',
              boxShadow: 'var(--surface-shadow)',
              fontFamily: 'var(--font-display)',
            }}
          >
            <Check className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <span>
              Скопировано в буфер:{' '}
              <strong className="font-semibold" style={{ color: 'var(--accent)' }}>
                {copiedState.value}
              </strong>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
