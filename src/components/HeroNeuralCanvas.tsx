import { type RefObject, useEffect, useRef } from 'react';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isCyan: boolean;
}

interface HeroNeuralCanvasProps {
  containerRef: RefObject<HTMLDivElement | null>;
}

export function HeroNeuralCanvas({ containerRef }: HeroNeuralCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let isDark = document.documentElement.classList.contains('dark');
    let width = 0;
    let height = 0;
    let rafId = 0;
    const pointer = { x: 0, y: 0, active: false };

    const NODE_COUNT = 30;
    const MAX_DIST = 115;

    const nodes: NodePoint[] = Array.from({ length: NODE_COUNT }, (_, idx) => ({
      x: Math.random() * 440,
      y: Math.random() * 480,
      vx: (Math.random() - 0.5) * 0.38,
      vy: (Math.random() - 0.5) * 0.38,
      radius: 1.6 + Math.random() * 1.9,
      isCyan: idx % 2 === 0,
    }));

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (const n of nodes) {
        if (n.x > width) n.x = Math.random() * width;
        if (n.y > height) n.y = Math.random() * height;
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Update positions (gentle 2D drift + subtle mouse influence)
      if (!prefersReducedMotion) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 12 || n.x > width - 12) n.vx *= -1;
          if (n.y < 12 || n.y > height - 12) n.vy *= -1;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 130) {
              const pull = (1 - dist / 130) * 0.35;
              n.x += (dx / dist) * pull;
              n.y += (dy / dist) * pull;
            }
          }
        }
      }

      // Dynamic connecting lines fading by distance
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < MAX_DIST) {
            const strength = 1 - dist / MAX_DIST;
            const alpha = isDark ? strength * 0.42 : strength * 0.28;
            ctx.strokeStyle = isDark
              ? a.isCyan
                ? `rgba(6, 182, 212, ${alpha.toFixed(3)})`
                : `rgba(99, 102, 241, ${alpha.toFixed(3)})`
              : a.isCyan
              ? `rgba(2, 132, 199, ${alpha.toFixed(3)})`
              : `rgba(79, 70, 229, ${alpha.toFixed(3)})`;
            ctx.lineWidth = isDark ? 1.05 : 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes
      for (const n of nodes) {
        const coreColor = isDark
          ? n.isCyan
            ? 'rgba(6, 182, 212, 0.9)'
            : 'rgba(129, 140, 248, 0.9)'
          : n.isCyan
          ? 'rgba(2, 132, 199, 0.45)'
          : 'rgba(79, 70, 229, 0.4)';

        const haloColor = isDark
          ? n.isCyan
            ? 'rgba(6, 182, 212, 0.25)'
            : 'rgba(99, 102, 241, 0.25)'
          : n.isCyan
          ? 'rgba(2, 132, 199, 0.14)'
          : 'rgba(79, 70, 229, 0.14)';

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = haloColor;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = coreColor;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handlePointerMove = (e: globalThis.MouseEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
      if (prefersReducedMotion) {
        drawFrame();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    container.addEventListener('mousemove', handlePointerMove);
    container.addEventListener('mouseleave', handlePointerLeave);

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('mousemove', handlePointerMove);
      container.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
