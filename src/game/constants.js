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
};

// Next-Gen Tron Lightcycle Chassis Models
export const BIKE_MODELS = {
  APEX: {
    id: 'APEX',
    name: 'Apex Enforcer',
    classification: 'Gen-5 Tron: Legacy Monocoque',
    tagline: 'Smooth teardrop fuselage with a luminous dorsal spine, twin hubless disc wheels, and split tail fins.',
    badge: 'LEGACY',
    features: ['Luminous Core Spine', 'Twin Hubless Disc Wheels', 'Split Tail Fins'],
  },
  VALKYRIE: {
    id: 'VALKYRIE',
    name: 'Valkyrie Interceptor',
    classification: 'Heavy Stealth Combat Frame',
    tagline: 'Wide faceted combat wedge with forward-swept canard winglets, strobing beacons, and dual split exhausts.',
    badge: 'INTERCEPTOR',
    features: ['Swept Canard Winglets', 'Glowing Turbine Intakes', 'Dual Split Plasma Torches'],
  },
  PHANTOM: {
    id: 'PHANTOM',
    name: 'Ghost Phantom',
    classification: 'Hyper Speeder Prototype',
    tagline: 'Needle-thin prototype with floating mag-lev rings, translucent light blades, and triple micro jets.',
    badge: 'PROTOTYPE',
    features: ['Floating Mag-Lev Rings', 'Crystalline Light Blades', 'Triple Needle Micro-Jets'],
  },
  RUNNER82: {
    id: 'RUNNER82',
    name: 'Grid Runner 82',
    classification: 'Classic 1982 Vintage Protocol',
    tagline: 'Rounded retro hull with bubble canopy, solid spoked disc wheels, chrome pinstripes, and an LED telemetry tail.',
    badge: 'RETRO 82',
    features: ['Spoked Disc Wheels', 'Wireframe Canopy Dome', 'Retro LED Telemetry Block'],
  },
  SPECTRE: {
    id: 'SPECTRE',
    name: 'Spectre Twin-Pod',
    classification: 'Dual-Hull Catamaran Frame',
    tagline: 'Parallel twin-pod chassis linked by an energy bridge with offset hubless wheels and dual plasma cores.',
    badge: 'TWIN-POD',
    features: ['Twin Parallel Pods', 'Energy Bridge Core', 'Offset Hubless Wheels'],
  },
  TITAN: {
    id: 'TITAN',
    name: 'Titan Juggernaut',
    classification: 'Heavy Armored Siege Frame',
    tagline: 'Wide-track armored prow with reinforced side cowlings, quad intake vents, and heavy twin thrusters.',
    badge: 'HEAVY',
    features: ['Wide Armored Treads', 'Ramming Nose Prow', 'Quad Thermal Vents'],
  },
  VECTOR: {
    id: 'VECTOR',
    name: 'Vector Dart',
    classification: 'Forward-Swept Delta Speeder',
    tagline: 'Razor-sharp delta wing frame with exposed ion spine, tucked inline wheels, and triple micro-fin tail.',
    badge: 'DELTA',
    features: ['Delta Swept Wings', 'Exposed Ion Spine', 'Triple Tail Fins'],
  },
  RONIN: {
    id: 'RONIN',
    name: 'Ronin Katana',
    classification: 'Cyber-Samurai Blade Runner',
    tagline: 'Elongated katana nose blade with halo cockpit ring, shoulder guards, and twin rear scythe exhausts.',
    badge: 'BLADE',
    features: ['Katana Prow Blade', 'Halo Cockpit Ring', 'Scythe Rear Exhausts'],
  },
};

