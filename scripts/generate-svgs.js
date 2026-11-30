const fs = require('fs');
const path = require('path');

const exDir = path.join(__dirname, '../public/assets/exercises');
const recDir = path.join(__dirname, '../public/assets/recipes');

if (!fs.existsSync(exDir)) fs.mkdirSync(exDir, { recursive: true });
if (!fs.existsSync(recDir)) fs.mkdirSync(recDir, { recursive: true });

function createExerciseSvg(title, color, iconPath) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="100%" height="100%">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="100%" stop-color="#1e293b" />
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${color}" />
      <stop offset="100%" stop-color="#f97316" />
    </linearGradient>
  </defs>
  <rect width="400" height="250" rx="16" fill="url(#bg)"/>
  <rect x="1" y="1" width="398" height="248" rx="15" fill="none" stroke="#334155" stroke-width="2"/>
  
  <!-- Subtle grid lines -->
  <line x1="0" y1="125" x2="400" y2="125" stroke="#1e293b" stroke-width="1.5" stroke-dasharray="4 4" />
  <line x1="200" y1="0" x2="200" y2="250" stroke="#1e293b" stroke-width="1.5" stroke-dasharray="4 4" />
  
  <!-- Main Icon Graphics -->
  <g transform="translate(140, 45)">
    <circle cx="60" cy="60" r="50" fill="${color}" fill-opacity="0.12" stroke="${color}" stroke-opacity="0.3" stroke-width="2"/>
    <g transform="translate(25, 25) scale(2.8)" fill="none" stroke="url(#accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      ${iconPath}
    </g>
  </g>

  <!-- Typography -->
  <text x="200" y="195" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="700" fill="#f8fafc" text-anchor="middle" letter-spacing="0.5">${title}</text>
  <text x="200" y="218" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#94a3b8" text-anchor="middle">IRONLOG PPL • FORM & MOTION</text>
</svg>`;
}

function createRecipeSvg(title, kcal, protein, color, iconPath) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 250" width="100%" height="100%">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a" />
      <stop offset="100%" stop-color="#1e293b" />
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${color}" />
      <stop offset="100%" stop-color="#f59e0b" />
    </linearGradient>
  </defs>
  <rect width="400" height="250" rx="16" fill="url(#bg)"/>
  <rect x="1" y="1" width="398" height="248" rx="15" fill="none" stroke="#334155" stroke-width="2"/>
  
  <!-- Main Icon Graphics -->
  <g transform="translate(140, 40)">
    <circle cx="60" cy="60" r="48" fill="${color}" fill-opacity="0.15" stroke="${color}" stroke-opacity="0.3" stroke-width="2"/>
    <g transform="translate(25, 25) scale(2.8)" fill="none" stroke="url(#accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      ${iconPath}
    </g>
  </g>

  <!-- Badge -->
  <rect x="120" y="165" width="160" height="26" rx="13" fill="#1e293b" stroke="#334155"/>
  <text x="200" y="182" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#f97316" text-anchor="middle">${kcal} KCAL • ${protein}G PROTEIN</text>

  <!-- Title -->
  <text x="200" y="215" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#f8fafc" text-anchor="middle">${title}</text>
</svg>`;
}

// Icons
const ICONS = {
  bench: '<path d="M2 18h20M6 18v-6h12v6M9 8h6M12 4v4"/>',
  incline: '<path d="M3 19h18M5 19l10-10M11 5l8 8M15 9l-4-4"/>',
  shoulder: '<path d="M4 18h16M7 14v4M17 14v4M6 6h12M12 2v4"/>',
  fly: '<path d="M4 12c4-4 8-4 16 0M4 12c4 4 8 4 16 0M12 6v12"/>',
  lateral: '<path d="M4 16l8-8 8 8M12 8v12M8 12h8"/>',
  triceps: '<path d="M12 2v20M8 8l4-4 4 4M7 16h10"/>',
  overhead: '<path d="M12 22V2M8 16l4 4 4-4M6 8h12"/>',
  crunch: '<path d="M4 18h16M7 14c2-4 6-6 10-4M12 6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>',
  plank: '<path d="M3 17h18M5 13l14-4M19 13v4M5 13v4"/>',
  pullup: '<path d="M2 4h20M6 4v8c0 3 2 5 6 5s6-2 6-5V4"/>',
  row: '<path d="M3 19l6-6M9 13l8 4M17 17l4-4M8 6h8M12 2v4"/>',
  curl: '<path d="M5 18h14M7 14c0-5 3-8 5-8s5 3 5 8M9 14h6"/>',
  wrist: '<path d="M4 16h16M8 12c0-3 2-5 4-5s4 2 4 5M7 16v4M17 16v4"/>',
  squat: '<path d="M4 5h16M8 5v6l4 4 4-4V5M8 17l4 4 4-4"/>',
  legpress: '<path d="M3 20h18M6 17l10-10M16 7l2 5M6 17l5-2"/>',
  extension: '<path d="M4 18h16M8 14l4-8 4 8M10 6h4"/>',
  legcurl: '<path d="M4 18h16M7 14c3-4 7-4 10 0M12 10v8"/>',
  calf: '<path d="M6 20h12M9 16l3-10 3 10M10 12h4"/>',
  dip: '<path d="M4 6v12M20 6v12M8 10h8v8H8z"/>',
  deadlift: '<path d="M3 18h18M6 18V8h12v10M9 4h6"/>',
  shake: '<path d="M8 2h8l-1 5H9L8 2zM9 7l-2 14h10l-2-14H9zM12 10v6"/>',
  bowl: '<path d="M4 10c0 6 3 10 8 10s8-4 8-10H4zM8 6h8M12 3v3"/>',
  pancake: '<path d="M4 14c0 3 3.5 5 8 5s8-2 8-5H4zM4 10c0 3 3.5 5 8 5s8-2 8-5H4zM4 6c0 3 3.5 5 8 5s8-2 8-5H4z"/>',
  icecream: '<path d="M7 10a5 5 0 0 1 10 0c0 2-1 3-2 4l-3 7-3-7c-1-1-2-2-2-4z"/>'
};

