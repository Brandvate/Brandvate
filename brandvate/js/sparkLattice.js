const MAX_DPR = 2;
const MAX_LIGHTS = 8;
const MAX_TRAIL = 8;
const MAX_SEG = (MAX_LIGHTS + 1) * (MAX_TRAIL + 2); // 90, must match FRAG_SRC arrays
const SQRT3_2 = 0.8660254037844386;
const STEP_RATE = 1.7;
const TRAIL_DECAY = 0.62;
const HEAD_W = 1.35;
const CURSOR_RATE = 3.4;
const CURSOR_CHASE = 0.9;
const CURSOR_MAX_RATE = 40;
const CURSOR_SNAP = 26;
const CURSOR_FADE = 0.28;
const TURN_W = [0.44, 0.2, 0.06, 0.0, 0.06, 0.2];
const TURN_SUM = TURN_W.reduce((a, b) => a + b, 0);
const DIRS = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]];

const VERT_SRC = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG_SRC = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2  uRes;
uniform float uSide;
uniform float uLw;
uniform float uGlow;
uniform vec3  uBg;
uniform vec3  uLine;
uniform vec3  uAccent;
uniform int   uCount;
uniform vec4  uSeg[90];
uniform float uSegW[90];

float toLine(float t) { return abs(fract(t + 0.5) - 0.5); }

