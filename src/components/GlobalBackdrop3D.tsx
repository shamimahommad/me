import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface StarNode {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  accent: boolean;
}

export const GlobalBackdrop3D: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // 3D particle constellation + spatial depth field
    const count = 88;
    const nodes: StarNode[] = Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * 1400,
      y: (Math.random() - 0.5) * 900,
      z: Math.random() * 900 - 450,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      vz: (Math.random() - 0.5) * 0.25,
      accent: i % 6 === 0,
    }));

    let mouseX = 0;
    let mouseY = 0;
    let scrollFactor = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      scrollFactor = window.scrollY * 0.0014;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    let rotY = 0;
    let rotX = 0;
    let targetRotY = 0;
    let targetRotX = 0;
    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains('dark');
      const primaryRgb = isDark ? '59, 130, 246' : '37, 99, 235';
      const cyanRgb = isDark ? '56, 189, 248' : '2, 132, 199';
      const emeraldRgb = isDark ? '16, 185, 129' : '5, 150, 105';

      if (!prefersReduced) {
        rotY += 0.0014;
        targetRotY += (mouseX * 0.38 + scrollFactor - targetRotY) * 0.04;
        targetRotX += (mouseY * 0.26 - targetRotX) * 0.04;
      }

      const ry = rotY + targetRotY;
      const rx = rotX + targetRotX;
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const focal = 680;

      // Subtle 3D perspective floor grid at bottom
      const gridAlpha = isDark ? 0.09 : 0.065;
      ctx.strokeStyle = `rgba(${primaryRgb}, ${gridAlpha})`;
      ctx.lineWidth = 1;
      const horizonY = height * 0.56;
      const vanishX = cx + mouseX * 45;

      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(vanishX + i * 28, horizonY);
        ctx.lineTo(vanishX + i * 220, height + 60);
        ctx.stroke();
      }
      for (let r = 1; r <= 7; r++) {
        const t = Math.pow(r / 7, 1.8);
        const y = horizonY + t * (height - horizonY + 40);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Project 3D nodes
      const projected = nodes.map((n) => {
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          n.z += n.vz;
          if (n.x > 750 || n.x < -750) n.vx *= -1;
          if (n.y > 480 || n.y < -480) n.vy *= -1;
          if (n.z > 480 || n.z < -480) n.vz *= -1;
        }

        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX;

        const depth = focal + z2 + 480;
        if (depth <= 40) return null;

        const scale = focal / depth;
        return {
          sx: cx + x1 * scale,
          sy: cy + y2 * scale,
          scale,
          accent: n.accent,
        };
      });

      // Draw connected mesh lines
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (!a) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          if (!b) continue;
          const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (dist < 155) {
            const strength = 1 - dist / 155;
            const alpha = strength * Math.min(a.scale, b.scale) * (isDark ? 0.34 : 0.2);
            ctx.strokeStyle = `rgba(${a.accent || b.accent ? cyanRgb : primaryRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = strength * 1.25;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Draw glowing 3D particles
      for (const node of projected) {
        if (!node) continue;
        const r = Math.max(1.4, node.scale * (node.accent ? 3.8 : 2.5));
        const alpha = Math.min(0.9, Math.max(0.2, node.scale * 0.85));
        ctx.fillStyle = `rgba(${node.accent ? emeraldRgb : primaryRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Animated ambient atmospheric glows so background never feels flat */}
      <motion.div
        animate={{
          x: [0, 45, -20, 0],
          y: [0, -35, 25, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-32 -top-24 h-[520px] w-[520px] rounded-full bg-[#2563eb]/14 blur-[120px] dark:bg-[#2563eb]/20"
      />
      <motion.div
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -25, 0],
          scale: [1, 0.94, 1.1, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-24 top-1/4 h-[480px] w-[480px] rounded-full bg-[#10b981]/10 blur-[130px] dark:bg-[#10b981]/15"
      />
      <motion.div
        animate={{
          x: [0, 35, -35, 0],
          y: [0, -25, 30, 0],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-[#38bdf8]/10 blur-[120px] dark:bg-[#38bdf8]/12"
      />

      {/* Subtle architectural dot-grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(148, 163, 184, 0.35) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Interactive 3D wireframe + starfield canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
};
