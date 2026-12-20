import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { GameEngine } from '../backend/gameEngine';
import TronCanvas from './components/TronCanvas';
import HUD from './components/HUD';
import RoundBanner from './components/RoundBanner';
import GameSettingsModal from './components/GameSettingsModal';
import HomePage from './components/HomePage';
import { BIKE_THEMES, GRID_SIZES, MAX_TRAIL_LENGTH } from '../backend/constants';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('HOME'); // 'HOME' | 'GAME'

  const [settings, setSettings] = useState({
    gridKey: 'STANDARD',
    cols: GRID_SIZES.STANDARD.cols,
    rows: GRID_SIZES.STANDARD.rows,
    speed: 50,
    maxRounds: 3,
    p1ThemeKey: 'AQUA',
    p2ThemeKey: 'ORANGE',
    p1Model: 'HOVER_BIKE',
    p2Model: 'WING_SHIP',
    trailLength: MAX_TRAIL_LENGTH,
  });

  const [gameState, setGameState] = useState('IDLE');
  const [scores, setScores] = useState({ p1: 0, p2: 0 });
  const [round, setRound] = useState(1);
  const [winner, setWinner] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsMode, setSettingsMode] = useState('ALL'); // 'ALL' | 'CUSTOMIZE' | 'SETTINGS'
  const [crtScanlines, setCrtScanlines] = useState(true);

  // Initialize GameEngine for Local 2-Player
  const engine = useMemo(() => {
    return new GameEngine({
      cols: settings.cols,
      rows: settings.rows,
      speed: settings.speed,
      maxRounds: settings.maxRounds,
      p1Theme: BIKE_THEMES[settings.p1ThemeKey] || BIKE_THEMES.AQUA,
      p2Theme: BIKE_THEMES[settings.p2ThemeKey] || BIKE_THEMES.ORANGE,
      p1Model: settings.p1Model || 'HOVER_BIKE',
      p2Model: settings.p2Model || 'WING_SHIP',
      maxTrailLength: settings.trailLength || MAX_TRAIL_LENGTH,
      onStateChange: (state) => setGameState(state),
      onScoresChange: (newScores) => setScores({ ...newScores }),
      onRoundEnd: (data) => {
        setWinner(data.winner);
      },
    });
  }, []);

  // Update themes, models, speed, grid and trail length on bikes if settings change
  useEffect(() => {
    if (engine) {
      engine.setOptions({
        cols: settings.cols,
        rows: settings.rows,
        speed: settings.speed,
        maxRounds: settings.maxRounds,
        p1Theme: BIKE_THEMES[settings.p1ThemeKey] || BIKE_THEMES.AQUA,
        p2Theme: BIKE_THEMES[settings.p2ThemeKey] || BIKE_THEMES.ORANGE,
        p1Model: settings.p1Model || 'HOVER_BIKE',
        p2Model: settings.p2Model || 'WING_SHIP',
        maxTrailLength: settings.trailLength || MAX_TRAIL_LENGTH,
      });
    }
  }, [
    settings.cols,
    settings.rows,
    settings.speed,
    settings.maxRounds,
    settings.p1ThemeKey,
    settings.p2ThemeKey,
    settings.p1Model,
    settings.p2Model,
    settings.trailLength,
    engine,
  ]);

  // Start 2-Player game from Home Screen
  const handleStartTwoPlayerGame = useCallback(() => {
    engine.resetMatch();
    setRound(1);
    setScores({ p1: 0, p2: 0 });
    setWinner(null);
    setCurrentScreen('GAME');
    engine.startCountdown();
  }, [engine]);

  // Return to Home Screen
  const handleReturnToHome = useCallback(() => {
    engine.resetMatch();
    setCurrentScreen('HOME');
  }, [engine]);

  // Advance to next round
  const handleNextRound = useCallback(() => {
    if (gameState === 'IDLE') {
      engine.startCountdown();
    } else {
      engine.nextRound();
      setRound(engine.round);
    }
  }, [engine, gameState]);

  // Start active game after countdown
  const handleStartGame = useCallback(() => {
    engine.startGame();
  }, [engine]);

  // Reset entire match
  const handleResetMatch = useCallback(() => {
    engine.resetMatch();
    setRound(1);
    setScores({ p1: 0, p2: 0 });
    setWinner(null);
    engine.startCountdown();
  }, [engine]);

  // Keyboard Event Handlers for Local 2-Player Duel
  useEffect(() => {
    if (currentScreen !== 'GAME') return;

    const handleKeyDown = (e) => {
      if (isSettingsOpen) return;
      const code = e.code;

      // Quick next round / rematch key when round or match has ended
      if (gameState === 'ROUND_OVER') {
        if (code === 'Space' || code === 'Enter') {
          e.preventDefault();
          handleNextRound();
          return;
        }
      }
      if (gameState === 'MATCH_OVER') {
        if (code === 'Space' || code === 'Enter') {
          e.preventDefault();
          handleResetMatch();
          return;
        }
      }

      // Player 1 Steer (W, A, S, D)
      if (code === 'KeyW') {
        e.preventDefault();
        engine.handleInput('p1', 'UP');
      } else if (code === 'KeyS') {
        e.preventDefault();
        engine.handleInput('p1', 'DOWN');
      } else if (code === 'KeyA') {
        e.preventDefault();
        engine.handleInput('p1', 'LEFT');
      } else if (code === 'KeyD') {
        e.preventDefault();
        engine.handleInput('p1', 'RIGHT');
      }

      // Player 1 Boost (Space)
      if (code === 'Space') {
        e.preventDefault();
        engine.setBoost('p1', true);
      }

      // Player 2 Steer (Arrow Keys)
      if (code === 'ArrowUp') {
        e.preventDefault();
        engine.handleInput('p2', 'UP');
      } else if (code === 'ArrowDown') {
        e.preventDefault();
        engine.handleInput('p2', 'DOWN');
      } else if (code === 'ArrowLeft') {
        e.preventDefault();
        engine.handleInput('p2', 'LEFT');
      } else if (code === 'ArrowRight') {
        e.preventDefault();
        engine.handleInput('p2', 'RIGHT');
      }

      // Player 2 Boost (Enter or Numpad 0)
      if (code === 'Enter' || code === 'Numpad0') {
        e.preventDefault();
        engine.setBoost('p2', true);
      }
    };

    const handleKeyUp = (e) => {
      if (e.code === 'Space') {
        engine.setBoost('p1', false);
      }
      if (e.code === 'Enter' || e.code === 'Numpad0') {
        engine.setBoost('p2', false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [engine, isSettingsOpen, currentScreen, gameState, handleNextRound, handleResetMatch]);

  // Apply new settings from modal
  const handleApplySettings = useCallback(() => {
    engine.setOptions({
      cols: settings.cols,
      rows: settings.rows,
      speed: settings.speed,
      maxRounds: settings.maxRounds,
      p1Theme: BIKE_THEMES[settings.p1ThemeKey] || BIKE_THEMES.AQUA,
      p2Theme: BIKE_THEMES[settings.p2ThemeKey] || BIKE_THEMES.ORANGE,
    });
    if (currentScreen === 'GAME') {
      handleResetMatch();
    }
  }, [engine, settings, currentScreen, handleResetMatch]);

  return (
    <div className="tron-app" id="tron-app-root">
      <div className="cyber-bg-mesh" />

      {/* Screen 1: Home Page */}
      {currentScreen === 'HOME' && (
        <HomePage
          onStartTwoPlayerGame={handleStartTwoPlayerGame}
          onOpenCustomize={() => {
            setSettingsMode('CUSTOMIZE');
            setIsSettingsOpen(true);
          }}
          onOpenSettings={() => {
            setSettingsMode('SETTINGS');
            setIsSettingsOpen(true);
          }}
          crtScanlines={crtScanlines}
          onToggleScanlines={() => setCrtScanlines(!crtScanlines)}
          settings={settings}
        />
      )}

      {/* Screen 2: Local 2-Player Game Arena */}
      {currentScreen === 'GAME' && (
        <>
          <HUD
            bikes={engine.bikes}
            scores={scores}
            round={round}
            maxRounds={settings.maxRounds}
            crtScanlines={crtScanlines}
            onToggleScanlines={() => setCrtScanlines(!crtScanlines)}
            onOpenSettings={() => {
              setSettingsMode('ALL');
              setIsSettingsOpen(true);
            }}
            onResetMatch={handleResetMatch}
            onReturnToHome={handleReturnToHome}
          />

          <TronCanvas engine={engine} crtScanlines={crtScanlines} />

          <RoundBanner
            state={gameState}
            round={round}
            winner={winner}
            scores={scores}
            maxRounds={settings.maxRounds}
            onStartGame={handleStartGame}
            onNextRound={handleNextRound}
            onResetMatch={handleResetMatch}
            onReturnToHome={handleReturnToHome}
          />
        </>
      )}

      {/* Global Arena Settings / Customize Modal */}
      <GameSettingsModal
        isOpen={isSettingsOpen}
        mode={settingsMode}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={setSettings}
        onApplyAndRestart={handleApplySettings}
      />
    </div>
  );
}
