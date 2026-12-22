import { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown, RotateCcw } from 'lucide-react';
import {
  BLADE_RUNNER_CONTENT,
  BLADE_RUNNER_CRITERIA,
  BLADE_RUNNER_DOSSIER,
  type DemoLocale,
  type ThemeMode,
} from '../data/sandboxData';
import { Cassette3DAssembly } from './Cassette3DAssembly';
import { OpticalButton } from './OpticalControls';

interface CassettePageProps {
  theme: ThemeMode;
  haloPercent: number;
  demoLocale: DemoLocale;
}

function buildInitialBladeRunnerScores(): Record<string, number> {
  return Object.fromEntries(
    BLADE_RUNNER_CRITERIA.map((item) => [item.id, item.defaultScore])
  );
}

const PHASE_META = [
  { id: 1, range: [0, 0.2], targetProgress: 0.08, label: 'Прямой взгляд' },
  { id: 2, range: [0.2, 0.55], targetProgress: 0.48, label: 'Выезд вправо' },
  { id: 3, range: [0.55, 0.8], targetProgress: 0.72, label: 'Фокус на кассете' },
  { id: 4, range: [0.8, 1.01], targetProgress: 0.98, label: 'Досье и оценка' },
];

export function CassettePage({
  theme,
  haloPercent,
  demoLocale,
}: CassettePageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [isSharpFlat, setIsSharpFlat] = useState<boolean>(false);
  const [scores, setScores] = useState<Record<string, number>>(
    buildInitialBladeRunnerScores
  );

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isDesktop = viewportWidth >= 1024;
  // On desktop keep full 356x524 size (scale 1); scale down gracefully only on smaller screens
  const responsiveBaseScale =
    viewportWidth < 420
      ? 0.52
      : viewportWidth < 640
        ? 0.62
        : viewportWidth < 1024
          ? 0.76
          : 1;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 58px', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollPercent(Math.round(latest * 100));
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    setIsSharpFlat(latest >= 0.82);
  });

  // ==================== 4-PHASE HORIZONTAL EXTRACTION CHOREOGRAPHY ====================
  // Phase 1 (0–20%): Strictly straight at user (rotateY: 0deg, cassetteX: 0, cassetteZ: 0)
  // Phase 2 (20–55%): Case rotates sideways (-22deg) exposing open right edge, cassette slides horizontally RIGHT (+415px = +116%) staying strictly at Z=0 between -28px and +28px walls
  // Phase 3 (55–80%): ONLY AFTER exiting right edge, cassette steps forward (Z: 0 -> +40px -> -11px so front face lands at 0px), straightens (rotateY: -22 -> 0deg), while empty case shifts behind (Z: 0 -> -80px) and fades out (opacity -> 0)
  // Phase 4 (80–100%): Large 356x524 (scale: 1) cassette shifts left (~36–38% viewport width), right panel opens

  const assemblyRotateY = useTransform(
    smoothProgress,
    [0, 0.2, 0.32, 0.55, 0.78, 1],
    [0, 0, -22, -22, 0, 0]
  );

  // Cassette horizontal extraction to +116% (+415px) strictly inside Phase 2, then centers back in Phase 3
  const cassetteX = useTransform(
    smoothProgress,
    [0, 0.26, 0.55, 0.78, 1],
    [0, 0, 415, 0, 0]
  );

  // Cassette stays at exact Z=0 throughout Phase 1 & 2, steps to +40px only after clearing the box at 55%, then returns cleanly to front-face 0px (-11px center)
  const cassetteZ = useTransform(
    smoothProgress,
    [0, 0.55, 0.67, 0.8, 1],
    [0, 0, 40, -11, -11]
  );

  // Empty slipcase recedes behind cassette in Phase 3
  const caseZ = useTransform(
    smoothProgress,
    [0, 0.55, 0.78, 1],
    [0, 0, -80, -80]
  );

  const caseOpacity = useTransform(
    smoothProgress,
    [0, 0.55, 0.76, 1],
    [1, 1, 0, 0]
  );

  const reelScrollDeg = useTransform(smoothProgress, [0, 1], [0, 540]);

  // Keep assembly centered during horizontal extraction in Phase 2 (-185px), return to center in Phase 3, then shift left to ~36% screen width in Phase 4
  const phase4DesktopShiftX = -Math.round(
    Math.min(225, Math.max(165, viewportWidth * 0.14))
  );

  const stageShiftX = useTransform(
    smoothProgress,
    [0, 0.26, 0.55, 0.78, 0.8, 0.94, 1],
    [
      0,
      0,
      isDesktop ? -185 : -110,
      0,
      0,
      isDesktop ? phase4DesktopShiftX : 0,
      isDesktop ? phase4DesktopShiftX : 0,
    ]
  );

  const stageShiftY = useTransform(
    smoothProgress,
    [0, 0.8, 0.94, 1],
    [0, 0, isDesktop ? 0 : -155, isDesktop ? 0 : -155]
  );

  // On desktop keep scale 1 in Phase 4! Only scale on mobile when moving up for bottom sheet
  const stageScale = useTransform(
    smoothProgress,
    [0, 0.8, 0.94, 1],
    [1, 1, isDesktop ? 1 : 0.78, isDesktop ? 1 : 0.78]
  );

  const menuOpacity = useTransform(smoothProgress, [0, 0.8, 0.92, 1], [0, 0, 1, 1]);
  const menuSlideX = useTransform(
    smoothProgress,
    [0, 0.8, 0.94, 1],
    [isDesktop ? 44 : 0, isDesktop ? 44 : 0, 0, 0]
  );
  const menuSlideY = useTransform(
    smoothProgress,
    [0, 0.8, 0.94, 1],
    [isDesktop ? 0 : 40, isDesktop ? 0 : 40, 0, 0]
  );

  const promptOpacity = useTransform(smoothProgress, [0, 0.14], [1, 0]);
  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  const content = BLADE_RUNNER_CONTENT[demoLocale];
  const dossier = BLADE_RUNNER_DOSSIER[demoLocale];
  const haloAlpha = ((haloPercent / 100) * 0.44).toFixed(3);

  const weightedTotal = useMemo(() => {
    const sum = BLADE_RUNNER_CRITERIA.reduce((acc, item) => {
      const value = scores[item.id] ?? item.defaultScore;
      return acc + value * item.weight;
    }, 0);
    return Math.round(sum * 100) / 100;
  }, [scores]);

  const updateCriterion = (id: string, nextValue: number) => {
    const clamped = Math.min(5, Math.max(1, Math.round(nextValue * 20) / 20));
    setScores((prev) => ({ ...prev, [id]: clamped }));
  };

  const resetScores = () => {
    setScores(buildInitialBladeRunnerScores());
  };

  const jumpToProgress = (targetProgress: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top - 58;
    const maxScrollable = el.offsetHeight - window.innerHeight + 58;
    if (maxScrollable <= 0) return;
    const targetY = Math.max(0, containerTop + maxScrollable * targetProgress);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const activePhase =
    PHASE_META.find(
      (phase) =>
        scrollPercent / 100 >= phase.range[0] && scrollPercent / 100 < phase.range[1]
    ) ?? PHASE_META[3];

  const isMenuInteractive = scrollPercent >= 82;

  return (
    <div
      ref={containerRef}
      className="relative h-[340vh] antialiased"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {/* Sticky Centered 3D Stage */}
      <div
        className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden pt-[100px] pb-16 sm:pt-[92px] xl:pt-[60px]"
        style={{ perspective: isSharpFlat ? 'none' : '1400px' }}
      >
        {/* Subtle ambient radial vignette behind the 3D object */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background:
              theme === 'dark'
                ? `radial-gradient(circle at 50% 48%, rgba(232, 107, 168, ${((haloPercent / 100) * 0.16).toFixed(3)}) 0%, rgba(28, 21, 40, 0.25) 45%, transparent 72%)`
                : `radial-gradient(circle at 50% 48%, rgba(232, 107, 168, ${((haloPercent / 100) * 0.18).toFixed(3)}) 0%, rgba(28, 21, 40, 0.05) 48%, transparent 74%)`,
          }}
          aria-hidden="true"
        />

        {/* Phase 1 Intro Title + 1-line Hint (fades smoothly once scroll starts) */}
        <motion.div
          style={{ opacity: promptOpacity }}
          className="pointer-events-none absolute inset-x-4 top-[110px] z-20 mx-auto flex max-w-xl flex-col items-center gap-2.5 text-center sm:top-[104px] xl:top-[76px]"
        >
          <div className="space-y-1">
            <h1
              className="text-xl font-bold tracking-tight sm:text-2xl"
              style={{ color: 'var(--text-on-canvas)' }}
            >
              4. 3D-Кассета
            </h1>
            <p
              className="text-xs leading-relaxed sm:text-sm"
              style={{ color: 'var(--text-muted-on-canvas)' }}
            >
              Листайте вниз: футляр раскроется вправо, кассета выедет на первый план и откроет досье с оценкой.
            </p>
          </div>
          <span className="twinpy-matte-plastic inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold text-[#F2E4EE]">
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#E86BA8]" />
            <span>Листайте вниз</span>
          </span>
        </motion.div>

        {/* 3D Cassette & Slipcase Stage Wrapper */}
        <motion.div
          className="relative z-10 flex items-center justify-center"
          style={{
            transformStyle: isSharpFlat ? 'flat' : 'preserve-3d',
            x: stageShiftX,
            y: stageShiftY,
            scale: stageScale,
          }}
        >
          <div
            style={{
              transform:
                responsiveBaseScale === 1
                  ? 'none'
                  : `scale(${responsiveBaseScale})`,
              transformStyle: isSharpFlat ? 'flat' : 'preserve-3d',
            }}
          >
            <Cassette3DAssembly
              demoLocale={demoLocale}
              glowPercent={haloPercent}
              isSharpFlat={isSharpFlat}
              assemblyRotateY={assemblyRotateY}
              caseZ={caseZ}
              caseOpacity={caseOpacity}
              cassetteX={cassetteX}
              cassetteZ={cassetteZ}
              reelScrollDeg={reelScrollDeg}
            />
          </div>
        </motion.div>

        {/* Phase 4: Full Movie Menu in Soft Phase 2A Matte Plastic (Right on Desktop, Bottom on Mobile) */}
        <motion.aside
          aria-label="Досье фильма и интерактивная оценка"
          style={{
            opacity: menuOpacity,
            x: menuSlideX,
            y: menuSlideY,
            pointerEvents: isMenuInteractive ? 'auto' : 'none',
          }}
          className="twinpy-matte-plastic absolute inset-x-4 bottom-20 z-20 mx-auto max-h-[52vh] overflow-y-auto rounded-[28px] p-5 sm:inset-x-6 lg:inset-x-auto lg:top-[calc(50%+6px)] lg:right-[max(1.5rem,calc((100vw-1280px)/2))] lg:bottom-auto lg:max-h-[calc(100vh-152px)] lg:w-[min(590px,46vw)] lg:-translate-y-1/2 lg:p-7"
        >
          <div className="space-y-5">
            {/* Dossier Header & Live TWINPY Score */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A58CA8]">
                  <span>{content.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{content.director}</span>
                  <span aria-hidden="true">·</span>
                  <span>{content.runtime}</span>
                </div>

                <h2 className="text-xl font-bold tracking-tight text-[#F2E4EE] sm:text-2xl">
                  {content.title}
                </h2>

                {/* Soft Rounded Passport "Отдушины" Chips */}
                <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs">
                  <span className="font-semibold text-[#E86BA8]">
                    {dossier.passportLabel}:
                  </span>
                  {dossier.passportTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#120E1A]/80 px-3 py-1 text-xs font-medium text-[#F2E4EE]"
                      style={{
                        boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.1)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="shrink-0 rounded-2xl bg-[#120E1A]/75 px-4 py-2.5 text-left sm:text-right">
                <div className="text-[11px] font-medium text-[#A58CA8]">
                  {dossier.scoringLabel}
                </div>
                <div
                  className="text-3xl font-bold leading-tight tabular-nums text-[#E86BA8] sm:text-4xl"
                  style={{
                    textShadow: `0 0 22px rgba(232, 107, 168, ${haloAlpha})`,
                  }}
                >
                  {weightedTotal.toFixed(2)}
                </div>
              </div>
            </div>

            {/* Synopsis */}
            <div className="space-y-1.5 rounded-2xl bg-[#120E1A]/65 p-4">
              <h3 className="text-xs font-semibold tracking-wide text-[#A58CA8]">
                {dossier.synopsisLabel}
              </h3>
              <p className="text-sm leading-relaxed text-[#F2E4EE]/92">
                {dossier.synopsis}
              </p>
            </div>

            {/* Cast */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-semibold tracking-wide text-[#A58CA8]">
                {dossier.castLabel}
              </h3>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {dossier.cast.map((actor) => (
                  <div
                    key={actor.name}
                    className="rounded-2xl bg-[#120E1A]/65 px-3 py-2"
                  >
                    <div className="truncate text-xs font-semibold text-[#F2E4EE]">
                      {actor.name}
                    </div>
                    <div className="truncate text-[11px] text-[#A58CA8]">
                      {actor.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 8-Slider Interactive TWINPY Calculator */}
            <div className="space-y-3.5 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-semibold tracking-wide text-[#A58CA8]">
                  Интерактивная оценка TWINPY (шаг 0.05)
                </h3>
                <OpticalButton
                  onClick={resetScores}
                  className="rounded-full px-3.5 py-1.5 text-[11px] font-semibold"
                >
                  <RotateCcw className="h-3 w-3 text-[#E86BA8]" />
                  <span>Сбросить (4.78)</span>
                </OpticalButton>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {BLADE_RUNNER_CRITERIA.map((criterion) => {
                  const value = scores[criterion.id] ?? criterion.defaultScore;
                  const fillPercent = ((value - 1) / 4) * 100;
                  const weightPct = Math.round(criterion.weight * 100);

                  return (
                    <div
                      key={criterion.id}
                      className="space-y-1.5 rounded-2xl bg-[#120E1A]/65 p-3"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <label
                          htmlFor={`cassette-slider-${criterion.id}`}
                          className="text-xs font-semibold text-[#F2E4EE]"
                        >
                          {criterion.label[demoLocale]}{' '}
                          <span className="font-normal tabular-nums text-[#A58CA8]">
                            {weightPct}%
                          </span>
                        </label>
                        <span className="text-xs font-bold tabular-nums text-[#E86BA8]">
                          {value.toFixed(2)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <OpticalButton
                          onClick={() => updateCriterion(criterion.id, value - 0.05)}
                          disabled={value <= 1}
                          aria-label={`Уменьшить ${criterion.label[demoLocale]}`}
                          className="h-7 w-7 shrink-0 rounded-full text-xs font-semibold disabled:opacity-35"
                        >
                          −
                        </OpticalButton>
                        <input
                          id={`cassette-slider-${criterion.id}`}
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
                            background: `linear-gradient(to right, #E86BA8 0%, #E86BA8 ${fillPercent}%, #281E38 ${fillPercent}%, #281E38 100%)`,
                          }}
                        />
                        <OpticalButton
                          onClick={() => updateCriterion(criterion.id, value + 0.05)}
                          disabled={value >= 5}
                          aria-label={`Увеличить ${criterion.label[demoLocale]}`}
                          className="h-7 w-7 shrink-0 rounded-full text-xs font-semibold disabled:opacity-35"
                        >
                          +
                        </OpticalButton>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.aside>

        {/* Scroll Progress Indicator & Gliding Phase Dock */}
        <div className="pointer-events-auto absolute inset-x-4 bottom-3 z-30 mx-auto max-w-[780px] sm:bottom-4">
          <div
            className="twinpy-matte-plastic flex flex-wrap items-center justify-between gap-3 rounded-full px-5 py-2.5 backdrop-blur-xl"
            style={{
              backgroundColor: 'rgba(28, 21, 40, 0.88)',
            }}
          >
            <div className="flex items-center gap-2.5 text-xs">
              <span className="font-semibold tabular-nums text-[#E86BA8]">
                Фаза {activePhase.id}/4
              </span>
              <span className="hidden font-medium text-[#F2E4EE] sm:inline">
                {activePhase.label}
              </span>
            </div>

            <div className="flex flex-1 items-center gap-3">
              <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-[#120E1A]">
                <motion.div
                  className="h-full origin-left rounded-full"
                  style={{
                    scaleX: progressBarScaleX,
                    backgroundColor: '#E86BA8',
                    boxShadow: `0 0 12px rgba(232, 107, 168, ${haloAlpha})`,
                  }}
                />
              </div>

              <div
                className="twinpy-lens-group hidden md:inline-flex"
                role="group"
                aria-label="Переход к фазе скролла"
              >
                {PHASE_META.map((phase) => {
                  const isCurrent = activePhase.id === phase.id;
                  return (
                    <button
                      key={phase.id}
                      type="button"
                      onClick={() => jumpToProgress(phase.targetProgress)}
                      className="relative z-10 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
                      style={{
                        color: isCurrent ? '#F2E4EE' : '#A58CA8',
                      }}
                      title={phase.label}
                    >
                      {isCurrent && (
                        <motion.span
                          layoutId="cassette-phase-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                          className="twinpy-lens-indicator absolute inset-0 -z-10"
                        />
                      )}
                      <span>{phase.id}</span>
                    </button>
                  );
                })}
              </div>

              <span className="w-10 text-right text-xs font-bold tabular-nums text-[#F2E4EE]">
                {scrollPercent}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
