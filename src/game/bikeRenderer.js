// Tron Lightcycle Canvas Renderer — 4 Authentic Top-Down Lightcycle Models
// All models render within [-L/2, +L/2] along X (forward) and [-W/2, +W/2] along Y.

const TAU = Math.PI * 2;

/**
 * Standard polygon rounded rectangle helper (safe on all 2D canvas contexts).
 */
export function roundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

/**
 * Hubless neon ring wheel (Tron: Legacy signature)
 */
function drawHublessWheel(ctx, x, y, radius, thickness, theme) {
  ctx.save();
  // Outer tire rubber
  ctx.fillStyle = '#0a0d13';
  ctx.strokeStyle = '#1e2430';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Glowing neon inner rim
  ctx.strokeStyle = theme.main;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 6;
  ctx.lineWidth = thickness;
  ctx.beginPath();
  ctx.arc(x, y, radius - thickness * 0.7, 0, TAU);
  ctx.stroke();

  // Hollow hub interior (Grid passes through)
  ctx.fillStyle = '#06080d';
  ctx.shadowBlur = 0;
  ctx.beginPath();
  ctx.arc(x, y, radius - thickness * 1.5, 0, TAU);
  ctx.fill();
  ctx.restore();
}

/**
 * Solid spoked vintage wheel (1982 Encom signature)
 */
function drawSpokedWheel(ctx, x, y, radius, theme) {
  ctx.save();
  ctx.fillStyle = '#0d1117';
  ctx.strokeStyle = theme.main;
  ctx.lineWidth = 1.4;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 5;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Spokes
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * (radius * 0.3), y + Math.sin(a) * (radius * 0.3));
    ctx.lineTo(x + Math.cos(a) * (radius * 0.85), y + Math.sin(a) * (radius * 0.85));
    ctx.stroke();
  }

  // Center hubcap
  ctx.fillStyle = theme.core;
  ctx.beginPath();
  ctx.arc(x, y, radius * 0.25, 0, TAU);
  ctx.fill();
  ctx.restore();
}

/**
 * 1. APEX ENFORCER (Gen-5 Monocoque)
 */
function drawApexModel(ctx, L, W, theme) {
  const wheelR = W * 0.36;
  const wheelThick = W * 0.12;

  // Wheels
  drawHublessWheel(ctx, -L * 0.32, 0, wheelR, wheelThick, theme);
  drawHublessWheel(ctx, L * 0.32, 0, wheelR * 0.95, wheelThick, theme);

  // Aerodynamic Monocoque Body
  ctx.save();
  ctx.fillStyle = '#0e131d';
  ctx.strokeStyle = 'rgba(120, 140, 175, 0.5)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L * 0.42, 0);
  ctx.bezierCurveTo(L * 0.30, -W * 0.38, -L * 0.10, -W * 0.42, -L * 0.40, -W * 0.28);
  ctx.lineTo(-L * 0.44, -W * 0.18);
  ctx.lineTo(-L * 0.36, 0);
  ctx.lineTo(-L * 0.44, W * 0.18);
  ctx.lineTo(-L * 0.40, W * 0.28);
  ctx.bezierCurveTo(-L * 0.10, W * 0.42, L * 0.30, W * 0.38, L * 0.42, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Darkened cockpit canopy
  ctx.fillStyle = '#05070a';
  ctx.strokeStyle = theme.secondary;
  ctx.lineWidth = 0.8;
  roundedRect(ctx, -L * 0.08, -W * 0.20, L * 0.28, W * 0.40, W * 0.12);
  ctx.fill();
  ctx.stroke();

  // Specular canopy glare
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(-L * 0.04, -W * 0.14);
  ctx.lineTo(L * 0.12, -W * 0.14);
  ctx.stroke();

  // Luminous Dorsal Spine (Core Tron Identity)
  ctx.strokeStyle = theme.main;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 8;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-L * 0.38, 0);
  ctx.lineTo(L * 0.36, 0);
  ctx.stroke();

  // Dorsal White Core Line
  ctx.strokeStyle = theme.core;
  ctx.lineWidth = 1.0;
  ctx.shadowBlur = 2;
  ctx.beginPath();
  ctx.moveTo(-L * 0.28, 0);
  ctx.lineTo(L * 0.32, 0);
  ctx.stroke();

  // Split Tail Fins
  ctx.strokeStyle = theme.main;
  ctx.lineWidth = 1.6;
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.moveTo(-L * 0.20, -W * 0.32);
  ctx.lineTo(-L * 0.42, -W * 0.30);
  ctx.moveTo(-L * 0.20, W * 0.32);
  ctx.lineTo(-L * 0.42, W * 0.30);
  ctx.stroke();

  // Front Slit Headlights
  ctx.fillStyle = theme.core;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 10;
  ctx.fillRect(L * 0.38, -W * 0.14, L * 0.04, W * 0.08);
  ctx.fillRect(L * 0.38, W * 0.06, L * 0.04, W * 0.08);

  ctx.restore();
}

