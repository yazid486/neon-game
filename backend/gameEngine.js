// Tron Matrix Game Engine - Local 2-Player

import { DIRECTIONS, OPPOSITE_DIRECTIONS, BIKE_THEMES, MAX_TRAIL_LENGTH } from './constants';

export class GameEngine {
  constructor(options = {}) {
    this.cols = options.cols || 100;
    this.rows = options.rows || 65;
    this.speed = options.speed || 50; // ms per tick

    this.grid = new Uint8Array(this.cols * this.rows); // 0 = empty, 1 = P1 trail, 2 = P2 trail
    this.bikes = [];
    this.particles = [];
    this.scores = { p1: 0, p2: 0 };
    this.state = 'IDLE'; // IDLE, COUNTDOWN, PLAYING, ROUND_OVER, MATCH_OVER
    this.winner = null;
    this.round = 1;
    this.maxRounds = options.maxRounds || 3;
    this.maxTrailLength = options.maxTrailLength || MAX_TRAIL_LENGTH; // strictly 5x bike length (15 segments)
    this.lastTickTime = 0;
    this.onStateChange = options.onStateChange || (() => {});
    this.onScoresChange = options.onScoresChange || (() => {});
    this.onRoundEnd = options.onRoundEnd || (() => {});
    this.derezListeners = new Set();
    if (options.onDerez) this.derezListeners.add(options.onDerez);
    this.finishTimer = null;
    this.isRoundEnding = false;

    this.p1Theme = options.p1Theme || BIKE_THEMES.AQUA;
    this.p2Theme = options.p2Theme || BIKE_THEMES.ORANGE;
    this.p1Model = options.p1Model || 'HOVER_BIKE';
    this.p2Model = options.p2Model || 'WING_SHIP';

    this.initRound();
  }

  addDerezListener(fn) {
    if (typeof fn === 'function') this.derezListeners.add(fn);
  }

  removeDerezListener(fn) {
    this.derezListeners.delete(fn);
  }

  setOptions(options) {
    let needsInit = false;
    if (options.cols && options.rows && (options.cols !== this.cols || options.rows !== this.rows)) {
      this.cols = options.cols;
      this.rows = options.rows;
      this.grid = new Uint8Array(this.cols * this.rows);
      needsInit = true;
    }
    if (options.speed) this.speed = options.speed;
    if (options.maxRounds) this.maxRounds = options.maxRounds;
    if (options.p1Theme) {
      this.p1Theme = options.p1Theme;
      if (this.bikes[0]) this.bikes[0].theme = options.p1Theme;
    }
    if (options.p2Theme) {
      this.p2Theme = options.p2Theme;
      if (this.bikes[1]) this.bikes[1].theme = options.p2Theme;
    }
    if (options.p1Model) {
      this.p1Model = options.p1Model;
      if (this.bikes[0]) this.bikes[0].model = options.p1Model;
    }
    if (options.p2Model) {
      this.p2Model = options.p2Model;
      if (this.bikes[1]) this.bikes[1].model = options.p2Model;
    }
    if (options.maxTrailLength) {
      this.maxTrailLength = options.maxTrailLength;
    }
    if (options.onDerez) {
      this.onDerez = options.onDerez;
    }
    if (needsInit) {
      this.initRound();
    }
  }

  initRound() {
    if (this.finishTimer) {
      clearTimeout(this.finishTimer);
      this.finishTimer = null;
    }
    this.isRoundEnding = false;
    this.grid.fill(0);
    this.particles = [];
    this.winner = null;

    // Player 1 starts on left heading right
    const p1StartX = Math.floor(this.cols * 0.15);
    const p1StartY = Math.floor(this.rows * 0.5);

    // Player 2 starts on right heading left
    const p2StartX = Math.floor(this.cols * 0.85);
    const p2StartY = Math.floor(this.rows * 0.5);

    this.bikes = [
      {
        id: 'p1',
        name: 'PLAYER 1',
        x: p1StartX,
        y: p1StartY,
        prevX: p1StartX,
        prevY: p1StartY,
        renderX: p1StartX,
        renderY: p1StartY,
        dir: 'RIGHT',
        nextDir: 'RIGHT',
        queuedDir: null,
        theme: this.p1Theme,
        model: this.p1Model || 'HOVER_BIKE',
        alive: true,
        trail: [{ x: p1StartX, y: p1StartY, time: performance.now() }],
        boostEnergy: 100,
        isBoosting: false,
        shield: 0,
        stats: { distanceTraveled: 0, powerupsCollected: 0 },
      },
      {
        id: 'p2',
        name: 'PLAYER 2',
        x: p2StartX,
        y: p2StartY,
        prevX: p2StartX,
        prevY: p2StartY,
        renderX: p2StartX,
        renderY: p2StartY,
        dir: 'LEFT',
        nextDir: 'LEFT',
        queuedDir: null,
        theme: this.p2Theme,
        model: this.p2Model || 'WING_SHIP',
        alive: true,
        trail: [{ x: p2StartX, y: p2StartY, time: performance.now() }],
        boostEnergy: 100,
        isBoosting: false,
        shield: 0,
        stats: { distanceTraveled: 0, powerupsCollected: 0 },
      },
    ];

    // Mark starting points on grid
    this.setCell(p1StartX, p1StartY, 1);
    this.setCell(p2StartX, p2StartY, 2);

    this.lastTickTime = performance.now();
  }

