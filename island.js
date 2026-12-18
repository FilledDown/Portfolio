/* ============================================================
   Content. Everything on the island is drawn from this list.
   ============================================================ */
const ME = {
  email: 'rayansoufiani1@gmail.com',
  github: 'https://github.com/FilledDown',
  clips: 'https://www.youtube.com/watch?v=dT0T3G2GdnQ',
};

const STOPS = [
  { id: 'home', kind: 'name', name: 'Rayan Soufiani', sub: 'Start', x: 0, z: -18 },
  {
    id: 'about', kind: 'text', name: 'About', sub: 'Who I am', x: 31, z: -3, accent: '#4DA3FF',
    kicker: 'ABOUT', title: 'Rayan Soufiani',
    blocks: [
      { t: 'p', text: "Game developer from Denver. I built Rewinders, a multiplayer fighter in C++ with no engine, published Body Search on Roblox, and wrote Tessel, a voxel engine, and Silt, a database engine in Java. I'm after game dev roles, Minecraft included." },
      { t: 'tiles', items: [['media/benny-home.webp', 'Benny', 'https://askbenny.vercel.app'], ['media/debrief-overview.webp', 'Debrief', 'https://exitdebrief.app']] },
    ],
  },
  {
    id: 'bodysearch', kind: 'shot', name: 'Body Search', sub: 'Roblox horror game', x: -20, z: -12,
    images: ['media/bodysearch-1.webp', 'media/bodysearch-2.webp', 'media/bodysearch-3.webp', 'media/bodysearch-4.webp', 'media/bodysearch-5.webp'],
    title: 'Body Search', meta: 'ROBLOX · HORROR · 2,034 VISITS', line: "Find the bodies in the forest and get them back to your car. Don't scream. It can hear your mic.",
    links: [['Play on Roblox', 'https://www.roblox.com/games/133651173860501']],
  },
  {
    id: 'rewinders', kind: 'shot', name: 'Rewinders', sub: 'C++ multiplayer fighter', x: -31, z: -3,
    images: ['media/rewinders.webp'],
    title: 'Rewinders', meta: 'C++ · OPENGL · NO ENGINE · OPEN SOURCE', line: 'Multiplayer fist-fighting arena. Your clock is your health: every hit steals seconds.',
    links: [['Source', 'https://github.com/FilledDown/Rewinders'], ['Download', 'https://github.com/FilledDown/Rewinders/releases/latest']],
  },
  {
    id: 'tessel', kind: 'shot', name: 'Tessel', sub: 'Voxel engine in WebGL2', x: -5, z: 10,
    images: ['media/tessel.webp', 'media/tessel-close.webp'],
    title: 'Tessel', meta: 'JAVASCRIPT · WEBGL2 · WEB WORKERS · NO LIBRARIES', line: 'Voxel engine from scratch: chunks stream in on worker threads, greedy meshing with baked AO.',
    links: [['Play', 'https://tessel-voxel.vercel.app/'], ['Source', 'https://github.com/FilledDown/Tessel']],
  },
  {
    id: 'toolkit', kind: 'text', name: 'Dev Toolkit', sub: 'Open-source Lua modules', x: -15, z: 17, accent: '#2BB3A3',
    kicker: 'OPEN SOURCE · LUA', title: 'Roblox Development Toolkit',
    blocks: [
      { t: 'p', text: 'Free drop-in modules for Roblox games, each self-contained with its own README.' },
      { t: 'chips', items: ['PlayerDataStore', 'ProceduralWorldGen', 'StaminaManager', 'DashManager', 'DoubleJump', 'DayNightCycle', 'FallDamage', 'HealthBar', 'Leaderstats', 'ItemGiver', 'ChatTags', 'BanKickManager', 'RenderDistance'] },
    ],
    links: [['View on GitHub', 'https://github.com/FilledDown/Roblox-Development-Toolkit']],
  },

  {
    id: 'silt', kind: 'text', name: 'Silt', sub: 'Storage engine in Java', x: -28, z: 9, accent: '#C9A26B',
    kicker: 'JAVA 21 · DATABASE ENGINE · NO DEPENDENCIES', title: 'Silt',
    blocks: [
      { t: 'stats', items: [['712k', 'random reads / sec'], ['2.9M', 'reads / sec, 8 threads']] },
      { t: 'p', text: 'A key-value database built like LevelDB: write-ahead log with crash recovery, sorted tables with bloom filters, compaction, and a server redis-cli can talk to.' },
    ],
    links: [['Source', 'https://github.com/FilledDown/Silt']],
  },
  { id: 'studios', kind: 'banners', name: 'Studios', sub: 'Where I have scripted', x: -16, z: 4 },
  {
    id: 'phashion', kind: 'shot', name: 'Phashion', sub: 'Style finder', x: 16, z: 4,
    images: ['media/phashion.webp', 'media/phashion-results.webp'],
    title: 'Phashion', meta: 'JAVASCRIPT · INDEXEDDB · YOUTUBE API · ANIMATION', line: 'Swipe outfits to find your style, then get brands, creators and outfits from your own closet.',
    links: [['Open', 'https://phashion.vercel.app/'], ['Source', 'https://github.com/FilledDown/Phashion']],
  },
  {
    id: 'swatch', kind: 'shot', name: 'Swatch', sub: 'Image palette tool', x: 5, z: -1,
    images: ['media/swatch.webp', 'media/swatch-chips.webp'],
    title: 'Swatch', meta: 'JAVASCRIPT · WEB WORKERS · COLOR SCIENCE', line: 'Drop in any image, get its palette with names, contrast checks and tint ramps.',
    links: [['Open', 'https://swatch-palette.vercel.app/'], ['Source', 'https://github.com/FilledDown/Swatch']],
  },
  {
    id: 'breathprint', kind: 'text', name: 'BreathPrint', sub: '$1,000 hackathon award', x: 28, z: 9, accent: '#E8B33A',
    kicker: 'VERITAS AI HACKATHON · EXCELLENCE AWARD', title: 'BreathPrint',
    blocks: [
      { t: 'stats', items: [['$1,000', 'scholarship won'], ['PyTorch', 'lung sound model']] },
      { t: 'p', text: 'Classifies lung sounds from breath recordings, with cross-validation grouped by patient so it is scored on people it never trained on.' },
    ],
    links: [['Notebook', 'https://github.com/FilledDown/BreathPrint']],
  },
  {
    id: 'driveready', kind: 'text', name: 'DriveReady', sub: 'Congressional App Challenge', x: 15, z: 17, accent: '#33D17A',
    kicker: 'CONGRESSIONAL APP CHALLENGE', title: 'DriveReady',
    blocks: [
      { t: 'p', text: "Learner's permit practice: upload your state's driver handbook and it writes a practice test from it, with page references for every answer." },
      { t: 'chips', items: ['JavaScript', 'Supabase', 'Gemini API', 'Vercel'] },
    ],
    links: [['Open', 'https://driveready-lac.vercel.app'], ['Source', 'https://github.com/FilledDown/DriveReady']],
  },
  { id: 'skills', kind: 'skills', name: 'Skills', sub: 'Engines and languages', x: 20, z: -12 },
  {
    id: 'contact', kind: 'text', name: 'Contact', sub: 'Get in touch', x: 0, z: 18, accent: '#FF6B3D',
    kicker: 'CONTACT', title: 'Get in touch',
    blocks: [
      { t: 'p', text: 'Open to game development roles and Roblox commissions.' },
      { t: 'rows', items: [['Email', ME.email, 'Send', `mailto:${ME.email}`], ['GitHub', 'FilledDown', 'Open', ME.github], ['Phone', '(720) 761-4726', 'Call', 'tel:+17207614726'], ['Discord', 'fourqua', 'Copy', 'copy:fourqua'], ['Resume', 'One page PDF', 'Open', 'Rayan_Soufiani_Resume.pdf']] },
    ],
  },
];
const FIT = [
  { id: 'glasses', name: 'Glasses', note: 'Light frames, blue light lenses', yaw: 0.35, mats: ['frames'], color: '#DCE1E6' },
  { id: 'sweater', name: 'Gray sweater', note: 'Uniqlo crewneck', yaw: 0, mats: ['sweater'], color: '#9A9B9F' },
  { id: 'shirt', name: 'White button-up', note: 'Collar and cuffs folded out over the sweater', yaw: -0.5, mats: ['shirt'], color: '#F5F4F0' },
  { id: 'denim', name: 'Black selvedge denim', note: 'Japanese, baggy, cuffed once to show the line', yaw: 1.35, mats: ['denim', 'cuff'], color: '#1B1D24' },
  { id: 'shoes', name: 'Off-white low tops', note: 'Plain, so the denim stays the loud part', yaw: 0.6, mats: ['shoes'], color: '#ECE8DF' },
];
const STUDIOS = [
  { name: 'Charlie Studios', role: 'Fullstack scripter', stats: ['104k+ members', '7.1M visits'], former: true, color: '#E2683C' },
  { name: 'Stargame Studio', role: 'Backend scripter', stats: ['550+ members'], former: false, color: '#3F7FD9' },
  { name: 'KZO!', role: 'Scripter', stats: ['8k+ members'], former: true, color: '#2BA38F' },
];
const SKILLS = ['C++', 'C#', 'Java', 'Python', 'Lua / Luau', 'JavaScript', 'TypeScript', 'HTML / CSS', 'Three.js', 'WebGL2', 'Node.js', 'PyTorch', 'Supabase', 'Docker', 'Git', 'Roblox Studio', 'Unity', 'Unreal Engine 5', 'Blender', 'Figma'];
const ORDER = ['home', 'about', 'bodysearch', 'rewinders', 'tessel', 'silt', 'phashion', 'swatch', 'breathprint', 'driveready', 'toolkit', 'studios', 'skills', 'contact'];
const byId = Object.fromEntries(STOPS.map((s) => [s.id, s]));