/**
 * 2. VALKYRIE INTERCEPTOR (Heavy Stealth Combat Frame)
 */
function drawValkyrieModel(ctx, L, W, theme) {
  const wheelR = W * 0.38;
  const wheelThick = W * 0.14;

  // Heavy dual-tread wheels
  drawHublessWheel(ctx, -L * 0.30, 0, wheelR, wheelThick, theme);
  drawHublessWheel(ctx, L * 0.28, 0, wheelR, wheelThick, theme);

  ctx.save();
  // Faceted Wedge Stealth Body
  ctx.fillStyle = '#11151f';
  ctx.strokeStyle = 'rgba(130, 150, 180, 0.6)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(L * 0.44, 0);
  ctx.lineTo(L * 0.24, -W * 0.48); // Sharp nose chamfer
  ctx.lineTo(L * 0.04, -W * 0.36); // Canard intake recess
  ctx.lineTo(-L * 0.12, -W * 0.50); // Swept winglet tip
  ctx.lineTo(-L * 0.42, -W * 0.32); // Rear flank
  ctx.lineTo(-L * 0.42, W * 0.32);
  ctx.lineTo(-L * 0.12, W * 0.50);
  ctx.lineTo(L * 0.04, W * 0.36);
  ctx.lineTo(L * 0.24, W * 0.48);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Heavy Armor Plates
  ctx.fillStyle = '#090c12';
  roundedRect(ctx, -L * 0.16, -W * 0.26, L * 0.32, W * 0.52, W * 0.08);
  ctx.fill();

  // Angular Cockpit HUD
  ctx.strokeStyle = theme.main;
  ctx.lineWidth = 1.2;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.moveTo(L * 0.20, 0);
  ctx.lineTo(L * 0.06, -W * 0.18);
  ctx.lineTo(-L * 0.08, -W * 0.18);
  ctx.lineTo(-L * 0.14, 0);
  ctx.lineTo(-L * 0.08, W * 0.18);
  ctx.lineTo(L * 0.06, W * 0.18);
  ctx.closePath();
  ctx.stroke();

  // Turbine Intake Cowls
  ctx.fillStyle = theme.secondary;
  ctx.shadowBlur = 5;
  roundedRect(ctx, -L * 0.02, -W * 0.34, L * 0.12, W * 0.09, 2);
  ctx.fill();
  roundedRect(ctx, -L * 0.02, W * 0.25, L * 0.12, W * 0.09, 2);
  ctx.fill();

  // Winglet Luminous Leading Edges
  ctx.strokeStyle = theme.main;
  ctx.lineWidth = 1.8;
  ctx.shadowBlur = 7;
  ctx.beginPath();
  ctx.moveTo(L * 0.04, -W * 0.36);
  ctx.lineTo(-L * 0.12, -W * 0.50);
  ctx.moveTo(L * 0.04, W * 0.36);
  ctx.lineTo(-L * 0.12, W * 0.50);
  ctx.stroke();

  // Dual Rear Exhaust Heat Sinks
  ctx.fillStyle = theme.core;
  ctx.shadowBlur = 9;
  ctx.fillRect(-L * 0.43, -W * 0.22, L * 0.04, W * 0.12);
  ctx.fillRect(-L * 0.43, W * 0.10, L * 0.04, W * 0.12);

  ctx.restore();
}

