import { useId, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Compass,
  Copy,
  Flame,
  Moon,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import type { ThemeMode } from '../data/sandboxData';
import { OpticalButton } from './OpticalControls';
import {
  getMercuryMonogramSvgMarkup,
  MercuryInteractiveWordmark,
  MercuryRenderImage,
} from './LiquidMercuryLogo';

// Preserved Variant C ("Плотный силуэт — Ультра-читаемость") for comparison
const LEFT_PINKY_C =
  'M 9 15 C 12 28, 15 41, 18.5 47.5 C 20.5 51, 23.2 50.8, 25.2 46.5 C 28 39.5, 30.2 29, 32.5 23.2 C 34.6 18.2, 40.2 18.8, 40.8 24.4 C 41.1 26.8, 40.4 28.8, 39.6 29.8';
const RIGHT_PINKY_C =
  'M 55 15 C 52 28, 49 41, 45.5 47.5 C 43.5 51, 40.8 50.8, 38.8 46.5 C 36 39.5, 33.8 29, 31.5 23.2 C 29.4 18.2, 23.8 18.8, 23.2 24.4 C 22.9 26.8, 23.6 28.8, 24.4 29.8';
const CROSS_GAP_C =
  'M 29.5 31.5 C 30.8 27.6, 31.7 25.0, 32.5 23.2 C 33.4 21.0, 35.0 19.6, 36.8 19.5';

function getVariantCSvgMarkup(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <defs>
    <mask id="twinpy-right-solid-c">
      <rect width="64" height="64" fill="white" />
      <path d="${CROSS_GAP_C}" stroke="black" stroke-width="11" stroke-linecap="butt" stroke-linejoin="round" />
    </mask>
  </defs>
  <path d="${RIGHT_PINKY_C}" stroke="#E86BA8" stroke-width="7.4" stroke-linecap="round" stroke-linejoin="round" mask="url(#twinpy-right-solid-c)" />
  <path d="${LEFT_PINKY_C}" stroke="#E86BA8" stroke-width="7.4" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;
}

function VariantCSolidSvg({ className = 'h-7 w-7' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const maskId = `variant-c-mask-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={`overflow-visible ${className}`}
      style={{ filter: 'drop-shadow(0 0 8px rgba(232, 107, 168, 0.48))' }}
      aria-hidden="true"
    >
      <defs>
        <mask id={maskId}>
          <rect width="64" height="64" fill="white" />
          <path
            d={CROSS_GAP_C}
            stroke="black"
            strokeWidth="11"
            strokeLinecap="butt"
            strokeLinejoin="round"
          />
        </mask>
      </defs>
      <path
        d={RIGHT_PINKY_C}
        stroke="#E86BA8"
        strokeWidth="7.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        mask={`url(#${maskId})`}
      />
      <path
        d={LEFT_PINKY_C}
        stroke="#E86BA8"
        strokeWidth="7.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface BrandLogoShowcaseProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
  haloPercent: number;
  copiedToken: string | null;
  onCopySvg: (tokenId: string, svgCode: string) => void;
}

export function BrandLogoShowcase({
  theme,
  onThemeChange,
  haloPercent,
  copiedToken,
  onCopySvg,
}: BrandLogoShowcaseProps) {
  const [headerNav, setHeaderNav] = useState<'tops' | 'home'>('home');
  const [authActive, setAuthActive] = useState(false);

  const haloRatio = haloPercent / 100;
  const isCleanCopied = copiedToken === 'svg-mercury-clean';
  const isDropsCopied = copiedToken === 'svg-mercury-droplets';
  const isArchiveCCopied = copiedToken === 'svg-archive-c';

  return (
    <section aria-labelledby="brand-svg-logo-heading" className="space-y-8">
      {/* Section Header + Theme Switcher */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-1.5">
          <span
            className="text-xs font-semibold tracking-[0.12em]"
            style={{ color: 'var(--accent)' }}
          >
            Финальный стиль · розово-серебряная жидкая ртуть
          </span>
          <h2
            id="brand-svg-logo-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text-on-canvas)' }}
          >
            Бренд и логотип tWinpy
          </h2>
          <p
            className="text-xs leading-relaxed sm:text-sm"
            style={{ color: 'var(--text-muted-on-canvas)' }}
          >
            Симметричная шапка-примерка с крупным центральным логотипом, чистый ртутный знак без точек для сайта и вкладок, а также версия с двумя каплями для App Icon и Telegram.
          </p>
        </div>

        {/* Synchronized Dark / Light Velour Switcher */}
        <div
          className="twinpy-lens-group twinpy-lens-group-on-canvas shrink-0 self-start lg:self-auto"
          role="group"
          aria-label="Переключить тему для примерки логотипа"
        >
          <button
            type="button"
            onClick={() => onThemeChange('dark')}
            aria-pressed={theme === 'dark'}
            className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
            style={{ color: theme === 'dark' ? '#F2E4EE' : '#A58CA8' }}
          >
            {theme === 'dark' && (
              <motion.span
                layoutId="logo-showcase-theme-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                className="twinpy-lens-indicator absolute inset-0 -z-10"
              />
            )}
            <Moon className="h-3.5 w-3.5 text-[#E86BA8]" />
            <span>Тёмная #120E1A</span>
          </button>
          <button
            type="button"
            onClick={() => onThemeChange('light')}
            aria-pressed={theme === 'light'}
            className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
            style={{ color: theme === 'light' ? '#F2E4EE' : '#A58CA8' }}
          >
            {theme === 'light' && (
              <motion.span
                layoutId="logo-showcase-theme-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                className="twinpy-lens-indicator absolute inset-0 -z-10"
              />
            )}
            <Sun className="h-3.5 w-3.5 text-[#E86BA8]" />
            <span>Светлый велюр #ECE3E6</span>
          </button>
        </div>
      </div>

      {/* ==================== 1. ОФИЦИАЛЬНАЯ ВЕРСИЯ ДЛЯ САЙТА (БЕЗ ТОЧЕК) ==================== */}
      <article className="twinpy-matte-plastic space-y-6 rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#120E1A]/85 px-3 py-1 text-[11px] font-bold text-[#E86BA8]">
                1. Официальная версия для сайта
              </span>
              <span className="text-xs font-medium text-[#A58CA8]">
                Чистый ртутный рендер БЕЗ точек
              </span>
            </div>
            <h3 className="pt-1 text-xl font-bold text-[#F2E4EE]">
              Симметричная шапка с крупным центральным логотипом
            </h3>
            <p className="text-xs leading-relaxed text-[#A58CA8]">
              Наведите курсор на центральный хитбокс <code className="text-[#F2E4EE]">w-[220px]</code> — слитные ртутные буквы «t» и «inpy» плавно стянутся в центр, проявляя чистую монограмму.
            </p>
          </div>

          <OpticalButton
            variant="primary"
            active={isCleanCopied}
            onClick={() =>
              onCopySvg('svg-mercury-clean', getMercuryMonogramSvgMarkup(false))
            }
            className="shrink-0 rounded-full px-5 py-3 text-xs font-semibold"
          >
            {isCleanCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#E86BA8]" />
                <span>Чистый SVG скопирован</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#E86BA8]" />
                <span>Скопировать чистый SVG-код</span>
              </>
            )}
          </OpticalButton>
        </div>

        {/* Live 3-Column Symmetric Site Header Preview (grid-cols-[1fr_auto_1fr]) */}
        {/* Note: Header bar preserves dark matte surface #1C1528 across themes while framing adapts to #120E1A / #ECE3E6 */}
        <div
          className="rounded-[24px] p-3.5 transition-colors duration-300 sm:p-5"
          style={{
            backgroundColor: theme === 'dark' ? '#120E1A' : '#ECE3E6',
            backgroundImage:
              theme === 'light'
                ? 'linear-gradient(148deg, #F3ECEE 0%, #ECE3E6 52%, #E3D7DF 100%)'
                : undefined,
            boxShadow:
              theme === 'light'
                ? 'inset 0 0 0 1px rgba(28, 21, 40, 0.08)'
                : 'inset 0 1px 0 rgba(242, 228, 238, 0.06)',
          }}
        >
          <div
            className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 rounded-[22px] px-3 py-2.5 backdrop-blur-xl sm:gap-4 sm:px-5"
            style={{
              backgroundColor: 'rgba(28, 21, 40, 0.92)',
              boxShadow: `inset 0 1px 0 rgba(242, 228, 238, 0.1), 0 14px 36px rgba(8, 5, 14, 0.42), 0 0 28px rgba(232, 107, 168, ${(
                0.22 * haloRatio
              ).toFixed(2)})`,
            }}
          >
            {/* Left Column: ONLY «Топы» and «Главная» (no search button) */}
            <div className="flex items-center justify-start gap-2">
              <OpticalButton
                active={headerNav === 'tops'}
                onClick={() => setHeaderNav('tops')}
                aria-label="Топы"
                className="h-10 w-10 rounded-full p-0 text-xs font-semibold md:h-auto md:w-auto md:px-4 md:py-2.5"
              >
                <Flame className="h-4 w-4 text-[#E86BA8]" />
                <span className="hidden md:inline">Топы</span>
              </OpticalButton>

              <OpticalButton
                active={headerNav === 'home'}
                onClick={() => setHeaderNav('home')}
                aria-label="Главная"
                className="h-10 w-10 rounded-full p-0 text-xs font-semibold md:h-auto md:w-auto md:px-4 md:py-2.5"
              >
                <Compass className="h-4 w-4 text-[#E86BA8]" />
                <span className="hidden md:inline">Главная</span>
              </OpticalButton>
            </div>

            {/* Center Column: Large Liquid Pink-Silver Mercury Logo (stationary w-[220px] h-[56px], zero clipping) */}
            <div className="flex items-center justify-center">
              <MercuryInteractiveWordmark
                size="hero"
                theme={theme}
                haloRatio={haloRatio}
                ariaLabel="Примерка центрального логотипа tWinpy в шапке"
              />
            </div>

            {/* Right Column: ONLY Theme Switcher + «Войти» */}
            <div className="flex items-center justify-end gap-2">
              <OpticalButton
                onClick={() => onThemeChange(theme === 'dark' ? 'light' : 'dark')}
                aria-label={
                  theme === 'dark'
                    ? 'Переключить на светлый велюр'
                    : 'Переключить на тёмную тему'
                }
                className="h-10 w-10 rounded-full p-0 text-xs font-semibold lg:h-auto lg:w-auto lg:px-3.5 lg:py-2.5"
              >
                {theme === 'dark' ? (
                  <Moon className="h-4 w-4 text-[#E86BA8]" />
                ) : (
                  <Sun className="h-4 w-4 text-[#E86BA8]" />
                )}
                <span className="hidden lg:inline">
                  {theme === 'dark' ? 'Тёмная' : 'Велюр'}
                </span>
              </OpticalButton>

              <OpticalButton
                variant="primary"
                active={authActive}
                onClick={() => setAuthActive((prev) => !prev)}
                aria-label="Войти"
                className="h-10 w-10 rounded-full p-0 text-xs font-semibold md:h-auto md:w-auto md:px-4 md:py-2.5"
              >
                <User className="h-4 w-4 text-[#E86BA8]" />
                <span className="hidden md:inline">
                  {authActive ? 'Максим' : 'Войти'}
                </span>
              </OpticalButton>
            </div>
          </div>
        </div>

        {/* Browser Tab Mockups (16x16 Favicon using Clean Mercury Render on Dark & Light Velour) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Dark Browser Tab */}
          <div
            className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-all"
            style={{
              backgroundColor: '#120E1A',
              boxShadow:
                theme === 'dark'
                  ? 'inset 0 0 0 1px rgba(232, 107, 168, 0.36)'
                  : 'inset 0 0 0 1px rgba(242, 228, 238, 0.08)',
            }}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <MercuryRenderImage
                variant="clean"
                className="h-4 w-4 shrink-0 rounded-[4px]"
                imgClassName="scale-[1.45]"
                screenBlend
                radialMask
                alt="Фавиконка tWinpy 16×16 на тёмной вкладке"
              />
              <span className="truncate text-xs font-medium text-[#F2E4EE]">
                tWinpy — genuine and dear
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="text-[10px] text-[#A58CA8]">16×16 · тёмная вкладка</span>
              <X className="h-3.5 w-3.5 text-[#A58CA8]/70" />
            </div>
          </div>

          {/* Light Velour Browser Tab */}
          <div
            className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3 transition-all"
            style={{
              background:
                'linear-gradient(148deg, #F3ECEE 0%, #ECE3E6 52%, #E3D7DF 100%)',
              boxShadow:
                theme === 'light'
                  ? 'inset 0 0 0 1.5px rgba(232, 107, 168, 0.58)'
                  : 'inset 0 0 0 1px rgba(28, 21, 40, 0.12)',
            }}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              {/* Crisp 16x16 dark-plum micro-tile so liquid mercury stays unmistakable on light velour tab */}
              <div
                className="flex h-4 w-4 shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-[#120E1A]"
                style={{
                  boxShadow: '0 1px 3px rgba(28, 21, 40, 0.28)',
                }}
              >
                <MercuryRenderImage
                  variant="clean"
                  className="h-4 w-4"
                  imgClassName="scale-[1.42]"
                  screenBlend
                  radialMask={false}
                  alt="Фавиконка tWinpy 16×16 на светлой вкладке"
                />
              </div>
              <span className="truncate text-xs font-semibold text-[#1C1528]">
                tWinpy — genuine and dear
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="text-[10px] text-[#5F4A68]">16×16 · светлый велюр</span>
              <X className="h-3.5 w-3.5 text-[#5F4A68]/70" />
            </div>
          </div>
        </div>
      </article>

      {/* ==================== 2. ВЕРСИЯ ДЛЯ АВАТАРОК И APP ICON (С ДВУМЯ КАПЛЯМИ) ==================== */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <article className="twinpy-matte-plastic flex flex-col justify-between gap-6 rounded-[28px] p-6 sm:p-8 lg:col-span-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#120E1A]/85 px-3 py-1 text-[11px] font-bold text-[#E86BA8]">
                  2. Версия для аватарок и App Icon
                </span>
                <span className="text-xs font-medium text-[#A58CA8]">
                  Рендер с двумя ртутными каплями
                </span>
              </div>
              <h3 className="pt-1 text-xl font-bold text-[#F2E4EE]">
                Иконка 96×96 и круглая аватарка Telegram
              </h3>
              <p className="text-xs leading-relaxed text-[#A58CA8]">
                Две маленькие ртутные капли — над левой верхней дугой и у кончика нижнего завитка «y» — балансируют знак внутри квадратных и круглых контейнеров.
              </p>
            </div>

            <OpticalButton
              variant="primary"
              active={isDropsCopied}
              onClick={() =>
                onCopySvg('svg-mercury-droplets', getMercuryMonogramSvgMarkup(true))
              }
              className="shrink-0 rounded-full px-5 py-3 text-xs font-semibold"
            >
              {isDropsCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#E86BA8]" />
                  <span>SVG с каплями скопирован</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#E86BA8]" />
                  <span>Скопировать SVG с каплями</span>
                </>
              )}
            </OpticalButton>
          </div>

          {/* Two Carriers Side by Side using Attached Avatar Render */}
          <div
            className="grid grid-cols-1 gap-5 rounded-[24px] p-5 transition-colors duration-300 sm:grid-cols-2"
            style={{
              backgroundColor: theme === 'dark' ? '#120E1A' : '#ECE3E6',
              backgroundImage:
                theme === 'light'
                  ? 'linear-gradient(148deg, #F3ECEE 0%, #ECE3E6 52%, #E3D7DF 100%)'
                  : undefined,
              boxShadow:
                theme === 'light'
                  ? 'inset 0 0 0 1px rgba(28, 21, 40, 0.08)'
                  : 'inset 0 1px 0 rgba(242, 228, 238, 0.06)',
            }}
          >
            {/* Square App Icon 96x96px */}
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl py-4">
              <div
                className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-[22px] bg-[#120E1A]"
                style={{
                  boxShadow: `inset 0 1px 1.5px rgba(242, 228, 238, 0.16), 0 16px 32px rgba(8, 5, 14, 0.55), 0 0 28px rgba(232, 107, 168, ${(
                    0.34 * haloRatio
                  ).toFixed(2)})`,
                }}
              >
                <MercuryRenderImage
                  variant="avatar"
                  className="h-24 w-24"
                  imgClassName="scale-[1.28]"
                  screenBlend
                  radialMask={false}
                  alt="App Icon tWinpy 96×96 с двумя ртутными каплями"
                />
                <div
                  className="pointer-events-none absolute inset-0 rounded-[22px]"
                  style={{
                    boxShadow: `inset 0 0 22px rgba(232, 107, 168, ${(
                      0.26 * haloRatio
                    ).toFixed(2)})`,
                  }}
                  aria-hidden="true"
                />
              </div>
              <span
                className="text-xs font-semibold"
                style={{ color: theme === 'dark' ? '#A58CA8' : '#5F4A68' }}
              >
                App Icon · 96×96 px
              </span>
            </div>

            {/* Circular Telegram Avatar */}
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl py-4">
              <div
                className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-[#120E1A]"
                style={{
                  boxShadow: `inset 0 1px 1.5px rgba(242, 228, 238, 0.16), 0 16px 32px rgba(8, 5, 14, 0.55), 0 0 28px rgba(232, 107, 168, ${(
                    0.34 * haloRatio
                  ).toFixed(2)})`,
                }}
              >
                <MercuryRenderImage
                  variant="avatar"
                  className="h-24 w-24 rounded-full"
                  imgClassName="scale-[1.24]"
                  screenBlend
                  radialMask={false}
                  alt="Круглая аватарка Telegram tWinpy с двумя ртутными каплями"
                />
                <div
                  className="pointer-events-none absolute inset-0 rounded-full"
                  style={{
                    boxShadow: `inset 0 0 20px rgba(232, 107, 168, ${(
                      0.26 * haloRatio
                    ).toFixed(2)})`,
                  }}
                  aria-hidden="true"
                />
              </div>
              <span
                className="text-xs font-semibold"
                style={{ color: theme === 'dark' ? '#A58CA8' : '#5F4A68' }}
              >
                Круглая аватарка Telegram · #120E1A
              </span>
            </div>
          </div>
        </article>

        {/* Preserved Archive Comparison: Variant C ("Плотный силуэт") */}
        <article className="twinpy-matte-plastic flex flex-col justify-between gap-5 rounded-[28px] p-6 sm:p-7 lg:col-span-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#120E1A]/85 px-3 py-1 text-[11px] font-semibold text-[#A58CA8]">
                Архив для сравнения
              </span>
              <Sparkles className="h-3.5 w-3.5 text-[#E86BA8]" />
            </div>
            <h3 className="pt-1 text-lg font-bold text-[#F2E4EE]">
              Вариант C · Плотный силуэт W
            </h3>
            <p className="text-xs leading-relaxed text-[#A58CA8]">
              Сохранённый векторный силуэт сцепленных мизинцев с увеличенным запасом высоты.
            </p>
          </div>

          <div
            className="flex flex-col items-center justify-center gap-3 rounded-2xl py-6 transition-colors duration-300"
            style={{
              backgroundColor: theme === 'dark' ? '#120E1A' : '#ECE3E6',
              backgroundImage:
                theme === 'light'
                  ? 'linear-gradient(148deg, #F3ECEE 0%, #ECE3E6 52%, #E3D7DF 100%)'
                  : undefined,
              boxShadow:
                theme === 'light'
                  ? 'inset 0 0 0 1px rgba(28, 21, 40, 0.08)'
                  : 'inset 0 1px 0 rgba(242, 228, 238, 0.06)',
            }}
          >
            <div
              className="flex items-center justify-center gap-1 py-2 text-[28px] font-bold leading-none"
              style={{ color: theme === 'dark' ? '#F2E4EE' : '#1C1528' }}
            >
              <span>t</span>
              <VariantCSolidSvg className="h-8 w-8" />
              <span>inpy</span>
            </div>
            <span
              className="text-[11px]"
              style={{ color: theme === 'dark' ? '#A58CA8' : '#5F4A68' }}
            >
              Сравнение посадки с хвостом «y»
            </span>
          </div>

          <OpticalButton
            active={isArchiveCCopied}
            onClick={() => onCopySvg('svg-archive-c', getVariantCSvgMarkup())}
            className="w-full rounded-full px-4 py-2.5 text-xs font-semibold"
          >
            {isArchiveCCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#E86BA8]" />
                <span>Вариант C скопирован</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#E86BA8]" />
                <span>Скопировать SVG Варианта C</span>
              </>
            )}
          </OpticalButton>
        </article>
      </div>
    </section>
  );
}