void main() {
    vec2 p = gl_FragCoord.xy - uRes * 0.5;

    float h = uSide * 0.8660254;
    float t0 = dot(p, vec2(0.0, 1.0)) / h;
    float t1 = dot(p, vec2(0.8660254, -0.5)) / h;
    float t2 = dot(p, vec2(0.8660254, 0.5)) / h;

    float d = min(min(toLine(t0), toLine(t1)), toLine(t2)) * h;

    float aa = 1.0;
    float groove = 1.0 - smoothstep(uLw, uLw + aa, d);
    float soft = 1.0 - smoothstep(uLw, uLw * 5.0, d);

    vec3 kk = vec3(floor(t0 + 0.5), floor(t1 + 0.5), floor(t2 + 0.5));
    float rnd = fract(sin(dot(kk, vec3(12.9898, 78.233, 37.719))) * 43758.5453);

    vec3 col = uBg * (0.84 + 0.32 * rnd);
    col += vec3(0.022) * soft * (1.0 - groove);
    col = mix(col, uLine, groove);

    float core = 0.0;
    float halo = 0.0;
    float invR2 = 1.0 / max(uGlow * uGlow, 1.0);
    for (int i = 0; i < 90; i++) {
        if (i >= uCount) break;
        vec4 s = uSeg[i];
        vec2 pa = p - s.xy;
        vec2 ba = s.zw - s.xy;
        float bb = dot(ba, ba);
        float tt = bb > 0.0001 ? clamp(dot(pa, ba) / bb, 0.0, 1.0) : 0.0;
        vec2 r = pa - ba * tt;
        float q = dot(r, r) * invR2;
        float w = uSegW[i];
        core += w / (1.0 + q * q * 40.0);
        halo += w / (1.0 + q * 3.0);
    }

    float lit = min(core, 3.0);
    col += uAccent * groove * lit * 2.2;
    col += uAccent * core * 0.10;
    col += uAccent * halo * 0.045;
    col += vec3(1.0) * groove * pow(min(lit, 1.0), 6.0) * 0.6;

    vec2 uv = gl_FragCoord.xy / uRes - 0.5;
    col *= 1.0 - 0.55 * dot(uv, uv);

    gl_FragColor = vec4(col, 1.0);
}
`;

const num = (v, fb) => (typeof v === "number" && isFinite(v) ? v : fb);

function parseColor(str, fb) {
  if (!str) return fb;
  str = String(str).trim();
  if (str[0] === "#") {
    let hex = str.slice(1);
    if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return [r, g, b].some(isNaN) ? fb : [r / 255, g / 255, b / 255];
  }
  const m = str.match(/-?[\d.]+/g);
  if (!m || m.length < 3) return fb;
  return [m[0], m[1], m[2]].map(x => Math.min(255, Math.max(0, parseFloat(x))) / 255);
}

function compile(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.error("SparkLattice shader:", gl.getShaderInfoLog(sh));
    return null;
  }
  return sh;
}

const hexDist = (dq, dr) => (Math.abs(dq) + Math.abs(dr) + Math.abs(dq + dr)) / 2;

function pickTurn(dir) {
  let r = Math.random() * TURN_SUM;
  for (let k = 0; k < 6; k++) {
    r -= TURN_W[k];
    if (r <= 0) return (dir + k) % 6;
  }
  return dir;
}

export function initSparkLattice(container, options = {}) {
  const o = {
    background: "#000000",
    lineColor: "#0F0F0F",
    accent: "#7c3aed",
    size: 132,
    lights: 8,
    speed: 50,
    trail: 2,
    glow: 92,
    hover: 100,
    ...options,
  };

  const v = {
    bg: parseColor(o.background, [0, 0, 0]),
    line: parseColor(o.lineColor, [0.06, 0.06, 0.06]),
    accent: parseColor(o.accent, [0.49, 0.23, 0.93]),
    size: Math.max(16, num(o.size, 132)),
    lights: Math.min(MAX_LIGHTS, Math.max(1, Math.round(num(o.lights, 8)))),
    speed: Math.max(0, num(o.speed, 50)) / 50,
    trail: Math.min(MAX_TRAIL, Math.max(1, Math.round(num(o.trail, 2)))),
    glow: Math.max(0.01, num(o.glow, 92)) / 100,
    hover: Math.max(0, num(o.hover, 100)) / 100,
  };

  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  container.appendChild(canvas);

  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, depth: false });
  if (!gl) return () => canvas.remove();

  const vs = compile(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return () => canvas.remove();
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.error("SparkLattice link:", gl.getProgramInfoLog(prog));
    return () => canvas.remove();
  }
  gl.useProgram(prog);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u = {};
  ["uRes", "uSide", "uLw", "uGlow", "uBg", "uLine", "uAccent", "uCount"].forEach(
    n => (u[n] = gl.getUniformLocation(prog, n))
  );
  u.seg = gl.getUniformLocation(prog, "uSeg[0]");
  u.segW = gl.getUniformLocation(prog, "uSegW[0]");

  const segData = new Float32Array(MAX_SEG * 4);
  const segW = new Float32Array(MAX_SEG);
  const walkers = [];
  let cursor = null;
  let presence = 0;

  const ptr = { x: 0, y: 0, inside: false };
  const onMove = e => {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    ptr.x = e.clientX - rect.left;
    ptr.y = e.clientY - rect.top;
    ptr.inside = ptr.x >= 0 && ptr.y >= 0 && ptr.x <= rect.width && ptr.y <= rect.height;
  };
  const onOut = () => (ptr.inside = false);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onMove, { passive: true });
  window.addEventListener("pointerleave", onOut);
  window.addEventListener("blur", onOut);

  let raf = 0;
  let last = performance.now();

  const render = now => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const cw = canvas.clientWidth || 1200;
    const ch = canvas.clientHeight || 800;
    const bw = Math.max(1, Math.round(cw * dpr));
    const bh = Math.max(1, Math.round(ch * dpr));
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
      gl.viewport(0, 0, bw, bh);
    }

    const side = v.size * dpr;
    const halfW = bw * 0.5;
    const halfH = bh * 0.5;
    const wx = (i, j) => i * side + j * side * 0.5;
    const wy = (i, j) => j * side * SQRT3_2;

    const nearestVertex = (x, y) => {
      const jf = Math.floor(y / (side * SQRT3_2));
      let bi = 0, bj = 0, bd = Infinity;
      for (let dj = 0; dj < 2; dj++) {
        const j = jf + dj;
        const iff = Math.floor((x - j * side * 0.5) / side);
        for (let di = 0; di < 2; di++) {
          const i = iff + di;
          const ex = wx(i, j) - x;
          const ey = wy(i, j) - y;
          const d2 = ex * ex + ey * ey;
          if (d2 < bd) { bd = d2; bi = i; bj = j; }
        }
      }
      return [bi, bj];
    };

    const aimDir = (i, j, ti, tj, fallback) => {
      if (i === ti && j === tj) return fallback;
      let best = fallback, bd = Infinity;
      for (let k = 0; k < 6; k++) {
        const d = hexDist(ti - (i + DIRS[k][0]), tj - (j + DIRS[k][1]));
        if (d < bd) { bd = d; best = k; }
      }
      return best;
    };

    const spawn = w => {
      const x = (Math.random() * 2 - 1) * halfW * 1.05;
      const y = (Math.random() * 2 - 1) * halfH * 1.05;
      const j = Math.round(y / (side * SQRT3_2));
      w.i = Math.round((x - j * side * 0.5) / side);
      w.j = j;
      w.dir = Math.floor(Math.random() * 6);
      w.t = Math.random();
      w.trail.length = 0;
    };

    while (walkers.length < v.lights) {
      const w = { i: 0, j: 0, dir: 0, t: 0, trail: [] };
      spawn(w);
      walkers.push(w);
    }
    if (walkers.length > v.lights) walkers.length = v.lights;

    let n = 0;
    const step = dt * STEP_RATE * v.speed;
    const margin = side * 2;

    const emit = (w, scale) => {
      if (scale <= 0 || n + 2 > MAX_SEG) return;
      const cx = wx(w.i, w.j);
      const cy = wy(w.i, w.j);
      const nx = wx(w.i + DIRS[w.dir][0], w.j + DIRS[w.dir][1]);
      const ny = wy(w.i + DIRS[w.dir][0], w.j + DIRS[w.dir][1]);
      const hx = cx + (nx - cx) * w.t;
      const hy = cy + (ny - cy) * w.t;

      segData.set([hx, hy, hx, hy], n * 4);
      segW[n++] = HEAD_W * scale;

      segData.set([cx, cy, hx, hy], n * 4);
      segW[n++] = scale;

      const segs = w.trail.length / 2;
      let px = cx, py = cy;
      for (let sg = 0; sg < segs; sg++) {
        if (n >= MAX_SEG) break;
        const ax = wx(w.trail[sg * 2], w.trail[sg * 2 + 1]);
        const ay = wy(w.trail[sg * 2], w.trail[sg * 2 + 1]);
        let weight = Math.pow(TRAIL_DECAY, sg + 1) * scale;
        if (sg === segs - 1 && segs >= v.trail) weight *= 1 - w.t;
        segData.set([ax, ay, px, py], n * 4);
        segW[n++] = weight;
        px = ax;
        py = ay;
      }
    };

    for (const w of walkers) {
      w.t += step;
      while (w.t >= 1) {
        w.t -= 1;
        w.trail.unshift(w.i, w.j);
        w.i += DIRS[w.dir][0];
        w.j += DIRS[w.dir][1];
        w.dir = pickTurn(w.dir);
      }
      if (w.trail.length > v.trail * 2) w.trail.length = v.trail * 2;

      if (Math.abs(wx(w.i, w.j)) > halfW + margin || Math.abs(wy(w.i, w.j)) > halfH + margin) {
        spawn(w);
        continue;
      }
      emit(w, 1);
    }

    // pointer light
    if (v.hover > 0) {
      presence = ptr.inside
        ? Math.min(1, presence + dt / 0.1)
        : Math.max(0, presence - dt / CURSOR_FADE);

      const px = (ptr.x - cw * 0.5) * dpr;
      const py = (ch * 0.5 - ptr.y) * dpr;
      const [ti, tj] = nearestVertex(px, py);

      if (!cursor) cursor = { i: ti, j: tj, dir: 0, t: 0, trail: [] };
      const c = cursor;
      const gap = hexDist(ti - c.i, tj - c.j);

      if (gap > CURSOR_SNAP || presence === 0) {
        c.i = ti; c.j = tj; c.t = 0; c.trail.length = 0;
      } else {
        if (c.t === 0) c.dir = aimDir(c.i, c.j, ti, tj, c.dir);
        const rate = Math.min(CURSOR_MAX_RATE, CURSOR_RATE * (1 + gap * CURSOR_CHASE));
        c.t += dt * rate;
        while (c.t >= 1) {
          c.t -= 1;
          c.trail.unshift(c.i, c.j);
          c.i += DIRS[c.dir][0];
          c.j += DIRS[c.dir][1];
          if (c.i === ti && c.j === tj) { c.t = 0; break; }
          c.dir = aimDir(c.i, c.j, ti, tj, c.dir);
        }
        if (c.trail.length > v.trail * 2) c.trail.length = v.trail * 2;
      }
      emit(c, v.hover * presence);
    } else {
      presence = 0;
      cursor = null;
    }

    gl.uniform2f(u.uRes, bw, bh);
    gl.uniform1f(u.uSide, side);
    gl.uniform1f(u.uLw, Math.max(0.75, 0.9 * dpr));
    gl.uniform1f(u.uGlow, Math.max(2, side * 0.9 * v.glow));
    gl.uniform3f(u.uBg, ...v.bg);
    gl.uniform3f(u.uLine, ...v.line);
    gl.uniform3f(u.uAccent, ...v.accent);
    gl.uniform1i(u.uCount, n);
    gl.uniform4fv(u.seg, segData);
    gl.uniform1fv(u.segW, segW);

    gl.drawArrays(gl.TRIANGLES, 0, 3);
    raf = requestAnimationFrame(render);
  };

  raf = requestAnimationFrame(render);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onMove);
    window.removeEventListener("pointerleave", onOut);
    window.removeEventListener("blur", onOut);
    canvas.remove();
  };
}
