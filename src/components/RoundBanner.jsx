import React, { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import confetti from 'canvas-confetti';

export default function RoundBanner({
  state,
  round,
  winner,
  scores,
  maxRounds,
  onStartGame,
  onNextRound,
  onResetMatch,
  onReturnToHome,
}) {
  const bannerRef = useRef(null);
  const textRef = useRef(null);
  const subtextRef = useRef(null);
  const [countdownNum, setCountdownNum] = useState(null);

  // Handle countdown animation
  useEffect(() => {
    if (state !== 'COUNTDOWN') {
      setCountdownNum(null);
      return;
    }

    let count = 3;
    setCountdownNum(count);

    if (textRef.current) {
      animate(textRef.current, {
        scale: [0.3, 1.2, 1],
        opacity: [0, 1],
        duration: 400,
        ease: 'outBack',
      });
    }

    const interval = setInterval(() => {
      count -= 1;
      if (count > 0) {
        setCountdownNum(count);
        if (textRef.current) {
          animate(textRef.current, {
            scale: [0.3, 1.3, 1],
            opacity: [0, 1],
            duration: 350,
            ease: 'outBack',
          });
        }
      } else if (count === 0) {
        setCountdownNum('ENGAGE');
        if (textRef.current) {
          animate(textRef.current, {
            scale: [0.6, 1.4, 1.1],
            opacity: [0, 1],
            duration: 400,
            ease: 'outBack',
          });
        }
      } else {
        clearInterval(interval);
        setCountdownNum(null);
        onStartGame();
      }
    }, 850);

    return () => clearInterval(interval);
  }, [state, onStartGame]);

  // Animate Round Over / Match Over screens
  useEffect(() => {
    if (state === 'ROUND_OVER' || state === 'MATCH_OVER') {
      if (bannerRef.current) {
        animate(bannerRef.current, {
          scale: [0.85, 1],
          opacity: [0, 1],
          duration: 500,
          ease: 'outBack',
        });
      }

      if (state === 'MATCH_OVER' && winner && winner.id) {
        confetti({
          particleCount: 140,
          spread: 85,
          origin: { y: 0.6 },
          colors: ['#00f3ff', '#ff0055', '#ffffff', '#ffcc00'],
        });
      }
    }
  }, [state, winner]);

  if (state === 'PLAYING') return null;

  return (
    <div className="round-banner-overlay" ref={bannerRef} id="round-banner-modal">
      <div className="round-banner-backdrop" />
      <div className="round-banner-card">
        {state === 'IDLE' && (
          <div className="banner-content">
            <div className="banner-matrix-badge">GRID MATRIX // 2-PLAYER COMBAT</div>
            <h1 className="banner-title glow-cyan">TRON // LIGHTCYCLES</h1>
            <p className="banner-description">
              Two players duel on the digital grid. The luminous trail left in your wake is lethal.
              Outmaneuver, flank, and derez your rival.
            </p>

            <div className="banner-quick-keys">
              <div className="key-group">
                <span className="key-badge">W A S D</span>
                <span className="key-label">P1 Steer</span>
              </div>
              <div className="key-group">
                <span className="key-badge wide">SPACE</span>
                <span className="key-label">P1 Boost</span>
              </div>
              <div className="key-group">
                <span className="key-badge">↑ ← ↓ →</span>
                <span className="key-label">P2 Steer</span>
              </div>
              <div className="key-group">
                <span className="key-badge wide">ENTER</span>
                <span className="key-label">P2 Boost</span>
              </div>
            </div>

            <div className="banner-actions-row">
              <button
                className="tron-btn primary-glow pulse"
                id="start-grid-btn"
                onClick={onNextRound}
              >
                INITIALIZE THE ARENA
              </button>
              {onReturnToHome && (
                <button className="tron-btn secondary" onClick={onReturnToHome}>
                  MAIN MENU
                </button>
              )}
            </div>
          </div>
        )}

        {state === 'COUNTDOWN' && (
          <div className="banner-content countdown-box">
            <div className="banner-matrix-badge">ROUND {round} // SYSTEM READY</div>
            <div className="countdown-display glow-cyan" ref={textRef}>
              {countdownNum}
            </div>
            <div className="countdown-subtext" ref={subtextRef}>
              AVOID ALL LIGHT WALLS
            </div>
          </div>
        )}

        {state === 'ROUND_OVER' && (
          <div className="banner-content">
            <div className="banner-matrix-badge">END OF ROUND {round}</div>
            <h2 className="banner-subtitle glow-red">
              {winner?.id ? `${winner.name} SECURES ROUND` : 'MUTUAL DE-REZ // DRAW'}
            </h2>

            <div className="scores-display-pill">
              <div className="score-item p1">
                <span className="score-name">PLAYER 1</span>
                <span className="score-val">{scores.p1}</span>
              </div>
              <div className="score-divider">:</div>
              <div className="score-item p2">
                <span className="score-val">{scores.p2}</span>
                <span className="score-name">PLAYER 2</span>
              </div>
            </div>

            <p className="banner-status-line">First to reach {maxRounds} round wins claims the match.</p>

            <div className="banner-actions-row">
              <button className="tron-btn primary-glow" id="next-cycle-btn" onClick={onNextRound}>
                ENGAGE NEXT ROUND ({round + 1})
              </button>
              {onReturnToHome && (
                <button className="tron-btn secondary" id="return-menu-btn" onClick={onReturnToHome}>
                  MAIN MENU
                </button>
              )}
            </div>
          </div>
        )}

        {state === 'MATCH_OVER' && (
          <div className="banner-content victory-box">
            <div className="banner-matrix-badge golden">SECTOR CONQUEST COMPLETE</div>
            <h1 className="banner-title glow-gold">
              {winner?.id ? `${winner.name} WINS THE DUEL!` : 'MUTUAL DE-REZ // STALEMATE'}
            </h1>

            <div className="scores-display-pill large">
              <div className="score-item p1">
                <span className="score-name">PLAYER 1</span>
                <span className="score-val">{scores.p1}</span>
              </div>
              <div className="score-divider">-</div>
              <div className="score-item p2">
                <span className="score-val">{scores.p2}</span>
                <span className="score-name">PLAYER 2</span>
              </div>
            </div>

            <div className="banner-actions-row">
              <button className="tron-btn primary-glow" id="rematch-btn" onClick={onResetMatch}>
                SYSTEM REMATCH
              </button>
              {onReturnToHome && (
                <button className="tron-btn secondary" id="return-menu-victory-btn" onClick={onReturnToHome}>
                  MAIN MENU
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