/* plain-HTML copy of the island */
{
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const link = ([l, u]) => `<a href="${esc(u)}">${esc(l)}</a>`;
  let h = '<h1>Rayan Soufiani</h1><p>Game developer, Denver.</p>';
  for (const s of STOPS) {
    if (s.kind === 'name') continue;
    h += `<section><h2>${esc(s.title || s.name)}</h2>`;
    if (s.images) h += `<img src="${s.images[0]}" alt="${esc(s.title)} screenshot">`;
    if (s.meta) h += `<p>${esc(s.meta)}</p><p>${esc(s.line)}</p>`;
    for (const b of s.blocks || []) {
      if (b.t === 'p') h += `<p>${esc(b.text)}</p>`;
      if (b.t === 'chips') h += `<p>${b.items.map(esc).join(', ')}</p>`;
      if (b.t === 'stats') h += `<p>${b.items.map(([a, c]) => `${esc(a)} ${esc(c)}`).join(' · ')}</p>`;
      if (b.t === 'tiles') h += `<p>${b.items.map(([, n, u]) => link([n, u])).join(' · ')}</p>`;
      if (b.t === 'rows') h += `<p>${b.items.map(([n, d, , u]) => u.startsWith('copy:') ? `${esc(n)}: ${esc(d)}` : `${esc(n)}: ${link([d, u])}`).join('<br>')}</p>`;
    }
    if (s.id === 'studios') h += `<p>${STUDIOS.map((t) => `${esc(t.name)}, ${esc(t.role)}`).join(' · ')}</p>`;
    if (s.id === 'skills') h += `<p>${SKILLS.map(esc).join(', ')}</p>`;
    if (s.links) h += `<p>${s.links.map(link).join(' · ')}</p>`;
    h += '</section>';
  }
  document.getElementById('doc').innerHTML = h;
}

/* ============================================================
   The island
   ============================================================ */
const fail = () => { document.documentElement.classList.add('no-gl'); };
let THREE, RoundedBoxGeometry;
try {
  THREE = await import('three');
  ({ RoundedBoxGeometry } = await import('three/addons/geometries/RoundedBoxGeometry.js'));
  const fonts = ['800 40px "Schibsted Grotesk"', '700 40px "Schibsted Grotesk"', '400 40px "Schibsted Grotesk"', '500 40px "IBM Plex Mono"'];
  await Promise.race([Promise.all(fonts.map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 3000))]);
  const imgs = {};
  const srcs = new Set(STOPS.flatMap((s) => [...(s.images || []), ...((s.blocks || []).find((b) => b.t === 'tiles')?.items.map((i) => i[0]) || [])]));
  await Promise.all([...srcs].map((src) => new Promise((res) => {
    const im = new Image(); im.onload = () => { imgs[src] = im; res(); }; im.onerror = res; im.src = src;
  })));
  build(imgs);
} catch (e) { console.error(e); fail(); }

