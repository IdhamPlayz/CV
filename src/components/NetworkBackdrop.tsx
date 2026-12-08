import React, { useEffect, useRef } from 'react';

interface NetworkBackdropProps {
  isDark: boolean;
}

interface ParticleNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

export const NetworkBackdrop: React.FC<NetworkBackdropProps> = ({ isDark }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const nodeCount = width < 768 ? 22 : 42;
    const nodes: ParticleNode[] = Array.from({ length: nodeCount }, (_, i) => ({
      x: ((i * 193) % width) + Math.random() * 60,
      y: ((i * 137) % height) + Math.random() * 60,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.3 + (i % 3) * 0.45,
    }));

    const handleMouseMove = (e: MouseEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const handleMouseLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle cursor spotlight glow
      if (pointerRef.current.active) {
        const grad = ctx.createRadialGradient(
          pointerRef.current.x,
          pointerRef.current.y,
          0,
          pointerRef.current.x,
          pointerRef.current.y,
          280
        );
        if (isDark) {
          grad.addColorStop(0, 'rgba(6, 182, 212, 0.11)');
          grad.addColorStop(0.5, 'rgba(59, 130, 246, 0.05)');
          grad.addColorStop(1, 'rgba(7, 11, 20, 0)');
        } else {
          grad.addColorStop(0, 'rgba(37, 99, 235, 0.07)');
          grad.addColorStop(1, 'rgba(248, 250, 252, 0)');
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      const maxDist = 145;
      const nodeColor = isDark ? 'rgba(56, 189, 248, 0.45)' : 'rgba(37, 99, 235, 0.25)';

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.18 : 0.09);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = isDark
              ? `rgba(59, 130, 246, ${alpha.toFixed(3)})`
              : `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Connect nearby nodes softly to pointer
        if (pointerRef.current.active) {
          const pdx = n.x - pointerRef.current.x;
          const pdy = n.y - pointerRef.current.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < 170) {
            const pAlpha = (1 - pdist / 170) * (isDark ? 0.28 : 0.14);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointerRef.current.x, pointerRef.current.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${pAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isDark]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural dot-matrix & hairline grid */}
      <div
        className={`absolute inset-0 ${
          isDark ? 'bg-tech-grid-dark opacity-70' : 'bg-tech-grid-light opacity-60'
        }`}
      />

      {/* Slowly drifting ambient gradient orbs */}
      <div
        className={`animate-orb-slow absolute -top-32 -left-24 h-[440px] w-[440px] rounded-full blur-[120px] ${
          isDark ? 'bg-[#3B82F6]/16' : 'bg-[#3B82F6]/10'
        }`}
      />
      <div
        className={`animate-orb-slow-reverse absolute top-1/3 -right-28 h-[420px] w-[420px] rounded-full blur-[120px] ${
          isDark ? 'bg-[#06B6D4]/14' : 'bg-[#06B6D4]/8'
        }`}
      />
      <div
        className={`animate-orb-slow absolute -bottom-36 left-1/3 h-[380px] w-[380px] rounded-full blur-[120px] ${
          isDark ? 'bg-[#10B981]/12' : 'bg-[#10B981]/8'
        }`}
      />

      {/* Interactive Network Nodes & Cursor Spotlight */}
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
};
