import { Check, Copy, Moon, RotateCcw, Sun } from 'lucide-react';
import { getThemeSwatches, type ThemeMode } from '../data/sandboxData';
import { OpticalButton } from './OpticalControls';
import { BrandLogoShowcase } from './BrandLogoShowcase';

interface AtmosphereTabProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
  grainPercent: number;
  onGrainPercentChange: (next: number) => void;
  haloPercent: number;
  onHaloPercentChange: (next: number) => void;
  onResetAtmosphere: () => void;
  copiedToken: string | null;
  onCopyValue: (tokenId: string, value: string) => void;
}

export function AtmosphereTab({
  theme,
  onThemeChange,
  grainPercent,
  onGrainPercentChange,
  haloPercent,
  onHaloPercentChange,
  onResetAtmosphere,
  copiedToken,
  onCopyValue,
}: AtmosphereTabProps) {
  const swatches = getThemeSwatches(theme, haloPercent);
  const isPresetCopied = copiedToken === 'atmosphere-css';

  const handleCopyFilterCss = () => {
    const cssText = `--twinpy-grain: ${grainPercent}%; --twinpy-halo: ${haloPercent}%; --bg-main: ${
      theme === 'dark' ? '#120E1A' : '#ECE3E6'
    }; --bg-surface: #1C1528; --accent: #E86BA8;`;
    onCopyValue('atmosphere-css', cssText);
  };

  return (
    <div
      className="relative z-10 mx-auto max-w-[1200px] space-y-14 px-4 py-10 sm:px-6 sm:py-14 antialiased"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {/* Tab Header: Short Title + 1-line Explanation */}
      <section className="max-w-3xl space-y-2.5">
        <p
          className="text-xs font-semibold tracking-[0.14em]"
          style={{ color: 'var(--text-muted-on-canvas)' }}
        >
          tWinpy · genuine and dear
        </p>
        <h1
          className="text-3xl font-bold tracking-tight sm:text-5xl"
          style={{ color: 'var(--text-on-canvas)', textWrap: 'balance' }}
        >
          1. Атмосфера
        </h1>
        <p
          className="text-sm leading-relaxed sm:text-base"
          style={{ color: 'var(--text-muted-on-canvas)' }}
        >
          Настройте единый 35-мм фильтр и розовое свечение всего сайта, переключите тему и скопируйте любой цвет палитры.
        </p>
      </section>

      {/* Compact Filter Panel (2 Live Sliders for Entire Site) */}
      <section aria-labelledby="filter-controls-heading">
        <div className="twinpy-matte-plastic rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-1.5">
              <h2
                id="filter-controls-heading"
                className="text-xl font-bold tracking-tight text-[#F2E4EE]"
              >
                Общий фильтр всего сайта
              </h2>
              <p className="text-xs leading-relaxed text-[#A58CA8]">
                Ползунки меняют плёночное зерно и розовое свечение сразу на всех 4 вкладках.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <OpticalButton
                variant={theme === 'dark' ? 'primary' : 'default'}
                active={theme === 'dark'}
                onClick={() => onThemeChange('dark')}
                className="rounded-full px-4 py-2 text-xs font-semibold"
              >
                <Moon className="h-3.5 w-3.5 text-[#E86BA8]" />
                <span>Тёмная #120E1A</span>
              </OpticalButton>

              <OpticalButton
                variant={theme === 'light' ? 'primary' : 'default'}
                active={theme === 'light'}
                onClick={() => onThemeChange('light')}
                className="rounded-full px-4 py-2 text-xs font-semibold"
              >
                <Sun className="h-3.5 w-3.5 text-[#E86BA8]" />
                <span>Светлая #ECE3E6</span>
              </OpticalButton>
            </div>
          </div>

          {/* 2 Live Sliders */}
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Slider 1: 35mm Grain */}
            <div className="rounded-2xl bg-[#120E1A]/75 p-5">
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <div>
                  <label
                    htmlFor="global-grain-slider"
                    className="text-sm font-semibold text-[#F2E4EE]"
                  >
                    Зернистость 35-мм
                  </label>
                  <p className="text-xs text-[#A58CA8]">
                    {theme === 'dark'
                      ? 'Режим screen с тёплой розовой фактурой (старт 11%)'
                      : 'Тёмно-сливовый шум #2E1E3A в режиме multiply (~0.08)'}
                  </p>
                </div>
                <span className="text-xl font-bold tabular-nums text-[#E86BA8]">
                  {grainPercent}%
                </span>
              </div>
              <input
                id="global-grain-slider"
                type="range"
                min={0}
                max={25}
                step={1}
                value={grainPercent}
                onChange={(e) => onGrainPercentChange(Number(e.target.value))}
                className="twinpy-slider w-full"
                style={{
                  background: `linear-gradient(to right, #E86BA8 0%, #E86BA8 ${
                    (grainPercent / 25) * 100
                  }%, #281E38 ${(grainPercent / 25) * 100}%, #281E38 100%)`,
                }}
              />
            </div>

            {/* Slider 2: Pink Glow */}
            <div className="rounded-2xl bg-[#120E1A]/75 p-5">
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <div>
                  <label
                    htmlFor="global-halo-slider"
                    className="text-sm font-semibold text-[#F2E4EE]"
                  >
                    Розовое свечение
                  </label>
                  <p className="text-xs text-[#A58CA8]">
                    Широкий фоновый ореол и гало вокруг #E86BA8
                  </p>
                </div>
                <span className="text-xl font-bold tabular-nums text-[#E86BA8]">
                  {haloPercent}%
                </span>
              </div>
              <input
                id="global-halo-slider"
                type="range"
                min={0}
                max={100}
                step={1}
                value={haloPercent}
                onChange={(e) => onHaloPercentChange(Number(e.target.value))}
                className="twinpy-slider w-full"
                style={{
                  background: `linear-gradient(to right, #E86BA8 0%, #E86BA8 ${haloPercent}%, #281E38 ${haloPercent}%, #281E38 100%)`,
                }}
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#A58CA8] tabular-nums">
              Ориентир: зернистость 11% · свечение 55%
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <OpticalButton
                onClick={onResetAtmosphere}
                className="rounded-full px-4 py-2 text-xs font-semibold"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#E86BA8]" />
                <span>Сбросить</span>
              </OpticalButton>
              <OpticalButton
                variant="primary"
                onClick={handleCopyFilterCss}
                className="rounded-full px-4 py-2 text-xs font-semibold"
              >
                {isPresetCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#E86BA8]" />
                    <span>Скопировано</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#E86BA8]" />
                    <span>Копировать CSS</span>
                  </>
                )}
              </OpticalButton>
            </div>
          </div>
        </div>
      </section>

      {/* Brand & Final SVG Logo Fitting Showcase */}
      <BrandLogoShowcase
        theme={theme}
        onThemeChange={onThemeChange}
        haloPercent={haloPercent}
        copiedToken={copiedToken}
        onCopySvg={onCopyValue}
      />

      {/* Clickable Palette Swatches */}
      <section aria-labelledby="palette-grid-heading" className="space-y-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="palette-grid-heading"
            className="text-2xl font-bold tracking-tight"
            style={{ color: 'var(--text-on-canvas)' }}
          >
            Палитра темы ({theme === 'dark' ? 'Тёмная' : 'Светлая'})
          </h2>
          <p className="text-xs" style={{ color: 'var(--text-muted-on-canvas)' }}>
            Нажмите на любой цвет, чтобы скопировать HEX или CSS-значение
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {swatches.map((swatch) => {
            const isCopied = copiedToken === swatch.id;
            return (
              <button
                key={swatch.id}
                type="button"
                onClick={() => onCopyValue(swatch.id, swatch.copyValue)}
                className="twinpy-matte-plastic group flex flex-col justify-between rounded-[28px] p-5 text-left hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
                style={{
                  boxShadow: isCopied
                    ? 'inset 0 0 0 1.5px #E86BA8, 0 20px 44px rgba(8, 5, 14, 0.5), 0 0 28px rgba(232, 107, 168, 0.35)'
                    : undefined,
                }}
              >
                <div className="mb-4 w-full">
                  {swatch.previewType === 'solid' && (
                    <div
                      className="h-14 w-full rounded-2xl transition-transform duration-200 group-hover:scale-[1.01]"
                      style={{
                        backgroundColor: swatch.value,
                        boxShadow: 'inset 0 0 0 1px rgba(242, 228, 238, 0.14)',
                      }}
                    />
                  )}
                  {swatch.previewType === 'border' && (
                    <div
                      className="flex h-14 w-full items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: '#120E1A',
                        boxShadow: `inset 0 0 0 1.5px ${swatch.value}`,
                      }}
                    >
                      <span className="text-xs text-[#A58CA8]">тонкая кромка</span>
                    </div>
                  )}
                  {swatch.previewType === 'glow' && (
                    <div
                      className="flex h-14 w-full items-center justify-center rounded-2xl bg-[#120E1A]"
                      style={{ boxShadow: swatch.value }}
                    >
                      <span
                        className="h-3 w-24 rounded-full bg-[#E86BA8]"
                        style={{ boxShadow: swatch.value }}
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#F2E4EE]">
                      {swatch.nameRu}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 text-xs"
                      style={{ color: isCopied ? '#E86BA8' : '#A58CA8' }}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Готово</span>
                        </>
                      ) : (
                        <Copy className="h-3.5 w-3.5 opacity-70 transition-opacity group-hover:opacity-100" />
                      )}
                    </span>
                  </div>

                  <p className="min-h-[2.3rem] text-xs leading-relaxed text-[#A58CA8]">
                    {swatch.roleRu}
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <code className="text-[11px] text-[#A58CA8]">{swatch.token}</code>
                    <code className="max-w-[58%] truncate text-xs font-bold tabular-nums text-[#E86BA8]">
                      {swatch.value}
                    </code>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Unified Jura Typography Specimen */}
      <section aria-labelledby="jura-specimen-heading">
        <div className="twinpy-matte-plastic rounded-[28px] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-7">
              <span className="text-xs font-semibold tracking-wider text-[#E86BA8]">
                Единый шрифт · Jura 400 / 500 / 600 / 700
              </span>
              <h2
                id="jura-specimen-heading"
                className="text-2xl font-bold tracking-tight text-[#F2E4EE] sm:text-3xl"
              >
                Бегущий по лезвию 2049 · Blade Runner 2049
              </h2>
              <p className="max-w-[62ch] text-[15.5px] leading-[1.7] tracking-[0.01em] text-[#F2E4EE]/92">
                Медленная, дышащая туманом поэма о памяти и тишине. Единое начертание Jura связывает заголовки, числовые оценки и живые рецензии в цельный кинематографичный голос.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              {[
                { w: '400', label: 'Regular · рецензия' },
                { w: '500', label: 'Medium · метаданные' },
                { w: '600', label: 'SemiBold · кнопки' },
                { w: '700', label: 'Bold · заголовки' },
              ].map((item) => (
                <div key={item.w} className="rounded-2xl bg-[#120E1A]/80 p-4">
                  <div
                    className="text-2xl tabular-nums text-[#E86BA8]"
                    style={{ fontWeight: Number(item.w) }}
                  >
                    4.78
                  </div>
                  <div
                    className="mt-1 text-xs text-[#F2E4EE]"
                    style={{ fontWeight: Number(item.w) }}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
