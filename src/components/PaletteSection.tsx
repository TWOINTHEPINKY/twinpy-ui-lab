import { Check, Copy } from 'lucide-react';
import { getThemeSwatches, type ThemeMode } from '../data/sandboxData';

interface PaletteSectionProps {
  theme: ThemeMode;
  glowPercent: number;
  copiedToken: string | null;
  onCopyValue: (token: string, value: string) => void;
}

export function PaletteSection({
  theme,
  glowPercent,
  copiedToken,
  onCopyValue,
}: PaletteSectionProps) {
  const swatches = getThemeSwatches(theme, glowPercent);

  return (
    <section aria-labelledby="palette-heading" className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p
            className="text-xs font-medium tracking-wider"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--text-muted-on-canvas)',
            }}
          >
            01 · Дизайн-токены
          </p>
          <h2
            id="palette-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--text-on-canvas)',
              textWrap: 'balance',
            }}
          >
            Палитра в действии
          </h2>
        </div>

        <p
          className="max-w-md text-sm leading-relaxed transition-colors duration-300"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-muted-on-canvas)',
          }}
        >
          {theme === 'dark'
            ? 'Тёмная тема по умолчанию: мягкий сливовый полумрак и тёплое розовое свечение. Нажмите на любой образец, чтобы скопировать значение.'
            : 'Светлая тема: чистый лилово-белый холст с тёмно-фиолетовыми блоками #1C1528, где все внутренние акценты сохраняют исходную формулу.'}
        </p>
      </div>

      {/* Swatches Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {swatches.map((swatch) => {
          const isCopied = copiedToken === swatch.id;

          return (
            <button
              key={swatch.id}
              type="button"
              onClick={() => onCopyValue(swatch.id, swatch.copyValue)}
              className="group relative flex flex-col justify-between overflow-hidden rounded-xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86BA8]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: isCopied ? 'var(--accent)' : 'var(--border)',
                boxShadow: isCopied
                  ? `0 10px 28px rgba(28, 21, 40, 0.24), var(--glow)`
                  : 'var(--surface-shadow)',
              }}
            >
              {/* Visual Preview Bar */}
              <div className="mb-4 flex items-center justify-between gap-3">
                {swatch.previewType === 'solid' && (
                  <div
                    className="h-12 w-full rounded-lg border transition-transform duration-200 group-hover:scale-[1.01]"
                    style={{
                      backgroundColor: swatch.value,
                      borderColor: 'rgba(242, 228, 238, 0.14)',
                    }}
                  />
                )}
                {swatch.previewType === 'border' && (
                  <div
                    className="flex h-12 w-full items-center justify-center rounded-lg border-2"
                    style={{
                      backgroundColor: '#120E1A',
                      borderColor: swatch.value,
                    }}
                  >
                    <span
                      className="text-xs"
                      style={{ fontFamily: 'var(--font-display)', color: 'var(--text-muted)' }}
                    >
                      1px hairline
                    </span>
                  </div>
                )}
                {swatch.previewType === 'glow' && (
                  <div
                    className="flex h-12 w-full items-center justify-center rounded-lg border"
                    style={{
                      backgroundColor: '#120E1A',
                      borderColor: 'rgba(232, 107, 168, 0.28)',
                      boxShadow: swatch.value,
                    }}
                  >
                    <span
                      className="h-2.5 w-20 rounded-full transition-all duration-200"
                      style={{
                        backgroundColor: 'var(--accent)',
                        boxShadow: swatch.value,
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Token Info */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-sm font-semibold"
                    style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
                  >
                    {swatch.nameRu}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 text-xs transition-colors duration-150"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: isCopied ? 'var(--accent)' : 'var(--text-muted)',
                    }}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Скопировано</span>
                      </>
                    ) : (
                      <Copy className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100" />
                    )}
                  </span>
                </div>

                <p
                  className="line-clamp-2 min-h-[2.4rem] text-xs leading-relaxed"
                  style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
                >
                  {swatch.roleRu}
                </p>

                <div className="flex items-center justify-between border-t pt-2.5" style={{ borderColor: 'var(--border)' }}>
                  <code
                    className="text-[11px]"
                    style={{ fontFamily: 'var(--font-display)', color: 'var(--text-muted)' }}
                  >
                    {swatch.token}
                  </code>
                  <code
                    className="max-w-[58%] truncate text-xs font-semibold tabular-nums"
                    style={{ fontFamily: 'var(--font-display)', color: 'var(--accent)' }}
                    title={swatch.value}
                  >
                    {swatch.value}
                  </code>
                </div>
              </div>
            </button>
          );
        })}

        {/* Live Theme Architecture Comparison Card */}
        <div
          className="flex flex-col justify-between rounded-xl border p-4 transition-colors duration-300"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border)',
            boxShadow: 'var(--surface-shadow)',
          }}
        >
          <div className="space-y-2">
            <span
              className="text-xs font-medium"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--accent)' }}
            >
              Контраст-формула
            </span>
            <p
              className="text-sm font-semibold leading-snug"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
            >
              {theme === 'dark' ? 'Ночной кинозал' : 'Дневная бумага + тёмные панели'}
            </p>
            <p
              className="text-xs leading-relaxed"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)' }}
            >
              {theme === 'dark'
                ? 'Поверхность #1C1528 мягко приподнята над фоном #120E1A и подсвечена розовым ореолом.'
                : 'На светлом холсте #F6F4F9 карточки остаются #1C1528, поэтому неон #E86BA8 не выцветает.'}
            </p>
          </div>

          {/* Mini specimen strip */}
          <div
            className="mt-4 flex items-center justify-between rounded-lg border px-3 py-2.5 transition-colors duration-300"
            style={{
              backgroundColor: 'var(--bg-main)',
              borderColor: theme === 'dark' ? 'var(--border)' : 'rgba(28, 21, 40, 0.14)',
            }}
          >
            <span
              className="text-xs font-semibold"
              style={{
                fontFamily: 'var(--font-display)',
                color: 'var(--text-on-canvas)',
              }}
            >
              Текст на фоне
            </span>
            <span
              className="rounded px-2 py-0.5 text-xs font-semibold"
              style={{
                fontFamily: 'var(--font-display)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--accent)',
                boxShadow: 'var(--glow)',
              }}
            >
              #1C1528
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
