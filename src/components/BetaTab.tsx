import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import type { ThemeMode } from '../data/sandboxData';
import {
  IconPlay,
  IconRec,
  LensButton,
  LensLink,
  LensSegmentedControl,
  type SegmentedOption,
} from './OpticalControls';

const TG_CHAT_URL = 'https://t.me/+_RKiL3QQH_c3MmRi';
const TG_CHANNEL_URL = 'https://t.me/twinpy';
const YOUTUBE_URL = 'https://www.youtube.com/@twinpy';

type StageVisualMode = 'mercury' | 'orbits' | 'waves';
type FeedbackCategory = 'idea' | 'bug' | 'design';
type FeedbackSection = 'Бета' | 'Темы' | 'Главная' | '3Д кассета' | 'Профиль' | 'Весь сайт';

const STAGE_MODE_OPTIONS: SegmentedOption<StageVisualMode>[] = [
  { id: 'mercury', label: 'Ртуть' },
  { id: 'orbits', label: 'Орбиты' },
  { id: 'waves', label: 'Волны' },
];

const FEEDBACK_CATEGORY_OPTIONS: SegmentedOption<FeedbackCategory>[] = [
  { id: 'idea', label: '💡 Идея', shortLabel: '💡 Идея' },
  { id: 'bug', label: '🐞 Баг', shortLabel: '🐞 Баг' },
  { id: 'design', label: '✨ Дизайн', shortLabel: '✨ Дизайн' },
];

const FEEDBACK_SECTIONS: FeedbackSection[] = [
  'Бета',
  'Темы',
  'Главная',
  '3Д кассета',
  'Профиль',
  'Весь сайт',
];

interface RippleWave {
  x: number;
  y: number;
  birth: number;
}

// Deterministic droplet seeds (zero Math.random)
const MERCURY_SEEDS = [
  { ax: 0.22, ay: 0.34, rx: 0.14, ry: 0.16, spX: 0.42, spY: 0.31, r: 44, ph: 0.2, tint: 'rose' },
  { ax: 0.54, ay: 0.28, rx: 0.2, ry: 0.12, spX: 0.33, spY: 0.47, r: 58, ph: 1.4, tint: 'silver' },
  { ax: 0.74, ay: 0.44, rx: 0.15, ry: 0.18, spX: 0.38, spY: 0.29, r: 52, ph: 2.6, tint: 'rose' },
  { ax: 0.64, ay: 0.68, rx: 0.18, ry: 0.14, spX: 0.27, spY: 0.41, r: 38, ph: 3.5, tint: 'plum' },
  { ax: 0.38, ay: 0.66, rx: 0.16, ry: 0.15, spX: 0.46, spY: 0.35, r: 48, ph: 4.3, tint: 'silver' },
  { ax: 0.82, ay: 0.24, rx: 0.11, ry: 0.13, spX: 0.51, spY: 0.39, r: 32, ph: 5.1, tint: 'rose' },
  { ax: 0.46, ay: 0.48, rx: 0.12, ry: 0.11, spX: 0.36, spY: 0.44, r: 64, ph: 0.9, tint: 'rose' },
  { ax: 0.16, ay: 0.72, rx: 0.13, ry: 0.1, spX: 0.29, spY: 0.34, r: 30, ph: 2.1, tint: 'silver' },
  { ax: 0.9, ay: 0.64, rx: 0.09, ry: 0.14, spX: 0.44, spY: 0.28, r: 28, ph: 4.8, tint: 'plum' },
] as const;

