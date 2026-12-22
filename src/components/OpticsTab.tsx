import { useState } from 'react';
import { motion } from 'motion/react';
import { Bookmark, Check, Share2, SlidersHorizontal, Sparkles } from 'lucide-react';
import type { DemoLocale, ThemeMode } from '../data/sandboxData';
import {
  IconEject,
  IconFf,
  IconPause,
  IconPlay,
  IconRew,
  IconStop,
  OpticalButton,
} from './OpticalControls';

interface OpticsTabProps {
  theme: ThemeMode;
  demoLocale: DemoLocale;
  haloPercent: number;
  lensDepthPercent: number;
  onLensDepthPercentChange: (next: number) => void;
  onOpenCassetteTab: () => void;
}

type TransportState = 'play' | 'pause' | 'stop' | 'rew' | 'ff' | 'rec' | 'eject';
type CatalogFilter = 'all' | 'movies' | 'series';
type SortMode = 'vibe' | 'recent' | 'rating';

const CATALOG_FILTERS: { id: CatalogFilter; label: Record<DemoLocale, string> }[] = [
  { id: 'all', label: { ru: 'Все', en: 'All' } },
  { id: 'movies', label: { ru: 'Фильмы', en: 'Films' } },
  { id: 'series', label: { ru: 'Сериалы', en: 'Series' } },
];

const SORT_MODES: { id: SortMode; label: string }[] = [
  { id: 'vibe', label: 'По отклику' },
  { id: 'recent', label: 'Недавние' },
  { id: 'rating', label: 'Рейтинг' },
];

