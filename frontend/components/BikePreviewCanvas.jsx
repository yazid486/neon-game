import React, { useRef, useEffect } from 'react';
import { drawLightcycle } from '../../backend/bikeRenderer';

/**
 * Interactive Live Preview Canvas for a Tron Lightcycle.
 * Renders the bike with full glowing hubless wheels, thrusters, ground reflections,
 * dynamic trail wake, and forward photonic headlights.
 */
export default function BikePreviewCanvas({
  theme,
  model = 'HOVER_BIKE',
  width = 240,
  height = 110,
  isBoosting = false,
  showGrid = true,
  className = '',
  cycleScale = 1.0,
}) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5, hover: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    // Mouse tilt tracking
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = (e.clientX - rect.left) / rect.width;
      mouseRef.current.y = (e.clientY - rect.top) / rect.height;
      mouseRef.current.hover = true;
    };
    const handleMouseLeave = () => {
      mouseRef.current.hover = false;
      mouseRef.current.x = 0.5;
      mouseRef.current.y = 0.5;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      const time = performance.now();

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      // Deep Cyber Staging Bay Background
      const bayGrad = ctx.createLinearGradient(0, 0, 0, height);
      bayGrad.addColorStop(0, '#060a1a');
      bayGrad.addColorStop(0.5, '#040713');
      bayGrad.addColorStop(1, '#020409');
      ctx.fillStyle = bayGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle Grid Floor
      if (showGrid) {
        ctx.strokeStyle = 'rgba(139, 238, 228, 0.07)';
        ctx.lineWidth = 1;
        const step = 18;
        ctx.beginPath();
        for (let x = 0; x <= width; x += step) {
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
        }
        for (let y = 0; y <= height; y += step) {
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
        }
        ctx.stroke();
      }

      // Dynamic floating hover & mouse-reactive tilt
      const hoverY = Math.sin(time * 0.003) * 2.5;
      const targetBank = mouseRef.current.hover
        ? (mouseRef.current.y - 0.5) * 0.12
        : Math.sin(time * 0.002) * 0.025;

      const centerX = width * 0.48;
      const centerY = height * 0.52 + hoverY;
      const cycleLength = 96 * cycleScale;
      const cycleWidth = 44 * cycleScale;
      const mainColor = theme?.main || '#4FC1E9';

      // Trailing Live Light Ribbon Wake in Hangar
      ctx.save();
      const trailStartX = centerX - cycleLength * 0.44;
      const trailLen = width * 0.38;
      const ribbonGrad = ctx.createLinearGradient(trailStartX, 0, trailStartX - trailLen, 0);
      ribbonGrad.addColorStop(0, mainColor);
      ribbonGrad.addColorStop(0.3, theme?.secondary || mainColor);
      ribbonGrad.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.strokeStyle = ribbonGrad;
      ctx.lineWidth = 3.2;
      ctx.shadowColor = mainColor;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(trailStartX, centerY);
      ctx.lineTo(trailStartX - trailLen, centerY);
      ctx.stroke();

      // Inner white core of trail
      ctx.strokeStyle = theme?.core || '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.shadowBlur = 3;
      ctx.beginPath();
      ctx.moveTo(trailStartX, centerY);
      ctx.lineTo(trailStartX - trailLen * 0.6, centerY);
      ctx.stroke();
      ctx.restore();

      // Draw the High-Fidelity Lightcycle
      drawLightcycle(
        ctx,
        {
          x: centerX,
          y: centerY,
          angle: targetBank,
          theme,
          model,
          isBoosting,
          shield: 0,
          showHeadlight: true,
        },
        cycleLength,
        cycleWidth,
        time
      );

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationId);
    };
  }, [theme, model, width, height, isBoosting, showGrid, cycleScale]);

  return (
    <div className={`bike-preview-canvas-wrapper ${className}`}>
      <canvas ref={canvasRef} className="bike-preview-canvas" />
    </div>
  );
}
