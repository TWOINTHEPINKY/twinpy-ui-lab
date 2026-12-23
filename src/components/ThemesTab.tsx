import { useState } from 'react';
import { Check, Copy, Moon, RotateCcw, Sun } from 'lucide-react';
import { getThemeSwatches, type ThemeMode } from '../data/sandboxData';
import {
  IconEject,
  IconFf,
  IconPlay,
  IconRec,
  IconRew,
  LensButton,
  LensSegmentedControl,
  type SegmentedOption,
} from './OpticalControls';

type VhsDeckAction = 'play' | 'rec' | 'rew' | 'ff' | 'eject';
type CatalogKind = 'all' | 'movies' | 'series';

const CATALOG_OPTIONS: SegmentedOption<CatalogKind>[] = [
  { id: 'all', label: 'Все' },
  { id: 'movies', label: 'Фильмы' },
  { id: 'series', label: 'Сериалы' },
];

interface ThemesTabProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
  grainPercent: number;
  onGrainPercentChange: (next: number) => void;
  vhsFilmPercent: number;
  onVhsFilmPercentChange: (next: number) => void;
  haloPercent: number;
  onHaloPercentChange: (next: number) => void;
  onResetAtmosphere: () => void;
  copiedToken: string | null;
  onCopyValue: (tokenId: string, value: string) => void;
}

