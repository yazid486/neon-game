import React, { useRef, useEffect } from 'react';
import { DIRECTIONS } from '../../backend/constants';
import { drawLightcycle } from '../../backend/bikeRenderer';

export default function TronCanvas({ engine, crtScanlines = true }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const shakeRef = useRef(0);
  const sizeRef = useRef({ w: 800, h: 550, dpr: 1 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;

    // Handle screen shake trigger on derez
    const onDerezShake = () => {
      shakeRef.current = 14;
    };
    engine.addDerezListener(onDerezShake);

    // Auto resize canvas to fit container perfectly while preserving grid aspect
    const resizeCanvas = () => {
      if (!container || !canvas) return;

      const rect = container.getBoundingClientRect();
      // Maximize arena canvas filling almost entire viewport
      const availW = Math.max(100, rect.width - 6);
      const availH = Math.max(100, rect.height - 6);
      const targetAspect = engine.cols / engine.rows;

      let w = availW;
      let h = availH;

      if (w / h > targetAspect) {
        w = h * targetAspect;
      } else {
        h = w / targetAspect;
      }

      w = Math.floor(w);
      h = Math.floor(h);

      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      sizeRef.current = { w, h, dpr };
    };

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });
    resizeObserver.observe(container);
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const render = () => {
      engine.update();

      const { w: width, h: height, dpr } = sizeRef.current;
      const time = performance.now();

      // Shake decay
      let shakeX = 0;
      let shakeY = 0;
      if (shakeRef.current > 0) {
        shakeX = (Math.random() - 0.5) * shakeRef.current;
        shakeY = (Math.random() - 0.5) * shakeRef.current;
        shakeRef.current *= 0.9;
        if (shakeRef.current < 0.2) shakeRef.current = 0;
      }

      // Reset transform cleanly every frame and scale for retina
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      ctx.save();
      ctx.translate(shakeX, shakeY);

      const cellW = width / engine.cols;
      const cellH = height / engine.rows;

      // 1. Draw Deep Obsidian Grid Background (Grey, Black & Yellow theme)
      ctx.fillStyle = '#090a0d';
      ctx.fillRect(0, 0, width, height);

      // Grid Floor Lines (subtle steel grey)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= engine.cols; x += 2) {
        const px = x * cellW;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, height);
      }
      for (let y = 0; y <= engine.rows; y += 2) {
        const py = y * cellH;
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
      }
      ctx.stroke();

      // Major Subgrid divisions with subtle yellow tint
      ctx.strokeStyle = 'rgba(245, 197, 24, 0.12)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let x = 0; x <= engine.cols; x += 10) {
        const px = x * cellW;
        ctx.moveTo(px, 0);
        ctx.lineTo(px, height);
      }
      for (let y = 0; y <= engine.rows; y += 10) {
        const py = y * cellH;
        ctx.moveTo(0, py);
        ctx.lineTo(width, py);
      }
      ctx.stroke();

      // 2. Quantum Warp Perimeter (Pass-Through Wrap-Around Field)
      // Animated dashed phase rift perimeter indicating boundary wrap
      ctx.save();
      const warpOffset = (time * 0.02) % 24;
      ctx.lineDashOffset = -warpOffset;
      ctx.setLineDash([14, 8]);
      ctx.strokeStyle = '#f5c518';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = '#f5c518';
      ctx.shadowBlur = 12;
      ctx.strokeRect(1.5, 1.5, width - 3, height - 3);

      // Inner secondary steel-grey phase line
      ctx.lineDashOffset = warpOffset;
      ctx.setLineDash([8, 14]);
      ctx.strokeStyle = 'rgba(180, 188, 200, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = '#9ca3af';
      ctx.shadowBlur = 8;
      ctx.strokeRect(3, 3, width - 6, height - 6);
      ctx.restore();

      // Corner Quantum Stabilizer Nodes
      ctx.save();
      const cornerSize = 18;
      ctx.fillStyle = '#f5c518';
      ctx.shadowColor = '#f5c518';
      ctx.shadowBlur = 10;
      // Top-Left
      ctx.fillRect(0, 0, cornerSize, 3);
      ctx.fillRect(0, 0, 3, cornerSize);
      // Top-Right
      ctx.fillRect(width - cornerSize, 0, cornerSize, 3);
      ctx.fillRect(width - 3, 0, 3, cornerSize);
      // Bottom-Left
      ctx.fillRect(0, height - 3, cornerSize, 3);
      ctx.fillRect(0, height - cornerSize, 3, cornerSize);
      // Bottom-Right
      ctx.fillRect(width - cornerSize, height - 3, cornerSize, 3);
      ctx.fillRect(width - 3, height - cornerSize, 3, cornerSize);
      ctx.restore();

      // Wrap Directional Chevrons (subtle visual indicator along perimeter)
      ctx.save();
      ctx.fillStyle = 'rgba(245, 197, 24, 0.45)';
      ctx.font = '9px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const chevronPulse = Math.sin(time * 0.003) * 0.2 + 0.5;
      ctx.globalAlpha = chevronPulse;
      // Top / Bottom Edge Chevrons
      for (let x = cellW * 15; x < width - cellW * 10; x += cellW * 20) {
        ctx.fillText('▲ WARP ▲', x, 7);
        ctx.fillText('▼ WARP ▼', x, height - 7);
      }
      // Left / Right Edge Chevrons
      for (let y = cellH * 12; y < height - cellH * 8; y += cellH * 16) {
        ctx.fillText('◄', 6, y);
        ctx.fillText('►', width - 6, y);
      }
      ctx.restore();

      // 3. Draw Trails for Each Bike (5x Bike Length, Wrap-Safe Ribbon)
      for (const bike of engine.bikes) {
        if (bike.trail.length < 2) continue;

        const theme = bike.theme;

        // Path generator that respects toroidal wrap boundaries without forward spikes
        const buildRibbonPath = () => {
          ctx.beginPath();
          if (bike.trail.length === 0) return;

          let prev = bike.trail[0];
          ctx.moveTo(prev.x * cellW + cellW * 0.5, prev.y * cellH + cellH * 0.5);

          const trailLimit = bike.alive ? bike.trail.length - 1 : bike.trail.length;

          for (let i = 1; i < trailLimit; i++) {
            const curr = bike.trail[i];
            const isWrapped = Math.abs(curr.x - prev.x) > 1 || Math.abs(curr.y - prev.y) > 1 || curr.isWrap;
            const px = curr.x * cellW + cellW * 0.5;
            const py = curr.y * cellH + cellH * 0.5;
            if (isWrapped) {
              ctx.moveTo(px, py);
            } else {
              ctx.lineTo(px, py);
            }
            prev = curr;
          }

          if (bike.alive) {
            const rx = bike.renderX * cellW + cellW * 0.5;
            const ry = bike.renderY * cellH + cellH * 0.5;
            const isWrapped = Math.abs(bike.x - prev.x) > 1 || Math.abs(bike.y - prev.y) > 1;
            if (isWrapped) {
              ctx.moveTo(rx, ry);
            } else {
              ctx.lineTo(rx, ry);
            }
          }
        };

        // Outer Neon Glow Pass (sleek, refined beam profile)
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = theme.main;
        ctx.shadowColor = theme.main;
        ctx.shadowBlur = 9;
        ctx.lineWidth = Math.max(cellW * 0.48, 2.6);
        buildRibbonPath();
        ctx.stroke();

        // Inner Bright Core Beam Pass
        ctx.strokeStyle = theme.core;
        ctx.lineWidth = Math.max(cellW * 0.20, 1.3);
        ctx.shadowBlur = 3;
        buildRibbonPath();
        ctx.stroke();

        // Dissolving Tail Energy Spark at oldest segment
        const tail = bike.trail[0];
        const tx = tail.x * cellW + cellW * 0.5;
        const ty = tail.y * cellH + cellH * 0.5;
        ctx.fillStyle = theme.main;
        ctx.shadowColor = theme.main;
        ctx.shadowBlur = 7;
        ctx.beginPath();
        ctx.arc(tx, ty, Math.max(cellW * 0.24, 1.6), 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // 4. Draw Lightcycles (Bikes)
      const currentTime = performance.now();
      for (const bike of engine.bikes) {
        if (!bike.alive) continue;

        const bx = bike.renderX * cellW + cellW * 0.5;
        const by = bike.renderY * cellH + cellH * 0.5;
        const dirAngle = DIRECTIONS[bike.dir]?.angle || 0;

        const cycleLength = Math.max(cellW * 5.2, 56);
        const cycleWidth = Math.max(cellH * 2.6, 28);

        drawLightcycle(
          ctx,
          {
            x: bx,
            y: by,
            angle: dirAngle,
            theme: bike.theme,
            model: bike.model || 'HOVER_BIKE',
            isBoosting: bike.isBoosting,
            shield: bike.shield,
          },
          cycleLength,
          cycleWidth,
          currentTime
        );
      }

      // 6. Draw Particles & Derez Explosion Shards
      for (const p of engine.particles) {
        const px = p.x * cellW + cellW * 0.5;
        const py = p.y * cellH + cellH * 0.5;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;

        if (p.isShard) {
          ctx.translate(px, py);
          ctx.rotate(p.rot);
          ctx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size * 1.6);
        } else {
          ctx.beginPath();
          ctx.arc(px, py, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      engine.removeDerezListener(onDerezShake);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [engine]);

  return (
    <div
      ref={containerRef}
      className={`tron-canvas-wrapper ${crtScanlines ? 'crt-scanlines' : ''}`}
      id="tron-arena-container"
    >
      <canvas ref={canvasRef} id="tron-arena-canvas" />
    </div>
  );
}