/**
 * 3. PHANTOM (Hyper Speeder Prototype)
 */
function drawPhantomModel(ctx, L, W, theme) {
  const ringR = W * 0.34;

  // Floating Mag-Lev Rings (detached look)
  ctx.save();
  ctx.strokeStyle = theme.main;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 8;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(-L * 0.34, 0, ringR, 0, TAU);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(L * 0.34, 0, ringR * 0.85, 0, TAU);
  ctx.stroke();

  // Inner floating core
  ctx.fillStyle = theme.core;
  ctx.shadowBlur = 4;
  ctx.beginPath();
  ctx.arc(-L * 0.34, 0, ringR * 0.35, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(L * 0.34, 0, ringR * 0.3, 0, TAU);
  ctx.fill();
  ctx.restore();

  // Needle Fuselage + Titanium Trellis
  ctx.save();
  ctx.fillStyle = '#080a0f';
  ctx.strokeStyle = 'rgba(100, 130, 170, 0.7)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L * 0.46, 0); // Ultra needle nose
  ctx.lineTo(L * 0.18, -W * 0.20);
  ctx.lineTo(-L * 0.28, -W * 0.22);
  ctx.lineTo(-L * 0.42, 0);
  ctx.lineTo(-L * 0.28, W * 0.22);
  ctx.lineTo(L * 0.18, W * 0.20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Exposed Lightweight Trellis Truss
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(-L * 0.22, -W * 0.18);
  ctx.lineTo(-L * 0.08, W * 0.18);
  ctx.lineTo(L * 0.06, -W * 0.18);
  ctx.lineTo(L * 0.18, W * 0.18);
  ctx.stroke();

  // Pulsating Reactor Core
  ctx.fillStyle = theme.main;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(0, 0, W * 0.16, 0, TAU);
  ctx.fill();

  ctx.fillStyle = theme.core;
  ctx.shadowBlur = 5;
  ctx.beginPath();
  ctx.arc(0, 0, W * 0.09, 0, TAU);
  ctx.fill();

  // Razor Crystalline Light Blades (Forward Pointers)
  ctx.strokeStyle = theme.main;
  ctx.lineWidth = 1.6;
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(L * 0.12, -W * 0.26);
  ctx.lineTo(L * 0.44, -W * 0.10);
  ctx.moveTo(L * 0.12, W * 0.26);
  ctx.lineTo(L * 0.44, W * 0.10);
  ctx.stroke();

  ctx.restore();
}

/**
 * 4. GRID RUNNER 82 (Classic 1982 Vintage Protocol)
 */
function drawRunner82Model(ctx, L, W, theme) {
  const wheelR = W * 0.36;

  // Classic Spoked Wheels
  drawSpokedWheel(ctx, -L * 0.32, 0, wheelR, theme);
  drawSpokedWheel(ctx, L * 0.30, 0, wheelR * 0.95, theme);

  ctx.save();
  // Classic Rounded Encom Monocoque Hull
  ctx.fillStyle = '#10141c';
  ctx.strokeStyle = 'rgba(160, 180, 210, 0.7)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(0, 0, L * 0.42, W * 0.38, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Vintage Bubble Canopy Dome
  ctx.fillStyle = '#06090e';
  ctx.strokeStyle = theme.secondary;
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.ellipse(L * 0.04, 0, L * 0.18, W * 0.22, 0, 0, TAU);
  ctx.fill();
  ctx.stroke();

  // Longitudinal Retro Pinstripes
  ctx.strokeStyle = theme.main;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 6;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-L * 0.38, -W * 0.28);
  ctx.lineTo(L * 0.34, -W * 0.24);
  ctx.moveTo(-L * 0.38, W * 0.28);
  ctx.lineTo(L * 0.34, W * 0.24);
  ctx.stroke();

  // Retro Nose Telemetry Grille
  ctx.strokeStyle = theme.core;
  ctx.shadowBlur = 4;
  ctx.lineWidth = 0.9;
  for (let dy = -W * 0.12; dy <= W * 0.12; dy += W * 0.08) {
    ctx.beginPath();
    ctx.moveTo(L * 0.36, dy);
    ctx.lineTo(L * 0.42, dy);
    ctx.stroke();
  }

  // Rear Stepped LED Telemetry Block
  ctx.fillStyle = theme.core;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 8;
  ctx.fillRect(-L * 0.42, -W * 0.18, L * 0.04, W * 0.06);
  ctx.fillRect(-L * 0.42, -W * 0.03, L * 0.04, W * 0.06);
  ctx.fillRect(-L * 0.42, W * 0.12, L * 0.04, W * 0.06);

  ctx.restore();
}

/**
 * 5. SPECTRE TWIN-POD (Dual-Hull Catamaran Frame)
 */
function drawSpectreModel(ctx, L, W, theme) {
  const wheelR = W * 0.25;
  const wheelThick = W * 0.09;

  // Offset catamaran wheels
  drawHublessWheel(ctx, -L * 0.30, -W * 0.24, wheelR, wheelThick, theme);
  drawHublessWheel(ctx, L * 0.28, W * 0.24, wheelR, wheelThick, theme);

  ctx.save();
  // Cross energy bridge
  ctx.strokeStyle = theme.main;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 10;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-L * 0.06, -W * 0.30);
  ctx.lineTo(L * 0.06, W * 0.30);
  ctx.stroke();

  // Twin parallel pods
  ctx.fillStyle = '#0f131b';
  ctx.strokeStyle = 'rgba(150, 170, 195, 0.6)';
  ctx.lineWidth = 1;
  roundedRect(ctx, -L * 0.42, -W * 0.42, L * 0.80, W * 0.26, W * 0.10);
  ctx.fill();
  ctx.stroke();

  roundedRect(ctx, -L * 0.38, W * 0.16, L * 0.82, W * 0.26, W * 0.10);
  ctx.fill();
  ctx.stroke();

  // Glowing neon pod strips
  ctx.strokeStyle = theme.main;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 7;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-L * 0.34, -W * 0.29);
  ctx.lineTo(L * 0.30, -W * 0.29);
  ctx.moveTo(-L * 0.30, W * 0.29);
  ctx.lineTo(L * 0.36, W * 0.29);
  ctx.stroke();

  // Central suspended plasma core
  ctx.fillStyle = theme.core;
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(0, 0, W * 0.13, 0, TAU);
  ctx.fill();

  ctx.restore();
}

