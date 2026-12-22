import { useState } from 'react';
import { Calendar, Check, Film, Settings, Sparkles } from 'lucide-react';
import {
  BLADE_RUNNER_CONTENT,
  INTERSTELLAR_META,
  type DemoLocale,
  type ThemeMode,
} from '../data/sandboxData';
import { IconPlay, OpticalButton } from './OpticalControls';

interface CardsUiTabProps {
  theme: ThemeMode;
  demoLocale: DemoLocale;
  haloPercent: number;
  onOpenCassetteTab: () => void;
}

const POSTER_BLADE_RUNNER = '/src/assets/images/cinema_rainy_silhouette_1797167871032.jpg';
const STILL_INTERSTELLAR = '/src/assets/images/cinema_cosmic_horizon_1797167876482.jpg';

const MOOD_CHIPS: Record<DemoLocale, string[]> = {
  ru: [
    'для дождливой ночи',
    'чтобы помолчать',
    'под ночной горизонт',
    'тёплая ностальгия',
    'для длинного вечера',
    'после титров',
  ],
  en: [
    'for a rainy night',
    'to sit in silence',
    'for a midnight horizon',
    'warm nostalgia',
    'for a slow evening',
    'after the credits',
  ],
};

export function CardsUiTab({
  demoLocale,
  haloPercent,
  onOpenCassetteTab,
}: CardsUiTabProps) {
  const [selectedChips, setSelectedChips] = useState<string[]>([
    MOOD_CHIPS[demoLocale][0],
    MOOD_CHIPS[demoLocale][1],
  ]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [addedToDiary, setAddedToDiary] = useState(false);
  const [diarySaved, setDiarySaved] = useState(false);
  const [posterErr, setPosterErr] = useState(false);
  const [cosmicErr, setCosmicErr] = useState(false);

  const film = BLADE_RUNNER_CONTENT[demoLocale];
  const cosmic = INTERSTELLAR_META[demoLocale];
  const haloRatio = haloPercent / 100;

  const toggleChip = (chip: string) => {
    setSelectedChips((prev) =>
      prev.includes(chip) ? prev.filter((item) => item !== chip) : [...prev, chip]
    );
  };

  return (
    <div
      className="relative z-10 mx-auto max-w-[1200px] space-y-12 px-4 py-10 sm:px-6 sm:py-14 antialiased"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {/* Tab Header */}
      <section className="max-w-3xl space-y-2.5">
        <p
          className="text-xs font-semibold tracking-[0.14em]"
          style={{ color: 'var(--text-muted-on-canvas)' }}
        >
          Компоненты TWINPY · мягкий стиль Фазы 2A
        </p>
        <h1
          className="text-3xl font-bold tracking-tight sm:text-5xl"
          style={{ color: 'var(--text-on-canvas)', textWrap: 'balance' }}
        >
          3. Карточки и UI
        </h1>
        <p
          className="text-sm leading-relaxed sm:text-base"
          style={{ color: 'var(--text-muted-on-canvas)' }}
        >
          Предпросмотр реальных элементов сервиса: мини-шапка профиля, чипсы настроения, карточка в поиске и запись в дневнике.
        </p>
      </section>

      {/* 1. Мини-шапка профиля + 2. Стеклянные чипсы настроения */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Profile Mini-Header */}
        <section
          aria-labelledby="profile-mini-heading"
          className="twinpy-matte-plastic flex flex-col justify-between gap-5 rounded-[28px] p-6 sm:p-7 lg:col-span-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* Film Reel Emblem Avatar */}
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#120E1A]"
                style={{
                  boxShadow: `inset 0 1px 1px rgba(242, 228, 238, 0.16), 0 0 22px rgba(232, 107, 168, ${(
                    0.35 * haloRatio
                  ).toFixed(2)})`,
                }}
              >
                <span className="text-lg font-bold text-[#E86BA8]">M</span>
              </div>

              <div>
                <h2 id="profile-mini-heading" className="text-lg font-bold text-[#F2E4EE]">
                  Максим · Кинодневник
                </h2>
                <p className="text-xs text-[#A58CA8] tabular-nums">
                  48 фильмов в архиве · 14 отдушин · средний балл 4.42
                </p>
              </div>
            </div>

            <OpticalButton
              active={settingsOpen}
              onClick={() => setSettingsOpen((prev) => !prev)}
              className="rounded-full px-4 py-2.5 text-xs font-semibold"
            >
              <Settings className="h-3.5 w-3.5 text-[#E86BA8]" />
              <span>Настройки</span>
            </OpticalButton>
          </div>

          {settingsOpen && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#120E1A]/80 px-4 py-3 text-xs text-[#F2E4EE]">
              <span className="text-[#A58CA8]">
                Режим показа оценок: <strong className="text-[#F2E4EE]">Точность 0.05</strong>
              </span>
              <span className="text-[#E86BA8]">Паспорт «Отдушины» открыт</span>
            </div>
          )}
        </section>

        {/* Glass Mood Chips */}
        <section
          aria-labelledby="mood-chips-heading"
          className="twinpy-matte-plastic flex flex-col justify-between gap-4 rounded-[28px] p-6 sm:p-7 lg:col-span-6"
        >
          <div className="flex items-baseline justify-between gap-2">
            <h2 id="mood-chips-heading" className="text-lg font-bold text-[#F2E4EE]">
              Стеклянные чипсы настроения
            </h2>
            <span className="text-xs text-[#A58CA8] tabular-nums">
              Выбрано: {selectedChips.length}
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {MOOD_CHIPS[demoLocale].map((chip) => {
              const active = selectedChips.includes(chip);
              return (
                <OpticalButton
                  key={chip}
                  variant={active ? 'primary' : 'default'}
                  active={active}
                  onClick={() => toggleChip(chip)}
                  className="rounded-full px-4 py-2 text-xs font-medium"
                >
                  {active && <Sparkles className="h-3 w-3 text-[#E86BA8]" />}
                  <span>{chip}</span>
                </OpticalButton>
              );
            })}
          </div>
        </section>
      </div>

      {/* 3. Карточка фильма в поиске + 4. Карточка в дневнике */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Search Film Card (with rating badge) */}
        <article className="twinpy-matte-plastic flex flex-col justify-between overflow-hidden rounded-[28px] lg:col-span-6">
          <div className="relative h-64 overflow-hidden">
            {!posterErr ? (
              <img
                src={POSTER_BLADE_RUNNER}
                alt={film.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setPosterErr(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#120E1A]">
                <Film className="h-8 w-8 text-[#E86BA8]" />
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1528] via-[#1C1528]/35 to-transparent"
              aria-hidden="true"
            />

            {/* Floating Rating Badge */}
            <div className="absolute top-4 right-4">
              <div
                className="rounded-full px-4 py-1.5 text-sm font-bold tabular-nums text-[#F2E4EE] backdrop-blur-md"
                style={{
                  backgroundColor: 'rgba(28, 21, 40, 0.78)',
                  boxShadow: `inset 0 1px 1px rgba(242, 228, 238, 0.2), 0 0 22px rgba(232, 107, 168, ${(
                    0.48 * haloRatio
                  ).toFixed(2)})`,
                }}
              >
                TWINPY <span className="text-[#E86BA8]">{film.rating}</span>
              </div>
            </div>

            <div className="absolute inset-x-6 bottom-4">
              <span className="text-xs font-medium text-[#E86BA8]">
                Карточка фильма в поиске
              </span>
              <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#F2E4EE]">
                {film.title}
              </h3>
              <p className="text-xs text-[#A58CA8]">
                {film.year} · {film.director} · {film.runtime}
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-5 p-6">
            <p className="text-sm leading-relaxed text-[#F2E4EE]/90">
              {film.reviewBody}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <OpticalButton
                variant="primary"
                onClick={onOpenCassetteTab}
                className="rounded-full px-5 py-2.5 text-xs font-semibold"
              >
                <span className="text-[#E86BA8]">
                  <IconPlay />
                </span>
                <span>Открыть кассету</span>
              </OpticalButton>

              <OpticalButton
                active={addedToDiary}
                onClick={() => setAddedToDiary((prev) => !prev)}
                className="rounded-full px-4 py-2.5 text-xs font-semibold"
              >
                {addedToDiary ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#E86BA8]" />
                    <span>В дневнике</span>
                  </>
                ) : (
                  <>
                    <span className="h-2 w-2 rounded-full bg-[#E86BA8]" />
                    <span>Добавить в дневник</span>
                  </>
                )}
              </OpticalButton>
            </div>
          </div>
        </article>

        {/* Diary Entry Card */}
        <article className="twinpy-matte-plastic flex flex-col justify-between overflow-hidden rounded-[28px] lg:col-span-6">
          <div className="relative h-64 overflow-hidden">
            {!cosmicErr ? (
              <img
                src={STILL_INTERSTELLAR}
                alt={cosmic.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setCosmicErr(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#120E1A]">
                <Sparkles className="h-8 w-8 text-[#E86BA8]" />
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1528] via-[#1C1528]/35 to-transparent"
              aria-hidden="true"
            />

            <div className="absolute top-4 left-4">
              <div
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#F2E4EE] backdrop-blur-md"
                style={{
                  backgroundColor: 'rgba(28, 21, 40, 0.78)',
                  boxShadow: 'inset 0 1px 1px rgba(242, 228, 238, 0.16)',
                }}
              >
                <Calendar className="h-3.5 w-3.5 text-[#E86BA8]" />
                <span>18 декабря · ночной сеанс</span>
              </div>
            </div>

            <div className="absolute top-4 right-4">
              <div
                className="rounded-full px-4 py-1.5 text-sm font-bold tabular-nums text-[#E86BA8] backdrop-blur-md"
                style={{
                  backgroundColor: 'rgba(28, 21, 40, 0.78)',
                  boxShadow: `inset 0 1px 1px rgba(242, 228, 238, 0.2), 0 0 22px rgba(232, 107, 168, ${(
                    0.5 * haloRatio
                  ).toFixed(2)})`,
                }}
              >
                4.85 / 5.00
              </div>
            </div>

            <div className="absolute inset-x-6 bottom-4">
              <span className="text-xs font-medium text-[#E86BA8]">
                Карточка в дневнике
              </span>
              <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#F2E4EE]">
                {cosmic.title}
              </h3>
              <p className="text-xs text-[#A58CA8]">
                {cosmic.year} · {cosmic.director} · {cosmic.runtime}
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-5 p-6">
            <div className="space-y-3">
              <div className="rounded-2xl bg-[#120E1A]/75 p-4">
                <p className="text-sm leading-relaxed text-[#F2E4EE]/92">
                  «Смотрел в полумраке на большом экране — орган Циммера на сцене стыковки и тихая сцена с сообщениями за 23 года до сих пор сбивают дыхание.»
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {cosmic.passportTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#120E1A]/80 px-3.5 py-1 text-xs font-medium text-[#F2E4EE]"
                    style={{
                      boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.1)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <OpticalButton
                variant="primary"
                onClick={() => {
                  setDiarySaved(true);
                  window.setTimeout(() => setDiarySaved(false), 1800);
                }}
                className="rounded-full px-5 py-2.5 text-xs font-semibold"
              >
                <span
                  className="h-2 w-2 rounded-full bg-[#E86BA8]"
                  style={{
                    boxShadow: `0 0 10px rgba(232, 107, 168, ${(0.5 + 0.4 * haloRatio).toFixed(2)})`,
                  }}
                />
                <span>{diarySaved ? 'Запись обновлена' : 'Сохранить запись'}</span>
              </OpticalButton>

              <span className="text-xs text-[#A58CA8]">
                Пересмотр #3 · <strong className="text-[#F2E4EE]">Любимое</strong>
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