export function ThemesTab({
  theme,
  onThemeChange,
  grainPercent,
  onGrainPercentChange,
  vhsFilmPercent,
  onVhsFilmPercentChange,
  haloPercent,
  onHaloPercentChange,
  onResetAtmosphere,
  copiedToken,
  onCopyValue,
}: ThemesTabProps) {
  const swatches = getThemeSwatches(theme, haloPercent);
  const isPresetCopied = copiedToken === 'atmosphere-css';

  const [deckState, setDeckState] = useState<VhsDeckAction>('play');
  const [catalogKind, setCatalogKind] = useState<CatalogKind>('all');

  const deckReadout: Record<VhsDeckAction, string> = {
    play: 'PLAY ▷ · ВОСПРОИЗВЕДЕНИЕ',
    rec: 'REC ● · ЗАПИСЬ В ДНЕВНИК',
    rew: 'REW ⏪ · ПЕРЕМОТКА НАЗАД',
    ff: 'FF ⏩ · ПЕРЕМОТКА ВПЕРЁД',
    eject: 'EJECT ⏏ · ИЗВЛЕЧЕНИЕ КАССЕТЫ',
  };

  const handleCopyAllCss = () => {
    const glowAlpha = ((haloPercent / 100) * 0.36667).toFixed(2);
    const cssText = `:root { --bg-main: #ECE3E6; --text-on-light: #261A30; --bg-surface: #1C1528; --text-primary: #F2E4EE; --text-muted: #A58CA8; --accent: #E86BA8; --glow: 0 0 24px rgba(232, 107, 168, ${glowAlpha}); --grain: ${grainPercent}%; --vhs-strips: ${vhsFilmPercent}%; } .dark { --bg-main: #120E1A; }`;
    onCopyValue('atmosphere-css', cssText);
  };

  return (
    <div
      className="relative z-10 mx-auto max-w-[1200px] space-y-12 px-4 py-8 sm:px-6 sm:py-12 antialiased"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {/* Header */}
      <section className="max-w-3xl space-y-2.5">
        <p
          className="text-xs font-semibold tracking-[0.14em]"
          style={{ color: 'var(--text-muted-on-canvas)' }}
        >
          tWinpy · Темы, атмосфера и оптика UI
        </p>
        <h1
          className="text-3xl font-bold tracking-tight sm:text-5xl"
          style={{ color: 'var(--text-on-canvas)', textWrap: 'balance' }}
        >
          Темы, зерно, палитра и кнопки
        </h1>
        <p
          className="text-sm leading-relaxed sm:text-base"
          style={{ color: 'var(--text-muted-on-canvas)' }}
        >
          Настрой единую атмосферу всех экранов, сравни Тёмную и Велюровую темы, скопируй токены и протестируй оптические контролы с VHS-символикой.
        </p>
      </section>

      {/* 1. Real-Time Atmosphere Sliders */}
      <section aria-labelledby="live-atmosphere-heading">
        <div className="twinpy-matte-plastic rounded-[28px] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="space-y-1">
              <h2
                id="live-atmosphere-heading"
                className="text-xl font-bold tracking-tight text-[#F2E4EE]"
              >
                Живой контроллер атмосферы
              </h2>
              <p className="text-xs leading-relaxed text-[#A58CA8]">
                Ползунки сразу меняют фон на всех 5 вкладках без CSS-фильтров на body.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <LensButton
                variant={theme === 'dark' ? 'primary' : 'default'}
                active={theme === 'dark'}
                onClick={() => onThemeChange('dark')}
                className="rounded-full px-4 py-2 text-xs font-semibold"
              >
                <Moon className="h-3.5 w-3.5 text-[#E86BA8]" />
                <span>Тёмная #120E1A</span>
              </LensButton>

              <LensButton
                variant={theme === 'light' ? 'primary' : 'default'}
                active={theme === 'light'}
                onClick={() => onThemeChange('light')}
                className="rounded-full px-4 py-2 text-xs font-semibold"
              >
                <Sun className="h-3.5 w-3.5 text-[#E86BA8]" />
                <span>Велюр #ECE3E6</span>
              </LensButton>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* Slider 1: 35mm Grain */}
            <div className="rounded-2xl bg-[#120E1A]/75 p-5">
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <div>
                  <label htmlFor="atm-grain-slider" className="text-sm font-semibold text-[#F2E4EE]">
                    35-мм зерно
                  </label>
                  <p className="text-xs text-[#A58CA8]">
                    {theme === 'dark' ? 'Режим screen' : 'Тёмно-сливовый multiply'}
                  </p>
                </div>
                <span className="text-xl font-bold tabular-nums text-[#E86BA8]">
                  {grainPercent}%
                </span>
              </div>
              <input
                id="atm-grain-slider"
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

            {/* Slider 2: VHS Film Strips */}
            <div className="rounded-2xl bg-[#120E1A]/75 p-5">
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <div>
                  <label htmlFor="atm-vhs-slider" className="text-sm font-semibold text-[#F2E4EE]">
                    VHS-ленты на фоне
                  </label>
                  <p className="text-xs text-[#A58CA8]">Перфорация и вспышки кадров</p>
                </div>
                <span className="text-xl font-bold tabular-nums text-[#E86BA8]">
                  {vhsFilmPercent}%
                </span>
              </div>
              <input
                id="atm-vhs-slider"
                type="range"
                min={0}
                max={100}
                step={1}
                value={vhsFilmPercent}
                onChange={(e) => onVhsFilmPercentChange(Number(e.target.value))}
                className="twinpy-slider w-full"
                style={{
                  background: `linear-gradient(to right, #E86BA8 0%, #E86BA8 ${vhsFilmPercent}%, #281E38 ${vhsFilmPercent}%, #281E38 100%)`,
                }}
              />
            </div>

            {/* Slider 3: Pink Glow */}
            <div className="rounded-2xl bg-[#120E1A]/75 p-5">
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <div>
                  <label htmlFor="atm-halo-slider" className="text-sm font-semibold text-[#F2E4EE]">
                    Розовое свечение
                  </label>
                  <p className="text-xs text-[#A58CA8]">Ореол и глубина #E86BA8</p>
                </div>
                <span className="text-xl font-bold tabular-nums text-[#E86BA8]">
                  {haloPercent}%
                </span>
              </div>
              <input
                id="atm-halo-slider"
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
              База: зерно 11% · VHS-ленты 65% · свечение 60%
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <LensButton
                onClick={onResetAtmosphere}
                className="rounded-full px-4 py-2 text-xs font-semibold"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#E86BA8]" />
                <span>Сбросить</span>
              </LensButton>
              <LensButton
                variant="primary"
                onClick={handleCopyAllCss}
                className="rounded-full px-4 py-2 text-xs font-semibold"
              >
                {isPresetCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#E86BA8]" />
                    <span>CSS скопирован</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#E86BA8]" />
                    <span>Копировать CSS-переменные</span>
                  </>
                )}
              </LensButton>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LensButton, LensSegmentedControl & Classical VHS Icons Showcase */}
      <section aria-labelledby="lens-showcase-heading" className="twinpy-matte-plastic rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-1.5">
            <h2 id="lens-showcase-heading" className="text-xl font-bold text-[#F2E4EE]">
              Витрина оптики: LensButton, LensSegmentedControl и VHS-иконки
            </h2>
            <p className="text-xs text-[#A58CA8]">
              Стеклянно-оптические кнопки без плоских рамок с бликом за курсором и упругой iOS-пружиной
            </p>
          </div>

          <LensSegmentedControl
            options={CATALOG_OPTIONS}
            value={catalogKind}
            onChange={setCatalogKind}
            layoutId="themes-optics-catalog-seg"
            ariaLabel="Фильтр типа каталога"
          />
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3.5">
          <LensButton
            variant="primary"
            active={deckState === 'play'}
            onClick={() => setDeckState('play')}
            className="rounded-full px-5 py-3 text-xs font-semibold tracking-[0.06em]"
          >
            <span className="text-[#E86BA8]">
              <IconPlay />
            </span>
            <span>PLAY ▷</span>
          </LensButton>

          <LensButton
            active={deckState === 'rec'}
            onClick={() => setDeckState('rec')}
            className="rounded-full px-5 py-3 text-xs font-semibold tracking-[0.06em]"
          >
            <span className="text-[#E86BA8]">
              <IconRec />
            </span>
            <span>REC ●</span>
          </LensButton>

          <LensButton
            active={deckState === 'rew'}
            onClick={() => setDeckState('rew')}
            className="rounded-full px-4 py-3 text-xs font-semibold tracking-[0.06em]"
          >
            <IconRew />
            <span>REW</span>
          </LensButton>

          <LensButton
            active={deckState === 'ff'}
            onClick={() => setDeckState('ff')}
            className="rounded-full px-4 py-3 text-xs font-semibold tracking-[0.06em]"
          >
            <span>FF</span>
            <IconFf />
          </LensButton>

          <LensButton
            active={deckState === 'eject'}
            onClick={() => setDeckState('eject')}
            className="rounded-full px-5 py-3 text-xs font-semibold tracking-[0.06em]"
          >
            <IconEject />
            <span>EJECT</span>
          </LensButton>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#120E1A]/80 px-4 py-3 text-xs">
          <span className="text-[#A58CA8]">
            Фильтр:{' '}
            <strong className="text-[#F2E4EE]">
              {CATALOG_OPTIONS.find((o) => o.id === catalogKind)?.label}
            </strong>
          </span>
          <span className="font-bold tracking-wider text-[#E86BA8]">
            {deckReadout[deckState]}
          </span>
        </div>
      </section>

      {/* 3. Theme Contrast Comparison: Dark vs Velour Light */}
      <section aria-labelledby="contrast-compare-heading" className="space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="contrast-compare-heading"
            className="text-2xl font-bold tracking-tight"
            style={{ color: 'var(--text-on-canvas)' }}
          >
            Сравнение контраста: Тёмная vs Велюровая светлая
          </h2>
          <p className="text-xs" style={{ color: 'var(--text-muted-on-canvas)' }}>
            Карточки всегда держат матовый пластик #1C1528 в обеих темах
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Dark Mode Stage Sample */}
          <div
            className="rounded-[28px] p-6 sm:p-7"
            style={{
              backgroundColor: '#120E1A',
              boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.08), 0 18px 42px rgba(8, 5, 14, 0.35)',
            }}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider text-[#E86BA8]">
                ТЁМНАЯ · #120E1A
              </span>
              <span className="text-xs text-[#A58CA8]">#F2E4EE на холсте</span>
            </div>
            <p className="mb-5 text-sm leading-relaxed text-[#F2E4EE]">
              Сливовый полумрак ночного кинотеатра: текст на фоне читается мягко, а матовые блоки выделяются верхним световым краем.
            </p>
            <div className="twinpy-matte-plastic rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#F2E4EE]">Поверхность #1C1528</span>
                <span className="text-sm font-bold tabular-nums text-[#E86BA8]">4.85</span>
              </div>
              <p className="mt-1.5 text-xs text-[#A58CA8]">
                Никаких плоских серых рамок — только объём, тень и розовый ореол.
              </p>
            </div>
          </div>

          {/* Velour Light Mode Stage Sample */}
          <div
            className="rounded-[28px] p-6 sm:p-7"
            style={{
              background: 'linear-gradient(148deg, #F3ECEE 0%, #ECE3E6 52%, #E3D7DF 100%)',
              boxShadow:
                'inset 0 1px 0 rgba(255, 255, 255, 0.7), 0 18px 42px rgba(38, 26, 48, 0.16)',
            }}
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider text-[#261A30]">
                ВЕЛЮРОВАЯ · #ECE3E6
              </span>
              <span className="text-xs font-semibold text-[#644F72]">#261A30 на велюре</span>
            </div>
            <p className="mb-5 text-sm leading-relaxed text-[#261A30]">
              Тёплый бежево-фиолетовый велюр с кремовым градиентом: заголовочный текст тёмно-сливовый, а карточки сохраняют глубину #1C1528.
            </p>
            <div className="twinpy-matte-plastic rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#F2E4EE]">Поверхность #1C1528</span>
                <span className="text-sm font-bold tabular-nums text-[#E86BA8]">4.85</span>
              </div>
              <p className="mt-1.5 text-xs text-[#A58CA8]">
                Единый тёмный контейнер подчёркивает неон #E86BA8 и на светлом фоне.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Token Palette Grid */}
      <section aria-labelledby="palette-grid-heading" className="space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="palette-grid-heading"
            className="text-2xl font-bold tracking-tight"
            style={{ color: 'var(--text-on-canvas)' }}
          >
            Живая палитра ({theme === 'dark' ? 'Тёмная' : 'Велюр'})
          </h2>
          <p className="text-xs" style={{ color: 'var(--text-muted-on-canvas)' }}>
            Нажмите на любой токен, чтобы скопировать значение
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
                      className="flex h-14 w-full items-center justify-center rounded-2xl bg-[#120E1A]"
                      style={{
                        boxShadow: `inset 0 1px 0 ${swatch.value}, 0 8px 18px rgba(0, 0, 0, 0.35)`,
                      }}
                    >
                      <span className="text-xs text-[#A58CA8]">световой край</span>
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
    </div>
  );
}
