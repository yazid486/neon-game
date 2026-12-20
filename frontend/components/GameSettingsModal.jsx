import React from 'react';
import { X, Sliders, Palette, Zap } from 'lucide-react';
import { GRID_SIZES, BIKE_THEMES, BIKE_MODELS, TRAIL_LENGTH_OPTIONS, MAX_TRAIL_LENGTH } from '../../backend/constants';
import BikePreviewCanvas from './BikePreviewCanvas';

export default function GameSettingsModal({
  isOpen,
  mode = 'ALL', // 'ALL' | 'CUSTOMIZE' | 'SETTINGS'
  onClose,
  settings,
  onUpdateSettings,
  onApplyAndRestart,
}) {
  if (!isOpen) return null;

  const showSettings = mode === 'ALL' || mode === 'SETTINGS';
  const showCustomize = mode === 'ALL' || mode === 'CUSTOMIZE';

  const modalTitle =
    mode === 'CUSTOMIZE'
      ? 'LIGHTCYCLE CUSTOMIZATION'
      : mode === 'SETTINGS'
      ? 'ARENA SETTINGS'
      : '2-PLAYER ARENA CONFIGURATION';

  const handleChange = (key, val) => {
    onUpdateSettings({ ...settings, [key]: val });
  };

  return (
    <div className="tron-modal-overlay" id="settings-modal">
      <div className="tron-modal-backdrop" onClick={onClose} />
      <div className="tron-modal-card">
        <div className="modal-header">
          <div className="modal-title glow-cyan">
            {mode === 'CUSTOMIZE' ? <Palette size={20} /> : <Sliders size={20} />} {modalTitle}
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {showSettings && (
            <>
              {/* Matrix Grid Size */}
              <div className="setting-group">
                <label className="setting-label">ARENA GRID DIMENSIONS</label>
                <div className="option-buttons-row">
                  {Object.entries(GRID_SIZES).map(([key, val]) => (
                    <button
                      key={key}
                      className={`option-btn ${settings.gridKey === key ? 'selected' : ''}`}
                      onClick={() =>
                        onUpdateSettings({
                          ...settings,
                          gridKey: key,
                          cols: val.cols,
                          rows: val.rows,
                        })
                      }
                    >
                      {val.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Velocity / Speed */}
              <div className="setting-group">
                <label className="setting-label">LIGHTCYCLE VELOCITY</label>
                <div className="option-buttons-row">
                  <button
                    className={`option-btn ${settings.speed === 65 ? 'selected' : ''}`}
                    onClick={() => handleChange('speed', 65)}
                  >
                    CRUISE (65ms)
                  </button>
                  <button
                    className={`option-btn ${settings.speed === 50 ? 'selected' : ''}`}
                    onClick={() => handleChange('speed', 50)}
                  >
                    STANDARD (50ms)
                  </button>
                  <button
                    className={`option-btn ${settings.speed === 35 ? 'selected' : ''}`}
                    onClick={() => handleChange('speed', 35)}
                  >
                    HYPER (35ms)
                  </button>
                </div>
              </div>

              {/* Match Length / Max Rounds */}
              <div className="setting-group">
                <label className="setting-label">ROUNDS TO VICTORY</label>
                <div className="option-buttons-row">
                  {[1, 3, 5].map(r => (
                    <button
                      key={r}
                      className={`option-btn ${settings.maxRounds === r ? 'selected' : ''}`}
                      onClick={() => handleChange('maxRounds', r)}
                    >
                      FIRST TO {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Trail Ribbon Length */}
              <div className="setting-group">
                <label className="setting-label">LIGHT RIBBON TRAIL LENGTH</label>
                <div className="option-buttons-row">
                  {Object.entries(TRAIL_LENGTH_OPTIONS).map(([key, opt]) => (
                    <button
                      key={key}
                      type="button"
                      className={`option-btn ${(settings.trailLength || MAX_TRAIL_LENGTH) === opt.length ? 'selected' : ''}`}
                      onClick={() => handleChange('trailLength', opt.length)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

            </>
          )}

          {showCustomize && (
            <>

          {/* Player 1 Lightcycle Chassis Model Selection */}
          <div className="setting-group">
            <div className="setting-header-with-badge">
              <label className="setting-label"><Zap size={14} /> PLAYER 1 LIGHTCYCLE CHASSIS</label>
              <span className="current-chassis-badge glow-cyan">
                {BIKE_MODELS[settings.p1Model || 'HOVER_BIKE']?.name || 'Hover Bike'}
              </span>
            </div>
            <div className="bike-models-grid">
              {Object.entries(BIKE_MODELS).map(([modelKey, modelVal]) => {
                const isSelected = (settings.p1Model || 'HOVER_BIKE') === modelKey;
                return (
                  <button
                    key={modelKey}
                    type="button"
                    className={`bike-model-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleChange('p1Model', modelKey)}
                  >
                    <div className="model-badge-tag">{modelVal.badge}</div>
                    <div className="bike-card-preview">
                      <BikePreviewCanvas
                        theme={BIKE_THEMES[settings.p1ThemeKey] || BIKE_THEMES.AQUA}
                        model={modelKey}
                        width={220}
                        height={88}
                        cycleScale={1.5}
                        showGrid={false}
                      />
                    </div>
                    <div className="model-card-info">
                      <div className="model-name">{modelVal.name}</div>
                      <div className="model-class">{modelVal.classification}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Player 1 Color Customization */}
          <div className="setting-group">
            <label className="setting-label"><Palette size={14} /> PLAYER 1 NEON COLOR THEME</label>
            <div className="color-swatches-grid">
              {Object.entries(BIKE_THEMES).map(([themeKey, themeVal]) => (
                <button
                  key={themeKey}
                  type="button"
                  className={`color-swatch-card ${settings.p1ThemeKey === themeKey ? 'selected' : ''}`}
                  onClick={() => handleChange('p1ThemeKey', themeKey)}
                  title={`${themeVal.name} (${themeVal.main} / ${themeVal.secondary})`}
                >
                  <div className="swatch-colors">
                    <span className="swatch-half" style={{ backgroundColor: themeVal.main }} />
                    <span className="swatch-half" style={{ backgroundColor: themeVal.secondary }} />
                  </div>
                  <span className="swatch-name">{themeVal.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Player 2 Lightcycle Chassis Model Selection */}
          <div className="setting-group">
            <div className="setting-header-with-badge">
              <label className="setting-label"><Zap size={14} /> PLAYER 2 LIGHTCYCLE CHASSIS</label>
              <span className="current-chassis-badge glow-red">
                {BIKE_MODELS[settings.p2Model || 'WING_SHIP']?.name || 'Wing Ship'}
              </span>
            </div>
            <div className="bike-models-grid">
              {Object.entries(BIKE_MODELS).map(([modelKey, modelVal]) => {
                const isSelected = (settings.p2Model || 'WING_SHIP') === modelKey;
                return (
                  <button
                    key={modelKey}
                    type="button"
                    className={`bike-model-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleChange('p2Model', modelKey)}
                  >
                    <div className="model-badge-tag">{modelVal.badge}</div>
                    <div className="bike-card-preview">
                      <BikePreviewCanvas
                        theme={BIKE_THEMES[settings.p2ThemeKey] || BIKE_THEMES.ORANGE}
                        model={modelKey}
                        width={220}
                        height={88}
                        cycleScale={1.5}
                        showGrid={false}
                      />
                    </div>
                    <div className="model-card-info">
                      <div className="model-name">{modelVal.name}</div>
                      <div className="model-class">{modelVal.classification}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Player 2 Color Customization */}
          <div className="setting-group">
            <label className="setting-label"><Palette size={14} /> PLAYER 2 NEON COLOR THEME</label>
            <div className="color-swatches-grid">
              {Object.entries(BIKE_THEMES).map(([themeKey, themeVal]) => (
                <button
                  key={themeKey}
                  type="button"
                  className={`color-swatch-card ${settings.p2ThemeKey === themeKey ? 'selected' : ''}`}
                  onClick={() => handleChange('p2ThemeKey', themeKey)}
                  title={`${themeVal.name} (${themeVal.main} / ${themeVal.secondary})`}
                >
                  <div className="swatch-colors">
                    <span className="swatch-half" style={{ backgroundColor: themeVal.main }} />
                    <span className="swatch-half" style={{ backgroundColor: themeVal.secondary }} />
                  </div>
                  <span className="swatch-name">{themeVal.name}</span>
                </button>
              ))}
            </div>
          </div>
            </>
          )}
        </div>

        <div className="modal-footer">
          <button className="tron-btn secondary" onClick={onClose}>
            KEEP CURRENT
          </button>
          <button
            className="tron-btn primary-glow"
            onClick={() => {
              onApplyAndRestart();
              onClose();
            }}
          >
            APPLY & RESTART MATCH
          </button>
        </div>
      </div>
    </div>
  );
}
