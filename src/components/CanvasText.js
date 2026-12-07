import React, { useEffect, useRef } from 'react';

const DEFAULT_COLORS = [
  'rgba(0, 153, 255, 1)',
  'rgba(0, 153, 255, 0.9)',
  'rgba(0, 153, 255, 0.8)',
  'rgba(0, 153, 255, 0.7)',
  'rgba(0, 153, 255, 0.6)',
  'rgba(0, 153, 255, 0.5)',
  'rgba(0, 153, 255, 0.4)',
  'rgba(0, 153, 255, 0.3)',
  'rgba(0, 153, 255, 0.2)',
  'rgba(0, 153, 255, 0.1)',
];

export default function CanvasText({
  text,
  colors = DEFAULT_COLORS,
  lineGap = 4,
  animationDuration = 20,
  className = '',
}) {
  const canvasRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const textEl = textRef.current;
    if (!canvas || !textEl) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId;
    let isVisible = true;
    let lastFrame = 0;
    const startTime = performance.now();
    const frameInterval = 1000 / 24; // 24fps avoids main-thread PNG encoding bottleneck

    const updateSize = () => {
      const rect = textEl.getBoundingClientRect();
      const width = Math.max(1, Math.ceil(rect.width));
      const height = Math.max(1, Math.ceil(rect.height));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    updateSize();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateSize) : null;
    resizeObserver?.observe(textEl);

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
          })
        : null;
    intersectionObserver?.observe(textEl);

    const render = (now) => {
      animId = requestAnimationFrame(render);
      if (!isVisible || now - lastFrame < frameInterval) return;
      lastFrame = now;

      const width = canvas.width;
      const height = canvas.height;
      if (!width || !height) return;

      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(0, 0, width, height);

      const elapsed = (now - startTime) / 1000;
      const phase = (elapsed / animationDuration) * Math.PI * 2 * 6;
      const numLines = Math.ceil(height / lineGap) + 6;

      for (let i = -3; i < numLines; i++) {
        const yBase = i * lineGap;
        const colorIndex = Math.abs(i) % colors.length;
        ctx.strokeStyle = colors[colorIndex];
        ctx.lineWidth = 1.6;
        ctx.beginPath();

        for (let x = 0; x <= width; x += 8) {
          const y =
            yBase +
            Math.sin(x * 0.018 + phase + i * 0.35) * 4.5 +
            Math.cos(x * 0.01 - phase * 0.6) * 2;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      textEl.style.backgroundImage = `url(${canvas.toDataURL()})`;
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
    };
  }, [text, colors, lineGap, animationDuration]);

  return (
    <span className={className} style={{ position: 'relative', display: 'inline-block' }}>
      <canvas ref={canvasRef} style={{ display: 'none' }} aria-hidden="true" />
      <span
        ref={textRef}
        style={{
          color: 'transparent',
          backgroundColor: '#1d4ed8',
          backgroundSize: '100% 100%',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          display: 'inline-block',
        }}
      >
        {text}
      </span>
    </span>
  );
}