function HeroMercuryCanvas({
  mode,
  haloPercent,
}: {
  mode: StageVisualMode;
  haloPercent: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerTargetRef = useRef({ x: 0.64, y: 0.48, active: false });
  const pointerSmoothRef = useRef({ x: 0.64, y: 0.48 });
  const ripplesRef = useRef<RippleWave[]>([]);
  const modeRef = useRef<StageVisualMode>(mode);
  const haloRef = useRef<number>(haloPercent);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    haloRef.current = haloPercent;
  }, [haloPercent]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || 900;
    let height = container.clientHeight || 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!container || !canvas) return;
      width = container.clientWidth || 900;
      height = container.clientHeight || 400;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const elapsed = reducedMotion ? 2.4 : (now - startTime) * 0.001;
      const currentMode = modeRef.current;
      const haloIntensity = 0.45 + (haloRef.current / 100) * 0.55;

      // Smooth cursor damping
      const target = pointerTargetRef.current;
      const smooth = pointerSmoothRef.current;
      const pxTarget = target.active ? target.x : 0.66 + Math.sin(elapsed * 0.35) * 0.1;
      const pyTarget = target.active ? target.y : 0.48 + Math.cos(elapsed * 0.28) * 0.08;
      smooth.x += (pxTarget - smooth.x) * 0.08;
      smooth.y += (pyTarget - smooth.y) * 0.08;

      const cx = smooth.x * width;
      const cy = smooth.y * height;

      ctx.clearRect(0, 0, width, height);

      // Ambient cursor luminous field
      const cursorGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(width, height) * 0.45);
      cursorGlow.addColorStop(0, `rgba(232, 107, 168, ${(0.22 * haloIntensity).toFixed(3)})`);
      cursorGlow.addColorStop(0.45, `rgba(242, 228, 238, ${(0.06 * haloIntensity).toFixed(3)})`);
      cursorGlow.addColorStop(1, 'rgba(18, 14, 26, 0)');
      ctx.fillStyle = cursorGlow;
      ctx.fillRect(0, 0, width, height);

      if (currentMode === 'mercury') {
        // Subtle optical focus rings behind mercury droplets
        ctx.save();
        ctx.strokeStyle = `rgba(242, 228, 238, ${(0.08 * haloIntensity).toFixed(3)})`;
        ctx.lineWidth = 1;
        for (let i = 1; i <= 3; i++) {
          ctx.beginPath();
          ctx.arc(
            width * 0.66 + (smooth.x - 0.5) * i * 18,
            height * 0.48 + (smooth.y - 0.5) * i * 14,
            72 * i + Math.sin(elapsed * 0.6 + i) * 6,
            0,
            Math.PI * 2
          );
          ctx.stroke();
        }
        ctx.restore();

        // Compute droplet positions with magnetic attraction toward cursor
        const nodes = MERCURY_SEEDS.map((s) => {
          let x = (s.ax + Math.sin(elapsed * s.spX + s.ph) * s.rx) * width;
          let y = (s.ay + Math.cos(elapsed * s.spY + s.ph * 1.3) * s.ry) * height;
          const dx = cx - x;
          const dy = cy - y;
          const dist = Math.hypot(dx, dy);
          const pullRadius = 260;
          if (dist < pullRadius && dist > 1) {
            const force = Math.pow(1 - dist / pullRadius, 1.5) * 0.34;
            x += dx * force;
            y += dy * force;
          }
          const radius = s.r * (0.9 + 0.12 * Math.sin(elapsed * 1.2 + s.ph));
          return { ...s, x, y, radius };
        });

        // Luminous liquid filaments bridging nearby droplets
        ctx.save();
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const a = nodes[i];
            const b = nodes[j];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 210) {
              const alpha = (1 - d / 210) * 0.24 * haloIntensity;
              ctx.strokeStyle = `rgba(232, 107, 168, ${alpha.toFixed(3)})`;
              ctx.lineWidth = (1 - d / 210) * 8 + 1;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
        ctx.restore();

        // Liquid rose-silver mercury droplets with bright specular crest
        for (const d of nodes) {
          const grad = ctx.createRadialGradient(
            d.x - d.radius * 0.28,
            d.y - d.radius * 0.3,
            d.radius * 0.08,
            d.x,
            d.y,
            d.radius
          );
          if (d.tint === 'silver') {
            grad.addColorStop(0, 'rgba(255, 250, 254, 0.88)');
            grad.addColorStop(0.32, 'rgba(242, 228, 238, 0.42)');
            grad.addColorStop(0.7, 'rgba(165, 140, 168, 0.2)');
            grad.addColorStop(1, 'rgba(28, 21, 40, 0)');
          } else if (d.tint === 'plum') {
            grad.addColorStop(0, 'rgba(242, 228, 238, 0.6)');
            grad.addColorStop(0.45, 'rgba(165, 140, 168, 0.34)');
            grad.addColorStop(0.85, 'rgba(232, 107, 168, 0.14)');
            grad.addColorStop(1, 'rgba(18, 14, 26, 0)');
          } else {
            grad.addColorStop(0, 'rgba(255, 244, 250, 0.86)');
            grad.addColorStop(0.3, `rgba(232, 107, 168, ${(0.52 * haloIntensity).toFixed(2)})`);
            grad.addColorStop(0.75, 'rgba(143, 63, 110, 0.16)');
            grad.addColorStop(1, 'rgba(18, 14, 26, 0)');
          }

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
          ctx.fill();

          // Rim edge highlight
          ctx.strokeStyle = 'rgba(242, 228, 238, 0.22)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.radius * 0.72, -Math.PI * 0.82, -Math.PI * 0.28);
          ctx.stroke();
        }
      } else if (currentMode === 'orbits') {
        const centerX = width * 0.65 + (smooth.x - 0.5) * 34;
        const centerY = height * 0.5 + (smooth.y - 0.5) * 28;

        ctx.save();
        for (let ring = 0; ring < 4; ring++) {
          const rx = 74 + ring * 48;
          const ry = (34 + ring * 22) * (0.85 + 0.18 * Math.sin(elapsed * 0.5 + ring));
          const tiltAngle = -0.32 + ring * 0.22 + (smooth.x - 0.5) * 0.28;

          ctx.save();
          ctx.translate(centerX, centerY);
          ctx.rotate(tiltAngle);

          ctx.strokeStyle =
            ring % 2 === 0
              ? `rgba(232, 107, 168, ${(0.34 * haloIntensity).toFixed(2)})`
              : 'rgba(242, 228, 238, 0.22)';
          ctx.lineWidth = ring === 1 ? 2 : 1.25;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();

          // Orbiting mercury pearls along each ellipse
          for (let orb = 0; orb < 2; orb++) {
            const ang = elapsed * (0.55 - ring * 0.08) * (ring % 2 === 0 ? 1 : -1) + orb * Math.PI + ring;
            const ox = Math.cos(ang) * rx;
            const oy = Math.sin(ang) * ry;

            const pearlGrad = ctx.createRadialGradient(ox - 2, oy - 2, 1, ox, oy, 16);
            pearlGrad.addColorStop(0, '#FFFFFF');
            pearlGrad.addColorStop(0.35, '#E86BA8');
            pearlGrad.addColorStop(1, 'rgba(232, 107, 168, 0)');
            ctx.fillStyle = pearlGrad;
            ctx.beginPath();
            ctx.arc(ox, oy, 16, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Core glowing twin sphere
        const coreGrad = ctx.createRadialGradient(centerX - 6, centerY - 6, 3, centerX, centerY, 44);
        coreGrad.addColorStop(0, 'rgba(255, 245, 250, 0.92)');
        coreGrad.addColorStop(0.4, `rgba(232, 107, 168, ${(0.56 * haloIntensity).toFixed(2)})`);
        coreGrad.addColorStop(1, 'rgba(232, 107, 168, 0)');
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 44, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        // 'waves': Hypnotic silky luminous ribbons reacting to cursor
        ctx.save();
        for (let w = 0; w < 6; w++) {
          const baseHeight = height * (0.28 + w * 0.1);
          ctx.beginPath();
          for (let x = 0; x <= width; x += 12) {
            const distCursor = Math.abs(x - cx);
            const magnet = Math.exp(-Math.pow(distCursor / 160, 2)) * (cy - baseHeight) * 0.55;
            const waveOffset =
              Math.sin(x * 0.012 + elapsed * (1.1 + w * 0.16) + w * 0.9) * (16 + w * 3) +
              Math.cos(x * 0.024 - elapsed * 0.8 + w) * 8;
            const y = baseHeight + waveOffset + magnet;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }

          ctx.strokeStyle =
            w % 2 === 0
              ? `rgba(232, 107, 168, ${(0.42 * haloIntensity).toFixed(2)})`
              : 'rgba(242, 228, 238, 0.28)';
          ctx.lineWidth = w === 2 ? 2.6 : 1.5;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Click / Tap Double Neon-Mercury Ripple Waves
      const activeRipples: RippleWave[] = [];
      for (const rip of ripplesRef.current) {
        const age = (now - rip.birth) * 0.001;
        if (age < 1.35) {
          activeRipples.push(rip);
          const t = age / 1.35;
          const easeOut = 1 - Math.pow(1 - t, 3);
          const r1 = 14 + easeOut * 220;
          const r2 = 6 + easeOut * 145;
          const alpha = (1 - t) * 0.85;

          // Inner soft flash burst
          if (age < 0.45) {
            const flashAlpha = (1 - age / 0.45) * 0.35;
            const flashGrad = ctx.createRadialGradient(rip.x, rip.y, 2, rip.x, rip.y, 90);
            flashGrad.addColorStop(0, `rgba(255, 245, 250, ${flashAlpha.toFixed(3)})`);
            flashGrad.addColorStop(0.5, `rgba(232, 107, 168, ${(flashAlpha * 0.7).toFixed(3)})`);
            flashGrad.addColorStop(1, 'rgba(232, 107, 168, 0)');
            ctx.fillStyle = flashGrad;
            ctx.beginPath();
            ctx.arc(rip.x, rip.y, 90, 0, Math.PI * 2);
            ctx.fill();
          }

          // Primary mercury wave ring
          ctx.strokeStyle = `rgba(232, 107, 168, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 2.4 * (1 - t) + 0.6;
          ctx.beginPath();
          ctx.arc(rip.x, rip.y, r1, 0, Math.PI * 2);
          ctx.stroke();

          // Secondary silver echo ring
          ctx.strokeStyle = `rgba(242, 228, 238, ${(alpha * 0.75).toFixed(3)})`;
          ctx.lineWidth = 1.6 * (1 - t) + 0.4;
          ctx.beginPath();
          ctx.arc(rip.x, rip.y, r2, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ripplesRef.current = activeRipples;

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerTargetRef.current = {
      x: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerTargetRef.current.active = false;
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Skip spawning ripple if user clicked interactive mode control inside overlay
    if ((e.target as HTMLElement).closest('button, a, input, textarea')) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    ripplesRef.current.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      birth: performance.now(),
    });
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleStageClick}
      className="absolute inset-0 cursor-crosshair"
    >
      <canvas ref={canvasRef} className="pointer-events-none block h-full w-full" />
    </div>
  );
}

/* Custom crisp inline SVG icons for Community Cards */
function TelegramSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#E86BA8]" fill="none" aria-hidden="true">
      <path
        d="M20.6 4.4L3.4 11.2C2.4 11.6 2.4 12.9 3.4 13.3L7.8 14.8L17.4 8.5L10.3 15.8L10.1 19.6C10.7 19.6 11.1 19.3 11.5 18.9L13.7 16.8L18 19.9C18.8 20.4 19.7 19.9 19.9 18.9L22.2 5.9C22.4 4.8 21.5 4 20.6 4.4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CommunityChatSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#E86BA8]" fill="none" aria-hidden="true">
      <path
        d="M4.5 6.5C4.5 5.4 5.4 4.5 6.5 4.5H15.5C16.6 4.5 17.5 5.4 17.5 6.5V12.5C17.5 13.6 16.6 14.5 15.5 14.5H9.5L5.5 17.8V14.5C4.9 14.4 4.5 13.8 4.5 13.1V6.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 9.5H19C19.8 9.5 20.5 10.2 20.5 11V16.8C20.5 17.6 19.8 18.3 19 18.3H18.2V20.5L15.2 18.3H11.2"
        stroke="#F2E4EE"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}

function YoutubeSvg() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#E86BA8]" fill="none" aria-hidden="true">
      <rect
        x="2.8"
        y="5.5"
        width="18.4"
        height="13"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path d="M10 9.4L15.6 12L10 14.6V9.4Z" fill="#F2E4EE" />
    </svg>
  );
}

function CommunityLinkCard({
  href,
  title,
  description,
  badge,
  icon,
}: {
  href: string;
  title: string;
  description: string;
  badge: string;
  icon: ReactNode;
}) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      mx: px * 100,
      my: py * 100,
    });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      animate={{
        rotateX: tilt.rx,
        rotateY: tilt.ry,
        scale: hovered ? 1.018 : 1,
      }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      style={{ transformStyle: 'preserve-3d', perspective: 900 }}
      className="twinpy-matte-plastic group relative flex flex-col justify-between overflow-hidden rounded-[28px] p-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
    >
      {/* Dynamic cursor-tracked specular glass sheen */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0.3,
          background: `radial-gradient(230px circle at ${tilt.mx}% ${tilt.my}%, rgba(242, 228, 238, 0.14) 0%, rgba(232, 107, 168, 0.1) 42%, transparent 78%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#120E1A]/90"
          style={{
            boxShadow:
              'inset 0 1px 0 rgba(242, 228, 238, 0.14), 0 0 18px rgba(232, 107, 168, 0.22)',
          }}
        >
          {icon}
        </div>

        <motion.span
          animate={{ x: hovered ? 3 : 0, y: hovered ? -3 : 0 }}
          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#120E1A]/80 text-[#E86BA8]"
          style={{
            boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.12)',
          }}
        >
          <ArrowUpRight className="h-4 w-4" />
        </motion.span>
      </div>

      <div className="relative z-10 mt-5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-[#F2E4EE]">{title}</h3>
          <span
            className="rounded-full bg-[#120E1A]/90 px-3 py-1 text-[11px] font-semibold text-[#E86BA8]"
            style={{
              boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.1)',
            }}
          >
            {badge}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-[#A58CA8]">{description}</p>
      </div>
    </motion.a>
  );
}

interface BetaTabProps {
  theme: ThemeMode;
  haloPercent: number;
}

export function BetaTab({ theme, haloPercent }: BetaTabProps) {
  const isLight = theme === 'light';
  const [stageMode, setStageMode] = useState<StageVisualMode>('mercury');

  // Feedback form state
  const [category, setCategory] = useState<FeedbackCategory>('idea');
  const [section, setSection] = useState<FeedbackSection>('Весь сайт');
  const [handleInput, setHandleInput] = useState<string>('');
  const [messageInput, setMessageInput] = useState<string>('');
  const [submittedNotice, setSubmittedNotice] = useState<boolean>(false);

  const chatAnchorRef = useRef<HTMLAnchorElement>(null);

  const categoryLabels: Record<FeedbackCategory, string> = {
    idea: '💡 Идея',
    bug: '🐞 Баг',
    design: '✨ Дизайн',
  };

  const handleSubmitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMessage = messageInput.trim();
    if (!trimmedMessage) return;

    const cleanHandle = handleInput.trim();
    const formattedHandle = cleanHandle
      ? cleanHandle.startsWith('@')
        ? cleanHandle
        : `@${cleanHandle}`
      : 'анонимно';

    const payload = [
      `${categoryLabels[category]} · Раздел: ${section} · От: ${formattedHandle}`,
      '',
      trimmedMessage,
    ].join('\n');

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(payload);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = payload;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } catch {
      // Fallback handled silently
    }

    setSubmittedNotice(true);
    chatAnchorRef.current?.click();
  };

  return (
    <div
      className="relative z-10 mx-auto max-w-[1200px] space-y-10 px-4 py-8 sm:px-6 sm:py-10 antialiased"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {/* Hidden external chat anchor used instead of window.open */}
      <a
        ref={chatAnchorRef}
        href={TG_CHAT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
      >
        Открыть чат tWinpy
      </a>

      {/* ==================== BLOCK A: LIVING HERO STAGE «БЕТА-ЛАБОРАТОРИЯ TWINPY» ==================== */}
      <section
        aria-labelledby="beta-hero-heading"
        className="twinpy-matte-plastic relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:min-h-[410px] sm:p-9"
      >
        {/* Interactive 60 FPS Mercury / Orbits / Waves Layer */}
        <HeroMercuryCanvas mode={stageMode} haloPercent={haloPercent} />

        {/* Soft contrast backdrop behind text on left so center-right liquid mercury stays wide open */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(22, 15, 34, 0.84) 0%, rgba(28, 21, 40, 0.56) 46%, rgba(28, 21, 40, 0.08) 100%)',
          }}
        />

        {/* Top Row: BETA LAB · LIVE badge + Interactive Mode Switcher */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div
            className="inline-flex items-center gap-2 rounded-full bg-[#120E1A]/80 px-4 py-1.5 text-xs font-bold tracking-[0.12em] text-[#F2E4EE] backdrop-blur-md"
            style={{
              boxShadow:
                'inset 0 1px 0 rgba(242, 228, 238, 0.16), 0 0 22px rgba(232, 107, 168, 0.34)',
            }}
          >
            <span className="h-2 w-2 rounded-full bg-[#E86BA8] animate-pulse" />
            <span>BETA LAB · LIVE</span>
          </div>

          <LensSegmentedControl
            options={STAGE_MODE_OPTIONS}
            value={stageMode}
            onChange={setStageMode}
            layoutId="beta-stage-visual-mode"
            ariaLabel="Режим интерактивной анимации сцены"
            itemClassName="px-3.5 py-1.5 text-xs"
          />
        </div>

        {/* Bottom Copy + Interactive Ripple Prompt */}
        <div className="relative z-10 mt-14 flex flex-col justify-between gap-4 sm:mt-20 sm:flex-row sm:items-end">
          <div className="max-w-xl space-y-3">
            <h1
              id="beta-hero-heading"
              className="text-3xl font-bold tracking-tight text-[#F2E4EE] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Лаборатория новых фич tWinpy
            </h1>
            <p className="text-sm leading-relaxed text-[#F2E4EE]/85 sm:text-base">
              Здесь появляются и обкатываются новые разрабатываемые функции, анимации и интерфейсы
              tWinpy — ещё до того, как они попадут на основной сайт. Крути ползунки, тыкай
              кнопки, залипай на свет и пиши, что стоит докрутить.
            </p>
          </div>

          <div
            className="pointer-events-none inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#120E1A]/70 px-3.5 py-1.5 text-[11px] font-medium text-[#A58CA8] backdrop-blur-md sm:self-end"
            style={{
              boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.1)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E86BA8]" />
            <span>Двигай курсор и кликай по сцене</span>
          </div>
        </div>
      </section>

      {/* ==================== BLOCK B: 3 INTERACTIVE COMMUNITY CARDS ==================== */}
      <section aria-labelledby="community-links-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="community-links-heading"
            className="text-xl font-bold tracking-tight sm:text-2xl"
            style={{ color: 'var(--text-on-canvas)' }}
          >
            Сообщество и бэкстейдж
          </h2>
          <span className="text-xs" style={{ color: 'var(--text-muted-on-canvas)' }}>
            {isLight
              ? 'Объёмный 3D-наклон и ссылки на каналы tWinpy'
              : 'Живой наклон карточек за курсором'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <CommunityLinkCard
            href={TG_CHANNEL_URL}
            title="Telegram-канал"
            description="Девлог разработки: новости, бэкстейдж и свежие апдейты tWinpy"
            badge="@twinpy"
            icon={<TelegramSvg />}
          />

          <CommunityLinkCard
            href={TG_CHAT_URL}
            title="Чат сообщества"
            description="bugs & suggestions — живое обсуждение, идеи и обратная связь"
            badge="Открытый чат"
            icon={<CommunityChatSvg />}
          />

          <CommunityLinkCard
            href={YOUTUBE_URL}
            title="YouTube"
            description="Атмосфера, визуальные тизеры и кино-эстетика tWinpy"
            badge="@twinpy"
            icon={<YoutubeSvg />}
          />
        </div>
      </section>

      {/* ==================== BLOCK C: TACTILE FEEDBACK FORM «ИДЕИ И БАГИ» ==================== */}
      <section
        aria-labelledby="feedback-form-heading"
        className="twinpy-matte-plastic rounded-[28px] p-6 sm:p-8"
      >
        <div className="max-w-2xl space-y-1.5">
          <h2
            id="feedback-form-heading"
            className="text-2xl font-bold tracking-tight text-[#F2E4EE]"
          >
            Нашли баг или есть идея?
          </h2>
          <p className="text-xs leading-relaxed text-[#A58CA8] sm:text-sm">
            Выбери категорию и напиши пару слов — мы соберём аккуратную заметку и сразу перекинем
            в наш чат bugs & suggestions.
          </p>
        </div>

        <form onSubmit={handleSubmitFeedback} className="mt-6 space-y-6">
          {/* 1. Category Segmented Control + Optional Section Pills */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-[#A58CA8]">Тип заметки</span>
              <LensSegmentedControl
                options={FEEDBACK_CATEGORY_OPTIONS}
                value={category}
                onChange={(next) => {
                  setCategory(next);
                  setSubmittedNotice(false);
                }}
                layoutId="beta-feedback-category-pill"
                ariaLabel="Категория обратной связи"
                itemClassName="px-4 py-2 text-xs"
              />
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-semibold text-[#A58CA8]">
                Раздел (по желанию)
              </span>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Раздел песочницы">
                {FEEDBACK_SECTIONS.map((sec) => {
                  const isActive = section === sec;
                  return (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => {
                        setSection(sec);
                        setSubmittedNotice(false);
                      }}
                      aria-pressed={isActive}
                      className="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86BA8]"
                      style={{
                        backgroundColor: isActive
                          ? 'rgba(232, 107, 168, 0.24)'
                          : 'rgba(18, 14, 26, 0.78)',
                        color: isActive ? '#F2E4EE' : '#A58CA8',
                        boxShadow: isActive
                          ? 'inset 0 1px 0 rgba(242, 228, 238, 0.24), 0 0 16px rgba(232, 107, 168, 0.32)'
                          : 'inset 0 1px 0 rgba(242, 228, 238, 0.08)',
                      }}
                    >
                      {sec}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. Optional @handle + Spacious Message Field */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[0.38fr_1fr]">
            <div className="space-y-2">
              <label htmlFor="beta-feedback-handle" className="block text-xs font-semibold text-[#F2E4EE]">
                Твой @ник (опционально)
              </label>
              <input
                id="beta-feedback-handle"
                type="text"
                value={handleInput}
                onChange={(e) => {
                  setHandleInput(e.target.value);
                  setSubmittedNotice(false);
                }}
                placeholder="@username"
                className="w-full rounded-2xl bg-[#120E1A]/85 px-4 py-3 text-sm text-[#F2E4EE] placeholder-[#A58CA8]/60 outline-none transition-shadow duration-200 focus:shadow-[inset_0_1px_0_rgba(242,228,238,0.16),0_0_22px_rgba(232,107,168,0.32)]"
                style={{
                  boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.1)',
                }}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="beta-feedback-message" className="block text-xs font-semibold text-[#F2E4EE]">
                Сообщение
              </label>
              <textarea
                id="beta-feedback-message"
                rows={4}
                value={messageInput}
                onChange={(e) => {
                  setMessageInput(e.target.value);
                  setSubmittedNotice(false);
                }}
                placeholder="Опиши идею, странный баг или что хочется улучшить..."
                className="w-full resize-y rounded-2xl bg-[#120E1A]/85 px-4 py-3 text-sm leading-relaxed text-[#F2E4EE] placeholder-[#A58CA8]/60 outline-none transition-shadow duration-200 focus:shadow-[inset_0_1px_0_rgba(242,228,238,0.16),0_0_26px_rgba(232,107,168,0.36)]"
                style={{
                  boxShadow: 'inset 0 1px 0 rgba(242, 228, 238, 0.1)',
                }}
              />
            </div>
          </div>

          {/* 3. Submit Action & Animated Confirmation Glass Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <LensButton
                type="submit"
                variant="primary"
                disabled={messageInput.trim().length === 0}
                className="rounded-full px-6 py-3 text-xs font-bold tracking-[0.04em] disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <span className="text-[#E86BA8]">
                  <IconRec />
                </span>
                <span>REC ● Скопировать и открыть чат</span>
              </LensButton>

              {submittedNotice && (
                <LensLink
                  href={TG_CHAT_URL}
                  className="rounded-full px-4 py-2.5 text-xs font-semibold"
                >
                  <span className="text-[#E86BA8]">
                    <IconPlay />
                  </span>
                  <span>PLAY ▷ Открыть чат ещё раз</span>
                </LensLink>
              )}
            </div>

            <span className="text-xs text-[#A58CA8]">
              Работает без сервера · заметка сразу копируется в буфер обмена
            </span>
          </div>

          <AnimatePresence>
            {submittedNotice && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 rounded-2xl bg-[#120E1A]/90 px-5 py-3.5 text-xs font-semibold text-[#F2E4EE] sm:text-sm"
                style={{
                  boxShadow:
                    'inset 0 1px 0 rgba(242, 228, 238, 0.22), 0 0 28px rgba(232, 107, 168, 0.38)',
                }}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E86BA8]/20 text-[#E86BA8]">
                  <Check className="h-4 w-4" />
                </span>
                <span>Готово! Текст скопирован — просто вставь его в чат</span>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </section>
    </div>
  );
}