function build(IMG) {
  const V3 = THREE.Vector3;
  const mobile = matchMedia('(pointer: coarse)').matches;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const damp = (k, dt) => 1 - Math.exp(-k * dt);
  const SANS = '"Schibsted Grotesk", system-ui, sans-serif', MONO = '"IBM Plex Mono", monospace';

  const canvas = document.getElementById('world');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  let pixelRatio = Math.min(devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(pixelRatio);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const sky = document.createElement('canvas'); sky.width = 2; sky.height = 512;
  { const g = sky.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#7FB4E6'); gr.addColorStop(0.55, '#BFDDF3'); gr.addColorStop(1, '#F3E5CC'); g.fillStyle = gr; g.fillRect(0, 0, 2, 512); }
  scene.background = new THREE.CanvasTexture(sky); scene.background.colorSpace = THREE.SRGBColorSpace;
  scene.fog = new THREE.Fog(0xDCE6EC, 70, 170);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 400);

  scene.add(new THREE.HemisphereLight(0xD8EAFF, 0x8B7458, 1.35));
  const sun = new THREE.DirectionalLight(0xFFF0DC, 2.4);
  sun.position.set(26, 44, 30);
  sun.castShadow = true;
  sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 40, bottom: -40, near: 1, far: 140 });
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04;
  scene.add(sun);

  const mats = new Map();
  const mat = (c, o = {}) => { const k = c + JSON.stringify(o); if (!mats.has(k)) mats.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...o })); return mats.get(k); };
  const rbox = (w, h, d, r = 0.06) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2));
  const mesh = (geo, m, shadow = true) => { const o = new THREE.Mesh(geo, typeof m === 'number' ? mat(m) : m); o.castShadow = o.receiveShadow = shadow; return o; };

  /* --- deterministic noise --- */
  const hash = (x, z) => { const h = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return h - Math.floor(h); };
  const vnoise = (x, z) => {
    const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi, s = (t) => t * t * (3 - 2 * t);
    const a = hash(xi, zi), b = hash(xi + 1, zi), c = hash(xi, zi + 1), d = hash(xi + 1, zi + 1), u = s(xf), v = s(zf);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  let seed = 7;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  /* --- voxels: everything static and blocky goes into one instanced mesh --- */
  const VOX = [];
  const vox = (x, y, z, c, s = 1) => VOX.push(x, y, z, s, c);
  const fill = (x0, y0, z0, w, h, d, c, s = 0.5) => {
    for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) for (let k = 0; k < d; k++) vox(x0 + (i + 0.5) * s, y0 + (j + 0.5) * s, z0 + (k + 0.5) * s, c, s);
  };

  const RX = 40, RZ = 28;
  const islandD = (x, z) => Math.hypot(x / RX, z / RZ) + (vnoise(x * 0.14, z * 0.14) - 0.5) * 0.18;
  const walkable = (x, z) => islandD(x, z) < 0.92;
  const standOf = (s) => (s.kind === 'name' ? { x: s.x, z: s.z + 5.5 } : s.kind === 'skills' ? { x: s.x + 8.2, z: s.z + 2.6 } : { x: s.x + 3.4, z: s.z + 3.4 }); // off to the side, so you don't stand in front of the text
  const SPAWN = { x: 0, z: 2 };

  // paths from spawn out to every stop
  const segs = STOPS.map((s) => [SPAWN, standOf(s)]);
  const segDist = (x, z, [a, b]) => {
    const dx = b.x - a.x, dz = b.z - a.z, t = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz)));
    return Math.hypot(x - a.x - dx * t, z - a.z - dz * t);
  };
  const onPath = (x, z) => segs.some((sg) => segDist(x, z, sg) < 1.05);
  const nearStop = (x, z, r) => STOPS.some((s) => { const p = standOf(s); return Math.hypot(x - p.x, z - p.z) < r || Math.hypot(x - s.x, z - s.z) < r + 2; });

  const GRASS = [0x7DB65C, 0x76AE56, 0x84BC62, 0x73A953], DIRT = [0x9C6B45, 0x8F613E], STONE = [0x8C8E94, 0x7D8087, 0x969AA0], PATH = [0xD8C9A2, 0xCFBF97], PLAZA = [0xC9C2B3, 0xBDB5A5];
  const pick = (arr, i, j) => arr[Math.floor(hash(i * 1.7, j * 3.1) * arr.length)];
  function island(cx, cz, rx, rz, y0 = 0, decorate = false) {
    const depth = new Map();
    for (let i = -rx - 3; i <= rx + 3; i++) for (let j = -rz - 3; j <= rz + 3; j++) {
      const x = cx + i + 0.5, z = cz + j + 0.5;
      const d = Math.hypot(i / rx, j / rz) + (vnoise(x * 0.14, z * 0.14) - 0.5) * 0.18;
      if (d > 1) continue;
      depth.set(`${i},${j}`, Math.max(1, Math.round((1 - d) * (rx > 10 ? 13 : 7) + hash(i, j) * 2)));
    }
    for (const [key, dep] of depth) {
      const [i, j] = key.split(',').map(Number), x = cx + i + 0.5, z = cz + j + 0.5;
      let top = pick(GRASS, i, j);
      if (decorate) { if (Math.hypot(x - SPAWN.x, z - SPAWN.z) < 4.5 || nearStop(x, z, 2.4)) top = pick(PLAZA, i, j); else if (onPath(x, z)) top = pick(PATH, i, j); }
      vox(x, y0 - 0.5, z, top);
      for (let k = 1; k <= dep; k++) {
        const edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => (depth.get(`${i + a},${j + b}`) || 0) < k);
        if (k === dep || edge) vox(x, y0 - 0.5 - k, z, k <= 2 ? pick(DIRT, i + k, j) : pick(STONE, i + k, j));
      }
    }
  }
  island(0, 0, RX, RZ, 0, true);
  island(-62, -18, 7, 6, -5); island(64, -10, 6, 5, -8); island(52, 30, 5, 4, -3); island(-50, 34, 4, 4, -10);

  /* --- colliders --- */
  const circles = [], boxes = [];
  const box2 = (x0, z0, x1, z1) => boxes.push({ x0, z0, x1, z1 });

  /* --- trees, rocks and flowers --- */
  function tree(x, z, leaves, h = 3) {
    x = Math.floor(x) + 0.5; z = Math.floor(z) + 0.5;
    for (let y = 0; y < h; y++) vox(x, y + 0.5, z, 0x7A5236);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = 0; c < 2; c++) {
      if (Math.abs(a) + Math.abs(b) === 2 && c === 1) continue;
      vox(x + a, h + c + 0.5, z + b, leaves[(a + b + c + 3) % leaves.length]);
    }
    vox(x, h + 2.5, z, leaves[0]);
    circles.push({ x, z, r: 0.8 });
  }
  function pine(x, z) {
    x = Math.floor(x) + 0.5; z = Math.floor(z) + 0.5;
    for (let y = 0; y < 2; y++) vox(x, y + 0.5, z, 0x4A3423);
    const L = [[2, 2], [1, 3], [1, 4], [0, 5], [0, 6]];
    for (const [r, y] of L) for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (Math.abs(a) + Math.abs(b) <= r + (r > 1 ? 1 : 0)) vox(x + a, y + 0.5, z + b, (a + b + y) % 2 ? 0x223B2C : 0x2A4734);
    circles.push({ x, z, r: 1.4 });
  }
  const FOLIAGE = [[0x5DA046, 0x4E8F3A, 0x67AA4C], [0x5DA046, 0x4E8F3A, 0x67AA4C], [0xE08A3C, 0xD27832, 0xEB9A4A]];
  const clear = (x, z, r) => walkable(x, z) && islandD(x, z) < 0.86 && !onPath(x, z) && !nearStop(x, z, r) && Math.hypot(x - SPAWN.x, z - SPAWN.z) > 7 && !(Math.abs(x) < 15 && z < -13 && z > -22) && segs.every((sg) => segDist(x, z, sg) > 2.6);
  const placed = [];
  for (let n = 0; n < 400 && placed.length < 34; n++) {
    const x = (rand() * 2 - 1) * RX * 0.9, z = (rand() * 2 - 1) * RZ * 0.9;
    if (!clear(x, z, 6.5) || placed.some((p) => Math.hypot(p.x - x, p.z - z) < 4)) continue;
    placed.push({ x, z }); tree(x, z, FOLIAGE[Math.floor(rand() * FOLIAGE.length)], 3 + (rand() < 0.4 ? 1 : 0));
  }
  for (let n = 0; n < 300; n++) {
    const x = (rand() * 2 - 1) * RX, z = (rand() * 2 - 1) * RZ;
    if (!clear(x, z, 3) || placed.some((p) => Math.hypot(p.x - x, p.z - z) < 1.5)) continue;
    const c = [0xFF6B3D, 0xF5E6A8, 0xFFFFFF, 0xE8B33A][Math.floor(rand() * 4)];
    vox(Math.floor(x * 4) / 4, 0.125, Math.floor(z * 4) / 4, c, 0.25);
    vox(Math.floor(x * 4) / 4, 0.375, Math.floor(z * 4) / 4, 0x4E8F3A, 0.25);
  }
  for (let n = 0, made = 0; n < 60 && made < 9; n++) {
    const x = (rand() * 2 - 1) * RX, z = (rand() * 2 - 1) * RZ;
    if (!clear(x, z, 5)) continue;
    fill(Math.floor(x), 0, Math.floor(z), 3, 2, 2, pick(STONE, n, 3)); vox(Math.floor(x) + 0.75, 1.25, Math.floor(z) + 0.5, pick(STONE, n, 9), 0.5);
    circles.push({ x: Math.floor(x) + 0.75, z: Math.floor(z) + 0.5, r: 0.9 });
    made++;
  }

  /* --- name made of blocks --- */
  const FONT5 = {
    R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'], A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
    Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'], N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
    S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'], O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
    U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'], F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
    I: ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
  };
  function word(text, cx, y0, z, colA, colB) {
    const P = 0.5, width = text.length * 6 * P - P;
    [...text].forEach((ch, n) => FONT5[ch].forEach((row, r) => [...row].forEach((on, c) => {
      if (on !== '1') return;
      const x = cx - width / 2 + (n * 6 + c + 0.5) * P, y = y0 + (6 - r + 0.5) * P;
      vox(x, y, z, r === 0 || c === 0 ? colA : colB, P); vox(x, y, z - P, 0x2A2C33, P);
    })));
  }
  {
    const s = byId.home;
    word('RAYAN', s.x, 5.6, s.z, 0xFF8A5C, 0xFF6B3D);
    word('SOUFIANI', s.x, 1.6, s.z, 0xFFFFFF, 0xF1ECE2);
    fill(s.x - 12.5, 0, s.z - 1.5, 50, 3, 5, 0x8C8E94);
    box2(s.x - 12.5, s.z - 1.6, s.x + 12.5, s.z + 1.1);
  }

  /* --- small voxel props --- */
  function car(x, z) { // Body Search: you drag the bodies back to the car
    fill(x - 2.25, 0.35, z - 1, 9, 2, 4, 0x6E1E1E);
    fill(x - 1.75, 1.35, z - 1, 4, 2, 4, 0x1D2430);
    fill(x - 1.75, 2.35, z - 1, 4, 1, 4, 0x6E1E1E);
    for (const [a, b] of [[-1.4, -1.25], [1.4, -1.25], [-1.4, 1.0], [1.4, 1.0]]) fill(x + a - 0.5, 0, z + b, 2, 2, 1, 0x15161A);
    vox(x + 2.05, 0.85, z - 0.7, 0xFFE9A8, 0.4); vox(x + 2.05, 0.85, z + 0.7, 0xFFE9A8, 0.4);
    box2(x - 2.4, z - 1.4, x + 2.4, z + 1.4);
  }
  function toolbox(x, z) {
    fill(x - 1.25, 0, z - 0.5, 5, 2, 2, 0xC9452A); fill(x - 1.25, 1, z - 0.5, 5, 1, 2, 0xA8381F);
    fill(x - 0.5, 1.5, z - 0.25, 1, 1, 1, 0x3A3D44); fill(x + 0.5, 1.5, z - 0.25, 1, 1, 1, 0x3A3D44); fill(x - 0.5, 2, z - 0.25, 3, 1, 1, 0x3A3D44);
    box2(x - 1.4, z - 0.7, x + 1.4, z + 0.7);
  }
  function mailbox(x, z) {
    fill(x - 0.25, 0, z - 0.25, 1, 3, 1, 0x5B3E2B); fill(x - 0.75, 1.5, z - 1, 3, 2, 4, 0x3F7FD9);
    fill(x + 0.75, 1.5, z - 0.75, 1, 3, 1, 0xFF6B3D);
    circles.push({ x, z, r: 0.8 });
  }

  /* --- canvas helpers for signs --- */
  function wrapLines(g, text, maxW) {
    const out = []; let line = '';
    for (const w of text.split(' ')) { const t = line ? `${line} ${w}` : w; if (g.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }
    if (line) out.push(line);
    return out;
  }
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  function cover(g, im, x, y, w, h) {
    if (!im) { g.fillStyle = '#1D2026'; g.fillRect(x, y, w, h); return; }
    const s = Math.max(w / im.width, h / im.height), iw = im.width * s, ih = im.height * s;
    g.drawImage(im, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
  }
  const BW = 1600, BH = 1200, PX = 96;
  function pillRow(g, links, x, y, h, size, dark) {
    const out = [];
    g.font = `700 ${size}px ${SANS}`; g.textBaseline = 'middle';
    links.forEach(([label, url], i) => {
      const w = g.measureText(label).width + h * 0.9;
      rr(g, x, y, w, h, h / 2);
      if (i === 0) { g.fillStyle = dark ? '#FFFFFF' : '#16171B'; g.fill(); g.fillStyle = dark ? '#16171B' : '#F7F2E8'; }
      else { g.lineWidth = 4; g.strokeStyle = dark ? '#FFFFFF' : '#16171B'; g.stroke(); g.fillStyle = dark ? '#FFFFFF' : '#16171B'; }
      g.fillText(label, x + h * 0.45, y + h / 2 + 2);
      out.push({ x, y, w, h, url }); x += w + 18;
    });
    g.textBaseline = 'alphabetic';
    return out;
  }

  // text sign: kicker, title, then blocks; links along the bottom
  function paintText(s) {
    const c = document.createElement('canvas'); c.width = BW; c.height = BH;
    const g = c.getContext('2d'), links = [], W = BW - PX * 2;
    g.fillStyle = '#F7F2E8'; g.fillRect(0, 0, BW, BH);
    g.fillStyle = s.accent; g.fillRect(0, 0, BW, 20);
    g.fillStyle = s.accent; g.fillRect(PX, 92, 28, 28);
    g.fillStyle = '#6B6458'; g.font = `500 36px ${MONO}`; g.fillText(s.kicker, PX + 46, 118);
    let y = 150;
    g.fillStyle = '#16171B'; g.font = `800 104px ${SANS}`;
    for (const l of wrapLines(g, s.title, W)) { y += 100; g.fillText(l, PX - 4, y); }
    y += 40;
    for (const b of s.blocks) {
      if (b.t === 'p') {
        g.fillStyle = '#34353B'; g.font = `400 52px ${SANS}`;
        for (const l of wrapLines(g, b.text, W)) { y += 68; g.fillText(l, PX, y); }
        y += 34;
      } else if (b.t === 'chips') {
        g.font = `500 34px ${MONO}`; let x = PX; y += 10;
        for (const t of b.items) {
          const w = g.measureText(t).width + 44;
          if (x + w > BW - PX) { x = PX; y += 76; }
          rr(g, x, y, w, 62, 12); g.fillStyle = '#EAE2D3'; g.fill();
          g.fillStyle = '#2A2B30'; g.fillText(t, x + 22, y + 42); x += w + 12;
        }
        y += 100;
      } else if (b.t === 'stats') {
        const w = (W - 40) / b.items.length;
        b.items.forEach(([big, small], i) => {
          const x = PX + i * (w + 20);
          rr(g, x, y, w, 230, 20); g.fillStyle = '#EAE2D3'; g.fill();
          g.fillStyle = s.accent; g.fillRect(x, y + 34, 10, 90);
          g.fillStyle = '#16171B'; g.font = `800 92px ${SANS}`; g.fillText(big, x + 40, y + 120);
          g.fillStyle = '#5A5850'; g.font = `500 32px ${MONO}`; g.fillText(small.toUpperCase(), x + 40, y + 182);
        });
        y += 290;
      } else if (b.t === 'tiles') {
        const w = (W - 32) / 2, h = w * 0.42;
        b.items.forEach(([src, name, url], i) => {
          const x = PX + i * (w + 32);
          g.save(); rr(g, x, y, w, h, 18); g.clip(); cover(g, IMG[src], x, y, w, h); g.restore();
          g.lineWidth = 3; g.strokeStyle = '#D9D0BF'; rr(g, x, y, w, h, 18); g.stroke();
          g.fillStyle = '#16171B'; g.font = `700 52px ${SANS}`; g.fillText(name, x, y + h + 66);
          g.fillStyle = '#6B6458'; g.font = `500 32px ${MONO}`; g.fillText('OPEN ↗', x + w - 130, y + h + 62);
          links.push({ x, y, w, h: h + 80, url });
        });
        y += h + 120;
      } else if (b.t === 'rows') {
        for (const [name, desc, label, url] of b.items) {
          g.strokeStyle = '#DED5C4'; g.lineWidth = 3; g.beginPath(); g.moveTo(PX, y); g.lineTo(BW - PX, y); g.stroke();
          g.fillStyle = '#16171B'; g.font = `700 50px ${SANS}`; g.fillText(name, PX, y + 76);
          g.fillStyle = '#5A5850'; g.font = `400 40px ${SANS}`; g.fillText(desc, PX + 300, y + 74);
          links.push(...pillRow(g, [[label, url]], BW - PX - 190, y + 22, 76, 36, false).map((r) => ({ ...r, x: PX, w: BW - PX * 2 })));
          y += 120;
        }
      }
    }
    if (s.links) links.push(...pillRow(g, s.links, PX, BH - PX - 90, 90, 40, false));
    if (s.status) {
      g.font = `600 38px ${SANS}`; const w = g.measureText(s.status).width + 110, x = PX, yy = BH - PX - 90;
      rr(g, x, yy, w, 90, 45); g.fillStyle = '#EAE2D3'; g.fill();
      g.fillStyle = s.accent; g.beginPath(); g.arc(x + 44, yy + 45, 11, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#2A2B30'; g.textBaseline = 'middle'; g.fillText(s.status, x + 72, yy + 47); g.textBaseline = 'alphabetic';
    }
    return { canvas: c, links };
  }

  // screenshot sign: big picture, dark caption strip; Body Search cycles through its key art
  function paintShot(s, a, b, t) {
    const c = s._c || (s._c = Object.assign(document.createElement('canvas'), { width: BW, height: BH }));
    const g = c.getContext('2d'), imgH = 880;
    cover(g, IMG[s.images[a]], 0, 0, BW, imgH);
    if (b !== a && t > 0) { g.globalAlpha = t; cover(g, IMG[s.images[b]], 0, 0, BW, imgH); g.globalAlpha = 1; }
    g.fillStyle = '#121317'; g.fillRect(0, imgH, BW, BH - imgH);
    g.fillStyle = '#FFFFFF'; g.font = `800 84px ${SANS}`; g.fillText(s.title, 72, imgH + 104);
    g.fillStyle = '#A9AEB8'; g.font = `500 30px ${MONO}`; g.fillText(s.meta, 74, imgH + 152);
    g.fillStyle = '#D5D8DE'; g.font = `400 34px ${SANS}`; wrapLines(g, s.line, 880).slice(0, 2).forEach((l, i) => g.fillText(l, 72, imgH + 212 + i * 44));
    if (s.images.length > 1) s.images.forEach((_, i) => { g.fillStyle = i === (t > 0.5 ? b : a) ? '#FFFFFF' : 'rgba(255,255,255,.35)'; g.fillRect(BW - 72 - (s.images.length - i) * 34, 40, 22, 22); });
    g.font = `700 38px ${SANS}`;
    const widths = s.links.map(([l]) => g.measureText(l).width + 77.4), total = widths.reduce((p, w) => p + w + 18, -18);
    const links = pillRow(g, s.links, BW - 72 - total, imgH + 110, 86, 38, true);
    return { canvas: c, links };
  }

  /* --- signs --- */
  const pickables = [], labels = [], signs = [];
  const tex = (cv) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t; };
  const PW = 8.8, PH = 6.6, PANEL_Y = 4.7;
  function sign(s) {
    const g = new THREE.Group(); g.position.set(s.x, 0, s.z); scene.add(g);
    const dark = s.kind === 'shot';
    const mesh = (geo, m, sh = true) => { const o = new THREE.Mesh(geo, (typeof m === 'number' ? mat(m) : m).clone()); o.material.transparent = true; o.castShadow = o.receiveShadow = sh; return o; }; // own materials so the sign can fade
    const frame = mesh(rbox(PW + 0.5, PH + 0.5, 0.4, 0.1), dark ? 0x1B1C21 : 0x6B4A33); frame.position.y = PANEL_Y; g.add(frame);
    for (const px of [-3.2, 3.2]) { const post = mesh(rbox(0.45, PANEL_Y - PH / 2, 0.45), dark ? 0x26282E : 0x5B3E2B); post.position.set(px, (PANEL_Y - PH / 2) / 2, 0); g.add(post); }
    const roof = mesh(rbox(PW + 1.3, 0.4, 1.3, 0.08), dark ? 0x26282E : 0x8E5E3B); roof.position.set(0, PANEL_Y + PH / 2 + 0.45, 0.1); g.add(roof);
    for (const lx of [-(PW / 2 + 0.2), PW / 2 + 0.2]) { const lamp = mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), mat(0xFFD27A, { emissive: 0xFFB347, emissiveIntensity: 1.2 }), false); lamp.position.set(lx, PANEL_Y + PH / 2 + 0.05, 0.5); g.add(lamp); }
    const painted = s.kind === 'shot' ? paintShot(s, 0, 0, 0) : paintText(s);
    const t = tex(painted.canvas);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshBasicMaterial({ map: t, toneMapped: false, transparent: true }));
    face.position.set(0, PANEL_Y, 0.21); g.add(face);
    face.userData = { stop: s, links: painted.links };
    frame.userData = { stop: s };
    pickables.push(face, frame);
    box2(s.x - 3.6, s.z - 0.5, s.x + 3.6, s.z + 0.5);
    s.frame = { x: s.x, y: PANEL_Y, z: s.z + 0.2, w: PW + 0.9, h: PH + 1.3 };
    signs.push({ s, g, face, tex: t, painted, slide: 0, slideT: 0, fade: 1 });
  }

  // floating name tags above each stop
  function label(s, y) {
    const c = document.createElement('canvas'), g = c.getContext('2d');
    g.font = `700 54px ${SANS}`; const w = Math.ceil(g.measureText(s.name).width) + 80;
    c.width = w; c.height = 96;
    rr(g, 0, 0, w, 96, 48); g.fillStyle = 'rgba(22,23,27,.82)'; g.fill();
    g.font = `700 54px ${SANS}`; g.fillStyle = '#FFFFFF'; g.textBaseline = 'middle'; g.fillText(s.name, 40, 52);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(c), depthWrite: false, transparent: true }));
    const k = 0.012; sp.scale.set(w * k, 96 * k, 1); sp.position.set(s.x, y, s.z + 0.3);
    sp.userData = { stop: s, base: sp.scale.clone(), y };
    scene.add(sp); labels.push(sp); pickables.push(sp);
  }

  /* --- studio banners that move in the wind --- */
  const cloths = [];
  function banners(s) {
    STUDIOS.forEach((st, i) => {
      const x = s.x + (i - 1) * 3.6, z = s.z;
      const pole = mesh(new THREE.CylinderGeometry(0.09, 0.09, 7.4, 10), 0x5B3E2B); pole.position.set(x - 1.45, 3.7, z); scene.add(pole);
      const bar = mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.1, 8), 0x5B3E2B); bar.rotation.z = Math.PI / 2; bar.position.set(x, 7.1, z); scene.add(bar);
      const cap = mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), 0xE8B33A); cap.position.set(x - 1.45, 7.5, z); scene.add(cap);
      const c = document.createElement('canvas'); c.width = 520; c.height = 760; const g = c.getContext('2d');
      g.fillStyle = st.color; g.fillRect(0, 0, 520, 760);
      g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, 0, 520, 14);
      g.fillStyle = '#FFFFFF'; g.font = `800 70px ${SANS}`;
      let y = 70; for (const l of wrapLines(g, st.name, 440)) { y += 72; g.fillText(l, 40, y); }
      g.font = `600 38px ${SANS}`; g.fillStyle = 'rgba(255,255,255,.92)'; g.fillText(st.role, 40, y + 70);
      g.font = `500 30px ${MONO}`; st.stats.forEach((t, k) => g.fillText(t.toUpperCase(), 40, y + 140 + k * 44));
      if (st.former) { g.font = `500 26px ${MONO}`; g.fillStyle = 'rgba(255,255,255,.7)'; g.fillText('FORMER', 40, 690); }
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000';
      for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(k * 130, 761); g.lineTo(k * 130 + 65, 724); g.lineTo(k * 130 + 130, 761); g.fill(); }
      g.globalCompositeOperation = 'source-over';
      const geo = new THREE.PlaneGeometry(2.9, 4.24, 10, 14);
      const cloth = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex(c), side: THREE.DoubleSide, transparent: true, toneMapped: false }));
      cloth.position.set(x, 7.05 - 2.12, z); scene.add(cloth);
      cloth.userData = { stop: s, rest: geo.attributes.position.array.slice() };
      cloths.push(cloth); pickables.push(cloth);
      circles.push({ x: x - 1.45, z, r: 0.4 });
    });
    s.frame = { x: s.x, y: 4.6, z: s.z, w: 11.6, h: 7.6 };
  }

  /* --- skill blocks --- */
  function skillWall(s) {
    const cols = 5, bw = 2.5, bh = 1.2, gap = 0.12, rows = Math.ceil(SKILLS.length / cols);
    fill(s.x - 7, 0, s.z - 0.75, 28, 1, 3, 0x8C8E94);
    SKILLS.forEach((name, i) => {
      const c = document.createElement('canvas'); c.width = 512; c.height = 276; const g = c.getContext('2d');
      g.fillStyle = '#F7F2E8'; g.fillRect(0, 0, 512, 276);
      g.fillStyle = ['#FF6B3D', '#4DA3FF', '#E8B33A', '#2BB3A3'][i % 4]; g.fillRect(0, 0, 22, 276);
      g.fillStyle = '#16171B'; g.font = `800 ${name.length > 11 ? 58 : 70}px ${SANS}`; g.textBaseline = 'middle'; g.fillText(name, 56, 142);
      const front = new THREE.MeshBasicMaterial({ map: tex(c), toneMapped: false }), side = mat(0xE6DCCB);
      const b = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 1.2), [side, side, side, side, front, side]);
      b.castShadow = b.receiveShadow = true;
      const col = i % cols, row = Math.floor(i / cols);
      b.position.set(s.x + (col - (cols - 1) / 2) * (bw + gap), 0.5 + bh / 2 + (rows - 1 - row) * (bh + gap), s.z);
      b.userData = { stop: s };
      scene.add(b); pickables.push(b);
    });
    box2(s.x - 7, s.z - 0.8, s.x + 7, s.z + 0.8);
    const tall = rows * (bh + gap);
    s.frame = { x: s.x, y: 0.5 + tall / 2, z: s.z + 0.6, w: cols * (bw + gap) + 1, h: tall + 1 };
  }

  /* --- floating models next to some stops --- */
  const spinners = [];
  function stopwatch() {
    const g = new THREE.Group(), w = new THREE.Group(); g.add(w);
    const face = mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.4, 40), 0xF4F1EA); face.rotation.x = Math.PI / 2; w.add(face);
    w.add(mesh(new THREE.TorusGeometry(1.3, 0.13, 10, 40), 0x26282E));
    for (let i = 0; i < 12; i++) { const t = mesh(new THREE.BoxGeometry(0.07, i % 3 ? 0.16 : 0.3, 0.04), 0x26282E); const a = (i / 12) * Math.PI * 2; t.position.set(Math.sin(a) * 1.03, Math.cos(a) * 1.03, 0.22); t.rotation.z = -a; w.add(t); }
    const hg = new THREE.BoxGeometry(0.09, 0.95, 0.05); hg.translate(0, 0.45, 0);
    const hand = mesh(hg, 0xFF6B3D); hand.position.z = 0.25; w.add(hand);
    const crown = mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.3, 12), 0x26282E); crown.position.y = 1.55; w.add(crown);
    g.userData.tick = (t) => { hand.rotation.z = -t * 2; w.rotation.y = Math.sin(t * 0.7) * 0.5; w.position.y = Math.sin(t * 1.2) * 0.15; };
    return g;
  }



  function grassBlock() { // tessel's own grass block, spinning
    const g = new THREE.Group(), cube = new THREE.Group(), side = mat(0x8B5E3C), top = mat(0x64A648);
    g.add(cube);
    const b = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), [side, side, top, side, side, side]);
    b.castShadow = true; cube.add(b);
    const lip = mesh(new THREE.BoxGeometry(1.44, 0.3, 1.44), 0x64A648); lip.position.y = 0.56; cube.add(lip);
    g.userData.tick = (t) => { cube.rotation.y = t * 0.7; cube.rotation.x = Math.sin(t * 0.9) * 0.15; cube.position.y = Math.sin(t * 1.3) * 0.15; };
    return g;
  }
  function trophy() { // BreathPrint's award
    const g = new THREE.Group(), t = new THREE.Group(); g.add(t);
    const gold = mat(0xE8B33A, { roughness: 0.3, metalness: 0.7 });
    const cup = mesh(new THREE.CylinderGeometry(0.75, 0.32, 1.1, 28, 1, true), gold); cup.material.side = THREE.DoubleSide; cup.position.y = 1.35; t.add(cup);
    const stem = mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.5, 12), gold); stem.position.y = 0.55; t.add(stem);
    const foot = mesh(rbox(0.9, 0.3, 0.9, 0.06), 0x2B2E35); foot.position.y = 0.15; t.add(foot);
    for (const s of [-1, 1]) { const h = mesh(new THREE.TorusGeometry(0.28, 0.06, 8, 20, Math.PI), gold); h.position.set(s * 0.78, 1.45, 0); h.rotation.z = s * Math.PI / 2; t.add(h); }
    g.userData.tick = (time) => { t.rotation.y = time * 0.6; t.position.y = Math.sin(time * 1.2) * 0.15; };
    return g;
  }
  function cone() { // DriveReady
    const g = new THREE.Group(), c = new THREE.Group(); g.add(c);
    const body = mesh(new THREE.ConeGeometry(0.55, 1.6, 24), 0xFF6B3D); body.position.y = 0.95; c.add(body);
    const band = mesh(new THREE.CylinderGeometry(0.33, 0.4, 0.22, 24), 0xF4F1EA); band.position.y = 1.0; c.add(band);
    const base = mesh(rbox(1.3, 0.14, 1.3, 0.04), 0xE2552B); base.position.y = 0.07; c.add(base);
    g.userData.tick = (time) => { c.rotation.y = time * 0.5; };
    return g;
  }
  function siltLayers() {
    const g = new THREE.Group(), stack = new THREE.Group(); g.add(stack);
    const colors = [0x6F4E37, 0x8A6A4A, 0xA88A63, 0xC9A26B, 0xE2CDA4];
    const layers = colors.map((c, i) => {
      const slab = mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.26, 32), c);
      slab.position.y = i * 0.3;
      stack.add(slab);
      return slab;
    });
    g.userData.tick = (time) => {
      stack.rotation.y = time * 0.35;
      layers.forEach((l, i) => { l.position.x = Math.sin(time * 1.3 + i * 0.9) * 0.08; });
    };
    return g;
  }
  function hanger() {
    const g = new THREE.Group(), h = new THREE.Group(); g.add(h);
    const metal = mat(0xD9D6CF, { roughness: 0.35, metalness: 0.6 });
    const hook = mesh(new THREE.TorusGeometry(0.22, 0.05, 8, 20, Math.PI * 1.4), metal);
    hook.position.y = 1.55; hook.rotation.z = -0.3; h.add(hook);
    const neck = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 8), metal);
    neck.position.y = 1.25; h.add(neck);
    for (const s of [-1, 1]) {
      const arm = mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.25, 8), metal);
      arm.position.set(s * 0.55, 0.82, 0); arm.rotation.z = s * 1.05; h.add(arm);
    }
    const bar = mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.1, 8), metal);
    bar.position.y = 0.5; bar.rotation.z = Math.PI / 2; h.add(bar);
    const shirt = mesh(rbox(1.6, 1.5, 0.12, 0.06), 0x2F3CFF);
    shirt.position.y = -0.3; h.add(shirt);
    g.userData.tick = (time) => { h.rotation.y = Math.sin(time * 0.8) * 0.7; h.rotation.z = Math.sin(time * 1.1) * 0.05; };
    return g;
  }
  function chipFan() {
    const g = new THREE.Group(), fan = new THREE.Group(); g.add(fan);
    const chips = [0xA3C6E5, 0x3E713B, 0x629F4E, 0xE8B33A, 0xC8553D, 0x5C8FBE].map((c) => {
      const pivot = new THREE.Group();
      const chip = mesh(rbox(0.5, 2.0, 0.05, 0.03), c);
      chip.position.y = 1.0;
      pivot.add(chip);
      fan.add(pivot);
      return pivot;
    });
    g.userData.tick = (time) => {
      const open = 0.5 + 0.5 * Math.sin(time * 0.9);
      chips.forEach((p, i) => { p.rotation.z = (i - 2.5) * 0.2 * open; p.position.z = i * 0.06; });
      fan.rotation.y = Math.sin(time * 0.5) * 0.6;
    };
    return g;
  }
  function addModel(obj, x, y, z, stop) {
    obj.position.set(x, y, z); scene.add(obj); spinners.push(obj);
    obj.traverse((o) => { if (o.isMesh) { o.userData.stop = stop; pickables.push(o); } });
  }

  for (const s of STOPS) {
    if (s.kind === 'text' || s.kind === 'shot') { sign(s); label(s, PANEL_Y + PH / 2 + 1.4); }
    if (s.kind === 'banners') { banners(s); label(s, 8.6); }
    if (s.kind === 'skills') { skillWall(s); label(s, 0.5 + Math.ceil(SKILLS.length / 5) * 1.32 + 1.1); }
    if (s.kind === 'name') s.frame = { x: s.x, y: 4.9, z: s.z + 0.5, w: 27, h: 10 };
  }
  car(byId.bodysearch.x + 8.2, byId.bodysearch.z + 0.5);
  pine(byId.bodysearch.x - 5.5, byId.bodysearch.z - 2.5); pine(byId.bodysearch.x + 4.5, byId.bodysearch.z - 3.5); pine(byId.bodysearch.x - 1, byId.bodysearch.z - 4.5);
  toolbox(byId.toolkit.x + 6.4, byId.toolkit.z + 0.6);
  mailbox(byId.contact.x + 6.2, byId.contact.z + 0.8);
  addModel(stopwatch(), byId.rewinders.x + 6.6, 3.2, byId.rewinders.z + 0.5, byId.rewinders);
  addModel(trophy(), byId.breathprint.x + 6.4, 1.2, byId.breathprint.z + 0.6, byId.breathprint);
  addModel(cone(), byId.driveready.x + 6.6, 0, byId.driveready.z + 0.6, byId.driveready);
  addModel(siltLayers(), byId.silt.x - 6.6, 1.2, byId.silt.z + 0.6, byId.silt);
  addModel(chipFan(), byId.swatch.x + 6.6, 1.0, byId.swatch.z + 0.6, byId.swatch);
  addModel(hanger(), byId.phashion.x + 6.6, 1.6, byId.phashion.z + 0.6, byId.phashion);
  addModel(grassBlock(), byId.tessel.x - 6.4, 2.6, byId.tessel.z + 0.6, byId.tessel);

  // build the instanced voxel mesh
  {
    const n = VOX.length / 5;
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.9 }), n);
    const m4 = new THREE.Matrix4(), col = new THREE.Color(), q = new THREE.Quaternion(), pos = new V3(), sc = new V3();
    for (let i = 0; i < n; i++) {
      const o = i * 5, x = VOX[o], y = VOX[o + 1], z = VOX[o + 2], s = VOX[o + 3];
      m4.compose(pos.set(x, y, z), q, sc.set(s, s, s)); im.setMatrixAt(i, m4);
      col.setHex(VOX[o + 4]); col.offsetHSL(0, 0, (hash(x * 3.3, z * 7.7 + y) - 0.5) * 0.035); im.setColorAt(i, col);
    }
    im.castShadow = im.receiveShadow = true;
    scene.add(im);
  }

  /* --- clouds --- */
  const clouds = [];
  const cloudMat = mat(0xFFFFFF, { roughness: 1, emissive: 0xFFFFFF, emissiveIntensity: 0.25 });
  for (let i = 0; i < 16; i++) {
    const g = new THREE.Group(), a = (i / 16) * Math.PI * 2 + rand(), r = 62 + rand() * 30;
    const parts = 3 + Math.floor(rand() * 3);
    for (let k = 0; k < parts; k++) { const b = mesh(new THREE.BoxGeometry(3 + rand() * 4, 1.4 + rand() * 1.2, 2.5 + rand() * 3), cloudMat, false); b.position.set(k * 2.4 - parts, rand() * 0.8, rand() * 1.5); g.add(b); }
    g.position.set(Math.cos(a) * r, -6 + rand() * 12, Math.sin(a) * r * 0.75);
    g.userData.v = 0.4 + rand() * 0.6;
    scene.add(g); clouds.push(g);
  }

  /* --- the player: me, in the fit I actually wear --- */
  const SKIN = 0xD9A07A, HAIR = 0x1E1714;
  const cloth = (c, o) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, ...o });
  const wear = { sweater: cloth(0x9A9B9F, { roughness: 1 }), shirt: cloth(0xF5F4F0), denim: cloth(0x1B1D24, { roughness: 0.95 }), cuff: cloth(0x3B4050, { roughness: 0.95 }), shoes: cloth(0xECE8DF), frames: cloth(0xDCE1E6, { roughness: 0.4 }) };
  const fig = (() => {
    const root = new THREE.Group(), body = new THREE.Group(), hips = new THREE.Group();
    root.add(body); body.add(hips); hips.position.y = 0.95;
    const put = (parent, geo, m, x, y, z, shadow) => { const o = mesh(geo, m, shadow); o.position.set(x, y, z); parent.add(o); return o; };
    const lg = rbox(0.36, 0.86, 0.38, 0.08); lg.translate(0, -0.43, 0);
    const leg = (side) => {
      const l = mesh(lg, wear.denim); l.position.x = side * 0.19; hips.add(l);
      put(l, rbox(0.4, 0.13, 0.42, 0.04), wear.cuff, 0, -0.74, 0);
      // selvedge line on the outside of the cuff, white with the red stripe
      put(l, new THREE.BoxGeometry(0.012, 0.13, 0.1), 0xF2EFE6, side * 0.203, -0.74, 0, false);
      put(l, new THREE.BoxGeometry(0.014, 0.13, 0.022), 0xC8332B, side * 0.204, -0.74, 0, false);
      put(l, rbox(0.36, 0.16, 0.54, 0.06), wear.shoes, 0, -0.86, 0.07);
      put(l, rbox(0.38, 0.05, 0.56, 0.02), 0xB9B4AA, 0, -0.93, 0.07);
      return l;
    };
    const legL = leg(-1), legR = leg(1);

    const torso = put(hips, rbox(0.88, 0.76, 0.54, 0.12), wear.sweater, 0, 0.5, 0);
    const rib = put(hips, rbox(0.9, 0.08, 0.56, 0.03), wear.sweater, 0, 0.14, 0);
    put(hips, rbox(0.84, 0.12, 0.5, 0.03), wear.shirt, 0, 0.06, 0); // shirt tail hanging under the sweater
    const placket = new THREE.Group(); placket.visible = false; hips.add(placket);
    put(placket, new THREE.BoxGeometry(0.07, 0.7, 0.01), 0xE4E2DC, 0, 0.5, 0.272, false);
    for (const y of [0.72, 0.52, 0.32]) put(placket, new THREE.BoxGeometry(0.035, 0.035, 0.012), 0xCFCBC2, 0, y, 0.279, false);
    put(hips, rbox(0.42, 0.07, 0.34, 0.02), wear.shirt, 0, 0.9, -0.02);
    for (const sd of [-1, 1]) { const c = put(hips, new THREE.BoxGeometry(0.2, 0.1, 0.035), wear.shirt, sd * 0.1, 0.84, 0.27); c.rotation.z = sd * 0.45; } // collar folded out over the crewneck
    put(hips, rbox(0.24, 0.12, 0.24, 0.04), SKIN, 0, 0.94, 0);

    const head = put(hips, rbox(0.6, 0.6, 0.58, 0.12), SKIN, 0, 1.24, 0);
    put(head, new THREE.BoxGeometry(0.07, 0.1, 0.06), SKIN, 0, -0.07, 0.3);
    for (const sd of [-1, 1]) put(head, new THREE.BoxGeometry(0.06, 0.06, 0.02), 0x2A1E18, sd * 0.12, 0, 0.29, false);
    // straight and fluffy: puffs up on top, fringe sits down over the brows
    put(head, rbox(0.74, 0.28, 0.72, 0.13), HAIR, 0, 0.31, -0.01);
    put(head, rbox(0.7, 0.52, 0.2, 0.09), HAIR, 0, 0.06, -0.26);
    for (const sd of [-1, 1]) put(head, rbox(0.13, 0.44, 0.64, 0.06), HAIR, sd * 0.32, 0.1, -0.01);
    put(head, rbox(0.7, 0.2, 0.14, 0.07), HAIR, 0, 0.22, 0.26);
    for (const [x, w, len, tilt] of [[-0.19, 0.3, 0.13, 0.06], [0.04, 0.28, 0.11, -0.04], [0.23, 0.26, 0.15, -0.08]]) {
      const st = put(head, rbox(w, len, 0.1, 0.045), HAIR, x, 0.14 - len / 2 + 0.04, 0.28); st.rotation.z = tilt;
    }
    for (const sd of [-1, 1]) put(head, rbox(0.14, 0.32, 0.12, 0.05), HAIR, sd * 0.3, 0.02, 0.24);
    const lens = new THREE.MeshStandardMaterial({ color: 0xA9CFFF, transparent: true, opacity: 0.32, roughness: 0.1 });
    for (const sd of [-1, 1]) {
      const x = sd * 0.125;
      put(head, new THREE.BoxGeometry(0.17, 0.12, 0.01), lens, x, 0, 0.335, false);
      put(head, new THREE.BoxGeometry(0.19, 0.022, 0.025), wear.frames, x, 0.07, 0.335, false);
      put(head, new THREE.BoxGeometry(0.19, 0.018, 0.025), wear.frames, x, -0.07, 0.335, false);
      put(head, new THREE.BoxGeometry(0.02, 0.14, 0.025), wear.frames, sd * 0.22, 0, 0.335, false);
      put(head, new THREE.BoxGeometry(0.02, 0.14, 0.025), wear.frames, sd * 0.03, 0, 0.335, false);
      put(head, new THREE.BoxGeometry(0.02, 0.02, 0.32), wear.frames, sd * 0.28, 0.06, 0.17, false);
    }
    put(head, new THREE.BoxGeometry(0.06, 0.018, 0.02), wear.frames, 0, 0.03, 0.335, false);

    const ag = rbox(0.24, 0.56, 0.24, 0.06); ag.translate(0, -0.28, 0);
    const sleeves = [];
    const arm = (x) => {
      const a = new THREE.Group(); a.position.set(x, 0.82, 0); hips.add(a);
      sleeves.push(put(a, ag, wear.sweater, 0, 0, 0));
      put(a, rbox(0.27, 0.1, 0.27, 0.03), wear.shirt, 0, -0.56, 0); // shirt cuff folded back over the sleeve
      put(a, rbox(0.2, 0.2, 0.2, 0.06), SKIN, 0, -0.71, 0);
      return a;
    };
    const armL = arm(-0.58), armR = arm(0.58);
    scene.add(root);
    return { root, body, hips, legL, legR, armL, armR, torso, rib, sleeves, placket };
  })();
  const me = { p: new V3(SPAWN.x, 0, SPAWN.z), v: new V3(), yaw: 0, target: null, stop: null, walk: 0, faceStop: false };

  const ripple = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.5, 32), new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0, depthWrite: false }));
  ripple.rotation.x = -Math.PI / 2; scene.add(ripple);
  let rippleT = 1;

  /* --- moving around --- */
  function collide(p) {
    for (const c of circles) { const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), r = c.r + 0.45; if (d < r && d > 1e-6) { p.x = c.x + (dx / d) * r; p.z = c.z + (dz / d) * r; } }
    for (const b of boxes) {
      const cx = Math.max(b.x0, Math.min(p.x, b.x1)), cz = Math.max(b.z0, Math.min(p.z, b.z1)), dx = p.x - cx, dz = p.z - cz, d = Math.hypot(dx, dz);
      if (d >= 0.45) continue;
      if (d > 1e-6) { p.x = cx + (dx / d) * 0.45; p.z = cz + (dz / d) * 0.45; continue; }
      const s = [p.x - b.x0, b.x1 - p.x, p.z - b.z0, b.z1 - p.z], i = s.indexOf(Math.min(...s));
      if (i === 0) p.x = b.x0 - 0.45; else if (i === 1) p.x = b.x1 + 0.45; else if (i === 2) p.z = b.z0 - 0.45; else p.z = b.z1 + 0.45;
    }
  }
  function walkTo(x, z, stop = null) {
    let tx = x, tz = z;
    for (let k = 0; k < 40 && !walkable(tx, tz); k++) { tx *= 0.96; tz *= 0.96; }
    me.target = new V3(tx, 0, tz); me.stop = stop; me.faceStop = false;
    ripple.position.set(tx, 0.03, tz); rippleT = 0;
  }

  const keys = new Set();
  addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 'escape') { closeFit(); unfocus(); return; }
    if (k === 'f' && !focus) { if (fitOpen) closeFit(); else openFit(); return; }
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
      if (k.startsWith('arrow') && document.activeElement?.closest?.('.tour, .bar')) return;
      keys.add(k); e.preventDefault();
    }
  });
  addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
  addEventListener('blur', () => keys.clear());

  let clock = 0, fitT = 0;
  function stepPlayer(dt) {
    const has = (...k) => k.some((x) => keys.has(x));
    const ix = (has('d', 'arrowright') ? 1 : 0) - (has('a', 'arrowleft') ? 1 : 0), iz = (has('s', 'arrowdown') ? 1 : 0) - (has('w', 'arrowup') ? 1 : 0);
    let want = new V3();
    if (ix || iz) { if (focus) unfocus(); closeFit(); me.target = null; if (overview || !hinted) dismissHint(); want.set(ix, 0, iz).normalize().multiplyScalar(7.5); }
    else if (me.target) {
      const d = me.target.clone().sub(me.p); d.y = 0;
      const dist = d.length();
      if (dist < 0.12) { me.target = null; me.faceStop = !!me.stop; }
      else want = d.normalize().multiplyScalar(7.5 * Math.min(1, dist / 1.4 + 0.15));
    }
    me.v.lerp(want, damp(10, dt));
    const prev = me.p.clone();
    me.p.addScaledVector(me.v, dt);
    collide(me.p);
    if (!walkable(me.p.x, me.p.z)) me.p.copy(prev);
    const sp = Math.hypot(me.v.x, me.v.z);
    let targetYaw = me.yaw;
    if (fitOpen) targetYaw = spin;
    else if (sp > 0.4) targetYaw = Math.atan2(me.v.x, me.v.z);
    else if (me.faceStop) targetYaw = Math.PI;
    let dy = targetYaw - me.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); me.yaw += dy * damp(10, dt);
    me.walk += sp * dt * 1.6;
    const amt = Math.min(1, sp / 6), s = Math.sin(me.walk) * 0.75 * amt;
    fig.legL.rotation.x = s; fig.legR.rotation.x = -s; fig.armL.rotation.x = -s * 0.8; fig.armR.rotation.x = s * 0.8;
    fig.hips.position.y = 0.95 + Math.abs(Math.cos(me.walk)) * 0.06 * amt + (1 - amt) * Math.sin(clock * 2) * 0.015;
    fig.body.rotation.x = amt * 0.12;
    fitT += ((fitOpen ? 1 : 0) - fitT) * damp(6, dt);
    fig.armL.rotation.z = -0.14 * fitT; fig.armR.rotation.z = 0.14 * fitT;
    fig.root.position.copy(me.p); fig.root.rotation.y = me.yaw;
  }

  /* --- camera: follow while walking, frame a sign when you read it --- */
  let focus = null, introT = 0;
  const camPos = new V3(0, 70, 90), camLook = new V3(0, 0, 0);
  camera.position.copy(camPos);
  let overview = true; // open on the whole island until the visitor does something
  function camGoal() {
    if (overview) {
      const k = camera.aspect < 1 ? Math.min(2.2, 0.95 / camera.aspect) : 1;
      return { pos: new V3(0, 44 * k, 48 * k), look: new V3(0, -2, 1) };
    }
    if (fitOpen) {
      const tall = camera.aspect < 0.8, side = tall ? 0 : 1.2;
      return { pos: me.p.clone().add(new V3(side, 2.1, tall ? 9.8 : 6.2)), look: me.p.clone().add(new V3(side, tall ? 0.05 : 1.25, 0)) };
    }
    if (focus) {
      const f = focus.frame, tan = Math.tan((camera.fov * Math.PI) / 360);
      const dist = Math.max(f.h / 2 / tan, f.w / 2 / (tan * camera.aspect)) * 1.04;
      return { pos: new V3(f.x, f.y + 0.4, f.z + dist), look: new V3(f.x, f.y, f.z) };
    }
    const k = camera.aspect < 0.8 ? 1.55 : 1;
    return { pos: me.p.clone().add(new V3(0, 15 * k, 12.5 * k)), look: me.p.clone().add(new V3(0, 1.2, 0)) };
  }

  const ui = { name: document.getElementById('where-name'), sub: document.getElementById('where-sub'), hint: document.getElementById('hint') };
  if (mobile) ui.hint.textContent = 'Tap anywhere to walk. Tap a sign to read it.';
  let lastIdx = -1, hinted = false;
  function dismissHint() { overview = false; if (!hinted) { hinted = true; ui.hint.classList.add('gone'); } }
  function showWhere() {
    const s = focus;
    ui.name.textContent = s ? s.name : 'Explore the island';
    ui.sub.textContent = s ? `${String(ORDER.indexOf(s.id) + 1).padStart(2, '0')} / ${ORDER.length} · ${s.sub.toUpperCase()}` : `${ORDER.length} STOPS`;
    const group = s ? ({ about: 'about', skills: 'about', contact: 'contact', home: 'none' }[s.id] || 'games') : 'none';
    document.querySelectorAll('.nav button').forEach((b) => b.setAttribute('aria-current', String(b.dataset.group === group)));
    for (const l of labels) l.visible = !s;
  }
  function focusStop(s) {
    if (!s) return;
    closeFit();
    focus = s; lastIdx = ORDER.indexOf(s.id);
    const st = standOf(s); walkTo(st.x, st.z, s);
    showWhere(); dismissHint();
    history.replaceState(null, '', s.id === 'home' ? location.pathname : `#${s.id}`);
  }
  function unfocus() { if (!focus) return; focus = null; showWhere(); history.replaceState(null, '', location.pathname); }
  const step = (d) => focusStop(byId[ORDER[(Math.max(lastIdx, d > 0 ? -1 : 0) + d + ORDER.length) % ORDER.length]]);
  document.getElementById('prev').addEventListener('click', () => step(-1));
  document.getElementById('next').addEventListener('click', () => step(1));
  document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => focusStop(byId[b.dataset.go])));

  /* --- fit check: click me (or press F) to see what I'm wearing --- */
  const fitEl = document.getElementById('fit'), fitList = document.getElementById('fit-list'), fitLayer = document.getElementById('fit-layer');
  let fitOpen = false, fitPick = null, spin = 0, sweaterOn = true;
  fitList.innerHTML = FIT.map((p) => `<li><button data-piece="${p.id}" aria-pressed="false"><i style="background:${p.color}"></i><span><b>${p.name}</b><small>${p.note}</small></span></button></li>`).join('');
  function setSweater(on) {
    sweaterOn = on;
    const m = on ? wear.sweater : wear.shirt;
    fig.torso.material = m; for (const sl of fig.sleeves) sl.material = m;
    fig.rib.visible = on; fig.placket.visible = !on;
    fitLayer.textContent = on ? 'Take the sweater off' : 'Put the sweater back on';
  }
  function pickPiece(id) {
    fitPick = id;
    fitList.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.piece === id)));
    for (const k in wear) { wear[k].emissive.setHex(0x000000); wear[k].emissiveIntensity = 1; }
    const p = FIT.find((f) => f.id === id);
    if (p) { spin = p.yaw; if (id === 'sweater' && !sweaterOn) setSweater(true); }
  }
  function openFit() {
    if (fitOpen) return;
    unfocus(); dismissHint();
    fitOpen = true; me.target = null; spin = 0; pickPiece(null);
    fitEl.classList.add('open'); fitEl.inert = false;
    ui.name.textContent = 'Fit check'; ui.sub.textContent = 'WHAT I ACTUALLY WEAR';
    for (const l of labels) l.visible = false;
  }
  function closeFit() {
    if (!fitOpen) return;
    fitOpen = false; pickPiece(null); setSweater(true);
    fitEl.classList.remove('open'); fitEl.inert = true;
    showWhere();
  }
  fitList.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pickPiece(fitPick === b.dataset.piece ? null : b.dataset.piece); });
  fitLayer.addEventListener('click', () => setSweater(!sweaterOn));
  document.getElementById('fit-close').addEventListener('click', closeFit);

  /* --- pointer: tap to walk, tap a sign to read it, tap a button on a sign to open it --- */
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), ground = new THREE.Plane(new V3(0, 1, 0), 0);
  function hitAt(e) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const targets = focus ? pickables.filter((o) => o.userData.stop === focus) : pickables.filter((o) => o.visible);
    return ray.intersectObjects(targets, false)[0] || null;
  }
  function linkAt(hit) {
    const L = hit?.object.userData.links;
    if (!L || !hit.uv) return null;
    const x = hit.uv.x * BW, y = (1 - hit.uv.y) * BH;
    return L.find((l) => x >= l.x && x <= l.x + l.w && y >= l.y && y <= l.y + l.h) || null;
  }
  let down = null;
  canvas.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, lx: e.clientX, t: performance.now() }; });
  canvas.addEventListener('pointermove', (e) => { // drag to spin me during the fit check
    if (!fitOpen || !down) return;
    spin += (e.clientX - down.lx) * 0.012; down.lx = e.clientX;
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!down) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y, quick = performance.now() - down.t < 600;
    down = null;
    if (fitOpen) {
      if (Math.hypot(dx, dy) > 10) return;
      hitAt(e);
      if (!ray.intersectObject(fig.root, true).length) closeFit();
      return;
    }
    if (focus && quick && Math.abs(dx) > 60 && Math.abs(dy) < 50) { step(dx < 0 ? 1 : -1); return; } // swipe between stops
    if (Math.hypot(dx, dy) > 10) return;
    const hit = hitAt(e);
    if (focus) {
      // while a board is open it's the only thing that takes clicks, anything else just backs out
      const l = hit && linkAt(hit);
      if (l) {
        if (l.url.startsWith('copy:')) navigator.clipboard?.writeText(l.url.slice(5)).then(() => { ui.sub.textContent = 'DISCORD COPIED'; });
        else if (/^(mailto|tel):/.test(l.url)) location.href = l.url;
        else window.open(l.url, '_blank', 'noopener');
      } else if (!hit) {
        unfocus();
      }
      return;
    }
    const onMe = ray.intersectObject(fig.root, true)[0];
    if (onMe && (!hit || onMe.distance < hit.distance)) { openFit(); return; }
    if (hit?.object.userData.stop) { focusStop(hit.object.userData.stop); return; }
    const p = new V3();
    if (ray.ray.intersectPlane(ground, p)) { unfocus(); walkTo(p.x, p.z); dismissHint(); }
  });
  let hoverQueued = false, lastMove = null, hovered = null;
  canvas.addEventListener('pointermove', (e) => {
    if (mobile) return;
    lastMove = e;
    if (hoverQueued) return;
    hoverQueued = true;
    requestAnimationFrame(() => {
      hoverQueued = false;
      const hit = hitAt(lastMove);
      hovered = hit?.object.userData.stop || null;
      if (fitOpen) { canvas.style.cursor = 'grab'; return; }
      const onMe = !focus && ray.intersectObject(fig.root, true).length > 0;
      canvas.style.cursor = onMe || (hovered && (!focus || linkAt(hit))) ? 'pointer' : 'default';
    });
  });

  function resize() {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize); resize();

  /* --- loop --- */
  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) { last = now; return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now; clock += dt;
    stepPlayer(dt);

    const goal = camGoal();
    introT = Math.min(1, introT + dt * 0.55);
    const k = damp(introT < 1 ? 1.6 : 3.2, dt);
    camPos.lerp(goal.pos, k); camLook.lerp(goal.look, k);
    camera.position.copy(camPos); camera.lookAt(camLook);
    const camDist = camPos.distanceTo(camLook); scene.fog.near = camDist + 25; scene.fog.far = camDist + 120; // haze stays out past the island

    if (!reduced) {
      for (const m of spinners) m.userData.tick?.(clock);
      for (const c of clouds) { c.position.x += c.userData.v * dt; if (c.position.x > 100) c.position.x = -100; }
      for (const cl of cloths) { // banners ripple, pinned along the top edge
        const p = cl.geometry.attributes.position, rest = cl.userData.rest;
        for (let i = 0; i < p.count; i++) { const x = rest[i * 3], y = rest[i * 3 + 1], hang = (2.12 - y) / 4.24; p.array[i * 3 + 2] = Math.sin(clock * 2.2 + x * 1.6 + y * 0.9) * 0.16 * hang; }
        p.needsUpdate = true;
      }
      for (const sg of signs) { // Body Search flips through its key art
        const n = sg.s.images?.length || 0;
        if (n < 2) continue;
        sg.slideT += dt;
        // repainting a sign canvas is expensive, so only the one you're reading gets the crossfade
        if (focus !== sg.s) {
          if (sg.slideT > 6) {
            sg.slide = (sg.slide + 1) % n; sg.slideT = 0;
            sg.painted = paintShot(sg.s, sg.slide, sg.slide, 1); sg.face.userData.links = sg.painted.links; sg.tex.needsUpdate = true;
          }
        } else if (sg.slideT > 4) {
          const t = Math.min(1, (sg.slideT - 4) / 0.8), next = (sg.slide + 1) % n;
          sg.painted = paintShot(sg.s, sg.slide, next, t); sg.face.userData.links = sg.painted.links; sg.tex.needsUpdate = true;
          if (t >= 1) { sg.slide = next; sg.slideT = 0; }
        }
      }
    }
    for (const sg of signs) { // a sign standing between the camera and you goes see-through
      const s = sg.s, cz = camera.position.z;
      let want = 1;
      if (focus && focus !== s) {
        // reading a sign: anything between it and the camera gets out of the way completely
        if (cz > s.z && s.z > focus.frame.z && Math.abs(s.x - focus.frame.x) < focus.frame.w / 2 + 4.6) want = 0;
      } else if (!focus && cz > s.z && s.z > me.p.z) {
        const t = (cz - s.z) / (cz - me.p.z), x = camera.position.x + (me.p.x - camera.position.x) * t, y = camera.position.y + (1.5 - camera.position.y) * t;
        if (Math.abs(x - s.x) < 5 && y < PANEL_Y + PH / 2 + 0.8) want = 0.22;
      }
      if (Math.abs(sg.fade - want) > 0.005) {
        sg.fade += (want - sg.fade) * damp(8, dt);
        if (Math.abs(sg.fade - want) < 0.01) sg.fade = want;
        sg.g.visible = sg.fade > 0.02;
        sg.g.traverse((o) => { if (o.material) o.material.opacity = sg.fade; if (o.isMesh) o.castShadow = sg.fade > 0.6; });
      }
    }
    for (const l of labels) { tmpScale.copy(l.userData.base).multiplyScalar(l.userData.stop === hovered ? 1.12 : 1); l.scale.lerp(tmpScale, damp(12, dt)); l.position.y = l.userData.y + Math.sin(clock * 1.5 + l.position.x) * 0.12; }
    if (fitPick) {
      const glow = reduced ? 0.14 : 0.12 + Math.sin(clock * 4) * 0.07;
      for (const k of FIT.find((f) => f.id === fitPick).mats) { wear[k].emissive.setHex(0x4D7CFF); wear[k].emissiveIntensity = glow; }
    }
    rippleT += dt; ripple.material.opacity = Math.max(0, 0.9 - rippleT * 1.4); ripple.scale.setScalar(1 + rippleT * 1.5);
    if (++frameNo % 2 === 0) renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);

    // if the machine can't keep up, drop resolution first and shadows second
    slowAvg = slowAvg * 0.95 + dt * 0.05;
    if (frameNo > 120 && frameNo % 60 === 0 && slowAvg > 1 / 40) {
      if (pixelRatio > 1) { pixelRatio = 1; renderer.setPixelRatio(1); resize(); }
      else if (renderer.shadowMap.enabled) { renderer.shadowMap.enabled = false; scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; }); }
      slowAvg = 1 / 60;
    }
  }
  const tmpScale = new THREE.Vector3();
  let frameNo = 0, slowAvg = 1 / 60;
  requestAnimationFrame(frame);
  showWhere();
  setTimeout(() => document.getElementById('loader').classList.add('done'), 150);
  const fromHash = byId[location.hash.slice(1)];
  if (fromHash) setTimeout(() => focusStop(fromHash), 900);
  window.__island = { me, STOPS, focusStop, openFit, closeFit, keys, snap: () => { const g = camGoal(); camPos.copy(g.pos); camLook.copy(g.look); } };
}
