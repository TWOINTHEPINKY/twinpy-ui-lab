import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, Film, Sparkles, Star } from 'lucide-react';
import {
  PROFILE_DIARY_CARDS,
  PULSE_RHYTHM_POINTS,
  SCORE_SPECTRUM_BINS,
  type ThemeMode,
} from '../data/sandboxData';
import { LensSegmentedControl, type SegmentedOption } from './OpticalControls';

type PulseView = 'rhythm' | 'spectrum';
type DiarySort = 'date' | 'score' | 'title';

const PULSE_VIEW_OPTIONS: SegmentedOption<PulseView>[] = [
  { id: 'rhythm', label: 'Ритм просмотров', shortLabel: 'Ритм' },
  { id: 'spectrum', label: 'Спектр оценок', shortLabel: 'Спектр' },
];

const DIARY_SORT_OPTIONS: SegmentedOption<DiarySort>[] = [
  { id: 'date', label: 'По дате', shortLabel: 'Дата' },
  { id: 'score', label: 'По оценке', shortLabel: 'Оценка' },
  { id: 'title', label: 'По названию', shortLabel: 'А–Я' },
];

interface ProfilePulseTabProps {
  theme: ThemeMode;
  haloPercent: number;
}

// Build smooth cubic Bézier path across chart coordinates
function buildSmoothCurve(points: { x: number; y: number }[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let path = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midX = (p0.x + p1.x) / 2;
    path += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return path;
}

export function ProfilePulseTab({ theme, haloPercent }: ProfilePulseTabProps) {
  const isLight = theme === 'light';
  const [pulseView, setPulseView] = useState<PulseView>('rhythm');
  const [activePointId, setActivePointId] = useState<string>('m4');
  const [diarySort, setDiarySort] = useState<DiarySort>('date');

  const haloRatio = haloPercent / 100;

  // Compute SVG chart coordinates (viewBox 640x230)
  const chartCoords = useMemo(() => {
    const padLeft = 48;
    const padRight = 40;
    const padTop = 32;
    const padBottom = 38;
    const w = 640 - padLeft - padRight;
    const h = 230 - padTop - padBottom;
    const maxFilms = 15;

    return PULSE_RHYTHM_POINTS.map((pt, idx) => {
      const x = padLeft + (idx / (PULSE_RHYTHM_POINTS.length - 1)) * w;
      const y = padTop + h - (pt.films / maxFilms) * h;
      return { ...pt, x, y };
    });
  }, []);

  const linePath = useMemo(() => buildSmoothCurve(chartCoords), [chartCoords]);
  const areaPath = useMemo(() => {
    if (chartCoords.length === 0) return '';
    const first = chartCoords[0];
    const last = chartCoords[chartCoords.length - 1];
    return `${linePath} L ${last.x} 192 L ${first.x} 192 Z`;
  }, [chartCoords, linePath]);

  const activePoint = useMemo(
    () => chartCoords.find((p) => p.id === activePointId) ?? chartCoords[3],
    [chartCoords, activePointId]
  );

  const sortedDiary = useMemo(() => {
    const copy = [...PROFILE_DIARY_CARDS];
    if (diarySort === 'date') {
      copy.sort((a, b) => b.sortDate - a.sortDate);
    } else if (diarySort === 'score') {
      copy.sort((a, b) => b.score - a.score);
    } else {
      copy.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    }
    return copy;
  }, [diarySort]);

  return (
    <div className="mx-auto max-w-[1320px] px-4 pt-6 pb-16 sm:px-6">
      {/* Page Header */}
      <div className="mb-7 max-w-2xl">
        <p
          className="text-xs font-semibold tracking-[0.14em]"
          style={{ color: isLight ? '#7A355B' : '#E86BA8' }}
        >
          Вкладка 4 · Личная полка и динамика оценок
        </p>
        <h1
          className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl"
          style={{ color: 'var(--text-on-canvas)' }}
        >
          Кино-пульс и дневник просмотров
        </h1>
        <p
          className="mt-1.5 text-sm leading-relaxed"
          style={{ color: 'var(--text-muted-on-canvas)' }}
        >
          Матовые карточки без плоских рамок, интерактивный неоново-ртутный график ритма
          и тактильная сортировка дневниковых заметок.
        </p>
      </div>

      {/* Main Profile + Kino-Pulse Matte Plastic Card */}
      <section
        className="twinpy-matte-plastic rounded-2xl p-5 sm:p-7"
        style={{
          boxShadow: `inset 0 1px 0 rgba(242, 228, 238, 0.14), 0 20px 50px rgba(8, 5, 14, 0.56), 0 0 38px rgba(232, 107, 168, ${(
            0.12 +
            0.18 * haloRatio
          ).toFixed(3)})`,
        }}
      >
        {/* Top Profile Identity & Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
          <div className="flex items-center gap-4">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#120E1A] text-xl font-bold text-[#E86BA8]"
              style={{
                boxShadow:
                  'inset 0 1px 0 rgba(242, 228, 238, 0.16), 0 0 22px rgba(232, 107, 168, 0.25)',
              }}
            >
              tW
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-[#F2E4EE]">Алиса · Ночной зал</h2>
                <span className="rounded-full bg-[#120E1A] px-2.5 py-0.5 text-[11px] font-semibold text-[#E86BA8]">
                  52 фильма
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#A58CA8]">
                Средняя оценка <span className="font-bold text-[#F2E4EE]">4.58</span> ·
                коллекция полуночных лент
              </p>
            </div>
          </div>

          <LensSegmentedControl
            options={PULSE_VIEW_OPTIONS}
            value={pulseView}
            onChange={setPulseView}
            layoutId="profile-pulse-view-pill"
            ariaLabel="Переключатель графика Кино-пульс"
            itemClassName="px-4 py-2 text-xs"
          />
        </div>

        {/* Animated Kino-Pulse Stage */}
        <div
          className="relative overflow-hidden rounded-2xl bg-[#120E1A]/85 p-4 sm:p-6"
          style={{
            boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.08)',
          }}
        >
          <AnimatePresence mode="wait">
            {pulseView === 'rhythm' ? (
              <motion.div
                key="pulse-rhythm"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#F2E4EE]">
                      Кино-пульс · Ритм просмотров по месяцам
                    </h3>
                    <p className="text-xs text-[#A58CA8]">
                      Наведи или нажми на любую световую точку, чтобы открыть карточку месяца
                    </p>
                  </div>

                  {/* Active Glass Tooltip Readout */}
                  <div
                    className="flex items-center gap-3 rounded-full bg-[#1C1528]/95 px-4 py-1.5 text-xs"
                    style={{
                      boxShadow:
                        'inset 0 1px 0 rgba(242, 228, 238, 0.14), 0 0 18px rgba(232, 107, 168, 0.24)',
                    }}
                  >
                    <span className="font-bold text-[#E86BA8]">{activePoint.label}</span>
                    <span className="text-[#F2E4EE] tabular-nums">
                      {activePoint.films} фильмов
                    </span>
                    <span className="text-[#A58CA8]">·</span>
                    <span className="font-semibold text-[#F2E4EE] tabular-nums">
                      ★ {activePoint.avgScore.toFixed(2)}
                    </span>
                    <span className="hidden text-[#A58CA8] sm:inline">
                      · {activePoint.highlight}
                    </span>
                  </div>
                </div>

                {/* Smooth Neon-Mercury SVG Curve */}
                <div className="relative w-full">
                  <svg
                    viewBox="0 0 640 230"
                    className="h-[220px] w-full overflow-visible sm:h-[250px]"
                    role="img"
                    aria-label="График ритма просмотров за 6 месяцев"
                  >
                    <defs>
                      <linearGradient id="twinpy-mercury-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#A58CA8" />
                        <stop offset="35%" stopColor="#F5DCEB" />
                        <stop offset="70%" stopColor="#E86BA8" />
                        <stop offset="100%" stopColor="#FFFFFF" />
                      </linearGradient>

                      <linearGradient id="twinpy-mercury-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#E86BA8" stopOpacity="0.34" />
                        <stop offset="65%" stopColor="#E86BA8" stopOpacity="0.08" />
                        <stop offset="100%" stopColor="#120E1A" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Subtle horizontal guide lines */}
                    {[55, 100, 145, 190].map((yPos) => (
                      <line
                        key={yPos}
                        x1="40"
                        y1={yPos}
                        x2="608"
                        y2={yPos}
                        stroke="rgba(242, 228, 238, 0.06)"
                        strokeDasharray="4 6"
                      />
                    ))}

                    {/* Gradient area under curve */}
                    <motion.path
                      d={areaPath}
                      fill="url(#twinpy-mercury-fill)"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6 }}
                    />

                    {/* Outer glow stroke */}
                    <motion.path
                      d={linePath}
                      fill="none"
                      stroke="#E86BA8"
                      strokeWidth="6"
                      strokeLinecap="round"
                      opacity="0.24"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    />

                    {/* Crisp mercury line */}
                    <motion.path
                      d={linePath}
                      fill="none"
                      stroke="url(#twinpy-mercury-stroke)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    />

                    {/* Interactive data nodes + X-axis month labels */}
                    {chartCoords.map((pt) => {
                      const isSelected = pt.id === activePoint.id;
                      return (
                        <g
                          key={pt.id}
                          className="cursor-pointer"
                          onMouseEnter={() => setActivePointId(pt.id)}
                          onClick={() => setActivePointId(pt.id)}
                        >
                          {/* Vertical focus stem */}
                          {isSelected && (
                            <line
                              x1={pt.x}
                              y1={pt.y}
                              x2={pt.x}
                              y2={192}
                              stroke="rgba(232, 107, 168, 0.4)"
                              strokeWidth="1.5"
                              strokeDasharray="3 4"
                            />
                          )}

                          {/* Outer halo ring */}
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={isSelected ? 13 : 9}
                            fill="#E86BA8"
                            fillOpacity={isSelected ? 0.28 : 0.1}
                          />

                          {/* Mercury dot */}
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={isSelected ? 6 : 4.2}
                            fill={isSelected ? '#F5DCEB' : '#E86BA8'}
                            stroke="#120E1A"
                            strokeWidth="2"
                          />

                          {/* Invisible wider hit target */}
                          <circle cx={pt.x} cy={pt.y} r="22" fill="transparent" />

                          {/* Month label */}
                          <text
                            x={pt.x}
                            y="214"
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight={isSelected ? '700' : '500'}
                            fill={isSelected ? '#E86BA8' : '#A58CA8'}
                          >
                            {pt.label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="pulse-spectrum"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="grid gap-6 md:grid-cols-[1.4fr_0.8fr]"
              >
                <div>
                  <h3 className="text-sm font-bold text-[#F2E4EE]">
                    Спектр оценок (1.0 – 5.0)
                  </h3>
                  <p className="mt-0.5 text-xs text-[#A58CA8]">
                    Распределение 52 просмотренных фильмов на личной полке
                  </p>

                  <div className="mt-5 space-y-3.5">
                    {SCORE_SPECTRUM_BINS.map((bin, idx) => (
                      <div key={bin.range} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold tabular-nums text-[#F2E4EE]">
                            {bin.range}
                          </span>
                          <span className="tabular-nums text-[#A58CA8]">
                            {bin.count} фильмы
                          </span>
                        </div>
                        <div
                          className="h-3 w-full overflow-hidden rounded-full bg-[#1C1528]"
                          style={{
                            boxShadow: 'inset 0 1px 2px rgba(0, 0, 0, 0.7)',
                          }}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${bin.percent}%` }}
                            transition={{
                              duration: 0.55,
                              delay: idx * 0.05,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="h-full rounded-full"
                            style={{
                              background:
                                'linear-gradient(90deg, rgba(165, 140, 168, 0.85) 0%, #E86BA8 65%, #F5DCEB 100%)',
                              boxShadow: '0 0 14px rgba(232, 107, 168, 0.42)',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Average Score Focus Card */}
                <div
                  className="flex flex-col items-center justify-center rounded-2xl bg-[#1C1528]/90 p-6 text-center"
                  style={{
                    boxShadow:
                      'inset 0 1px 0 rgba(242, 228, 238, 0.14), 0 0 28px rgba(232, 107, 168, 0.22)',
                  }}
                >
                  <Sparkles className="h-5 w-5 text-[#E86BA8]" />
                  <span className="mt-2 text-[11px] font-semibold tracking-[0.14em] text-[#A58CA8]">
                    СРЕДНИЙ ПУЛЬС
                  </span>
                  <div
                    className="mt-1 -skew-x-6 text-5xl font-bold tabular-nums text-[#E86BA8]"
                    style={{
                      textShadow: '0 0 22px rgba(232, 107, 168, 0.5)',
                    }}
                  >
                    4.58
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#A58CA8]">
                    Большинство лент на полке — авторская фантастика и ночной неон
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Tactile Diary Cards with Live Framer Motion Layout Sort */}
      <section className="mt-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2
              className="text-xl font-bold"
              style={{ color: 'var(--text-on-canvas)' }}
            >
              Дневниковые карточки (живая перестановка)
            </h2>
            <p
              className="mt-0.5 text-xs"
              style={{ color: 'var(--text-muted-on-canvas)' }}
            >
              Переключай сортировку — карточки плавно перестраиваются на Framer Motion layout
            </p>
          </div>

          <LensSegmentedControl
            options={DIARY_SORT_OPTIONS}
            value={diarySort}
            onChange={setDiarySort}
            layoutId="profile-diary-sort-pill"
            ariaLabel="Сортировка дневника просмотров"
            onCanvas={isLight}
            itemClassName="px-4 py-2 text-xs"
          />
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-3">
          {sortedDiary.map((card) => (
            <motion.article
              key={card.id}
              layout
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              whileHover={{ y: -4 }}
              className="twinpy-matte-plastic flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Poster Strip */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={card.poster}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(18, 14, 26, 0.15) 0%, #1C1528 100%)',
                  }}
                />
                <div
                  className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-[#120E1A]/90 px-3 py-1 text-xs font-bold tabular-nums text-[#E86BA8]"
                  style={{
                    boxShadow:
                      'inset 0 1px 0 rgba(242, 228, 238, 0.16), 0 0 14px rgba(232, 107, 168, 0.3)',
                  }}
                >
                  <Star className="h-3.5 w-3.5 fill-[#E86BA8] text-[#E86BA8]" />
                  <span>{card.score.toFixed(2)}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-[#A58CA8]">
                    <Calendar className="h-3.5 w-3.5 text-[#E86BA8]" />
                    <span>{card.dateLabel}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[#F2E4EE]">{card.title}</h3>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[#A58CA8]">
                    <Film className="h-3.5 w-3.5 text-[#E86BA8]" />
                    <span>
                      {card.year} · {card.director}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#F2E4EE]/85">{card.note}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