  startCountdown() {
    this.state = 'COUNTDOWN';
    this.onStateChange(this.state);
  }

  startGame() {
    this.state = 'PLAYING';
    this.lastTickTime = performance.now();
    this.onStateChange(this.state);
  }

  resetMatch() {
    if (this.finishTimer) {
      clearTimeout(this.finishTimer);
      this.finishTimer = null;
    }
    this.isRoundEnding = false;
    this.scores = { p1: 0, p2: 0 };
    this.round = 1;
    this.onScoresChange(this.scores);
    this.initRound();
    this.state = 'IDLE';
    this.onStateChange(this.state);
  }

  nextRound() {
    this.round += 1;
    this.initRound();
    this.startCountdown();
  }

  // Toroidal Wrap-Around Helpers
  wrapX(x) {
    return ((x % this.cols) + this.cols) % this.cols;
  }

  wrapY(y) {
    return ((y % this.rows) + this.rows) % this.rows;
  }

  // Grid indexing helper with toroidal wrap
  index(x, y) {
    const wx = this.wrapX(x);
    const wy = this.wrapY(y);
    return wy * this.cols + wx;
  }

  getCell(x, y) {
    return this.grid[this.index(x, y)];
  }

  setCell(x, y, val) {
    this.grid[this.index(x, y)] = val;
  }

  // Human player input handling
  handleInput(playerId, requestedDir) {
    if (this.state !== 'PLAYING') return;
    const bike = this.bikes.find(b => b.id === playerId);
    if (!bike || !bike.alive) return;

    // Prevent immediate 180-degree turnaround into own rear
    if (requestedDir === OPPOSITE_DIRECTIONS[bike.dir]) return;

    if (bike.nextDir === bike.dir) {
      bike.nextDir = requestedDir;
      this.spawnTurnSparks(bike.x, bike.y, bike.theme.main);
    } else {
      // Buffer quick second turn
      if (requestedDir !== OPPOSITE_DIRECTIONS[bike.nextDir]) {
        bike.queuedDir = requestedDir;
      }
    }
  }

  setBoost(playerId, active) {
    const bike = this.bikes.find(b => b.id === playerId);
    if (!bike || !bike.alive) return;
    if (active && bike.boostEnergy > 15) {
      bike.isBoosting = true;
    } else {
      bike.isBoosting = false;
    }
  }

