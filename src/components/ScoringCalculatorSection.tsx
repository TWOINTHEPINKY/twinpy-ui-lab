import { useMemo, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import {
  INTERSTELLAR_CRITERIA,
  INTERSTELLAR_META,
  type DemoLocale,
} from '../data/sandboxData';

interface ScoringCalculatorSectionProps {
  demoLocale: DemoLocale;
  glowPercent: number;
}

const COSMIC_IMAGE_URL = '/src/assets/images/cinema_cosmic_horizon_1797167876482.jpg';

function buildInitialScores(): Record<string, number> {
  return Object.fromEntries(
    INTERSTELLAR_CRITERIA.map((item) => [item.id, item.defaultScore])
  );
}

function getVerdictRu(score: number): { title: string; subtitle: string } {
  if (score >= 4.75) {
    return {
      title: 'Абсолютная отдушина',
      subtitle: 'Фильм становится личным ориентиром, к которому хочется возвращаться в тишине.',
    };
  }
  if (score >= 4.25) {
    return {
      title: 'Глубокий отклик',
      subtitle: 'Сильное авторское кино с выразительной атмосферой и долговечным послевкусием.',
    };
  }
  if (score >= 3.5) {
    return {
      title: 'Тёплое впечатление',
      subtitle: 'Крепкая картина для вдумчивого вечернего просмотра с запоминающимися деталями.',
    };
  }
  if (score >= 2.5) {
    return {
      title: 'Неровный диалог',
      subtitle: 'Отдельные сцены или звук цепляют, но цельность полотна рассыпается.',
    };
  }
  return {
    title: 'Мимо резонанса',
    subtitle: 'Опыт просмотра оказался слишком далёким от ожидаемого настроения.',
  };
}

export function ScoringCalculatorSection({
  demoLocale,
  glowPercent,
}: ScoringCalculatorSectionProps) {
  const [scores, setScores] = useState<Record<string, number>>(buildInitialScores);
  const [imageError, setImageError] = useState(false);

  const meta = INTERSTELLAR_META[demoLocale];
  const glowAlpha = ((glowPercent / 100) * 0.45).toFixed(3);

  const weightedTotal = useMemo(() => {
    const sum = INTERSTELLAR_CRITERIA.reduce((acc, item) => {
      const value = scores[item.id] ?? item.defaultScore;
      return acc + value * item.weight;
    }, 0);
    return Math.round(sum * 100) / 100;
  }, [scores]);

  const verdict = getVerdictRu(weightedTotal);

  const updateCriterion = (id: string, nextValue: number) => {
    const clamped = Math.min(5, Math.max(1, Math.round(nextValue * 20) / 20));
    setScores((prev) => ({ ...prev, [id]: clamped }));
  };

  const applyUniformPreset = (value: number) => {
    setScores(
      Object.fromEntries(INTERSTELLAR_CRITERIA.map((item) => [item.id, value]))
    );
  };

  const resetToDefault = () => {
    setScores(buildInitialScores());
  };

  return (
    <section aria-labelledby="scoring-heading" className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p
            className="text-xs font-medium tracking-wider"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--text-muted-on-canvas)',
            }}
          >
            03 · Калькулятор рейтинга
          </p>
          <h2
            id="scoring-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--text-on-canvas)',
              textWrap: 'balance',
            }}
          >
            Интерактивная оценка TWINPY (шаг 0.05)
          </h2>
        </div>

        <p
          className="max-w-md text-sm leading-relaxed"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-muted-on-canvas)',
          }}
        >
          Взвешенная формула из 8 критериев от 1.00 до 5.00 с живым пересчётом итогового балла.
        </p>
      </div>

      {/* Main Scoring Panel */}
      <div
        className="overflow-hidden rounded-2xl border transition-all duration-300"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--surface-shadow)',
        }}
      >
        {/* Atmospheric Widescreen Header */}
        <div className="relative h-56 overflow-hidden sm:h-64">
          {!imageError ? (
            <img
              src={COSMIC_IMAGE_URL}
              alt={meta.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(232, 107, 168, 0.2), #120E1A 75%)',
              }}
            >
              <Sparkles className="h-8 w-8" style={{ color: 'var(--accent)' }} />
            </div>
          )}

          {/* Scrim for guaranteed 4.5:1+ contrast */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1C1528] via-[#1C1528]/65 to-[#120E1A]/25"
            aria-hidden="true"
          />

          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
            <div className="space-y-1.5">
              <div
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--text-muted)',
                }}
              >
                <span>{meta.year}</span>
                <span aria-hidden="true">·</span>
                <span>{meta.director}</span>
                <span aria-hidden="true">·</span>
                <span>{meta.runtime}</span>
                <span aria-hidden="true">·</span>
                <span style={{ color: 'var(--text-primary)' }}>
                  {meta.passportTags.join(' / ')}
                </span>
              </div>

              <h3
                className="text-2xl font-bold tracking-tight sm:text-4xl"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: 'var(--text-primary)',
                }}
              >
                {meta.title}
              </h3>

              <p
                className="text-sm"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--text-muted)' }}
              >
                {meta.subtitle}
              </p>
            </div>

            {/* Live Weighted Score Readout */}
            <div className="flex items-baseline gap-3 sm:flex-col sm:items-end sm:gap-0.5">
              <span
                className="text-xs font-medium"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--text-muted)' }}
              >
                Итоговый балл
              </span>
              <div className="flex items-baseline gap-1.5">
                <span
                  className="text-4xl font-bold tracking-tight tabular-nums sm:text-5xl"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: 'var(--accent)',
                    textShadow: `0 0 24px rgba(232, 107, 168, ${glowAlpha})`,
                  }}
                >
                  {weightedTotal.toFixed(2)}
                </span>
                <span
                  className="text-sm font-medium tabular-nums"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--text-muted)' }}
                >
                  / 5.00
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Verdict & Quick Controls Strip */}
        <div
          className="flex flex-col justify-between gap-4 border-y px-6 py-4 sm:flex-row sm:items-center sm:px-8"
          style={{
            backgroundColor: '#161020',
            borderColor: 'var(--border)',
          }}
        >
          <div className="space-y-0.5">
            <div
              className="text-sm font-semibold"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
            >
              {verdict.title}
            </div>
            <p
              className="text-xs leading-relaxed"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
            >
              {verdict.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={resetToDefault}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[#E86BA8]/50 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
              style={{
                fontFamily: 'var(--font-display)',
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
              <span>Эталон редакции</span>
            </button>

            <button
              type="button"
              onClick={() => applyUniformPreset(5.0)}
              className="whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[#E86BA8]/50 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
              style={{
                fontFamily: 'var(--font-display)',
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-muted)',
              }}
            >
              Максимум 5.00
            </button>

            <button
              type="button"
              onClick={() => applyUniformPreset(3.5)}
              className="whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[#E86BA8]/50 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
              style={{
                fontFamily: 'var(--font-display)',
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                color: 'var(--text-muted)',
              }}
            >
              Спокойные 3.50
            </button>
          </div>
        </div>

        {/* 8 Sliders Grid */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-6 p-6 sm:p-8 lg:grid-cols-2">
          {INTERSTELLAR_CRITERIA.map((criterion) => {
            const value = scores[criterion.id] ?? criterion.defaultScore;
            const fillPercent = ((value - 1) / 4) * 100;
            const contribution = value * criterion.weight;
            const weightPercent = Math.round(criterion.weight * 100);

            return (
              <div
                key={criterion.id}
                className="space-y-2.5 border-b pb-5 last:border-b-0 lg:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-last-child(-n+2)]:pb-0"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <label
                        htmlFor={`slider-${criterion.id}`}
                        className="text-sm font-semibold"
                        style={{
                          fontFamily: 'var(--font-display)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {criterion.label[demoLocale]}
                      </label>
                      <span
                        className="text-xs tabular-nums"
                        style={{
                          fontFamily: 'var(--font-display)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        вес {weightPercent}%
                      </span>
                    </div>
                    <p
                      className="truncate text-xs"
                      style={{
                        fontFamily: 'var(--font-body)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {criterion.hint[demoLocale]}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className="text-xs tabular-nums"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: 'var(--text-muted)',
                      }}
                      title="Вклад в итоговый балл"
                    >
                      +{contribution.toFixed(2)}
                    </span>
                    <span
                      className="min-w-[3.2rem] text-right text-lg font-bold tabular-nums"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: 'var(--accent)',
                      }}
                    >
                      {value.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Slider + Precision Stepper Controls */}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => updateCriterion(criterion.id, value - 0.05)}
                    disabled={value <= 1}
                    aria-label={`Уменьшить ${criterion.label[demoLocale]} на 0.05`}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-semibold transition-colors disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
                    style={{
                      fontFamily: 'var(--font-display)',
                      backgroundColor: '#120E1A',
                      borderColor: 'var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    −
                  </button>

                  <input
                    id={`slider-${criterion.id}`}
                    type="range"
                    min={1}
                    max={5}
                    step={0.05}
                    value={value}
                    onChange={(e) =>
                      updateCriterion(criterion.id, parseFloat(e.target.value))
                    }
                    className="twinpy-slider w-full"
                    style={{
                      background: `linear-gradient(to right, #E86BA8 0%, #E86BA8 ${fillPercent}%, rgba(165, 140, 168, 0.22) ${fillPercent}%, rgba(165, 140, 168, 0.22) 100%)`,
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => updateCriterion(criterion.id, value + 0.05)}
                    disabled={value >= 5}
                    aria-label={`Увеличить ${criterion.label[demoLocale]} на 0.05`}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-semibold transition-colors disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
                    style={{
                      fontFamily: 'var(--font-display)',
                      backgroundColor: '#120E1A',
                      borderColor: 'var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Formula & Weighted Composition Footer */}
        <div
          className="border-t px-6 py-4 sm:px-8"
          style={{ borderColor: 'var(--border)', backgroundColor: '#161020' }}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span
              className="text-xs"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-muted)' }}
            >
              Сумма весов:{' '}
              <strong className="tabular-nums" style={{ color: 'var(--text-primary)' }}>
                100%
              </strong>{' '}
              · Диапазон шкалы:{' '}
              <strong className="tabular-nums" style={{ color: 'var(--text-primary)' }}>
                1.00 — 5.00
              </strong>{' '}
              · Точность:{' '}
              <strong className="tabular-nums" style={{ color: 'var(--accent)' }}>
                0.05
              </strong>
            </span>

            {/* Visual contribution meter */}
            <div className="flex items-center gap-3">
              <div
                className="h-2 w-40 overflow-hidden rounded-full sm:w-56"
                style={{ backgroundColor: 'rgba(165, 140, 168, 0.16)' }}
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full transition-all duration-150"
                  style={{
                    width: `${((weightedTotal - 1) / 4) * 100}%`,
                    backgroundColor: 'var(--accent)',
                    boxShadow: 'var(--glow)',
                  }}
                />
              </div>
              <span
                className="text-xs font-semibold tabular-nums"
                style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
              >
                {weightedTotal.toFixed(2)} / 5.00
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
