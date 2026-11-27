import React from 'react';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Zap } from 'lucide-react';

export default function TouchControls({ onDirection, onBoost, isBoosting }) {
  return (
    <div className="tron-touch-controls" id="touch-controls-container">
      {/* Directional D-Pad */}
      <div className="d-pad">
        <button
          className="d-pad-btn up"
          onClick={() => onDirection('p1', 'UP')}
          aria-label="Steer Up"
        >
          <ChevronUp size={24} />
        </button>
        <div className="d-pad-middle">
          <button
            className="d-pad-btn left"
            onClick={() => onDirection('p1', 'LEFT')}
            aria-label="Steer Left"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="d-pad-center" />
          <button
            className="d-pad-btn right"
            onClick={() => onDirection('p1', 'RIGHT')}
            aria-label="Steer Right"
          >
            <ChevronRight size={24} />
          </button>
        </div>
        <button
          className="d-pad-btn down"
          onClick={() => onDirection('p1', 'DOWN')}
          aria-label="Steer Down"
        >
          <ChevronDown size={24} />
        </button>
      </div>

      {/* Turbo Boost Trigger */}
      <div className="touch-boost-wrap">
        <button
          className={`touch-boost-btn ${isBoosting ? 'boosting' : ''}`}
          onMouseDown={() => onBoost('p1', true)}
          onMouseUp={() => onBoost('p1', false)}
          onTouchStart={(e) => { e.preventDefault(); onBoost('p1', true); }}
          onTouchEnd={(e) => { e.preventDefault(); onBoost('p1', false); }}
          aria-label="Turbo Boost"
        >
          <Zap size={24} />
          <span>BOOST</span>
        </button>
      </div>
    </div>
  );
}
