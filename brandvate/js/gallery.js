/* BrandVate gallery: one file, sections in order: config, art, input, hud, render, loop. Settings and room text are at the top. */
/* Gallery settings: rooms (text and links), colors and camera numbers. Change things here first. */
const ROOMS = [
  { title: "Welcome to BrandVate", text: "Brand, website, SEO and marketing from one team.", href: "packages.html", cta: "See packages" },
  { title: "Brand identity", text: "Logos, guidelines and collateral that make you recognisable.", href: "services.html#brand", cta: "Brand services" },
  { title: "Website building", text: "Fast, mobile-first sites that turn visitors into enquiries.", href: "services.html#web", cta: "Website services" },
  { title: "SEO, basic to advanced", text: "Get found by people already searching for you.", href: "services.html#seo", cta: "SEO services" },
  { title: "Marketing and growth", text: "Social, ads, email, video and PR that bring people in.", href: "services.html#marketing", cta: "Marketing services" },
  { title: "Packages", text: "Launch, Grow and Scale: bundles that cost less than separate services.", href: "packages.html", cta: "Compare packages" },
  { title: "Let's talk", text: "Book a free 30-minute call and we will point to the step that matters most.", href: "contact.html", cta: "Book a free call" }
];

const ROOM = 7;                          // length of one room along the path
const TRAVEL = ROOM * (ROOMS.length - 1); // distance from first to last room
const VIEW_AHEAD = 7;                    // how many rooms ahead are drawn
const R = 35;                            // curve radius: smaller = tighter bend
const NEAR = .65;                        // near clipping plane
const EASE_MS = 95;                      // camera easing: bigger = floatier
const DRAG_SPEED = 4;                    // mouse drag multiplier
const MAX_DPR = { mobile: 1.5, desktop: 2 };
const STRIPS = { mobile: 28, desktop: 48 }; // artwork slices: more = smoother curve, slower

const COLORS = {
  bgCenter: '#493052', bgEdge: '#0b0518', vignette: '#08031099',
  floorA: '#251a31', floorB: '#291d35', ceiling: '#17101f',
  wallLeft: '#2e203b', wallRight: '#392747', panel: '#ad85cb',
  neon: '#bf77f1', neonSoft: '#e5b9ff', neonDim: '#9963c7',
  endLight: '#e8d1ff', seam: '#51405d'   // use 7-character hex: glow adds alpha digits
};
/* Artwork shown in the frames. Each painter draws one 480x320 picture; swap in your own drawings or images here. */
const ART_W = 480, ART_H = 320;

function paintBase(x) {
  const b = x.createRadialGradient(240, 130, 5, 240, 160, 290);
  b.addColorStop(0, '#684383'); b.addColorStop(1, '#140d22');
  x.fillStyle = b; x.fillRect(0, 0, ART_W, ART_H);
  x.strokeStyle = '#d8b9ef'; x.fillStyle = '#a781c5'; x.lineWidth = 2;
  x.strokeRect(18, 18, 444, 284);
}

const painters = [
  x => { for (let j = 0; j < 7; j++) { x.beginPath(); x.ellipse(240, 150, 30 + j * 21, 30 + j * 15, j * .16, 0, Math.PI * 2); x.stroke(); } },
  x => { for (let j = 0; j < 3; j++) {
    const u = 46 + j * 133;
    x.strokeRect(u, 44, 120, 230);
    x.fillStyle = '#76588f'; x.fillRect(u + 9, 56, 102, 140);
    x.fillStyle = '#b898d0'; x.fillRect(u + 10, 215, 80, 4); x.fillRect(u + 10, 230, 55, 3);
  } },
  x => { for (let j = 0; j < 9; j++) { x.beginPath(); x.moveTo(240, 25 + j * 8); x.lineTo(440 - j * 16, 260 - j * 9); x.lineTo(40 + j * 16, 260 - j * 9); x.closePath(); x.stroke(); } },
  x => { for (let j = 0; j < 6; j++) x.fillRect(60 + j * 64, 250 - j * 29, 35, 25 + j * 29); }
];

const arts = Array.from({ length: 8 }, (_, i) => {
  const a = document.createElement('canvas'); a.width = ART_W; a.height = ART_H;
  const x = a.getContext('2d'); paintBase(x); painters[i % painters.length](x);
  return a;
});
/* Canvas sizing, scroll position, dot buttons and mouse drag. Owns the shared state: p (camera) and target. */
const c = document.querySelector('canvas'), g = c.getContext('2d', { alpha: false }), dots = document.querySelector('.dots');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), reduced = matchMedia('(prefers-reduced-motion: reduce)');
let w, h, d, p = 0, target = 0, dirty = true;

