import React from 'react';
import { Settings, RotateCcw, Zap, Sparkles, Home } from 'lucide-react';

export default function HUD({
  bikes,
  scores,
  round,
  maxRounds,
  crtScanlines,
  onToggleScanlines,
  onOpenSettings,
  onResetMatch,
  onReturnToHome,
}) {
  const p1 = bikes[0];
  const p2 = bikes[1];

  return (
    <header className="tron-hud" id="tron-hud-header">
      {/* Top Telemetry Bar */}
      <div className="hud-top-bar">
        {/* Player 1 Stats */}
        <div className={`hud-player-card p1-card ${!p1?.alive ? 'derezzed' : ''}`}>
          <div className="player-meta">
            <div className="player-avatar" style={{ borderColor: p1?.theme?.main, boxShadow: `0 0 10px ${p1?.theme?.main}` }}>
              P1
            </div>
            <div className="player-identity">
              <span className="player-name glow-cyan">{p1?.name || 'PLAYER 1'}</span>
              <span className="player-role">{p1?.alive ? 'ACTIVE CYCLER' : 'DE-REZZED'}</span>
            </div>
            <div className="player-score-badge glow-cyan">
              {scores.p1}
            </div>
          </div>

          {/* Boost Energy Bar */}
          <div className="energy-bar-wrap">
            <div className="energy-label">
              <span className="energy-title"><Zap size={12} /> BOOST</span>
              <span className="energy-pct">{Math.floor(p1?.boostEnergy || 0)}%</span>
            </div>
            <div className="energy-track">
              <div
                className="energy-fill p1-boost"
                style={{
                  width: `${p1?.boostEnergy || 0}%`,
                  backgroundColor: p1?.theme?.main,
                  boxShadow: `0 0 8px ${p1?.theme?.main}`,
                }}
              />
            </div>
          </div>

          {/* Boost Indicator */}
          <div className="buff-pills">
            {p1?.isBoosting && (
              <span className="buff-badge boost-badge">
                <Zap size={12} /> OVERDRIVE
              </span>
            )}
          </div>
        </div>

        {/* Center Arena Status */}
        <div className="hud-center-telemetry">
          <div className="grid-logo">
            <Sparkles size={16} className="logo-icon" /> TRON // ARENA
          </div>
          <div className="round-pill">
            ROUND <span className="round-num">{round}</span> / {maxRounds}
          </div>
          <div className="mode-badge">
            LOCAL 2-PLAYER DUEL
          </div>
        </div>

        {/* Player 2 Stats */}
        <div className={`hud-player-card p2-card ${!p2?.alive ? 'derezzed' : ''}`}>
          <div className="player-meta reverse">
            <div className="player-score-badge glow-red">
              {scores.p2}
            </div>
            <div className="player-identity text-right">
              <span className="player-name glow-red">{p2?.name || 'PLAYER 2'}</span>
              <span className="player-role">{p2?.alive ? 'ACTIVE CYCLER' : 'DE-REZZED'}</span>
            </div>
            <div className="player-avatar" style={{ borderColor: p2?.theme?.main, boxShadow: `0 0 10px ${p2?.theme?.main}` }}>
              P2
            </div>
          </div>

          {/* Boost Energy Bar */}
          <div className="energy-bar-wrap">
            <div className="energy-label">
              <span className="energy-pct">{Math.floor(p2?.boostEnergy || 0)}%</span>
              <span className="energy-title"><Zap size={12} /> BOOST</span>
            </div>
            <div className="energy-track">
              <div
                className="energy-fill p2-boost"
                style={{
                  width: `${p2?.boostEnergy || 0}%`,
                  backgroundColor: p2?.theme?.main,
                  boxShadow: `0 0 8px ${p2?.theme?.main}`,
                }}
              />
            </div>
          </div>

          {/* Boost Indicator */}
          <div className="buff-pills justify-end">
            {p2?.isBoosting && (
              <span className="buff-badge boost-badge">
                <Zap size={12} /> OVERDRIVE
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Floating Action Controls */}
      <div className="hud-bottom-actions">
        <div className="quick-help-keys">
          <span className="badge-key">W A S D</span> P1 STEER &bull;
          <span className="badge-key">SPACE</span> BOOST
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span className="badge-key">↑ ← ↓ →</span> P2 STEER &bull;
          <span className="badge-key">ENTER / NUM 0</span> BOOST
        </div>

        <div className="action-buttons">
          <button
            className={`hud-icon-btn ${crtScanlines ? 'active' : ''}`}
            onClick={onToggleScanlines}
            title="Toggle CRT Scanline Aesthetics"
          >
            CRT
          </button>

          <button
            className="hud-icon-btn"
            onClick={onOpenSettings}
            title="Arena Configuration"
            id="settings-trigger-btn"
          >
            <Settings size={18} />
          </button>

          <button
            className="hud-icon-btn danger"
            onClick={onResetMatch}
            title="Restart Match"
          >
            <RotateCcw size={18} />
          </button>

          <button
            className="hud-icon-btn home-nav-btn"
            onClick={onReturnToHome}
            title="Return to Main Menu"
            id="return-home-btn"
          >
            <Home size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