/**
 * 6. TITAN JUGGERNAUT (Heavy Armored Siege Frame)
 */
function drawTitanModel(ctx, L, W, theme) {
  ctx.save();
  // Wide heavy armored treads (front & rear)
  ctx.fillStyle = '#090b0f';
  ctx.strokeStyle = theme.main;
  ctx.lineWidth = 1.3;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 6;
  roundedRect(ctx, -L * 0.44, -W * 0.44, L * 0.24, W * 0.88, 3);
  ctx.fill();
  ctx.stroke();
  roundedRect(ctx, L * 0.18, -W * 0.40, L * 0.24, W * 0.80, 3);
  ctx.fill();
  ctx.stroke();

  // Heavy chamfered armored hull
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#151922';
  ctx.strokeStyle = 'rgba(180, 195, 215, 0.7)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(L * 0.46, 0);
  ctx.lineTo(L * 0.32, -W * 0.34);
  ctx.lineTo(-L * 0.32, -W * 0.38);
  ctx.lineTo(-L * 0.42, -W * 0.22);
  ctx.lineTo(-L * 0.42, W * 0.22);
  ctx.lineTo(-L * 0.32, W * 0.38);
  ctx.lineTo(L * 0.32, W * 0.34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Ramming prow chevrons
  ctx.strokeStyle = theme.main;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 8;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(L * 0.22, -W * 0.24);
  ctx.lineTo(L * 0.40, 0);
  ctx.lineTo(L * 0.22, W * 0.24);
  ctx.stroke();

  // Quad thermal vents
  ctx.fillStyle = theme.core;
  ctx.shadowBlur = 6;
  const ventXs = [-L * 0.14, L * 0.02];
  ventXs.forEach((vx) => {
    ctx.fillRect(vx, -W * 0.28, L * 0.09, W * 0.08);
    ctx.fillRect(vx, W * 0.20, L * 0.09, W * 0.08);
  });

  // Armored cockpit slit
  ctx.fillStyle = '#05070a';
  ctx.strokeStyle = theme.secondary;
  ctx.lineWidth = 1;
  roundedRect(ctx, -L * 0.10, -W * 0.14, L * 0.22, W * 0.28, 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

/**
 * 7. VECTOR DART (Forward-Swept Delta Speeder)
 */
function drawVectorModel(ctx, L, W, theme) {
  const wheelR = W * 0.30;
  drawHublessWheel(ctx, -L * 0.28, 0, wheelR, W * 0.10, theme);
  drawHublessWheel(ctx, L * 0.30, 0, wheelR * 0.85, W * 0.09, theme);

  ctx.save();
  // Razor Delta Wing Frame
  ctx.fillStyle = '#0b0e16';
  ctx.strokeStyle = 'rgba(160, 180, 210, 0.65)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(L * 0.48, 0);
  ctx.lineTo(-L * 0.32, -W * 0.48);
  ctx.lineTo(-L * 0.20, -W * 0.16);
  ctx.lineTo(-L * 0.44, 0);
  ctx.lineTo(-L * 0.20, W * 0.16);
  ctx.lineTo(-L * 0.32, W * 0.48);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Leading wing neon edges
  ctx.strokeStyle = theme.main;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 9;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-L * 0.32, -W * 0.48);
  ctx.lineTo(L * 0.48, 0);
  ctx.lineTo(-L * 0.32, W * 0.48);
  ctx.stroke();

  // Exposed ion spine
  ctx.strokeStyle = theme.core;
  ctx.lineWidth = 2.0;
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.moveTo(-L * 0.38, 0);
  ctx.lineTo(L * 0.36, 0);
  ctx.stroke();

  ctx.restore();
}

/**
 * 8. RONIN KATANA (Cyber-Samurai Blade Runner)
 */
function drawRoninModel(ctx, L, W, theme) {
  const wheelR = W * 0.33;
  drawSpokedWheel(ctx, -L * 0.32, 0, wheelR, theme);
  drawHublessWheel(ctx, L * 0.32, 0, wheelR * 0.9, W * 0.11, theme);

  ctx.save();
  // Sleek Katana Nose Blade & Asymmetric Shoulder Guards
  ctx.fillStyle = '#0e1118';
  ctx.strokeStyle = 'rgba(190, 205, 225, 0.7)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(L * 0.50, 0); // Extended katana tip
  ctx.lineTo(L * 0.14, -W * 0.24);
  ctx.lineTo(L * 0.04, -W * 0.46); // Left blade guard
  ctx.lineTo(-L * 0.26, -W * 0.34);
  ctx.lineTo(-L * 0.44, -W * 0.40); // Left scythe tail
  ctx.lineTo(-L * 0.34, 0);
  ctx.lineTo(-L * 0.44, W * 0.40); // Right scythe tail
  ctx.lineTo(-L * 0.26, W * 0.34);
  ctx.lineTo(L * 0.04, W * 0.46); // Right blade guard
  ctx.lineTo(L * 0.14, W * 0.24);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glowing Blade Edge
  ctx.strokeStyle = theme.core;
  ctx.shadowColor = theme.main;
  ctx.shadowBlur = 10;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(L * 0.16, 0);
  ctx.lineTo(L * 0.50, 0);
  ctx.stroke();

  // Halo Cockpit Ring
  ctx.strokeStyle = theme.main;
  ctx.lineWidth = 1.6;
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.arc(-L * 0.04, 0, W * 0.19, 0, TAU);
  ctx.stroke();

  // Scythe Exhaust Tips
  ctx.fillStyle = theme.main;
  ctx.beginPath();
  ctx.arc(-L * 0.42, -W * 0.38, W * 0.06, 0, TAU);
  ctx.arc(-L * 0.42, W * 0.38, W * 0.06, 0, TAU);
  ctx.fill();

  ctx.restore();
}

/**
 * Clean Top-Down Lightcycle Master Renderer.
 */
export function drawLightcycle(
  ctx,
  options,
  length,
  width,
  _time = 0
) {
  const {
    x = 0,
    y = 0,
    angle = 0,
    theme = { main: '#4FC1E9', secondary: '#3BAFDA', core: '#e1f5fe', glow: 'rgba(79, 193, 233, 0.8)' },
    model = 'APEX',
    isBoosting = false,
    shield = 0,
    showHeadlight = false,
  } = options || {};

  const L = Math.max(16, length);
  const W = Math.max(10, width);

  ctx.save();
  ctx.shadowBlur = 0;
  ctx.shadowColor = 'transparent';
  ctx.translate(x, y);
  ctx.rotate(angle);

  // 1. Sleek Neon Ground Underglow (No muddy black aura)
  const underglowGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, L * 0.65);
  underglowGrad.addColorStop(0, theme.glow || 'rgba(79, 193, 233, 0.45)');
  underglowGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0.0)');
  ctx.save();
  ctx.fillStyle = underglowGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, L * 0.68, W * 0.85, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  // 2. Overdrive Turbo Exhaust Jet
  if (isBoosting) {
    ctx.save();
    const flameLen = L * 0.65;
    const flameGrad = ctx.createLinearGradient(-L * 0.40, 0, -L * 0.40 - flameLen, 0);
    flameGrad.addColorStop(0, '#ffffff');
    flameGrad.addColorStop(0.3, theme.main);
    flameGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = flameGrad;
    ctx.shadowColor = theme.main;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.moveTo(-L * 0.40, -W * 0.22);
    ctx.lineTo(-L * 0.40 - flameLen, 0);
    ctx.lineTo(-L * 0.40, W * 0.22);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 3. Subtle Forward Photon Headlight Cone (If enabled)
  if (showHeadlight) {
    ctx.save();
    const beamLen = L * 1.6;
    const beamSpread = W * 1.2;
    const beamGrad = ctx.createLinearGradient(L * 0.40, 0, L * 0.40 + beamLen, 0);
    beamGrad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
    beamGrad.addColorStop(0.4, theme.glow || 'rgba(79, 193, 233, 0.15)');
    beamGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(L * 0.38, -W * 0.10);
    ctx.lineTo(L * 0.38 + beamLen, -beamSpread);
    ctx.lineTo(L * 0.38 + beamLen, beamSpread);
    ctx.lineTo(L * 0.38, W * 0.10);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 4. Render Selected Lightcycle Chassis Model
  switch (model) {
    case 'VALKYRIE':
      drawValkyrieModel(ctx, L, W, theme);
      break;
    case 'PHANTOM':
      drawPhantomModel(ctx, L, W, theme);
      break;
    case 'RUNNER82':
      drawRunner82Model(ctx, L, W, theme);
      break;
    case 'SPECTRE':
      drawSpectreModel(ctx, L, W, theme);
      break;
    case 'TITAN':
      drawTitanModel(ctx, L, W, theme);
      break;
    case 'VECTOR':
      drawVectorModel(ctx, L, W, theme);
      break;
    case 'RONIN':
      drawRoninModel(ctx, L, W, theme);
      break;
    case 'APEX':
    default:
      drawApexModel(ctx, L, W, theme);
      break;
  }

  // 5. Phase Shield Force Field Bubble
  if (shield > 0) {
    ctx.save();
    ctx.strokeStyle = '#00ffaa';
    ctx.shadowColor = '#00ffaa';
    ctx.shadowBlur = 10;
    ctx.lineWidth = 1.8;
    ctx.fillStyle = 'rgba(0, 255, 170, 0.12)';
    ctx.beginPath();
    ctx.ellipse(0, 0, L * 0.58, W * 0.65, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}