const exercises = [
  { file: 'bench-press.svg', title: 'BENCH PRESS', color: '#f97316', icon: ICONS.bench },
  { file: 'incline-press.svg', title: 'INCLINE PRESS', color: '#f97316', icon: ICONS.incline },
  { file: 'shoulder-press.svg', title: 'SHOULDER PRESS', color: '#38bdf8', icon: ICONS.shoulder },
  { file: 'cable-fly.svg', title: 'CABLE FLY', color: '#f97316', icon: ICONS.fly },
  { file: 'lateral-raise.svg', title: 'LATERAL RAISE', color: '#38bdf8', icon: ICONS.lateral },
  { file: 'triceps-pushdown.svg', title: 'TRICEPS PUSHDOWN', color: '#a855f7', icon: ICONS.triceps },
  { file: 'overhead-triceps.svg', title: 'OVERHEAD TRICEPS', color: '#a855f7', icon: ICONS.overhead },
  { file: 'cable-crunch.svg', title: 'CABLE CRUNCH', color: '#10b981', icon: ICONS.crunch },
  { file: 'plank.svg', title: 'PLANK CORE', color: '#10b981', icon: ICONS.plank },
  { file: 'pull-ups.svg', title: 'PULL-UPS', color: '#3b82f6', icon: ICONS.pullup },
  { file: 'barbell-row.svg', title: 'BARBELL ROW', color: '#3b82f6', icon: ICONS.row },
  { file: 'cable-row.svg', title: 'CABLE ROW', color: '#3b82f6', icon: ICONS.row },
  { file: 'face-pull.svg', title: 'FACE PULL', color: '#38bdf8', icon: ICONS.overhead },
  { file: 'barbell-curl.svg', title: 'BICEPS CURL', color: '#ec4899', icon: ICONS.curl },
  { file: 'incline-curl.svg', title: 'INCLINE CURL', color: '#ec4899', icon: ICONS.curl },
  { file: 'wrist-curl.svg', title: 'WRIST CURL', color: '#eab308', icon: ICONS.wrist },
  { file: 'reverse-curl.svg', title: 'REVERSE CURL', color: '#eab308', icon: ICONS.wrist },
  { file: 'squat.svg', title: 'BACK SQUAT', color: '#ef4444', icon: ICONS.squat },
  { file: 'leg-press.svg', title: 'LEG PRESS', color: '#ef4444', icon: ICONS.legpress },
  { file: 'bulgarian-split-squat.svg', title: 'SPLIT SQUAT', color: '#ef4444', icon: ICONS.squat },
  { file: 'leg-extension.svg', title: 'LEG EXTENSION', color: '#ef4444', icon: ICONS.extension },
  { file: 'lying-leg-curl.svg', title: 'LEG CURL', color: '#f43f5e', icon: ICONS.legcurl },
  { file: 'calf-raise.svg', title: 'CALF RAISE', color: '#f43f5e', icon: ICONS.calf },
  { file: 'overhead-press.svg', title: 'OVERHEAD PRESS', color: '#38bdf8', icon: ICONS.overhead },
  { file: 'decline-cable-press.svg', title: 'DECLINE CABLE PRESS', color: '#f97316', icon: ICONS.bench },
  { file: 'leg-raise.svg', title: 'LEG RAISE', color: '#10b981', icon: ICONS.crunch },
  { file: 'ab-wheel.svg', title: 'AB WHEEL', color: '#10b981', icon: ICONS.plank },
  { file: 'farmers-walk.svg', title: 'FARMERS WALK', color: '#eab308', icon: ICONS.wrist },
  { file: 'deadlift.svg', title: 'ROMANIAN DEADLIFT', color: '#f43f5e', icon: ICONS.deadlift },
  { file: 'hip-thrust.svg', title: 'HIP THRUST', color: '#f43f5e', icon: ICONS.bench },
  { file: 'cardio.svg', title: 'CARDIO ZONE 2', color: '#06b6d4', icon: ICONS.plank }
];

for (const ex of exercises) {
  fs.writeFileSync(path.join(exDir, ex.file), createExerciseSvg(ex.title, ex.color, ex.icon));
}

const recipes = [
  { file: 'classic-shake.svg', title: 'Classic Whey Shake', kcal: 210, protein: 33, color: '#38bdf8', icon: ICONS.shake },
  { file: 'oats-banana.svg', title: 'Oats & Banana Mass Shake', kcal: 500, protein: 38, color: '#f59e0b', icon: ICONS.shake },
  { file: 'choco-pb.svg', title: 'Chocolate Peanut Butter', kcal: 320, protein: 36, color: '#854d0e', icon: ICONS.shake },
  { file: 'pancakes.svg', title: 'Fluffy Protein Pancakes', kcal: 350, protein: 34, color: '#f97316', icon: ICONS.pancake },
  { file: 'yogurt-bowl.svg', title: 'Greek Yogurt Protein Bowl', kcal: 250, protein: 32, color: '#ec4899', icon: ICONS.bowl },
  { file: 'ice-cream.svg', title: 'Anabolic Protein Ice Cream', kcal: 280, protein: 27, color: '#06b6d4', icon: ICONS.icecream }
];

for (const r of recipes) {
  fs.writeFileSync(path.join(recDir, r.file), createRecipeSvg(r.title, r.kcal, r.protein, r.color, r.icon));
}

console.log('All SVG illustrations successfully generated!');
