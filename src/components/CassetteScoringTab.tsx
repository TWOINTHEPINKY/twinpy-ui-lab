import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Check, HelpCircle, Lock, RotateCcw, Sparkles } from 'lucide-react';
import {
  CASSETTE_CRITERIA,
  CASSETTE_DOSSIER,
  type ThemeMode,
} from '../data/sandboxData';
import { Cassette3DAssembly } from './Cassette3DAssembly';
import {
  LensButton,
  LensSegmentedControl,
  type SegmentedOption,
} from './OpticalControls';

type ScoringMode = 'full' | 'quick';

const SCORING_MODE_OPTIONS: SegmentedOption<ScoringMode>[] = [
  { id: 'full', label: 'Полная · 8 критериев', shortLabel: 'Полная' },
  { id: 'quick', label: 'Быстрая · 1 шкала', shortLabel: 'Быстрая' },
];

const PHASE_STEPS: { id: number; label: string; progress: number }[] = [
  { id: 1, label: '1. Футляр', progress: 0 },
  { id: 2, label: '2. Выезд справа', progress: 42 },
  { id: 3, label: '3. Уход коробки', progress: 68 },
  { id: 4, label: '4. Кассета', progress: 96 },
];

function clampScore(val: number): number {
  const clamped = Math.min(5, Math.max(1, val));
  return Math.round(clamped * 20) / 20;
}

interface MiniVhsSliderProps {
  id: string;
  label: string;
  value: number;
  onChange: (next: number) => void;
  ariaLabel: string;
}

