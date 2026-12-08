'use client';

import { useEffect, useRef } from 'react';
import { useSite } from '@/context/SiteContext';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  speed: number;
  color: string;
}

interface CrossStar {
  x: number;
  y: number;
  size: number;
  alpha: number;
  speed: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  opacity: number;
  decay: number;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  wobble: number;
  wobbleSpeed: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  palette: [string, string, string];
}

// 3 tổ hợp gradient pastel: Hồng phấn -> Tím lavender -> Xanh băng nhạt
const PASTEL_PALETTES: [string, string, string][] = [
  ['rgba(255, 209, 227, 0.92)', 'rgba(243, 232, 255, 0.78)', 'rgba(205, 234, 255, 0.82)'],
  ['rgba(255, 194, 220, 0.88)', 'rgba(255, 232, 243, 0.85)', 'rgba(214, 239, 255, 0.8)'],
  ['rgba(255, 222, 236, 0.94)', 'rgba(245, 237, 255, 0.75)', 'rgba(199, 232, 255, 0.82)'],
];

export default function CelestialCanvas() {
  const { isLightMode } = useSite();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef<boolean>(isLightMode);

  useEffect(() => {
    modeRef.current = isLightMode;
  }, [isLightMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let crossStars: CrossStar[] = [];
    let shootingStars: ShootingStar[] = [];
    let petals: Petal[] = [];
    let animId: number | null = null;
    let cancelled = false;

    const initStarfield = () => {
      stars = [];
      crossStars = [];
      const starCount = Math.floor((width * height) / 7500);
      const starColors = ['#E2E8F0', '#CBD5E1', '#F6D68E', '#94A3B8'];

      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.1 + 0.3,
          alpha: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.02 + 0.005,
          color: starColors[Math.floor(Math.random() * starColors.length)],
        });
      }

      const crossCount = Math.max(4, Math.floor(width / 220));
      for (let i = 0; i < crossCount; i++) {
        crossStars.push({
          x: Math.random() * width,
          y: Math.random() * (height * 0.8),
          size: Math.random() * 5 + 5,
          alpha: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.015 + 0.005,
          color: '#E5BE6C',
        });
      }
    };

    const initPetals = () => {
      petals = [];
      const count = Math.max(28, Math.floor(width / 38));
      for (let i = 0; i < count; i++) {
        petals.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 6 + 7,
          speedY: Math.random() * 1.1 + 0.7,
          speedX: Math.random() * 0.7 + 0.35,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: Math.random() * 0.028 + 0.015,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.03,
          opacity: Math.random() * 0.3 + 0.55,
          palette:
            PASTEL_PALETTES[Math.floor(Math.random() * PASTEL_PALETTES.length)],
        });
      }
    };

    const resizeCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStarfield();
      initPetals();
    };

    const drawCrossStar = (
      x: number,
      y: number,
      size: number,
      alpha: number,
      color: string
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 1.2);
      glow.addColorStop(0, color);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, size * 1.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.quadraticCurveTo(0, 0, size * 0.16, 0);
      ctx.quadraticCurveTo(0, 0, 0, size);
      ctx.quadraticCurveTo(0, 0, -size * 0.16, 0);
      ctx.quadraticCurveTo(0, 0, 0, -size);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-size * 0.7, 0);
      ctx.quadraticCurveTo(0, 0, 0, size * 0.12);
      ctx.quadraticCurveTo(0, 0, size * 0.7, 0);
      ctx.quadraticCurveTo(0, 0, 0, -size * 0.12);
      ctx.quadraticCurveTo(0, 0, -size * 0.7, 0);
      ctx.fill();

      ctx.restore();
    };

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.scale(1, Math.sin(p.wobble));
      ctx.globalAlpha = p.opacity;

      const grad = ctx.createLinearGradient(-p.size, -p.size, p.size, p.size);
      grad.addColorStop(0, p.palette[0]);   // Hồng pastel
      grad.addColorStop(0.5, p.palette[1]); // Tím lavender pastel
      grad.addColorStop(1, p.palette[2]);   // Xanh dương nhạt pastel

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.quadraticCurveTo(p.size * 0.9, -p.size * 0.3, 0, p.size);
      ctx.quadraticCurveTo(-p.size * 0.9, -p.size * 0.3, 0, -p.size);
      ctx.fill();
      ctx.restore();
    };

    const renderSky = () => {
      if (cancelled) return;
      ctx.clearRect(0, 0, width, height);

      if (modeRef.current) {
        // === CHẾ ĐỘ SÁNG: CÁNH HOA PASTEL HỒNG - TÍM - XANH NHẠT ===
        for (const p of petals) {
          p.y += p.speedY;
          p.x += Math.sin(p.wobble) * 1.1 + p.speedX;
          p.wobble += p.wobbleSpeed;
          p.rotation += p.rotationSpeed;

          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x > width + 20) {
            p.x = -20;
          }

          drawPetal(p);
        }
      } else {
        // === CHẾ ĐỘ TỐI: TRỜI SAO ĐÊM & SAO BĂNG ===
        for (const star of stars) {
          star.alpha += star.speed;
          const currentAlpha = 0.08 + 0.28 * Math.abs(Math.sin(star.alpha));
          ctx.fillStyle = star.color;
          ctx.globalAlpha = currentAlpha;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        for (const cs of crossStars) {
          cs.alpha += cs.speed;
          const currentAlpha = 0.12 + 0.22 * Math.abs(Math.sin(cs.alpha));
          drawCrossStar(cs.x, cs.y, cs.size, currentAlpha, cs.color);
        }

        if (Math.random() < 0.007 && shootingStars.length < 2) {
          shootingStars.push({
            x: Math.random() * width,
            y: Math.random() * (height * 0.35),
            length: Math.random() * 80 + 60,
            speed: Math.random() * 9 + 7,
            angle: Math.PI / 4,
            opacity: 1,
            decay: 0.015,
          });
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const ss = shootingStars[i];
          ctx.save();
          ctx.globalAlpha = ss.opacity;
          const endX = ss.x - Math.cos(ss.angle) * ss.length;
          const endY = ss.y - Math.sin(ss.angle) * ss.length;

          const trail = ctx.createLinearGradient(ss.x, ss.y, endX, endY);
          trail.addColorStop(0, '#FFFFFF');
          trail.addColorStop(0.3, '#F6D68E');
          trail.addColorStop(1, 'transparent');

          ctx.strokeStyle = trail;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(ss.x, ss.y);
          ctx.lineTo(endX, endY);
          ctx.stroke();
          ctx.restore();

          ss.x += Math.cos(ss.angle) * ss.speed;
          ss.y += Math.sin(ss.angle) * ss.speed;
          ss.opacity -= ss.decay;

          if (ss.opacity <= 0 || ss.x > width + 100 || ss.y > height + 100) {
            shootingStars.splice(i, 1);
          }
        }
      }

      animId = requestAnimationFrame(renderSky);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const startTimer = setTimeout(() => {
      renderSky();
    }, 500);

    return () => {
      cancelled = true;
      clearTimeout(startTimer);
      window.removeEventListener('resize', resizeCanvas);
      if (animId !== null) cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} id="celestial-canvas" />;
}