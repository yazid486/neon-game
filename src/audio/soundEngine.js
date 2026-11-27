// Audio disabled — silent no-op sound engine

class SoundEngine {
  constructor() {
    this.sfxEnabled = false;
    this.musicEnabled = false;
  }

  init() {}
  ensureContext() {}
  playTurn() {}
  playBoost() {}
  playDerez() {}
  playPowerup() {}
  playBeep() {}
  playUiClick() {}
  playUiHover() {}
  startAmbientMusic() {}
  stopAmbientMusic() {}
  toggleMusic() { return false; }
  toggleSfx() { return false; }
}

export const sound = new SoundEngine();