  spawnTurnSparks(x, y, color, count = 8) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 2.5 + 0.5;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        life: 1.0,
        decay: Math.random() * 0.05 + 0.03,
        size: Math.random() * 3 + 1,
      });
    }
  }

  spawnDerezExplosion(x, y, color) {
    this.derezListeners.forEach(fn => fn(x, y, color));
    for (let i = 0; i < 70; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 1.5;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: i % 3 === 0 ? '#ffffff' : color,
        life: 1.0,
        decay: Math.random() * 0.03 + 0.015,
        size: Math.random() * 5 + 2,
        isShard: true,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.3,
      });
    }
  }

  spawnWarpEffect(exitX, exitY, enterX, enterY, color) {
    for (let i = 0; i < 8; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 0.8 + 0.3;
      this.particles.push({
        x: exitX,
        y: exitY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: '#8beee4',
        life: 0.7,
        decay: 0.04,
        size: Math.random() * 3 + 1.5,
        isShard: false,
      });
    }
    for (let i = 0; i < 8; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 0.8 + 0.3;
      this.particles.push({
        x: enterX,
        y: enterY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        life: 0.7,
        decay: 0.04,
        size: Math.random() * 3 + 1.5,
        isShard: false,
      });
    }
  }

  updateTick() {
    if (this.state !== 'PLAYING' || this.isRoundEnding) return;

    const nextPositions = [];

    for (const bike of this.bikes) {
      if (!bike.alive) continue;

      // Apply buffered human input
      bike.dir = bike.nextDir;
      if (bike.queuedDir) {
        bike.nextDir = bike.queuedDir;
        bike.queuedDir = null;
      }

      const delta = DIRECTIONS[bike.dir];
      const rawTargetX = bike.x + delta.x;
      const rawTargetY = bike.y + delta.y;
      const targetX = this.wrapX(rawTargetX);
      const targetY = this.wrapY(rawTargetY);
      const didWrap = targetX !== rawTargetX || targetY !== rawTargetY;

      if (didWrap) {
        this.spawnWarpEffect(bike.x, bike.y, targetX, targetY, bike.theme.main);
      }

      // Boost energy consumption & recharge
      if (bike.isBoosting) {
        bike.boostEnergy = Math.max(0, bike.boostEnergy - 4);
        if (bike.boostEnergy <= 0) bike.isBoosting = false;
        this.spawnTurnSparks(bike.x, bike.y, bike.theme.main, 2);
      } else {
        bike.boostEnergy = Math.min(100, bike.boostEnergy + 0.5);
      }

      nextPositions.push({
        bike,
        targetX,
        targetY,
        didWrap,
      });
    }

    // Check head-to-head collision
    if (this.bikes[0].alive && this.bikes[1].alive) {
      const p1 = nextPositions.find(p => p.bike.id === 'p1');
      const p2 = nextPositions.find(p => p.bike.id === 'p2');
      if (p1 && p2) {
        const sameCell = p1.targetX === p2.targetX && p1.targetY === p2.targetY;
        const swappedPlaces =
          p1.targetX === p2.bike.x &&
          p1.targetY === p2.bike.y &&
          p2.targetX === p1.bike.x &&
          p2.targetY === p1.bike.y;

        if (sameCell || swappedPlaces) {
          this.bikes[0].alive = false;
          this.bikes[1].alive = false;
          this.spawnDerezExplosion(p1.targetX, p1.targetY, this.bikes[0].theme.main);
          this.spawnDerezExplosion(p2.targetX, p2.targetY, this.bikes[1].theme.main);
          this.isRoundEnding = true;
          this.finishTimer = setTimeout(() => this.handleRoundFinish('DRAW'), 650);
          return;
        }
      }
    }

    // Move each bike
    for (const move of nextPositions) {
      const { bike, targetX, targetY, didWrap } = move;
      if (!bike.alive) continue;

      const cellValue = this.getCell(targetX, targetY);

      if (cellValue > 0) {
        // De-rez on trail impact!
        bike.alive = false;
        this.spawnDerezExplosion(targetX, targetY, bike.theme.main);
      } else {
        bike.prevX = bike.x;
        bike.prevY = bike.y;
        bike.x = targetX;
        bike.y = targetY;
        bike.stats.distanceTraveled += 1;

        bike.trail.push({ x: targetX, y: targetY, isWrap: didWrap, time: performance.now() });
        const playerCellId = bike.id === 'p1' ? 1 : 2;
        this.setCell(targetX, targetY, playerCellId);

        // Strictly enforce 5x bike length trail (15 segments)
        while (bike.trail.length > this.maxTrailLength) {
          const tail = bike.trail.shift();
          const isOccupiedByOther = this.bikes.some(b =>
            b.trail.some(pt => pt.x === tail.x && pt.y === tail.y)
          );
          if (!isOccupiedByOther) {
            this.setCell(tail.x, tail.y, 0);
          }
        }
      }
    }

    // Check round win / loss state
    const p1Alive = this.bikes[0].alive;
    const p2Alive = this.bikes[1].alive;

    if (!p1Alive || !p2Alive) {
      this.isRoundEnding = true;
      const result = (!p1Alive && !p2Alive) ? 'DRAW' : (!p1Alive ? 'p2' : 'p1');
      this.finishTimer = setTimeout(() => this.handleRoundFinish(result), 650);
    }
  }

  handleRoundFinish(result) {
    this.isRoundEnding = false;
    this.state = 'ROUND_OVER';

    if (result === 'p1') {
      this.scores.p1 += 1;
      this.winner = this.bikes[0];
    } else if (result === 'p2') {
      this.scores.p2 += 1;
      this.winner = this.bikes[1];
    } else {
      this.winner = { name: 'MUTUAL DE-REZ // DRAW' };
    }

    this.onScoresChange({ ...this.scores });

    if (this.scores.p1 >= this.maxRounds || this.scores.p2 >= this.maxRounds) {
      this.state = 'MATCH_OVER';
    }

    this.onRoundEnd({
      result,
      winner: this.winner,
      scores: { ...this.scores },
      isMatchOver: this.state === 'MATCH_OVER',
    });

    this.onStateChange(this.state);
  }

  update() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.life -= p.decay;
      if (p.isShard) {
        p.rot += p.rotSpeed;
      }
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }

    if (this.state !== 'PLAYING') return;

    const isAnyBoosting = this.bikes.some(b => b.alive && b.isBoosting);
    const effectiveSpeed = isAnyBoosting ? this.speed * 0.5 : this.speed;

    const now = performance.now();

    if (now - this.lastTickTime >= effectiveSpeed) {
      this.updateTick();
      this.lastTickTime = now;
    }

    const progress = Math.min(1.0, (now - this.lastTickTime) / effectiveSpeed);
    for (const bike of this.bikes) {
      if (bike.alive) {
        // Prevent cross-screen interpolation glitch when wrapping
        if (Math.abs(bike.x - bike.prevX) > 1) {
          bike.renderX = bike.x;
        } else {
          bike.renderX = bike.prevX + (bike.x - bike.prevX) * progress;
        }
        if (Math.abs(bike.y - bike.prevY) > 1) {
          bike.renderY = bike.y;
        } else {
          bike.renderY = bike.prevY + (bike.y - bike.prevY) * progress;
        }
      }
    }
  }
}
