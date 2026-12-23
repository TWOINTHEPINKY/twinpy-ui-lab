import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Film, Sparkles } from 'lucide-react';
import { HOME_SEARCH_MOCK_FILMS, type ThemeMode } from '../data/sandboxData';
import { IconPlay, LensButton } from './OpticalControls';

interface HomeTabProps {
  theme: ThemeMode;
  haloPercent: number;
  onOpenCassetteTab: () => void;
}

const NOISE_BAR_HEIGHTS = [16, 28, 12, 34, 20, 38, 14, 30, 22, 36, 15, 26, 18];

export function HypnoticTeaserCard({
  kind,
  title,
  subtitle,
  haloRatio,
}: {
  kind: 'quiet' | 'pact';
  title: string;
  subtitle: string;
  haloRatio: number;
}) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 14,
      mx: px * 100,
      my: py * 100,
    });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={() => setHovered((prev) => !prev)}
      animate={{
        rotateX: tilt.rx,
        rotateY: tilt.ry,
        scale: hovered ? 1.015 : 1,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      style={{ transformStyle: 'preserve-3d', perspective: 900 }}
      className="twinpy-matte-plastic relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:p-7 cursor-pointer"
    >
      {/* Dynamic Sliding Specular Sheen */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0.35,
          background: `radial-gradient(240px circle at ${tilt.mx}% ${tilt.my}%, rgba(242, 228, 238, 0.14) 0%, rgba(232, 107, 168, 0.08) 40%, transparent 75%)`,
        }}
        aria-hidden="true"
      />

      {/* Interactive Center Animation Stage */}
      <div className="relative flex h-32 items-center justify-center rounded-2xl bg-[#120E1A]/80 px-6">
        {kind === 'quiet' ? (
          /* «Тихий Твинпи» — Укрощение шума into serene horizon + circle of silence */
          <div className="relative flex h-full w-full items-center justify-center">
            <div className="flex items-center justify-center gap-2">
              {NOISE_BAR_HEIGHTS.map((h, idx) => (
                <motion.span
                  key={idx}
                  initial={false}
                  animate={
                    hovered
                      ? {
                          height: 2,
                          width: 14,
                          y: 0,
                          opacity: 0.9,
                          backgroundColor: '#E86BA8',
                        }
                      : {
                          height: [h, Math.max(8, 40 - h), h],
                          width: 4,
                          y: [
                            idx % 2 === 0 ? -4 : 4,
                            idx % 2 === 0 ? 5 : -5,
                            idx % 2 === 0 ? -4 : 4,
                          ],
                          opacity: [0.42, 0.85, 0.42],
                          backgroundColor: '#A58CA8',
                        }
                  }
                  transition={
                    hovered
                      ? { duration: 0.48, ease: [0.16, 1, 0.3, 1] }
                      : {
                          duration: 1.4 + (idx % 4) * 0.25,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                  className="rounded-full"
                />
              ))}
            </div>

            {/* Horizon Line & Circle of Silence */}
            <motion.div
              initial={false}
              animate={{
                scaleX: hovered ? 1 : 0.2,
                opacity: hovered ? 1 : 0,
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-x-8 h-[2px] rounded-full bg-[#E86BA8]"
              style={{
                boxShadow: `0 0 18px rgba(232, 107, 168, ${(0.5 + 0.4 * haloRatio).toFixed(2)})`,
              }}
            />
            <motion.div
              initial={false}
              animate={{
                scale: hovered ? 1 : 0.45,
                opacity: hovered ? 1 : 0,
              }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="pointer-events-none absolute h-12 w-12 rounded-full bg-[#1C1528]/90"
              style={{
                boxShadow: `inset 0 0 0 2px #E86BA8, 0 0 24px rgba(232, 107, 168, ${(
                  0.55 * haloRatio
                ).toFixed(2)})`,
              }}
            />
          </div>
        ) : (
          /* «Pinky Pact» — Two glowing orbits pulling together & interlocking on hover */
          <div className="relative flex h-full w-full items-center justify-center">
            <motion.div
              initial={false}
              animate={{
                x: hovered ? -12 : -32,
                scale: hovered ? 1.08 : 0.94,
                rotate: hovered ? 24 : 0,
              }}
              transition={{ type: 'spring', stiffness: 240, damping: 20 }}
              className="relative h-16 w-16 rounded-full"
              style={{
                boxShadow: `inset 0 0 0 2.5px #E86BA8, 0 0 24px rgba(232, 107, 168, ${(
                  0.45 +
                  0.35 * haloRatio
                ).toFixed(2)})`,
              }}
            />
            <motion.div
              initial={false}
              animate={{
                x: hovered ? 12 : 32,
                scale: hovered ? 1.08 : 0.94,
                rotate: hovered ? -24 : 0,
              }}
              transition={{ type: 'spring', stiffness: 240, damping: 20 }}
              className="relative h-16 w-16 rounded-full"
              style={{
                boxShadow:
                  'inset 0 0 0 2.5px #F2E4EE, 0 0 20px rgba(242, 228, 238, 0.35)',
              }}
            />
            <motion.span
              initial={false}
              animate={{
                scale: hovered ? 1 : 0,
                opacity: hovered ? 1 : 0,
              }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="pointer-events-none absolute h-3.5 w-3.5 rounded-full bg-[#E86BA8]"
              style={{ boxShadow: '0 0 18px #E86BA8' }}
            />
          </div>
        )}
      </div>

      <div className="relative z-10 mt-5 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xl font-bold text-[#F2E4EE]">{title}</h3>
          <span className="text-[11px] font-semibold text-[#E86BA8]">
            {hovered ? 'Активно' : 'Наведите курсор'}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-[#A58CA8]">{subtitle}</p>
      </div>
    </motion.div>
  );
}

export function HomeTab({
  theme,
  haloPercent,
  onOpenCassetteTab,
}: HomeTabProps) {
  const [waveOpen, setWaveOpen] = useState(false);
  const haloRatio = haloPercent / 100;

  useEffect(() => {
    if (!waveOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setWaveOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [waveOpen]);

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
          tWinpy · Главная страница
        </p>
        <h1
          className="text-3xl font-bold tracking-tight sm:text-5xl"
          style={{ color: 'var(--text-on-canvas)', textWrap: 'balance' }}
        >
          Превью Главной, волна поиска и тизеры
        </h1>
        <p
          className="text-sm leading-relaxed sm:text-base"
          style={{ color: 'var(--text-muted-on-canvas)' }}
        >
          Стеклянно-контурная типографика Oi, четыре строфы Fraunces, VHS-поиск с неоновой iPhone-волной и гипнотические 3D-карточки тизеров.
        </p>
      </section>

      {/* 1. Interactive Home Preview: Oi + 4 Fraunces Lines + VHS Search Bar + Pink iPhone Wave */}
      <section aria-labelledby="home-preview-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="home-preview-heading"
            className="text-2xl font-bold tracking-tight"
            style={{ color: 'var(--text-on-canvas)' }}
          >
            Сцена Главной страницы
          </h2>
          <span className="text-xs" style={{ color: 'var(--text-muted-on-canvas)' }}>
            Нажми на строку поиска или PLAY ▷ — и Escape для возврата
          </span>
        </div>

        <div className="twinpy-matte-plastic relative overflow-hidden rounded-[28px] p-6 sm:p-12">
          <motion.div
            initial={false}
            animate={{
              opacity: waveOpen ? 0.14 : 1,
              scale: waveOpen ? 0.97 : 1,
              filter: waveOpen ? 'blur(4px)' : 'blur(0px)',
            }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto flex max-w-2xl flex-col items-center text-center"
          >
            <div className="twinpy-oi-glass text-3xl leading-tight tracking-wide sm:text-5xl">
              Grapple your pinkies
            </div>

            {/* 4 Poetic Editorial Lines in Fraunces */}
            <div
              className="mt-5 space-y-1 text-sm italic leading-relaxed text-[#F2E4EE]/88 sm:text-base"
              style={{ fontFamily: 'var(--font-fraunces)' }}
            >
              <p>Собирай полку фильмов, к которым возвращаешься под дождём.</p>
              <p>Храни тёплые детали, голоса и кадры без суеты и шума.</p>
              <p>Ставь точную оценку с шагом ноль-пять по отклику сердца.</p>
              <p>Делись тихим киноритуалом с теми, кто с тобой на одной волне.</p>
            </div>

            {/* VHS Search Bar Trigger */}
            <div className="mt-8 w-full max-w-xl">
              <div
                onClick={() => setWaveOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setWaveOpen(true);
                  }
                }}
                className="flex flex-wrap items-center justify-between gap-3 rounded-full bg-[#120E1A]/90 p-2 pl-5 transition-transform duration-200 hover:scale-[1.01] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
                style={{
                  boxShadow: `inset 0 1px 0 rgba(242, 228, 238, 0.12), 0 14px 34px rgba(8, 5, 14, 0.52), 0 0 28px rgba(232, 107, 168, ${(
                    0.26 * haloRatio
                  ).toFixed(2)})`,
                }}
              >
                <span className="text-left text-xs font-medium text-[#A58CA8] sm:text-sm">
                  Вставь кассету и нажми PLAY
                </span>

                <LensButton
                  variant="primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    setWaveOpen(true);
                  }}
                  className="rounded-full px-5 py-2.5 text-xs font-bold tracking-wider"
                >
                  <span className="text-[#E86BA8]">
                    <IconPlay />
                  </span>
                  <span>PLAY ▷</span>
                </LensButton>
              </div>
            </div>
          </motion.div>

          {/* Expanding Neon-Pink iPhone Wave & Clean Mock Results Overlay */}
          <AnimatePresence>
            {waveOpen && (
              <motion.div
                initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0% round 24px)' }}
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)' }}
                exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0% round 24px)' }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 z-20 flex flex-col justify-between overflow-y-auto rounded-[28px] p-6 sm:p-8"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(232, 107, 168, 0.24) 0%, rgba(28, 21, 40, 0.97) 26%, #161022 100%)',
                  boxShadow:
                    'inset 0 2px 0 rgba(232, 107, 168, 0.55), inset 0 24px 50px rgba(232, 107, 168, 0.16)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#E86BA8]">
                    <Sparkles className="h-4 w-4" />
                    <span>Моковая выдача · 3 культовых фильма</span>
                  </div>
                  <LensButton
                    onClick={() => setWaveOpen(false)}
                    className="rounded-full px-4 py-2 text-xs font-semibold"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 text-[#E86BA8]" />
                    <span>Назад (Esc)</span>
                  </LensButton>
                </div>

                <div className="my-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {HOME_SEARCH_MOCK_FILMS.map((film, idx) => (
                    <motion.div
                      key={film.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.12 + idx * 0.07,
                        duration: 0.42,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex flex-col justify-between gap-3 rounded-2xl bg-[#120E1A]/85 p-4"
                      style={{
                        boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.1)',
                      }}
                    >
                      <div className="space-y-2">
                        <div className="relative h-24 overflow-hidden rounded-xl">
                          <img
                            src={film.poster}
                            alt={film.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-center"
                          />
                          <span className="absolute top-2 right-2 rounded-full bg-[#1C1528]/90 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#E86BA8]">
                            {film.score}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-[#F2E4EE]">{film.title}</h3>
                        <p className="text-[11px] text-[#A58CA8]">
                          {film.year} · {film.director} · {film.runtime}
                        </p>
                        <p className="text-xs leading-relaxed text-[#F2E4EE]/80">{film.note}</p>
                      </div>

                      <LensButton
                        variant="primary"
                        onClick={onOpenCassetteTab}
                        className="w-full rounded-full py-2 text-[11px] font-semibold"
                      >
                        <Film className="h-3.5 w-3.5 text-[#E86BA8]" />
                        <span>Открыть кассету</span>
                      </LensButton>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 2. Two Interactive 3D HypnoticTeaserCards */}
      <section aria-labelledby="teaser-cards-heading" className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="teaser-cards-heading"
            className="text-2xl font-bold tracking-tight"
            style={{ color: 'var(--text-on-canvas)' }}
          >
            3D-карточки HypnoticTeaserCard
          </h2>
          <span className="text-xs" style={{ color: 'var(--text-muted-on-canvas)' }}>
            {theme === 'light'
              ? '3D-наклон и скользящий блик на велюре #ECE3E6'
              : '3D-наклон за курсором и живая внутренняя анимация'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <HypnoticTeaserCard
            kind="quiet"
            title="Тихий Твинпи"
            subtitle="«Укрощение шума»: при наведении дрожащие полосы помех успокаиваются в ровную неоново-розовую линию горизонта с кругом тишины."
            haloRatio={haloRatio}
          />
          <HypnoticTeaserCard
            kind="pact"
            title="Pinky Pact"
            subtitle="Две светящиеся орбиты плавно притягиваются друг к другу и сцепляются в центре при наведении."
            haloRatio={haloRatio}
          />
        </div>
      </section>
    </div>
  );
}