function MiniVhsSlider({ id, label, value, onChange, ariaLabel }: MiniVhsSliderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const percent = ((value - 1) / 4) * 100;
  const reelAngle = (value - 1) * 210;

  return (
    <div className="flex items-center gap-2">
      <LensButton
        onClick={() => onChange(clampScore(value - 0.05))}
        disabled={value <= 1}
        aria-label={`Уменьшить ${label} на 0.05`}
        className="h-8 w-12 shrink-0 px-0 text-[11px] font-bold tabular-nums disabled:opacity-40"
      >
        −0.05
      </LensButton>

      {/* Track + Miniature VHS Cassette Thumb */}
      <div className="relative flex h-9 flex-1 items-center select-none">
        {/* Smoked optical track */}
        <div
          className="relative h-2.5 w-full overflow-hidden rounded-full"
          style={{
            backgroundColor: 'rgba(14, 10, 22, 0.94)',
            boxShadow:
              'inset 0 1px 3px rgba(0, 0, 0, 0.78), inset 0 -1px 0 rgba(242, 228, 238, 0.08)',
          }}
        >
          <div
            className="h-full rounded-full transition-[width] duration-75"
            style={{
              width: `${percent}%`,
              background: 'linear-gradient(90deg, #8F3F6E 0%, #E86BA8 100%)',
              boxShadow: '0 0 12px rgba(232, 107, 168, 0.5)',
            }}
          />
        </div>

        {/* Native accessible range input layered transparently for smooth pointer & keyboard drag */}
        <input
          id={id}
          type="range"
          min={1}
          max={5}
          step={0.05}
          value={value}
          aria-label={ariaLabel}
          onPointerDown={() => setIsDragging(true)}
          onPointerUp={() => setIsDragging(false)}
          onPointerCancel={() => setIsDragging(false)}
          onBlur={() => setIsDragging(false)}
          onChange={(e) => onChange(clampScore(Number(e.target.value)))}
          className="absolute inset-0 z-20 h-full w-full cursor-grab opacity-0 active:cursor-grabbing"
        />

        {/* Miniature VHS Cassette Sliding Thumb with Two Rotating Micro-Reels */}
        <motion.div
          aria-hidden="true"
          animate={{
            rotate: isDragging ? -5 : 0,
            scale: isDragging ? 1.08 : 1,
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
          className="pointer-events-none absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `calc(${percent}% * 0.84 + 8%)`,
          }}
        >
          <div
            className="flex h-[26px] w-[46px] flex-col justify-between rounded-[6px] px-1.5 py-1"
            style={{
              background: 'linear-gradient(180deg, #271E37 0%, #161022 100%)',
              boxShadow: isDragging
                ? 'inset 0 1px 0 rgba(242, 228, 238, 0.35), 0 6px 14px rgba(8, 5, 14, 0.85), 0 0 14px rgba(232, 107, 168, 0.65)'
                : 'inset 0 1px 0 rgba(242, 228, 238, 0.24), 0 4px 10px rgba(8, 5, 14, 0.78), 0 0 8px rgba(232, 107, 168, 0.32)',
            }}
          >
            {/* Top label strip of micro-VHS */}
            <div className="h-[4px] w-full rounded-[2px] bg-[#E86BA8]/85" />

            {/* Smoked window with 2 spinning micro-reels */}
            <div className="flex items-center justify-between rounded-[3px] bg-[#0E0A16] px-1.5 py-[2px]">
              {[0, 1].map((reelIdx) => (
                <div
                  key={reelIdx}
                  className="relative flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#1C1528]"
                  style={{
                    transform: `rotate(${reelIdx === 0 ? reelAngle : -reelAngle * 0.85}deg)`,
                  }}
                >
                  <span className="h-1.5 w-[1.5px] rounded-full bg-[#F2E4EE]" />
                  <span className="absolute h-[1.5px] w-1.5 rounded-full bg-[#E86BA8]" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <LensButton
        onClick={() => onChange(clampScore(value + 0.05))}
        disabled={value >= 5}
        aria-label={`Увеличить ${label} на 0.05`}
        className="h-8 w-12 shrink-0 px-0 text-[11px] font-bold tabular-nums disabled:opacity-40"
      >
        +0.05
      </LensButton>
    </div>
  );
}

interface CassetteScoringTabProps {
  theme: ThemeMode;
  haloPercent: number;
}

export function CassetteScoringTab({ theme, haloPercent }: CassetteScoringTabProps) {
  const isLight = theme === 'light';
  const stageSectionRef = useRef<HTMLDivElement>(null);

  // Progress 0..100 controlled by both scroll and interactive sandbox scrub slider
  const [progressPercent, setProgressPercent] = useState<number>(36);
  const progressMV = useMotionValue(0.36);
  const smoothProgress = useSpring(progressMV, {
    stiffness: 170,
    damping: 26,
    mass: 0.65,
  });

  const { scrollYProgress } = useScroll({
    target: stageSectionRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      if (latest > 0.02) {
        const clamped = Math.round(latest * 100);
        setProgressPercent(clamped);
        progressMV.set(latest);
      }
    });
    return unsubscribe;
  }, [scrollYProgress, progressMV]);

  const handleSetProgress = (nextPercent: number) => {
    const clamped = Math.min(100, Math.max(0, nextPercent));
    setProgressPercent(clamped);
    progressMV.set(clamped / 100);
  };

  // 4-Phase 3D kinematics matching Phase 1..4 physics
  const assemblyRotateY = useTransform(smoothProgress, [0, 0.2, 0.55, 0.78, 1], [0, 0, -22, -16, 0]);
  const cassetteX = useTransform(smoothProgress, [0, 0.2, 0.55, 0.82, 1], [0, 0, 235, 130, 0]);
  const cassetteZ = useTransform(smoothProgress, [0, 0.48, 0.78, 1], [0, 0, 38, 0]);
  const caseZ = useTransform(smoothProgress, [0, 0.5, 0.82, 1], [0, 0, -90, -130]);
  const caseOpacity = useTransform(smoothProgress, [0, 0.52, 0.82, 1], [1, 1, 0, 0]);
  const reelScrollDeg = useTransform(smoothProgress, [0, 1], [0, 540]);

  const activePhase = useMemo(() => {
    if (progressPercent < 20) return 1;
    if (progressPercent < 55) return 2;
    if (progressPercent < 84) return 3;
    return 4;
  }, [progressPercent]);

  const isSharpFlat = progressPercent >= 88;

  // Evaluation Form State (1.00 - 5.00, step 0.05)
  const [scoringMode, setScoringMode] = useState<ScoringMode>('full');
  const [scores, setScores] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const c of CASSETTE_CRITERIA) {
      initial[c.id] = c.defaultScore;
    }
    return initial;
  });
  const [quickScore, setQuickScore] = useState<number>(4.8);
  const [hasTouchedSlider, setHasTouchedSlider] = useState<boolean>(false);
  const [openHintId, setOpenHintId] = useState<string | null>(null);
  const [reviewText, setReviewText] = useState<string>('');
  const [quickNote, setQuickNote] = useState<string>('');
  const [savedNotice, setSavedNotice] = useState<boolean>(false);

  const weightedTotal = useMemo(() => {
    let total = 0;
    for (const c of CASSETTE_CRITERIA) {
      total += (scores[c.id] ?? c.defaultScore) * c.weight;
    }
    return total.toFixed(2);
  }, [scores]);

  const displayedTotal = scoringMode === 'full' ? weightedTotal : quickScore.toFixed(2);

  const handleCriterionChange = (id: string, nextVal: number) => {
    setHasTouchedSlider(true);
    setSavedNotice(false);
    setScores((prev) => ({ ...prev, [id]: nextVal }));
  };

  const handleQuickScoreChange = (nextVal: number) => {
    setSavedNotice(false);
    setQuickScore(nextVal);
  };

  const handleResetScores = () => {
    const resetMap: Record<string, number> = {};
    for (const c of CASSETTE_CRITERIA) {
      resetMap[c.id] = c.defaultScore;
    }
    setScores(resetMap);
    setQuickScore(4.8);
    setHasTouchedSlider(false);
    setReviewText('');
    setQuickNote('');
    setSavedNotice(false);
  };

  return (
    <div ref={stageSectionRef} className="mx-auto max-w-[1320px] px-4 pt-6 pb-16 sm:px-6 lg:min-h-[150vh]">
      {/* Page Header */}
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p
            className="text-xs font-semibold tracking-[0.14em]"
            style={{ color: isLight ? '#7A355B' : '#E86BA8' }}
          >
            Вкладка 3 · Страница фильма и оценка с шагом 0.05
          </p>
          <h1
            className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text-on-canvas)' }}
          >
            3D-кассета и мини-VHS фейдеры
          </h1>
          <p
            className="mt-1.5 text-sm leading-relaxed"
            style={{ color: 'var(--text-muted-on-canvas)' }}
          >
            Крути фазы 3D-распаковки ползунком или скроллом, двигай миниатюрные кассетные бегунки
            с шагом 0.05 и разблокируй поле рецензии после первого касания оценки.
          </p>
        </div>

        {/* Interactive 4-Phase Dock */}
        <div className="flex flex-wrap items-center gap-2">
          {PHASE_STEPS.map((phase) => (
            <LensButton
              key={phase.id}
              active={activePhase === phase.id}
              onCanvas={isLight}
              onClick={() => handleSetProgress(phase.progress)}
              className="px-3.5 py-2 text-xs font-semibold"
            >
              {phase.label}
            </LensButton>
          ))}
        </div>
      </div>

      {/* Main 2-Column Stage */}
      <div className="grid gap-8 lg:sticky lg:top-[152px] lg:grid-cols-[minmax(360px,0.95fr)_1.05fr] lg:items-start">
        {/* LEFT COLUMN: 3D Cassette Unpacking Stage + Scrub Slider */}
        <div className="twinpy-matte-plastic flex flex-col items-center rounded-2xl p-5 sm:p-6">
          <div className="mb-3 flex w-full items-center justify-between text-xs">
            <span className="font-semibold text-[#F2E4EE]">
              Фаза {activePhase} из 4 ·{' '}
              <span className="text-[#E86BA8]">
                {activePhase === 1
                  ? 'Футляр с постером'
                  : activePhase === 2
                    ? 'Выдвижение кассеты вправо'
                    : activePhase === 3
                      ? 'Уход коробки в глубину'
                      : 'Чистая 2:3 кассета в фокусе'}
              </span>
            </span>
            <span className="font-bold tabular-nums text-[#E86BA8]">{progressPercent}%</span>
          </div>

          {/* 3D Perspective Stage */}
          <div
            className="relative flex h-[430px] w-full items-center justify-center overflow-visible sm:h-[500px]"
            style={{ perspective: 1400 }}
          >
            <div className="origin-center scale-[0.68] sm:scale-[0.82] xl:scale-[0.88]">
              <Cassette3DAssembly
                glowPercent={haloPercent}
                isSharpFlat={isSharpFlat}
                liveScore={displayedTotal}
                assemblyRotateY={assemblyRotateY}
                caseZ={caseZ}
                caseOpacity={caseOpacity}
                cassetteX={cassetteX}
                cassetteZ={cassetteZ}
                reelScrollDeg={reelScrollDeg}
              />
            </div>
          </div>

          {/* Interactive 0%–100% Stage Progress Slider */}
          <div
            className="mt-4 w-full rounded-xl p-4"
            style={{
              backgroundColor: 'rgba(18, 14, 26, 0.84)',
              boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.08)',
            }}
          >
            <div className="mb-2 flex items-center justify-between text-xs">
              <label htmlFor="cassette-progress-slider" className="font-semibold text-[#F2E4EE]">
                Прокрутка распаковки (или скролл страницы)
              </label>
              <span className="tabular-nums text-[#A58CA8]">
                {isSharpFlat ? 'Катушки в свободном вращении' : '3D-слои активны'}
              </span>
            </div>
            <input
              id="cassette-progress-slider"
              type="range"
              min={0}
              max={100}
              step={1}
              value={progressPercent}
              onChange={(e) => handleSetProgress(Number(e.target.value))}
              className="twinpy-slider w-full"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: Scoring Form (1.00 - 5.00, step 0.05) + Mini-VHS Sliders */}
        <section className="twinpy-matte-plastic rounded-2xl p-5 sm:p-7">
          {/* Header Row: Mode Segmented Control & Live Weighted Rating */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.12em] text-[#E86BA8]">
                {CASSETTE_DOSSIER.year} · {CASSETTE_DOSSIER.director}
              </span>
              <h2 className="mt-0.5 text-2xl font-bold text-[#F2E4EE]">
                {CASSETTE_DOSSIER.title}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div
                className="rounded-xl bg-[#120E1A]/90 px-4 py-2 text-right"
                style={{
                  boxShadow:
                    'inset 0 1px 0 rgba(242, 228, 238, 0.1), 0 0 22px rgba(232, 107, 168, 0.22)',
                }}
              >
                <div className="text-[10px] tracking-[0.12em] text-[#A58CA8]">ИТОГ</div>
                <div className="-skew-x-6 text-2xl font-bold leading-none tabular-nums text-[#E86BA8]">
                  {displayedTotal}
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <LensSegmentedControl
              options={SCORING_MODE_OPTIONS}
              value={scoringMode}
              onChange={setScoringMode}
              layoutId="cassette-scoring-mode-pill"
              ariaLabel="Режим оценки фильма"
              itemClassName="px-4 py-1.5 text-xs"
            />

            <LensButton
              onClick={handleResetScores}
              aria-label="Сбросить оценки"
              className="px-3 py-1.5 text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#E86BA8]" />
              <span>Сбросить</span>
            </LensButton>
          </div>

          {scoringMode === 'full' ? (
            <div className="space-y-4">
              {CASSETTE_CRITERIA.map((criterion) => {
                const val = scores[criterion.id] ?? criterion.defaultScore;
                const isHintOpen = openHintId === criterion.id;

                return (
                  <div
                    key={criterion.id}
                    className="rounded-xl bg-[#120E1A]/75 p-3.5"
                    style={{
                      boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.08)',
                    }}
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="-skew-x-6 text-sm font-bold tracking-[0.02em] text-[#F2E4EE]">
                          {criterion.label}
                        </span>
                        <span className="text-[11px] text-[#A58CA8]">
                          ({Math.round(criterion.weight * 100)}%)
                        </span>
                        <button
                          type="button"
                          onClick={() => setOpenHintId(isHintOpen ? null : criterion.id)}
                          aria-expanded={isHintOpen}
                          aria-label={`Подсказка для критерия ${criterion.label}`}
                          className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1C1528] text-[#A58CA8] transition-colors hover:text-[#E86BA8] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
                        >
                          <HelpCircle className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="-skew-x-6 text-base font-bold tabular-nums text-[#E86BA8]">
                        {val.toFixed(2)}
                      </span>
                    </div>

                    <MiniVhsSlider
                      id={`slider-${criterion.id}`}
                      label={criterion.label}
                      value={val}
                      onChange={(next) => handleCriterionChange(criterion.id, next)}
                      ariaLabel={`Оценка критерия ${criterion.label} от 1.00 до 5.00`}
                    />

                    <AnimatePresence initial={false}>
                      {isHintOpen && (
                        <motion.p
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden text-xs leading-relaxed text-[#A58CA8]"
                        >
                          {criterion.hint}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* Full Mode Review Textarea (Locked until at least one slider is touched) */}
              <div
                className="relative mt-5 overflow-hidden rounded-xl bg-[#120E1A]/85 p-4"
                style={{
                  boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.08)',
                }}
              >
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="full-review-textarea" className="text-xs font-semibold text-[#F2E4EE]">
                    Личная рецензия
                  </label>
                  <span className="text-[11px] font-medium text-[#E86BA8]">
                    {hasTouchedSlider ? 'Разблокировано' : 'Ждёт оценки'}
                  </span>
                </div>

                <textarea
                  id="full-review-textarea"
                  rows={3}
                  disabled={!hasTouchedSlider}
                  value={reviewText}
                  onChange={(e) => {
                    setSavedNotice(false);
                    setReviewText(e.target.value);
                  }}
                  placeholder={
                    hasTouchedSlider
                      ? 'Запиши пару живых мыслей о фильме...'
                      : 'Поле откроется сразу после первого касания фейдера...'
                  }
                  className="w-full resize-none rounded-lg bg-[#1C1528]/80 px-3.5 py-2.5 text-sm text-[#F2E4EE] placeholder-[#A58CA8]/65 outline-none transition-opacity disabled:opacity-45 focus-visible:ring-1 focus-visible:ring-[#E86BA8]"
                />

                {!hasTouchedSlider && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#120E1A]/55 backdrop-blur-[2px]">
                    <div
                      className="flex items-center gap-2 rounded-full bg-[#1C1528] px-4 py-2 text-xs font-semibold text-[#F2E4EE]"
                      style={{
                        boxShadow:
                          'inset 0 1px 0 rgba(242, 228, 238, 0.14), 0 0 20px rgba(232, 107, 168, 0.25)',
                      }}
                    >
                      <Lock className="h-3.5 w-3.5 text-[#E86BA8]" />
                      <span>Рецензия откроется после первого касания любого фейдера</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div
                className="rounded-xl bg-[#120E1A]/80 p-5"
                style={{
                  boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.08)',
                }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="-skew-x-6 text-base font-bold text-[#F2E4EE]">
                    Общее впечатление
                  </span>
                  <span className="-skew-x-6 text-2xl font-bold tabular-nums text-[#E86BA8]">
                    {quickScore.toFixed(2)}
                  </span>
                </div>

                <MiniVhsSlider
                  id="slider-quick-overall"
                  label="Общее впечатление"
                  value={quickScore}
                  onChange={handleQuickScoreChange}
                  ariaLabel="Быстрая общая оценка фильма от 1.00 до 5.00"
                />
              </div>

              <div
                className="rounded-xl bg-[#120E1A]/85 p-4"
                style={{
                  boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.08)',
                }}
              >
                <label htmlFor="quick-review-textarea" className="mb-2 block text-xs font-semibold text-[#F2E4EE]">
                  Короткая заметка на полку
                </label>
                <textarea
                  id="quick-review-textarea"
                  rows={3}
                  value={quickNote}
                  onChange={(e) => {
                    setSavedNotice(false);
                    setQuickNote(e.target.value);
                  }}
                  placeholder="Одна фраза о том, каким запомнился вечер..."
                  className="w-full resize-none rounded-lg bg-[#1C1528]/80 px-3.5 py-2.5 text-sm text-[#F2E4EE] placeholder-[#A58CA8]/65 outline-none focus-visible:ring-1 focus-visible:ring-[#E86BA8]"
                />
              </div>
            </div>
          )}

          {/* Save Demo Action */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#A58CA8]">
              Демо-форма работает локально в песочнице · шаг фейдеров 0.05
            </span>

            <LensButton
              variant="primary"
              onClick={() => setSavedNotice(true)}
              className="px-5 py-2.5 text-xs font-bold"
            >
              {savedNotice ? (
                <>
                  <Check className="h-4 w-4 text-[#E86BA8]" />
                  <span>Записано на полку ({displayedTotal})</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-[#E86BA8]" />
                  <span>Зафиксировать оценку ({displayedTotal})</span>
                </>
              )}
            </LensButton>
          </div>
        </section>
      </div>

      {/* Film Dossier Strip Below Stage */}
      <section className="twinpy-matte-plastic mt-10 rounded-2xl p-6 sm:p-7">
        <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#E86BA8]">Синопсис</p>
            <h3 className="mt-1 text-lg font-bold text-[#F2E4EE]">{CASSETTE_DOSSIER.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A58CA8]">
              {CASSETTE_DOSSIER.synopsis}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-[#E86BA8]">В ролях</p>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              {CASSETTE_DOSSIER.cast.map((actor) => (
                <div
                  key={actor.name}
                  className="rounded-xl bg-[#120E1A]/75 px-3 py-2"
                  style={{
                    boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.07)',
                  }}
                >
                  <div className="text-xs font-semibold text-[#F2E4EE]">{actor.name}</div>
                  <div className="text-[11px] text-[#A58CA8]">{actor.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