const section = document.querySelector('.gallery'); // the tall block that drives the walk
function range() { return Math.max(1, section.offsetHeight - innerHeight); }
function readScroll() {
  const t = clamp(-section.getBoundingClientRect().top / range(), 0, 1) * TRAVEL;
  if (t !== target) { target = t; dirty = true; }
}
function resize() {
  w = c.clientWidth; h = c.clientHeight;
  d = Math.min(devicePixelRatio || 1, w < 700 ? MAX_DPR.mobile : MAX_DPR.desktop);
  c.width = Math.round(w * d); c.height = Math.round(h * d);
  g.setTransform(d, 0, 0, d, 0, 0); readScroll(); dirty = true;
}
addEventListener('resize', resize);
addEventListener('scroll', readScroll, { passive: true });
resize(); p = target;

ROOMS.forEach((room, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', `Go to ${room.title}`);
  b.onclick = () => scrollTo({ top: scrollY + section.getBoundingClientRect().top + range() * i / (ROOMS.length - 1), behavior: reduced.matches ? 'instant' : 'smooth' });
  dots.append(b);
});

let drag = false, lastY = 0;
function stopDrag() { drag = false; c.classList.remove('dragging'); }
c.addEventListener('pointerdown', e => {
  if (e.pointerType === 'touch' || e.button !== 0) return;
  drag = true; lastY = e.clientY; c.setPointerCapture(e.pointerId); c.classList.add('dragging');
});
c.addEventListener('pointermove', e => { if (!drag) return; scrollTo(0, scrollY + (lastY - e.clientY) * DRAG_SPEED); lastY = e.clientY; });
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => c.addEventListener(t, stopDrag));
/* On-screen text: progress bar, room counter, caption, link and active dot. Runs when the room changes. */
const bar = document.querySelector('.bar'), count = document.querySelector('#count'), caption = document.querySelector('.caption');
const roomTitle = document.querySelector('#room-title'), roomText = document.querySelector('#room-text'), roomCta = document.querySelector('#room-cta');
let active = -1;

function updateHud() {
  bar.style.width = `${p / TRAVEL * 100}%`;
  const stage = clamp(Math.round(p / ROOM), 0, ROOMS.length - 1);
  if (stage === active) return;
  active = stage;
  const room = ROOMS[stage], pad = n => String(n).padStart(2, '0');
  count.textContent = `${pad(stage + 1)} / ${pad(ROOMS.length)}`;
  roomTitle.textContent = room.title; roomText.textContent = room.text;
  roomCta.textContent = room.cta; roomCta.href = room.href;
  caption.classList.remove('swap'); void caption.offsetWidth; caption.classList.add('swap'); // restart animation
  Array.from(dots.children).forEach((b, i) => b.setAttribute('aria-current', String(i === stage)));
}
/* 3D drawing: curved camera, near-plane clipping, floor, walls, neon strips and framed artwork. */
function path(z) { return [R * (1 - Math.cos(z / R)), R * Math.sin(z / R)]; }

