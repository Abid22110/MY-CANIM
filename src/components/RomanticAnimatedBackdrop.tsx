import {useEffect, useRef} from 'react';
import {ThemeMood} from '../data/translations';

interface RomanticAnimatedBackdropProps {
  theme: ThemeMood;
}

interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  kind: 'blossom' | 'petal' | 'heart' | 'sparkle' | 'bokeh';
  rotation: number;
  vRot: number;
  phase: number;
}

const THEME_PARTICLE_COLORS: Record<
  ThemeMood,
  {primary: string; secondary: string; center: string; glow: string}
> = {
  romantic: {
    primary: '219, 39, 119',
    secondary: '244, 114, 182',
    center: '253, 224, 71',
    glow: '217, 119, 6',
  },
  sad: {
    primary: '244, 114, 182',
    secondary: '251, 207, 232',
    center: '251, 191, 36',
    glow: '251, 191, 36',
  },
  love: {
    primary: '185, 28, 28',
    secondary: '248, 113, 113',
    center: '253, 224, 71',
    glow: '217, 119, 6',
  },
  pyaar: {
    primary: '194, 65, 12',
    secondary: '251, 146, 60',
    center: '254, 240, 138',
    glow: '245, 158, 11',
  },
  aap_aur_main: {
    primary: '126, 34, 206',
    secondary: '192, 132, 252',
    center: '253, 224, 71',
    glow: '217, 119, 6',
  },
};

export function RomanticAnimatedBackdrop({
  theme,
}: RomanticAnimatedBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const colors = THEME_PARTICLE_COLORS[theme] || THEME_PARTICLE_COLORS.romantic;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: FloatingParticle[] = Array.from({length: 62}, (_, idx) => {
      const kind: FloatingParticle['kind'] =
        idx % 7 === 0
          ? 'blossom'
          : idx % 5 === 0
            ? 'bokeh'
            : idx % 4 === 0
              ? 'heart'
              : idx % 2 === 0
                ? 'petal'
                : 'sparkle';

      return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.42,
        vy:
          kind === 'heart'
            ? -(0.28 + Math.random() * 0.4)
            : 0.22 + Math.random() * 0.42,
        size:
          kind === 'bokeh'
            ? 14 + Math.random() * 14
            : kind === 'blossom'
              ? 8 + Math.random() * 5
              : 4.5 + Math.random() * 6,
        alpha:
          kind === 'bokeh'
            ? 0.08 + Math.random() * 0.08
            : kind === 'blossom'
              ? 0.28 + Math.random() * 0.22
              : 0.24 + Math.random() * 0.34,
        kind,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.016,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const drawHeart = (x: number, y: number, s: number, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = `rgba(${colors.primary}, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.35);
      ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.55, -s, 0, -s * 0.4);
      ctx.bezierCurveTo(s * 0.55, -s, s, -s * 0.35, 0, s * 0.35);
      ctx.fill();
      ctx.restore();
    };

    const drawPetal = (
      x: number,
      y: number,
      s: number,
      rot: number,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = `rgba(${colors.secondary}, ${alpha})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.52, s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawBlossom = (
      x: number,
      y: number,
      s: number,
      rot: number,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.fillStyle = `rgba(${colors.secondary}, ${alpha})`;
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / 5);
        ctx.beginPath();
        ctx.ellipse(0, -s * 0.55, s * 0.36, s * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = `rgba(${colors.center}, ${Math.min(0.85, alpha + 0.25)})`;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    let t = 0;
    const tick = () => {
      t += 0.02;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(t + p.phase) * 0.14;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.y < -36) p.y = canvas.height + 36;
        if (p.y > canvas.height + 36) p.y = -36;
        if (p.x < -36) p.x = canvas.width + 36;
        if (p.x > canvas.width + 36) p.x = -36;

        if (p.kind === 'blossom') {
          drawBlossom(p.x, p.y, p.size, p.rotation, p.alpha);
        } else if (p.kind === 'heart') {
          drawHeart(p.x, p.y, p.size * 1.15, p.alpha);
        } else if (p.kind === 'petal') {
          drawPetal(p.x, p.y, p.size, p.rotation, p.alpha);
        } else if (p.kind === 'bokeh') {
          const pulseAlpha =
            p.alpha * (0.75 + 0.25 * Math.sin(t * 1.5 + p.phase));
          ctx.fillStyle = `rgba(${colors.glow}, ${pulseAlpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const twinkle =
            p.alpha * (0.55 + 0.45 * Math.sin(t * 2.4 + p.phase));
          ctx.fillStyle = `rgba(${colors.glow}, ${twinkle})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.35, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [colors.center, colors.glow, colors.primary, colors.secondary]);

  const bgImage =
    theme === 'romantic'
      ? '/src/assets/images/romantic_couple_embrace_kiss_1797146703218.jpg'
      : theme === 'love'
        ? '/src/assets/images/canim_day_night_memory_1797148560762.jpg'
        : theme === 'pyaar'
          ? '/src/assets/images/couple_warm_hug_pink_1797143402331.jpg'
          : theme === 'aap_aur_main'
            ? '/src/assets/images/hero_golden_hour_embrace_1797143005257.jpg'
            : '/src/assets/images/moment_stargazing_hilltop_1797143005132.jpg';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <img
        src={bgImage}
        alt=""
        className="w-full h-full object-cover opacity-[0.14] animate-romantic-loop select-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-canvas)]/72 via-[var(--bg-canvas)]/55 to-[var(--bg-canvas)]/86" />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