export function OpticsTab({
  theme,
  demoLocale,
  haloPercent,
  lensDepthPercent,
  onLensDepthPercentChange,
  onOpenCassetteTab,
}: OpticsTabProps) {
  const [transport, setTransport] = useState<TransportState>('play');
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('all');
  const [sortMode, setSortMode] = useState<SortMode>('vibe');
  const [savedRec, setSavedRec] = useState(false);
  const [menuAction, setMenuAction] = useState<string>('Нажмите любую строку меню');

  const haloRatio = haloPercent / 100;

  const transportLabels: Record<TransportState, string> = {
    play: 'PLAY · 00:42:18',
    pause: 'PAUSE · 00:42:18',
    stop: 'STOP · 00:00:00',
    rew: 'REW << 00:41:02',
    ff: 'FF >> 00:44:50',
    rec: 'REC ● Оценка сохранена',
    eject: 'EJECT · Кассета извлечена',
  };

  const handleSaveRec = () => {
    setTransport('rec');
    setSavedRec(true);
    window.setTimeout(() => setSavedRec(false), 2000);
  };

  return (
    <div
      className="relative z-10 mx-auto max-w-[1200px] space-y-12 px-4 py-10 sm:px-6 sm:py-14 antialiased"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {/* Tab Header: Short Title + 1-line Explanation */}
      <section className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-2.5">
          <p
            className="text-xs font-semibold tracking-[0.14em]"
            style={{ color: 'var(--text-muted-on-canvas)' }}
          >
            Кинообъектив × VHS · без тёмных рамок
          </p>
          <h1
            className="text-3xl font-bold tracking-tight sm:text-5xl"
            style={{ color: 'var(--text-on-canvas)', textWrap: 'balance' }}
          >
            2. Оптика и VHS
          </h1>
          <p
            className="text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-muted-on-canvas)' }}
          >
            Стеклянные кнопки-линзы с бликом за курсором, хроматической кромкой и упругой iPhone-физикой нажатия.
          </p>
        </div>

        {/* Lens Depth Quick Slider */}
        <div className="twinpy-matte-plastic w-full rounded-[28px] px-5 py-4 lg:w-[340px]">
          <div className="mb-2 flex items-baseline justify-between gap-2">
            <label htmlFor="optics-depth-slider" className="text-xs font-semibold text-[#F2E4EE]">
              Глубина преломления линзы
            </label>
            <span className="text-sm font-bold tabular-nums text-[#E86BA8]">
              {lensDepthPercent}%
            </span>
          </div>
          <input
            id="optics-depth-slider"
            type="range"
            min={0}
            max={100}
            step={1}
            value={lensDepthPercent}
            onChange={(e) => onLensDepthPercentChange(Number(e.target.value))}
            className="twinpy-slider w-full"
            style={{
              background: `linear-gradient(to right, #E86BA8 0%, #E86BA8 ${lensDepthPercent}%, #281E38 ${lensDepthPercent}%, #281E38 100%)`,
            }}
          />
        </div>
      </section>

      {/* Block 1: Главные действия (directly on canvas to show Light & Dark optical glass) */}
      <section aria-labelledby="main-actions-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="main-actions-heading"
            className="text-xl font-bold tracking-tight"
            style={{ color: 'var(--text-on-canvas)' }}
          >
            Главные действия
          </h2>
          <span className="text-xs" style={{ color: 'var(--text-muted-on-canvas)' }}>
            {theme === 'light'
              ? 'На велюровом фоне #ECE3E6 кнопки держат дымчатую основу rgba(28, 21, 40, 0.82)'
              : 'На тёмном фоне #120E1A объём строится только внутренним светом'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 py-2">
          <OpticalButton
            variant="primary"
            onCanvas
            active={transport === 'play'}
            onClick={() => setTransport('play')}
            className="rounded-full px-6 py-3.5 text-sm font-semibold tracking-[0.06em]"
          >
            <span className="text-[#E86BA8]">
              <IconPlay />
            </span>
            <span>Открыть кассету</span>
          </OpticalButton>

          <OpticalButton
            onCanvas
            active={transport === 'rec'}
            onClick={handleSaveRec}
            className="rounded-full px-5 py-3.5 text-sm font-semibold tracking-[0.06em]"
          >
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#E86BA8]"
              style={{
                boxShadow: `0 0 12px rgba(232, 107, 168, ${(0.45 + 0.45 * haloRatio).toFixed(2)})`,
              }}
              aria-hidden="true"
            />
            <span>{savedRec ? 'Оценка сохранена' : 'Сохранить оценку'}</span>
          </OpticalButton>

          <OpticalButton
            onCanvas
            active={transport === 'eject'}
            onClick={() => setTransport('eject')}
            className="rounded-full px-5 py-3.5 text-sm font-semibold tracking-[0.06em]"
          >
            <span className="text-[#A58CA8]">
              <IconEject />
            </span>
            <span>Выйти</span>
          </OpticalButton>
        </div>
      </section>

      {/* Grid: Block 2 (VHS-управление) + Block 3 (Переключатели с физикой) + Block 4 (Стеклянное меню) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Block 2: VHS-управление */}
        <section
          aria-labelledby="vhs-controls-heading"
          className="twinpy-matte-plastic flex flex-col justify-between gap-6 rounded-[28px] p-6 sm:p-7 lg:col-span-5"
        >
          <div className="space-y-1.5">
            <h2 id="vhs-controls-heading" className="text-xl font-bold text-[#F2E4EE]">
              VHS-управление
            </h2>
            <p className="text-xs text-[#A58CA8]">
              Круглые оптические линзы транспорта с упругим откликом
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5" role="group" aria-label="Кнопки VHS">
            <OpticalButton
              active={transport === 'rew'}
              onClick={() => setTransport('rew')}
              aria-label="REW — перемотка назад"
              className="h-[54px] w-[54px] rounded-full"
            >
              <span className={transport === 'rew' ? 'text-[#E86BA8]' : 'text-[#F2E4EE]'}>
                <IconRew />
              </span>
            </OpticalButton>

            <OpticalButton
              active={transport === 'pause'}
              onClick={() => setTransport('pause')}
              aria-label="PAUSE — пауза"
              className="h-[54px] w-[54px] rounded-full"
            >
              <span className={transport === 'pause' ? 'text-[#E86BA8]' : 'text-[#F2E4EE]'}>
                <IconPause />
              </span>
            </OpticalButton>

            <OpticalButton
              active={transport === 'stop'}
              onClick={() => setTransport('stop')}
              aria-label="STOP — стоп"
              className="h-[54px] w-[54px] rounded-full"
            >
              <span className={transport === 'stop' ? 'text-[#E86BA8]' : 'text-[#F2E4EE]'}>
                <IconStop />
              </span>
            </OpticalButton>

            <OpticalButton
              active={transport === 'ff'}
              onClick={() => setTransport('ff')}
              aria-label="FF — перемотка вперёд"
              className="h-[54px] w-[54px] rounded-full"
            >
              <span className={transport === 'ff' ? 'text-[#E86BA8]' : 'text-[#F2E4EE]'}>
                <IconFf />
              </span>
            </OpticalButton>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-[#120E1A]/80 px-4 py-3 text-xs">
            <span className="text-[#A58CA8]">Состояние деки</span>
            <span className="font-bold tracking-wider tabular-nums text-[#E86BA8]">
              {transportLabels[transport]}
            </span>
          </div>
        </section>

        {/* Block 3: Переключатели с физикой */}
        <section
          aria-labelledby="physics-switches-heading"
          className="twinpy-matte-plastic flex flex-col justify-between gap-6 rounded-[28px] p-6 sm:p-7 lg:col-span-7"
        >
          <div className="space-y-1.5">
            <h2 id="physics-switches-heading" className="text-xl font-bold text-[#F2E4EE]">
              Переключатели с физикой
            </h2>
            <p className="text-xs text-[#A58CA8]">
              Плавная пружинная капсула (layoutId) перетекает между вкладками
            </p>
          </div>

          <div className="space-y-4">
            {/* Switcher 1: Все | Фильмы | Сериалы */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#A58CA8]">Каталог:</span>
              <div className="twinpy-lens-group" role="tablist" aria-label="Фильтр каталога">
                {CATALOG_FILTERS.map((opt) => {
                  const isSelected = catalogFilter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setCatalogFilter(opt.id)}
                      className="relative z-10 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold tracking-[0.05em] transition-colors cursor-pointer"
                      style={{ color: isSelected ? '#F2E4EE' : '#A58CA8' }}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="optics-catalog-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                          className="twinpy-lens-indicator absolute inset-0 -z-10"
                        />
                      )}
                      <span>{opt.label[demoLocale]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Switcher 2: Sort dock */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#A58CA8]">Сортировка:</span>
              <div className="twinpy-lens-group" role="tablist" aria-label="Сортировка">
                {SORT_MODES.map((opt) => {
                  const isSelected = sortMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSortMode(opt.id)}
                      className="relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold tracking-[0.04em] transition-colors cursor-pointer"
                      style={{ color: isSelected ? '#F2E4EE' : '#A58CA8' }}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="optics-sort-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                          className="twinpy-lens-indicator absolute inset-0 -z-10"
                        />
                      )}
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#120E1A]/80 px-4 py-3 text-xs text-[#A58CA8]">
            Выбрано:{' '}
            <strong className="text-[#F2E4EE]">
              {CATALOG_FILTERS.find((f) => f.id === catalogFilter)?.label[demoLocale]}
            </strong>
            <span aria-hidden="true"> · </span>
            <strong className="text-[#E86BA8]">
              {SORT_MODES.find((s) => s.id === sortMode)?.label}
            </strong>
          </div>
        </section>
      </div>

      {/* Block 4: Стеклянное меню */}
      <section aria-labelledby="glass-menu-heading">
        <div className="twinpy-matte-plastic rounded-[28px] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-2 lg:col-span-5">
              <h2 id="glass-menu-heading" className="text-xl font-bold text-[#F2E4EE]">
                Стеклянное меню
              </h2>
              <p className="text-xs leading-relaxed text-[#A58CA8]">
                Контекстная панель действий с оптическими кнопками внутри мягкого скруглённого контейнера.
              </p>
              <div className="pt-2 text-xs text-[#E86BA8]">{menuAction}</div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              <OpticalButton
                onClick={() => setMenuAction('Добавлено в Паспорт «Отдушины»')}
                className="justify-start rounded-full px-5 py-3.5 text-xs font-semibold"
              >
                <Sparkles className="h-4 w-4 text-[#E86BA8]" />
                <span>Добавить в Отдушины</span>
              </OpticalButton>

              <OpticalButton
                onClick={() => setMenuAction('Фильм сохранён в закладках')}
                className="justify-start rounded-full px-5 py-3.5 text-xs font-semibold"
              >
                <Bookmark className="h-4 w-4 text-[#E86BA8]" />
                <span>В закладки на вечер</span>
              </OpticalButton>

              <OpticalButton
                onClick={() => setMenuAction('Карточка готова к отправке в Telegram')}
                className="justify-start rounded-full px-5 py-3.5 text-xs font-semibold"
              >
                <Share2 className="h-4 w-4 text-[#E86BA8]" />
                <span>Поделиться в Telegram</span>
              </OpticalButton>

              <OpticalButton
                variant="primary"
                onClick={onOpenCassetteTab}
                className="justify-start rounded-full px-5 py-3.5 text-xs font-semibold"
              >
                <SlidersHorizontal className="h-4 w-4 text-[#E86BA8]" />
                <span>Открыть в 3D-Кассете</span>
              </OpticalButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
