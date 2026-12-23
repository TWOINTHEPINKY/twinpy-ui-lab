import { type ReactNode, useCallback } from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';

interface LensButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode;
  variant?: 'default' | 'primary';
  onCanvas?: boolean;
  active?: boolean;
  className?: string;
}

export function LensButton({
  children,
  variant = 'default',
  onCanvas = false,
  active = false,
  className = '',
  onPointerMove,
  ...rest
}: LensButtonProps) {
  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`);
      e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`);
      onPointerMove?.(e);
    },
    [onPointerMove]
  );

  return (
    <motion.button
      type="button"
      onPointerMove={handlePointerMove}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.94, y: 1.5 }}
      transition={{ type: 'spring', stiffness: 460, damping: 25, mass: 0.6 }}
      className={[
        'twinpy-lens-btn',
        variant === 'primary' ? 'twinpy-lens-primary' : '',
        onCanvas ? 'twinpy-lens-on-canvas' : '',
        active ? 'twinpy-lens-active' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}

export const OpticalButton = LensButton;

interface LensLinkProps {
  href: string;
  children: ReactNode;
  variant?: 'default' | 'primary';
  onCanvas?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function LensLink({
  href,
  children,
  variant = 'default',
  onCanvas = false,
  className = '',
  ariaLabel,
}: LensLinkProps) {
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`);
  }, []);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.95, y: 1 }}
      transition={{ type: 'spring', stiffness: 460, damping: 25, mass: 0.6 }}
      className={[
        'twinpy-lens-btn',
        variant === 'primary' ? 'twinpy-lens-primary' : '',
        onCanvas ? 'twinpy-lens-on-canvas' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.a>
  );
}

export interface SegmentedOption<T extends string> {
  id: T;
  label: string;
  shortLabel?: string;
}

interface LensSegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (next: T) => void;
  layoutId: string;
  ariaLabel: string;
  onCanvas?: boolean;
  className?: string;
  itemClassName?: string;
}

export function LensSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  ariaLabel,
  onCanvas = false,
  className = '',
  itemClassName = 'px-4 py-2 text-xs',
}: LensSegmentedControlProps<T>) {
  return (
    <div
      className={`twinpy-lens-group ${
        onCanvas ? 'twinpy-lens-group-on-canvas' : ''
      } ${className}`}
      role="tablist"
      aria-label={ariaLabel}
    >
      {options.map((opt) => {
        const isActive = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(opt.id)}
            className={`relative z-10 whitespace-nowrap rounded-full font-semibold tracking-[0.03em] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8] ${itemClassName}`}
            style={{ color: isActive ? '#F2E4EE' : '#A58CA8' }}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 28, mass: 0.72 }}
                className="twinpy-lens-indicator absolute inset-0 -z-10"
              />
            )}
            {opt.shortLabel ? (
              <>
                <span className="sm:hidden">{opt.shortLabel}</span>
                <span className="hidden sm:inline">{opt.label}</span>
              </>
            ) : (
              <span>{opt.label}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* Minimalist crisp VHS & cinema optical SVG icons */
export function IconPlay() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M4.2 3.1L12.6 8L4.2 12.9V3.1Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconRec() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="4.2" fill="currentColor" />
    </svg>
  );
}

export function IconEject() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
      <path
        d="M8 3.2L12.8 9.2H3.2L8 3.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M3.2 12.4H12.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconRew() {
  return (
    <svg viewBox="0 0 18 18" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M8.5 4.2L2.5 9L8.5 13.8V4.2ZM15.5 4.2L9.5 9L15.5 13.8V4.2Z" />
    </svg>
  );
}

export function IconFf() {
  return (
    <svg viewBox="0 0 18 18" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M2.5 4.2L8.5 9L2.5 13.8V4.2ZM9.5 4.2L15.5 9L9.5 13.8V4.2Z" />
    </svg>
  );
}

export function IconPause() {
  return (
    <svg viewBox="0 0 18 18" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <rect x="4.5" y="4" width="3" height="10" rx="0.9" />
      <rect x="10.5" y="4" width="3" height="10" rx="0.9" />
    </svg>
  );
}
