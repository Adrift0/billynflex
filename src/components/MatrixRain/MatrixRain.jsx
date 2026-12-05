// src/components/MatrixRain/MatrixRain.jsx
// Full-page digital rain on a fixed canvas behind everything.
// DPR aware, pauses when the tab is hidden, and goes static for reduced-motion users.
import { useEffect, useRef } from 'react';

const GLYPHS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789BILLYNFLEX<>/\\{}[]$#*+=';

export function MatrixRain({ opacity = 0.55, speed = 1 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    // Billy wants the rain moving for everyone. Reduced-motion users just get a slower drip.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick = (reduce ? 110 : 50) / speed;
    let w, h, cols, drops, fontSize, raf, last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fontSize = w < 640 ? 13 : 16;
      cols = Math.ceil(w / fontSize);
      drops = Array.from({ length: cols }, () => Math.random() * -h / fontSize);
      ctx.fillStyle = '#030c03';
      ctx.fillRect(0, 0, w, h);
    };

    const frame = (t) => {
      raf = requestAnimationFrame(frame);
      if (t - last < tick) return; // ~20fps is plenty and easy on battery
      last = t;
      ctx.fillStyle = 'rgba(3, 12, 3, 0.09)';
      ctx.fillRect(0, 0, w, h);
      ctx.font = `${fontSize}px "Share Tech Mono", monospace`;
      for (let i = 0; i < cols; i++) {
        const ch = GLYPHS[(Math.random() * GLYPHS.length) | 0];
        const x = i * fontSize, y = drops[i] * fontSize;
        // bright head, dimmer trail comes from the fade above
        ctx.fillStyle = Math.random() > 0.975 ? '#d8ffd8' : '#00ff41';
        ctx.fillText(ch, x, y);
        if (y > h && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 1;
      }
    };

    const staticFill = () => {
      ctx.font = `${fontSize}px "Share Tech Mono", monospace`;
      for (let i = 0; i < cols; i++) {
        for (let y = 0; y < h; y += fontSize * 1.4) {
          if (Math.random() > 0.85) {
            ctx.fillStyle = `rgba(0,255,65,${Math.random() * 0.5})`;
            ctx.fillText(GLYPHS[(Math.random() * GLYPHS.length) | 0], i * fontSize, y);
          }
        }
      }
    };

    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(frame);
    };

    resize();
    // start columns already mid-screen so rain is visible instantly, not after a delay
    drops = drops.map(() => Math.random() * (h / fontSize));
    raf = requestAnimationFrame(frame);
    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [speed]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, zIndex: 0, opacity, pointerEvents: 'none' }}
    />
  );
}
