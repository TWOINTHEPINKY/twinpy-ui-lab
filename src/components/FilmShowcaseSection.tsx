import { useState } from 'react';
import { Film } from 'lucide-react';
import { BLADE_RUNNER_CONTENT, type DemoLocale, type FontMode } from '../data/sandboxData';

interface FilmShowcaseSectionProps {
  demoLocale: DemoLocale;
  fontMode: FontMode;
  glowPercent: number;
}

const POSTER_IMAGE_URL = '/src/assets/images/cinema_rainy_silhouette_1797167871032.jpg';

export function FilmShowcaseSection({
  demoLocale,
  fontMode,
  glowPercent,
}: FilmShowcaseSectionProps) {
  const [imageError, setImageError] = useState(false);
  const [textSize, setTextSize] = useState<'15' | '16' | '18'>('16');
  const content = BLADE_RUNNER_CONTENT[demoLocale];
  const glowAlpha = ((glowPercent / 100) * 0.42).toFixed(3);

  return (
    <section aria-labelledby="film-card-heading" className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p
            className="text-xs font-medium tracking-wider"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--text-muted-on-canvas)',
            }}
          >
            02 · Типографика и карточка
          </p>
          <h2
            id="film-card-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--text-on-canvas)',
              textWrap: 'balance',
            }}
          >
            Карточка фильма и образец текста
          </h2>
        </div>

        <p
          className="max-w-md text-sm leading-relaxed"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-muted-on-canvas)',
          }}
        >
          Оцените читаемость длинного абзаца рецензии при переключении между режимами «Везде Jura» и «Jura + Manrope».
        </p>
      </div>

      {/* Movie Card Container */}
      <article
        className="overflow-hidden rounded-2xl border transition-all duration-300"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--surface-shadow)',
        }}
      >
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left: Arthouse Cinema Still (3:4) */}
          <div className="relative min-h-[340px] overflow-hidden lg:col-span-5 lg:min-h-[480px]">
            {!imageError ? (
              <img
                src={POSTER_IMAGE_URL}
                alt={content.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
              />
            ) : (
              <div
                className="flex h-full min-h-[340px] w-full flex-col items-center justify-center gap-3 p-8 text-center"
                style={{
                  background:
                    'radial-gradient(circle at 30% 35%, rgba(232, 107, 168, 0.18), #120E1A 70%)',
                }}
              >
                <Film className="h-10 w-10" style={{ color: 'var(--accent)' }} />
                <span
                  className="text-sm font-medium"
                  style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
                >
                  {content.title}
                </span>
              </div>
            )}

            {/* Measured contrast scrim on edge */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1528] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#1C1528]/85"
              aria-hidden="true"
            />
          </div>

          {/* Right: Editorial Details & Typography Specimen */}
          <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div className="space-y-6">
              {/* Top row: Unboxed metadata & Rating */}
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="space-y-2">
                  <div
                    className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tracking-wide"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <span>{content.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{content.director}</span>
                    <span aria-hidden="true">·</span>
                    <span>{content.runtime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{content.cinematography}</span>
                  </div>

                  <h3
                    className="text-2xl font-bold tracking-tight sm:text-4xl"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'var(--text-primary)',
                      textWrap: 'balance',
                    }}
                  >
                    {content.title}
                  </h3>

                  <p
                    className="text-sm"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {content.originalTitle} · {content.country}
                  </p>
                </div>

                {/* Overall TWINPY Rating */}
                <div className="shrink-0 text-left sm:text-right">
                  <div
                    className="text-xs font-medium"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    Рейтинг TWINPY
                  </div>
                  <div
                    className="mt-1 text-4xl font-bold tracking-tight tabular-nums sm:text-5xl"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'var(--accent)',
                      textShadow: `0 0 22px rgba(232, 107, 168, ${glowAlpha})`,
                    }}
                  >
                    {content.rating}
                  </div>
                </div>
              </div>

              {/* Passport "Отдушины" (Unboxed editorial mood markers) */}
              <div
                className="border-y py-4"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-5">
                  <span
                    className="shrink-0 text-xs font-semibold tracking-wide"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'var(--accent)',
                    }}
                  >
                    {content.passportLabel}
                  </span>
                  <div
                    className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm sm:text-base"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {content.passportTags.map((tag, index) => (
                      <span key={tag} className="inline-flex items-center gap-3">
                        {index > 0 && (
                          <span
                            aria-hidden="true"
                            style={{ color: 'var(--accent)' }}
                          >
                            /
                          </span>
                        )}
                        <span className="border-b border-[#E86BA8]/35 pb-0.5">
                          {tag}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Review Specimen Paragraph */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4
                    className="text-xs font-semibold tracking-wide"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {content.reviewTitle}
                  </h4>

                  {/* Specimen font-size helper */}
                  <div
                    className="inline-flex items-center gap-1 rounded-md border p-0.5"
                    style={{
                      backgroundColor: '#120E1A',
                      borderColor: 'var(--border)',
                    }}
                    role="group"
                    aria-label="Размер шрифта рецензии"
                  >
                    {(['15', '16', '18'] as const).map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setTextSize(size)}
                        aria-pressed={textSize === size}
                        className="rounded px-2 py-0.5 text-[11px] font-medium tabular-nums transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
                        style={{
                          fontFamily: 'var(--font-display)',
                          backgroundColor:
                            textSize === size ? 'var(--bg-surface-elevated)' : 'transparent',
                          color: textSize === size ? 'var(--accent)' : 'var(--text-muted)',
                        }}
                      >
                        {size}px
                      </button>
                    ))}
                  </div>
                </div>

                <p
                  className="max-w-[65ch] leading-[1.72] transition-all duration-200"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: `${textSize}px`,
                    color: 'var(--text-primary)',
                    letterSpacing: fontMode === 'jura-only' ? '0.012em' : '0.005em',
                  }}
                >
                  {content.reviewBody}
                </p>
              </div>
            </div>

            {/* Active Font Readout Footer */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-xs"
              style={{
                borderColor: 'var(--border)',
                fontFamily: 'var(--font-display)',
                color: 'var(--text-muted)',
              }}
            >
              <span>
                Заголовки и цифры:{' '}
                <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Jura
                </strong>
              </span>
              <span>
                Наборный текст:{' '}
                <strong className="font-semibold" style={{ color: 'var(--accent)' }}>
                  {fontMode === 'jura-only' ? 'Jura (везде)' : 'Manrope (в тексте)'}
                </strong>
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">{textSize}px / 1.72</span>
              </span>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
