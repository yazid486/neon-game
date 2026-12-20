// Tron Game Constants & Configurations - Local 2-Player

export const GRID_SIZES = {
  STANDARD: { cols: 100, rows: 65, label: 'The Grid (100x65)' },
  COLOSSEUM: { cols: 130, rows: 80, label: 'Colosseum (130x80)' },
  TITAN: { cols: 160, rows: 95, label: 'Titan Matrix (160x95)' },
};

// Bike & Trail Specifications
export const BIKE_CELL_LENGTH = 3; // Approximate length of bike in grid cells
export const TRAIL_LENGTH_OPTIONS = {
  COMPACT: { length: 22, label: 'Compact (22)' },
  TACTICAL: { length: 35, label: 'Tactical (35)' },
  LONG: { length: 55, label: 'Long (55)' },
  EXTENDED: { length: 80, label: 'Extended (80)' },
};
export const MAX_TRAIL_LENGTH = 35; // Sleek tactical trail ribbon


export const DIRECTIONS = {
  UP: { x: 0, y: -1, angle: -Math.PI / 2, name: 'UP' },
  DOWN: { x: 0, y: 1, angle: Math.PI / 2, name: 'DOWN' },
  LEFT: { x: -1, y: 0, angle: Math.PI, name: 'LEFT' },
  RIGHT: { x: 1, y: 0, angle: 0, name: 'RIGHT' },
};

export const OPPOSITE_DIRECTIONS = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
};

// Bike color themes extracted directly from the user's color swatch chart
export const BIKE_THEMES = {
  AQUA: {
    name: 'Aqua Sky',
    main: '#4FC1E9',
    secondary: '#3BAFDA',
    core: '#e1f5fe',
    glow: 'rgba(79, 193, 233, 0.8)',
    trailDark: 'rgba(79, 193, 233, 0.3)',
  },
  ORANGE: {
    name: 'Bitter Orange',
    main: '#FB6E51',
    secondary: '#E9573F',
    core: '#fbe9e7',
    glow: 'rgba(251, 110, 81, 0.8)',
    trailDark: 'rgba(251, 110, 81, 0.3)',
  },
  RED: {
    name: 'Grapefruit Red',
    main: '#ED5565',
    secondary: '#DA4453',
    core: '#ffebee',
    glow: 'rgba(237, 85, 101, 0.8)',
    trailDark: 'rgba(237, 85, 101, 0.3)',
  },
  MINT: {
    name: 'Mint Teal',
    main: '#48CFAD',
    secondary: '#37BC9B',
    core: '#e0f2f1',
    glow: 'rgba(72, 207, 173, 0.8)',
    trailDark: 'rgba(72, 207, 173, 0.3)',
  },
  YELLOW: {
    name: 'Sunflower Yellow',
    main: '#FFCE54',
    secondary: '#F6BB42',
    core: '#fffde7',
    glow: 'rgba(255, 206, 84, 0.8)',
    trailDark: 'rgba(255, 206, 84, 0.3)',
  },
  GREEN: {
    name: 'Grass Green',
    main: '#A0D468',
    secondary: '#8CC152',
    core: '#f1f8e9',
    glow: 'rgba(160, 212, 104, 0.8)',
    trailDark: 'rgba(160, 212, 104, 0.3)',
  },
  BLUE: {
    name: 'Blue Jeans',
    main: '#5D9CEC',
    secondary: '#4A89DC',
    core: '#e8eaf6',
    glow: 'rgba(93, 156, 236, 0.8)',
    trailDark: 'rgba(93, 156, 236, 0.3)',
  },
  PURPLE: {
    name: 'Lavender Purple',
    main: '#AC92EC',
    secondary: '#967BDC',
    core: '#f3e5f5',
    glow: 'rgba(172, 146, 236, 0.8)',
    trailDark: 'rgba(172, 146, 236, 0.3)',
  },
  PINK: {
    name: 'Pink Rose',
    main: '#EC87C0',
    secondary: '#D772AD',
    core: '#fce4ec',
    glow: 'rgba(236, 135, 192, 0.8)',
    trailDark: 'rgba(236, 135, 192, 0.3)',
  },
  WHITE: {
    name: 'Ghost White',
    main: '#F6F7FA',
    secondary: '#E6E9ED',
    core: '#ffffff',
    glow: 'rgba(246, 247, 250, 0.8)',
    trailDark: 'rgba(246, 247, 250, 0.3)',
  },
  SLATE: {
    name: 'Light Slate',
    main: '#CCD1D9',
    secondary: '#AAB2BD',
    core: '#ffffff',
    glow: 'rgba(204, 209, 217, 0.8)',
    trailDark: 'rgba(204, 209, 217, 0.3)',
  },
  CHARCOAL: {
    name: 'Dark Charcoal',
    main: '#656D78',
    secondary: '#434A54',
    core: '#cfd8dc',
    glow: 'rgba(101, 109, 120, 0.8)',
    trailDark: 'rgba(101, 109, 120, 0.3)',
  },
  BRONZE: {
    name: 'Bronze Olive',
    main: '#7E6135',
    secondary: '#5E4725',
    core: '#e8dcc8',
    glow: 'rgba(126, 97, 53, 0.8)',
    trailDark: 'rgba(126, 97, 53, 0.3)',
  },
  AZURE: {
    name: 'Electric Azure',
    main: '#007BF5',
    secondary: '#005DC0',
    core: '#d9ecff',
    glow: 'rgba(0, 123, 245, 0.8)',
    trailDark: 'rgba(0, 123, 245, 0.3)',
  },
  CRIMSON: {
    name: 'Blood Crimson',
    main: '#870001',
    secondary: '#5E0001',
    core: '#ffd6d6',
    glow: 'rgba(135, 0, 1, 0.8)',
    trailDark: 'rgba(135, 0, 1, 0.3)',
  },
};

// Lightcycle Chassis Models (from red-bike.html & yellow-ship.html)
export const BIKE_MODELS = {
  HOVER_BIKE: {
    id: 'HOVER_BIKE',
    name: 'Hover Bike',
    classification: 'Swept-Blade Racing Bike',
    tagline: 'Pointed cockpit nose with swept blade wings, padded grey seat, handlebar bar, and long rear tank body.',
    badge: 'HOVER BIKE',
    features: ['Swept Blade Wings', 'Padded Grey Seat', 'Rear Tank Body'],
  },
  WING_SHIP: {
    id: 'WING_SHIP',
    name: 'Wing Ship',
    classification: 'Heavy Swept-Wing Craft',
    tagline: 'Symmetric swept upper and lower wings with forward spikes, angled tail fins, and central engine fuselage.',
    badge: 'WING SHIP',
    features: ['Swept Wing Spikes', 'Cooling Fin Engine', 'Angled Tail Fins'],
  },
};

