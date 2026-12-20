import React, { useState, useEffect, useRef, useCallback } from 'react';
import { animate } from 'animejs';
import {
  BookOpen,
  Settings,
  Terminal,
  Tv,
} from 'lucide-react';
import {
  BIKE_THEMES,
  BIKE_MODELS,
} from '../../backend/constants';
import TronBackgroundCanvas from './TronBackgroundCanvas';

export default function HomePage({
  onStartTwoPlayerGame,
  onOpenCustomize,
  onOpenSettings,
  crtScanlines,
  onToggleScanlines,
  settings,
}) {
  const containerRef = useRef(null);
  const [showManual, setShowManual] = useState(false);
  const [activeTab, setActiveTab] = useState('rules'); // 'rules' | 'powerups' | 'controls'

  // Launch Duel with animation
  const handleLaunchDuel = useCallback(() => {

    if (containerRef.current) {
      animate(containerRef.current, {
        opacity: [1, 0],
        scale: [1, 1.04],
        filter: ['blur(0px)', 'blur(4px)'],
        duration: 350,
        ease: 'inQuad',
        onComplete: () => {
          onStartTwoPlayerGame();
        },
      });
    } else {
      onStartTwoPlayerGame();
    }
  }, [onStartTwoPlayerGame]);

  // Keyboard shortcut listener for immediate launch
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showManual) {
        if (e.key === 'Escape') setShowManual(false);
        return;
      }
      if (e.code === 'Space' || e.code === 'Enter') {
        if (e.target.tagName !== 'BUTTON') {
          e.preventDefault();
          handleLaunchDuel();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showManual, handleLaunchDuel]);

  // Entry animation on mount
  useEffect(() => {
    if (containerRef.current) {
      animate('.home-hero-card', {
        opacity: [0, 1],
        translateY: [-20, 0],
        duration: 750,
        ease: 'outQuart',
      });
      animate('.scifi-btn-row', {
        opacity: [0, 1],
        translateX: [-18, 0],
        delay: (el, i) => 120 + i * 80,
        duration: 550,
        ease: 'outQuart',
      });
      animate('.command-deck-container', {
        opacity: [0, 1],
        translateY: [20, 0],
        delay: 300,
        duration: 600,
        ease: 'outQuart',
      });
    }
  }, []);

  const p1ModelData = BIKE_MODELS[settings.p1Model || 'HOVER_BIKE'] || BIKE_MODELS.HOVER_BIKE;
  const p2ModelData = BIKE_MODELS[settings.p2Model || 'WING_SHIP'] || BIKE_MODELS.WING_SHIP;
  const p1ThemeData = BIKE_THEMES[settings.p1ThemeKey] || BIKE_THEMES.AQUA;
  const p2ThemeData = BIKE_THEMES[settings.p2ThemeKey] || BIKE_THEMES.ORANGE;

  return (
    <div
      ref={containerRef}
      className={`tron-home-page modernized-deck ${crtScanlines ? 'crt-scanlines' : ''}`}
      id="tron-home-screen"
    >
      {/* 1. Dynamic Circuit Board Background */}
      <TronBackgroundCanvas key="theme-grey-black-yellow" />

      {/* 2. Top Cyber Telemetry & Utility Header */}
      <header className="home-top-header">
        <div className="terminal-status">
          <span className="live-status-dot pulse-cyan" />
          <Terminal size={14} className="terminal-icon" />
          <span className="status-text-primary">GRID MATRIX v4.2</span>
          <span className="status-divider">//</span>
          <span className="status-text-secondary">WARP TELEPORTATION PROTOCOL ACTIVE</span>
        </div>

        <div className="home-header-actions">
          {/* Retro CRT Scanlines Button */}
          <button
            className={`cyber-hud-btn ${crtScanlines ? 'active' : ''}`}
            onClick={onToggleScanlines}
            title="Toggle Retro CRT Phosphor Scanlines"
          >
            <Tv size={14} />
            <span>CRT SCANLINES</span>
            <span className={`hud-dot ${crtScanlines ? 'on' : ''}`} />
          </button>

          {/* Combat Rules Button */}
          <button
            className="cyber-hud-btn"
            onClick={() => setShowManual(true)}
            title="View Arena Combat Intel & Controls"
          >
            <BookOpen size={14} />
            <span>RULES</span>
          </button>

          {/* Full Arena Settings */}
          <button
            className="cyber-hud-btn"
            onClick={onOpenSettings}
            title="Open Advanced Settings"
          >
            <Settings size={14} />
            <span>CONFIG</span>
          </button>
        </div>
      </header>

      {/* 3. Main Center Deck */}
      <main className="modern-home-stage">
        {/* Cinematic Title & Feature Highlights */}
        <div className="home-hero-card">
          <div className="hero-eyebrow">
            <span className="eyebrow-accent">[ PROTOCOL 82-X ]</span>
            <span>HYPER LIGHTCYCLE WARP COMBAT</span>
            <span className="eyebrow-accent">[ LOCAL 2-PLAYER ]</span>
          </div>

          <h1 className="hero-cyber-title">
            <span className="title-tron glow-cyan">TRON</span>
            <span className="title-slash">//</span>
            <span className="title-grid glow-orange">LIGHTCYCLE ARENA</span>
          </h1>

          <div className="hero-badges-row">
            <div className="hero-feature-pill warp-pill" title="Passing arena boundaries teleports you to opposite wall">
              <span className="feature-icon">🌀</span>
              <span>QUANTUM WARP BOUNDARIES</span>
            </div>
            <div className="hero-feature-pill ribbon-pill" title="Dynamic extended light ribbons trap opponents">
              <span className="feature-icon">〰️</span>
              <span>DYNAMIC LIGHT RIBBONS</span>
            </div>
          </div>
        </div>

        {/* 4. Three-Button Tactical Menu Stack */}
        <div className="command-deck-container">
          <div className="scifi-menu-stack">
            {/* 001: START */}
            <div className="scifi-btn-row">
              <button
                className="scifi-menu-btn scifi-primary"
                id="start-pvp-btn"
                onClick={handleLaunchDuel}
              >
                <span className="scifi-btn-meta">2-PLAYER DUEL • BEST OF {settings.maxRounds} • SPACE / ENTER</span>
                <span className="scifi-btn-right">
                  <span className="scifi-btn-label">START</span>
                  <span className="scifi-btn-arrow">›</span>
                </span>
              </button>
              <div className="scifi-btn-rule">
                <span className="rule-step" />
                <span className="rule-index">001</span>
              </div>
            </div>

            {/* 002: CUSTOMIZE */}
            <div className="scifi-btn-row">
              <button
                className="scifi-menu-btn"
                id="customize-bikes-btn"
                onClick={onOpenCustomize}
                title="Customize Lightcycle Chassis & Neon Colors"
              >
                <span className="scifi-btn-meta customize-loadout-meta">
                  <span
                    className="loadout-dot"
                    style={{ backgroundColor: p1ThemeData.main, boxShadow: `0 0 8px ${p1ThemeData.main}` }}
                  />
                  <span>P1 {p1ModelData.badge}</span>
                  <span className="loadout-sep">/</span>
                  <span
                    className="loadout-dot"
                    style={{ backgroundColor: p2ThemeData.main, boxShadow: `0 0 8px ${p2ThemeData.main}` }}
                  />
                  <span>P2 {p2ModelData.badge}</span>
                </span>
                <span className="scifi-btn-right">
                  <span className="scifi-btn-label">CUSTOMIZE</span>
                  <span className="scifi-btn-arrow">›</span>
                </span>
              </button>
              <div className="scifi-btn-rule">
                <span className="rule-step" />
                <span className="rule-index">002</span>
              </div>
            </div>

            {/* 003: SETTINGS */}
            <div className="scifi-btn-row">
              <button
                className="scifi-menu-btn"
                id="arena-settings-btn"
                onClick={onOpenSettings}
                title="Configure Grid, Velocity & Ribbon Length"
              >
                <span className="scifi-btn-meta">
                  {settings.gridKey} • {settings.speed}MS • {settings.trailLength}T
                </span>
                <span className="scifi-btn-right">
                  <span className="scifi-btn-label">SETTINGS</span>
                  <span className="scifi-btn-arrow">›</span>
                </span>
              </button>
              <div className="scifi-btn-rule">
                <span className="rule-step" />
                <span className="rule-index">003</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 5. Interactive Rules & Combat Intel Modal */}
      {showManual && (
        <div className="tron-modal-overlay" id="manual-modal">
          <div className="tron-modal-backdrop" onClick={() => setShowManual(false)} />
          <div className="tron-modal-card modern-manual-card">
            <div className="modal-header">
              <div className="modal-title glow-cyan">
                <BookOpen size={20} /> COMBAT PROTOCOL & ARENA INTEL
              </div>
              <button
                className="close-btn"
                onClick={() => setShowManual(false)}
              >
                ✕
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="manual-nav-tabs">
              <button
                className={`tab-btn ${activeTab === 'rules' ? 'active' : ''}`}
                onClick={() => setActiveTab('rules')}
              >
                🌀 ARENA RULES & WARP
              </button>
              <button
                className={`tab-btn ${activeTab === 'controls' ? 'active' : ''}`}
                onClick={() => setActiveTab('controls')}
              >
                🕹️ CONTROLS & CHASSIS
              </button>
            </div>

            <div className="modal-body">
              {activeTab === 'rules' && (
                <div className="manual-tab-pane">
                  <div className="intel-highlight-card warp-highlight">
                    <div className="intel-icon">🌀</div>
                    <div>
                      <h4 className="intel-title glow-cyan">QUANTUM WARP BOUNDARIES (NO WALL CRASH)</h4>
                      <p className="intel-desc">
                        Unlike vintage Tron games, the arena perimeter walls are <strong>quantum teleportation portals</strong>.
                        Crossing the top, bottom, left, or right wall will <strong>NOT de-rez your cycle</strong>.
                        Instead, you will instantaneously emerge on the opposite side of the grid with full momentum!
                        Use this to flank opponents and slip out of deadly corners.
                      </p>
                    </div>
                  </div>

                  <div className="intel-highlight-card ribbon-highlight">
                    <div className="intel-icon">〰️</div>
                    <div>
                      <h4 className="intel-title glow-cyan">TACTICAL DYNAMIC LIGHT RIBBONS</h4>
                      <p className="intel-desc">
                        Your lightcycle projects an extended, high-density plasma light ribbon.
                        The trail dynamically travels behind you up to your configured length ({settings.trailLength || 35} cells).
                        <strong>Hitting active trail segments (yours or your opponent’s) causes immediate DE-REZ.</strong>
                        Watch your opponent's trail closely and trap them inside closed loops.
                      </p>
                    </div>
                  </div>

                  <div className="intel-highlight-card speed-highlight">
                    <div className="intel-icon">🚀</div>
                    <div>
                      <h4 className="intel-title glow-cyan">TURBO OVERDRIVE SURGE</h4>
                      <p className="intel-desc">
                        Hold your boost key (Player 1: <strong>SPACE</strong>, Player 2: <strong>ENTER</strong>) to activate an instant velocity surge!
                        Boost allows you to cut off your rival at intersections, but turning at maximum speed requires razor-sharp reflexes.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'controls' && (
                <div className="manual-tab-pane">
                  <div className="controls-comparison-deck">
                    <div className="control-card p1-card">
                      <h5 className="card-title glow-cyan">PLAYER 1 CONTROLS</h5>
                      <div className="control-row">
                        <span className="keys-pill">W</span>
                        <span>Turn Up</span>
                      </div>
                      <div className="control-row">
                        <span className="keys-pill">S</span>
                        <span>Turn Down</span>
                      </div>
                      <div className="control-row">
                        <span className="keys-pill">A</span>
                        <span>Turn Left</span>
                      </div>
                      <div className="control-row">
                        <span className="keys-pill">D</span>
                        <span>Turn Right</span>
                      </div>
                      <div className="control-row boost">
                        <span className="keys-pill space">SPACEBAR</span>
                        <span>Overdrive Boost</span>
                      </div>
                    </div>

                    <div className="control-card p2-card">
                      <h5 className="card-title glow-orange">PLAYER 2 CONTROLS</h5>
                      <div className="control-row">
                        <span className="keys-pill">↑</span>
                        <span>Turn Up</span>
                      </div>
                      <div className="control-row">
                        <span className="keys-pill">↓</span>
                        <span>Turn Down</span>
                      </div>
                      <div className="control-row">
                        <span className="keys-pill">←</span>
                        <span>Turn Left</span>
                      </div>
                      <div className="control-row">
                        <span className="keys-pill">→</span>
                        <span>Turn Right</span>
                      </div>
                      <div className="control-row boost">
                        <span className="keys-pill enter">ENTER / NUM 0</span>
                        <span>Overdrive Boost</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button
                className="tron-btn primary-glow"
                onClick={() => setShowManual(false)}
              >
                CONFIRM INTEL // RETURN TO HANGAR
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
