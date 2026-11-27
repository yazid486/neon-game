import React, { useRef, useEffect } from 'react';

/**
 * Circuit-Board Style Background Canvas
 * Inspired by modern tech-panel aesthetics:
 *  - Dark outer frame with chamfered inner panel
 *  - Neon circuit traces with junction nodes & circles
 *  - Diagonal accent stripes on the left edge
 *  - Subtle grid overlay, decorative data blocks, and bottom telemetry bar
 *  - Animated flowing data pulses along circuit traces
 */
export default function TronBackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // ── Color Palette (Grey, Black & Yellow) ──
    const OUTER = '#050506';
    const PANEL = '#14161b';
    const PANEL_LIGHT = '#1c1f26';
    const TRACE = '#f5c518'; // Electric Yellow primary
    const TRACE_ALT = '#8c95a4'; // Steel Grey secondary
    const GRID_LINE = 'rgba(255, 255, 255, 0.05)';
    const NODE_FILL = '#090a0c';
    const DATA_BLOCK = 'rgba(245, 197, 24, 0.38)';

    // ── Chamfer / Clip Geometry ──
    const MARGIN = Math.min(W, H) * 0.03;
    const CHAMFER = Math.min(W, H) * 0.045;

    function chamferedPath(x, y, w, h, c) {
      ctx.beginPath();
      ctx.moveTo(x + c, y);
      ctx.lineTo(x + w - c, y);
      ctx.lineTo(x + w, y + c);
      ctx.lineTo(x + w, y + h - c);
      ctx.lineTo(x + w - c, y + h);
      ctx.lineTo(x + c, y + h);
      ctx.lineTo(x, y + h - c);
      ctx.lineTo(x, y + c);
      ctx.closePath();
    }

    // ── Circuit Trace Definition ──
    // Each trace is a polyline path with optional junction circles
    function buildTraces() {
      const m = MARGIN;
      const traces = [];

      // === CYAN CIRCUIT TRACES ===

      // Top horizontal trace with right-angle bends
      traces.push({
        color: TRACE,
        width: 1.6,
        points: [
          { x: W * 0.22, y: m + H * 0.06 },
          { x: W * 0.35, y: m + H * 0.06 },
          { x: W * 0.38, y: m + H * 0.09 },
          { x: W * 0.60, y: m + H * 0.09 },
        ],
        nodes: [
          { x: W * 0.22, y: m + H * 0.06, r: 3, filled: true },
          { x: W * 0.38, y: m + H * 0.09, r: 5, filled: false },
        ],
      });

      // Right vertical trace running down the right side
      traces.push({
        color: TRACE,
        width: 1.6,
        points: [
          { x: W - m - W * 0.06, y: m + H * 0.04 },
          { x: W - m - W * 0.06, y: H * 0.35 },
          { x: W - m - W * 0.10, y: H * 0.40 },
          { x: W - m - W * 0.10, y: H * 0.60 },
        ],
        nodes: [
          { x: W - m - W * 0.06, y: m + H * 0.04, r: 3, filled: true },
          { x: W - m - W * 0.10, y: H * 0.40, r: 6, filled: false },
        ],
      });

      // Bottom right horizontal trace
      traces.push({
        color: TRACE,
        width: 1.4,
        points: [
          { x: W * 0.55, y: H - m - H * 0.10 },
          { x: W * 0.72, y: H - m - H * 0.10 },
          { x: W * 0.76, y: H - m - H * 0.06 },
          { x: W * 0.88, y: H - m - H * 0.06 },
        ],
        nodes: [
          { x: W * 0.76, y: H - m - H * 0.06, r: 5, filled: false },
          { x: W * 0.88, y: H - m - H * 0.06, r: 3, filled: true },
        ],
      });

      // Mid-left crossing trace
      traces.push({
        color: TRACE,
        width: 1.2,
        points: [
          { x: m + W * 0.08, y: H * 0.42 },
          { x: W * 0.24, y: H * 0.42 },
          { x: W * 0.28, y: H * 0.38 },
          { x: W * 0.42, y: H * 0.38 },
        ],
        nodes: [
          { x: W * 0.28, y: H * 0.38, r: 4, filled: false },
        ],
      });

      // === ORANGE ACCENT TRACES ===

      // Top-right diagonal accent trace
      traces.push({
        color: TRACE_ALT,
        width: 1.8,
        points: [
          { x: W * 0.65, y: m + H * 0.04 },
          { x: W * 0.65, y: H * 0.14 },
          { x: W * 0.72, y: H * 0.18 },
          { x: W * 0.82, y: H * 0.18 },
          { x: W * 0.82, y: H * 0.32 },
        ],
        nodes: [
          { x: W * 0.65, y: m + H * 0.04, r: 3.5, filled: true },
          { x: W * 0.72, y: H * 0.18, r: 6, filled: false },
        ],
      });

      // Bottom-left orange trace
      traces.push({
        color: TRACE_ALT,
        width: 1.6,
        points: [
          { x: W * 0.15, y: H * 0.72 },
          { x: W * 0.30, y: H * 0.72 },
          { x: W * 0.34, y: H * 0.68 },
          { x: W * 0.50, y: H * 0.68 },
        ],
        nodes: [
          { x: W * 0.15, y: H * 0.72, r: 3, filled: true },
          { x: W * 0.34, y: H * 0.68, r: 5, filled: false },
        ],
      });

      // Right-side orange vertical
      traces.push({
        color: TRACE_ALT,
        width: 1.4,
        points: [
          { x: W - m - W * 0.03, y: H * 0.52 },
          { x: W - m - W * 0.03, y: H * 0.78 },
          { x: W - m - W * 0.08, y: H * 0.84 },
        ],
        nodes: [
          { x: W - m - W * 0.08, y: H * 0.84, r: 5, filled: false },
        ],
      });

      return traces;
    }

    // ── Data Pulses along traces (animated dots) ──
    const pulses = Array.from({ length: 12 }, () => ({
      traceIdx: Math.floor(Math.random() * 7),
      progress: Math.random(),
      speed: (Math.random() * 0.3 + 0.15) * 0.01,
      size: Math.random() * 2.5 + 1.5,
    }));

    // ── Decorative data blocks (small squares scattered on panel) ──
    const dataBlocks = Array.from({ length: 18 }, () => ({
      x: MARGIN + Math.random() * (W - MARGIN * 2),
      y: MARGIN + Math.random() * (H - MARGIN * 2),
      s: Math.random() * 4 + 2,
      opacity: Math.random() * 0.4 + 0.1,
    }));

    // ── Render Loop ──
    const render = () => {
      // 1. Deep dark outer background
      ctx.fillStyle = OUTER;
      ctx.fillRect(0, 0, W, H);

      // 2. Chamfered inner panel
      const px = MARGIN;
      const py = MARGIN;
      const pw = W - MARGIN * 2;
      const ph = H - MARGIN * 2;

      ctx.save();
      chamferedPath(px, py, pw, ph, CHAMFER);

      // Panel fill with subtle gradient
      const panelGrad = ctx.createLinearGradient(px, py, px + pw, py + ph);
      panelGrad.addColorStop(0, PANEL);
      panelGrad.addColorStop(0.3, PANEL_LIGHT);
      panelGrad.addColorStop(0.7, PANEL);
      panelGrad.addColorStop(1, PANEL_LIGHT);
      ctx.fillStyle = panelGrad;
      ctx.fill();

      // Panel border glow
      ctx.strokeStyle = 'rgba(245, 197, 24, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      // 3. Subtle Grid Overlay inside panel
      ctx.save();
      chamferedPath(px, py, pw, ph, CHAMFER);
      ctx.clip();

      const gridSpacing = Math.max(30, W * 0.028);
      ctx.strokeStyle = GRID_LINE;
      ctx.lineWidth = 0.5;
      for (let gx = px; gx < px + pw; gx += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(gx, py);
        ctx.lineTo(gx, py + ph);
        ctx.stroke();
      }
      for (let gy = py; gy < py + ph; gy += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(px, gy);
        ctx.lineTo(px + pw, gy);
        ctx.stroke();
      }

      // 4. Specular highlight diagonals (panel sheen)
      const sheenGrad = ctx.createLinearGradient(px, py, px + pw * 0.5, py + ph * 0.4);
      sheenGrad.addColorStop(0, 'rgba(255, 255, 255, 0.03)');
      sheenGrad.addColorStop(0.5, 'rgba(245, 197, 24, 0.015)');
      sheenGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = sheenGrad;
      ctx.beginPath();
      ctx.moveTo(px + CHAMFER, py);
      ctx.lineTo(px + pw * 0.55, py);
      ctx.lineTo(px + pw * 0.35, py + ph * 0.5);
      ctx.lineTo(px + CHAMFER, py + ph * 0.35);
      ctx.closePath();
      ctx.fill();

      // 5. Diagonal Accent Stripes (top-left corner area)
      const stripeCount = 10;
      const stripeWidth = Math.min(W, H) * 0.012;
      const stripeGap = stripeWidth * 2.2;

      ctx.save();
      ctx.globalAlpha = 0.55;
      for (let i = 0; i < stripeCount; i++) {
        const offset = i * stripeGap;
        // Alternating yellow and steel grey stripes
        ctx.strokeStyle = i % 3 === 0 ? TRACE : (i % 3 === 1 ? '#4b5563' : 'rgba(255, 255, 255, 0.12)');
        ctx.lineWidth = stripeWidth;
        ctx.beginPath();
        ctx.moveTo(px + offset, py + ph * 0.2);
        ctx.lineTo(px + offset + ph * 0.35, py + ph * 0.55);
        ctx.stroke();
      }
      ctx.restore();

      // Hatched overlay on stripes area
      ctx.save();
      ctx.globalAlpha = 0.08;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 0.5;
      for (let i = 0; i < 20; i++) {
        const hy = py + ph * 0.2 + i * 8;
        ctx.beginPath();
        ctx.moveTo(px, hy);
        ctx.lineTo(px + W * 0.12, hy);
        ctx.stroke();
      }
      ctx.restore();

      // 6. Circuit Traces
      const traces = buildTraces();
      traces.forEach((trace) => {
        ctx.save();
        ctx.strokeStyle = trace.color;
        ctx.lineWidth = trace.width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowColor = trace.color;
        ctx.shadowBlur = 6;

        ctx.beginPath();
        if (trace.points.length > 0) {
          ctx.moveTo(trace.points[0].x, trace.points[0].y);
          for (let i = 1; i < trace.points.length; i++) {
            ctx.lineTo(trace.points[i].x, trace.points[i].y);
          }
        }
        ctx.stroke();

        // Junction nodes
        if (trace.nodes) {
          trace.nodes.forEach((node) => {
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
            if (node.filled) {
              ctx.fillStyle = trace.color;
              ctx.fill();
            } else {
              ctx.strokeStyle = trace.color;
              ctx.lineWidth = 1.6;
              ctx.fillStyle = NODE_FILL;
              ctx.fill();
              ctx.stroke();
            }
          });
        }
        ctx.restore();
      });

      // 7. Animated Data Pulses
      pulses.forEach((pulse) => {
        pulse.progress += pulse.speed;
        if (pulse.progress > 1) {
          pulse.progress = 0;
          pulse.traceIdx = Math.floor(Math.random() * traces.length);
        }
        const trace = traces[pulse.traceIdx];
        if (!trace || trace.points.length < 2) return;

        // Interpolate position along the trace polyline
        const totalSegs = trace.points.length - 1;
        const segFloat = pulse.progress * totalSegs;
        const segIdx = Math.min(Math.floor(segFloat), totalSegs - 1);
        const segT = segFloat - segIdx;
        const p0 = trace.points[segIdx];
        const p1 = trace.points[segIdx + 1];
        const ppx = p0.x + (p1.x - p0.x) * segT;
        const ppy = p0.y + (p1.y - p0.y) * segT;

        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = trace.color;
        ctx.shadowBlur = 10;
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.arc(ppx, ppy, pulse.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 8. Scattered Data Blocks
      dataBlocks.forEach((db) => {
        ctx.save();
        ctx.globalAlpha = db.opacity;
        ctx.fillStyle = DATA_BLOCK;
        ctx.fillRect(db.x, db.y, db.s, db.s);
        ctx.restore();
      });

      // 9. Bottom Telemetry / Data Bar
      const barY = H - MARGIN - H * 0.045;
      const barH = H * 0.025;

      // Triangle row
      ctx.save();
      ctx.fillStyle = 'rgba(245, 197, 24, 0.28)';
      const triSize = 7;
      const triGap = 16;
      const triStartX = px + W * 0.12;
      for (let i = 0; i < 20; i++) {
        const tx = triStartX + i * triGap;
        if (tx > px + pw - CHAMFER) break;
        ctx.beginPath();
        ctx.moveTo(tx, barY + barH);
        ctx.lineTo(tx + triSize * 0.5, barY + barH - triSize);
        ctx.lineTo(tx + triSize, barY + barH);
        ctx.closePath();
        // Alternate filled and outline
        if (i % 2 === 0) {
          ctx.fill();
        } else {
          ctx.strokeStyle = 'rgba(156, 163, 175, 0.35)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
      ctx.restore();

      // Horizontal data bars (right side of bottom)
      ctx.save();
      const dataBarX = px + W * 0.55;
      const barWidths = [W * 0.06, W * 0.03, W * 0.08, W * 0.04, W * 0.05, W * 0.02, W * 0.07];
      let currentX = dataBarX;
      barWidths.forEach((bw, i) => {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(245, 197, 24, 0.35)' : 'rgba(156, 163, 175, 0.28)';
        ctx.fillRect(currentX, barY + barH * 0.3, bw, barH * 0.4);
        currentX += bw + 4;
      });
      ctx.restore();

      // 10. Corner accent brackets (chamfered panel corners)
      const bracketLen = Math.min(W, H) * 0.035;
      const bracketW = 2;
      ctx.save();
      ctx.strokeStyle = 'rgba(245, 197, 24, 0.65)';
      ctx.lineWidth = bracketW;
      ctx.shadowColor = TRACE;
      ctx.shadowBlur = 4;

      // Top-left
      ctx.beginPath();
      ctx.moveTo(px, py + CHAMFER + bracketLen);
      ctx.lineTo(px, py + CHAMFER);
      ctx.lineTo(px + CHAMFER, py);
      ctx.lineTo(px + CHAMFER + bracketLen, py);
      ctx.stroke();

      // Top-right
      ctx.beginPath();
      ctx.moveTo(px + pw - CHAMFER - bracketLen, py);
      ctx.lineTo(px + pw - CHAMFER, py);
      ctx.lineTo(px + pw, py + CHAMFER);
      ctx.lineTo(px + pw, py + CHAMFER + bracketLen);
      ctx.stroke();

      // Bottom-left
      ctx.beginPath();
      ctx.moveTo(px, py + ph - CHAMFER - bracketLen);
      ctx.lineTo(px, py + ph - CHAMFER);
      ctx.lineTo(px + CHAMFER, py + ph);
      ctx.lineTo(px + CHAMFER + bracketLen, py + ph);
      ctx.stroke();

      // Bottom-right
      ctx.beginPath();
      ctx.moveTo(px + pw - CHAMFER - bracketLen, py + ph);
      ctx.lineTo(px + pw - CHAMFER, py + ph);
      ctx.lineTo(px + pw, py + ph - CHAMFER);
      ctx.lineTo(px + pw, py + ph - CHAMFER - bracketLen);
      ctx.stroke();

      ctx.restore();

      // 11. Subtle outer edge glow
      const edgeGrad = ctx.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.3, W * 0.5, H * 0.5, Math.max(W, H) * 0.7);
      edgeGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      edgeGrad.addColorStop(1, 'rgba(0, 0, 0, 0.3)');
      ctx.fillStyle = edgeGrad;
      ctx.fillRect(0, 0, W, H);

      ctx.restore(); // end panel clip

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="home-bg-canvas" />;
}