function render() {
  const near = NEAR, eye = path(p), angle = p / R, ca = Math.cos(angle), sa = Math.sin(angle);
  const f = Math.min(w * .85, h * 1.05), cy = h * .44;

  function V(x, y, z) {
    const a = path(z), k = z / R, dx = a[0] + x * Math.cos(k) - eye[0], dz = a[1] - x * Math.sin(k) - eye[1];
    return [dx * ca - dz * sa, y, dx * sa + dz * ca];
  }
  function project(v) { return [w / 2 + v[0] * f / v[2], cy + v[1] * f / v[2]]; }
  function intersect(a, b) { const t = (near - a[2]) / (b[2] - a[2]); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, near]; }

  function poly(v, col) {
    const out = [];
    for (let i = 0; i < v.length; i++) {
      const a = v[i], b = v[(i + 1) % v.length];
      if (a[2] >= near) out.push(a);
      if ((a[2] >= near) !== (b[2] >= near)) out.push(intersect(a, b));
    }
    if (out.length < 3) return;
    g.fillStyle = col; g.beginPath();
    out.forEach((q, i) => i ? g.lineTo(...project(q)) : g.moveTo(...project(q)));
    g.closePath(); g.fill();
  }
  function line(a, b, col, l, glow = 0) {
    if (a[2] < near && b[2] < near) return;
    if (a[2] < near) a = intersect(a, b);
    if (b[2] < near) b = intersect(b, a);
    a = project(a); b = project(b); g.lineCap = 'round';
    if (glow) {
      g.strokeStyle = col + '22'; g.lineWidth = l + glow * .65; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke();
      g.strokeStyle = col + '55'; g.lineWidth = l + glow * .25; g.stroke();
    }
    g.strokeStyle = col; g.lineWidth = l; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke();
  }

  // Background
  const bg = g.createRadialGradient(w / 2, cy, 0, w / 2, cy, Math.max(w, h) * .85);
  bg.addColorStop(0, COLORS.bgCenter); bg.addColorStop(1, COLORS.bgEdge);
  g.fillStyle = bg; g.fillRect(0, 0, w, h);

  // One framed artwork on a wall, drawn in vertical slices so it follows the curve
  function panel(s, z, i) {
    const Q = (u, y) => V(s * 3.96, y, z + u * 4.9);
    poly([Q(0, -2.1), Q(1, -2.1), Q(1, 1.15), Q(0, 1.15)], COLORS.panel);
    const strips = w < 700 ? STRIPS.mobile : STRIPS.desktop;
    for (let j = 0; j < strips; j++) {
      const u = .018 + .964 * j / strips, v = .018 + .964 * (j + 1) / strips;
      let a = Q(u, -2.04), b = Q(v, -2.04), dd = Q(u, 1.09);
      if (Math.min(a[2], b[2], dd[2]) < near) continue;
      a = project(a); b = project(b); dd = project(dd);
      const k = b[0] > a[0] ? j : strips - 1 - j;
      g.drawImage(arts[i % arts.length], k * ART_W / strips, 0, ART_W / strips, ART_H, Math.min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]) + 1, Math.max(1, dd[1] - a[1]));
    }
    line(Q(0, -2.3), Q(1, -2.3), COLORS.neonSoft, 1.6, 12);
  }

  // Rooms, far to near
  const start = Math.floor(p / ROOM) * ROOM;
  for (let n = VIEW_AHEAD; n >= -1; n--) {
    const z = start + n * ROOM, b = z + ROOM;
    if (b <= p - .5) continue;
    const a = Math.max(z, p - .5);
    poly([V(-4, 2.6, a), V(4, 2.6, a), V(4, 2.6, b), V(-4, 2.6, b)], n % 2 ? COLORS.floorA : COLORS.floorB);
    poly([V(-4, -3.4, a), V(4, -3.4, a), V(4, -3.4, b), V(-4, -3.4, b)], COLORS.ceiling);
    for (const s of [-1, 1]) {
      poly([V(s * 4, -3.4, a), V(s * 4, -3.4, b), V(s * 4, 2.6, b), V(s * 4, 2.6, a)], s === 1 ? COLORS.wallRight : COLORS.wallLeft);
      line(V(s * 3.92, 2.48, a), V(s * 3.92, 2.48, b), COLORS.neon, 1.7, 13);
      line(V(s * 3.92, -3.3, a), V(s * 3.92, -3.3, b), COLORS.neonDim, 1, 9);
      if (z + 5.7 > p) panel(s, z + .8, Math.max(0, Math.floor(z / ROOM) + (s === 1 ? 0 : 1)));
    }
    line(V(-1.8, -3.35, b - .3), V(1.8, -3.35, b - .3), COLORS.endLight, 2.5, 15);
    line(V(-4, 2.59, b), V(4, 2.59, b), COLORS.seam, .7);
  }

  // Vignette
  const vg = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .2, w / 2, h / 2, Math.max(w, h) * .72);
  vg.addColorStop(0, '#00000000'); vg.addColorStop(1, COLORS.vignette);
  g.fillStyle = vg; g.fillRect(0, 0, w, h);
}
/* Animation loop: eases the camera toward the scroll position and redraws only when something moves. */
let lastTime = 0;

function tick(now) {
  const dt = Math.min(50, lastTime ? now - lastTime : 16.7); lastTime = now;
  if (dirty || Math.abs(target - p) > .001) {
    p += (target - p) * (reduced.matches ? 1 : 1 - Math.exp(-dt / EASE_MS));
    if (Math.abs(target - p) < .001) p = target;
    render(); updateHud(); dirty = false;
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
