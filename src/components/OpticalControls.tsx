import { type ReactNode, useCallback } from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';

interface OpticalButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode;
  variant?: 'default' | 'primary';
  onCanvas?: boolean;
  active?: boolean;
  className?: string;
}

export function OpticalButton({
  children,
  variant = 'default',
  onCanvas = false,
  active = false,
  className = '',
  onPointerMove,
  ...rest
}: OpticalButtonProps) {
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
      whileHover={{ scale: 1.028 }}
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

export function IconStop() {
  return (
    <svg viewBox="0 0 18 18" className="h-3.5 w-3.5 shrink-0" fill="currentColor" aria-hidden="true">
      <rect x="4" y="4" width="10" height="10" rx="1.4" />
    </svg>
  );
}
