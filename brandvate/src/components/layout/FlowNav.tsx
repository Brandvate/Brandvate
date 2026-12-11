import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navLinks } from '../../data/site'
import styles from '../../css/FlowNav.module.css'

// FlowNav: the liquid-glass tab bar. One file: the shader, the bead's motion, the WebGL scene, the icons, the component.

/* ================= 1. SHADER ================= */
/** A full-screen triangle. */
const VS = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

/**
 * The whole bar in one pass, in stage px (p, y down): the glass bar fused with the bead (smin of a rounded box and a
 * stretched circle), refraction of a soft haze, the light inside the bead, the tap ripple, the rim light, the light
 * sweep and the bead's specular. Outside the glass the canvas is transparent (only a soft shadow).
 * Uniforms: uRes canvas px; uDpr device px per CSS px; uT time (s); uView (canvas centre x, y in CSS px, stage scale);
 * uB (bead x, rise, stretch); uAcc the light; uTap (ripple x, age s, -); uSw the sweep 0 - 1.
 */
const FS = `#version 300 es
precision highp float;
uniform vec2 uRes;uniform float uDpr,uT;uniform vec3 uView,uB,uAcc,uTap;uniform float uSw;
out vec4 o;
const float TAU=6.2831853;
float sq(float x){return x*x;}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}
float sdBox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
vec2 bead(){return vec2(uB.x,572.-uB.y*46.);}
float shape(vec2 p){
 float bar=sdBox(p-vec2(540.,600.),vec2(404.,62.),46.);
 vec2 q=p-bead();float sx=uB.z;q.x/=sx;q.y*=mix(1.,sx,.35);
 float bd=(length(q)-46.)*min(1.,1./mix(1.,sx,.35));
 return smin(bar,bd,38.);}
vec3 bg(vec2 p){
 float ph=TAU*uT/8.;
 vec3 c=vec3(.012,.012,.018);
 vec2 u=p/1080.;
 float n=fbm(u*2.2+vec2(cos(ph),sin(ph))*.18);
 c+=vec3(.05,.06,.11)*smoothstep(.35,.85,n)*.7;
 vec2 d=p-vec2(uB.x,650.);
 c+=uAcc*exp(-dot(d*vec2(1.,1.5),d*vec2(1.,1.5))/(2.*230.*230.))*.42;
 vec2 d2=p-vec2(1080.-uB.x,430.);
 c+=uAcc.zxy*exp(-dot(d2,d2)/(2.*300.*300.))*.1;
 return c;}
void main(){
 vec2 p=(vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr-uView.xy)/uView.z+vec2(540.);
 float d=shape(p);float e=1.5;
 vec2 g=vec2(shape(p+vec2(e,0.))-d,shape(p+vec2(0.,e))-d)/e;
 float inM=smoothstep(.8,-.8,d);
 vec3 col=vec3(0.);
 float sh=.5*exp(-max(d,0.)/34.)*(1.-inM)*smoothstep(520.,640.,p.y+40.);
 if(inM>0.){
  float edge=exp(d/15.);
  vec2 off=-g*edge*46.;
  vec3 fr=vec3(0.);
  for(int i=0;i<4;i++){float an=float(i)*1.5708+.6;fr+=bg(p+off+vec2(cos(an),sin(an))*40.);}
  fr*=.25;
  vec3 glass=fr*.5+vec3(.03,.03,.04);
  glass+=fr*edge*.4;
  // light source living inside the glass, travelling with the active tab
  vec2 b=bead();vec2 q=p-vec2(b.x,b.y+10.);
  float l=length(q*vec2(1./uB.z,1.15));
  glass+=uAcc*(exp(-l/78.)*.5+exp(-l/26.)*.55*uB.y)+vec3(1.)*exp(-l/12.)*.12*uB.y;
  // tap ripple
  float r=length(p-vec2(uTap.x,600.));
  glass+=(uAcc*.6+.2)*exp(-sq((r-20.-uTap.y*90.)/3.))*max(0.,1.-uTap.y/.45)*.22*step(0.,uTap.y);
  // rim
  float rim=exp(-sq((d+1.3)/1.1));
  float lit=.2+.8*pow(clamp(dot(normalize(g+1e-4),normalize(vec2(-.35,-.94))),0.,1.),1.4);
  glass+=(vec3(1.)*.55+uAcc*.35)*rim*lit;
  float ang=atan(g.y,g.x);
  glass+=(.5+.5*cos(ang*2.+p.x*.006+vec3(0.,2.1,4.2)))*rim*.16;
  // one soft light sweep across the glass after each landing
  float sx=136.+808.*uSw+(p.y-600.)*.7;
  glass+=vec3(1.)*exp(-sq((p.x-sx)/46.))*sin(3.14159*uSw)*.06;
  glass+=vec3(1.)*.05*smoothstep(-30.,-4.,d)*clamp((600.-p.y)/62.,0.,1.);
  // small specular on the bead cap
  vec2 s=p-(b+vec2(-14.,-20.)*uB.y);
  glass+=vec3(1.)*exp(-dot(s*vec2(.6,1.4),s*vec2(.6,1.4))/60.)*.22*uB.y;
  glass+=(h21(p)-.5)*.012;
  col=mix(col,glass,inM);
 }
 col*=1.-.35*smoothstep(420.,900.,length(p-vec2(540.)));
 col=1.-exp(-col*1.25);
 col+=(h21(p+fract(uT*7.))-.5)/255.*inM;
 o=vec4(col,inM+sh);}`;

/* ================= 2. MOTION ================= */
/* ---------- helpers ---------- */
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
/** Quintic ease-out. */
const eOut = (u: number) => 1 - Math.pow(1 - clamp(u), 5);
/** Cubic ease-in-out. */
const eIO = (u: number) => {
  u = clamp(u);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
};

/* ---------- layout (stage px: a fixed 1080 x 1080 artboard) ---------- */
/** The six tabs' centres, 130 px apart, and the bar's centre line. */
const XS = [215, 345, 475, 605, 735, 865];
const BY = 600;
/** The part of the stage the canvas shows: the bar, the bead above it and room for the shadow. */
const VIEW = { w: 1040, h: 320 };
/** Stage scale: at most 0.62, smaller on phones so the 808 px bar keeps 12 px each side. */
const navScale = (w: number) => Math.min(0.62, (w - 24) / 808);

/* ---------- the bead's motion ---------- */
/** Each tab's light, in navLinks order: Home violet, About mint, Services cyan, Projects amber, Blog pink, Contact red. */
const ACC: [number, number, number][] = [
  [0.55, 0.4, 1],
  [0.3, 1, 0.7],
  [0.2, 0.75, 1],
  [1, 0.62, 0.2],
  [1, 0.32, 0.6],
  [1, 0.3, 0.3],
];

/** A move of the bead: it starts at `ts` (s), goes from tab `a` to tab `b` and lasts `d` s. */
type Move = { ts: number; a: number; b: number; d: number };

/** A move's length for a jump of `n` tabs: 1 tab 0.7 s, 2 - 3 tabs 0.9 s, more 1 s. */
const moveLength = (n: number) => (n <= 1 ? 0.7 : n <= 3 ? 0.9 : 1.0);

/**
 * Everything one frame needs. x: the bead's centre; rise: how far it stands above the bar (1 = up, ~0.1 = sunk);
 * sx: its horizontal stretch; acc: the light; tap: [the ripple's x, its age in s]; sw: the light sweep 0 - 1;
 * cur: the target tab; draw: how much of the target icon's strokes are drawn (0 - 1).
 */
type SceneState = {
  x: number;
  rise: number;
  sx: number;
  acc: [number, number, number];
  tap: [number, number];
  sw: number;
  cur: number;
  draw: number;
};

/** The state at time t: the last move that has started decides it; before any move the bead rests on tab `rest`. */
function state(t: number, moves: Move[], rest = 0): SceneState {
  let x = XS[rest],
    rise = 1,
    sx = 1,
    acc = ACC[rest],
    tap: [number, number] = [0, -1],
    sw = 0,
    cur = rest,
    draw = 1;
  for (const { ts, a, b, d } of moves) {
    if (t < ts) break;
    const u = eIO((t - ts) / d),
      k = clamp((t - ts) / d);
    x = lerp(XS[a], XS[b], u);
    // the bead sinks into the bar and resurfaces, then settles with a small damped bounce
    const dive = Math.sin(Math.PI * Math.min(1, k * 1.08));
    rise = 1 - 0.9 * Math.pow(dive, 0.7);
    if (k >= 1) rise = 1 + 0.06 * Math.exp(-(t - ts - d) * 9) * Math.sin((t - ts - d) * 22);
    sx = 1 + 0.55 * Math.sin(Math.PI * k) * (Math.abs(b - a) > 1 ? 1.25 : 1);
    acc = ACC[a].map((v, i) => lerp(v, ACC[b][i], u)) as [number, number, number];
    tap = [XS[b], t - ts];
    sw = clamp((t - ts - d * 0.9) / 0.9);
    cur = b;
    // the target icon's strokes erase during the second quarter, then redraw from the middle on
    draw = k < 0.5 ? 1 - eIO((k - 0.25) / 0.25) : eOut((t - ts - d * 0.5) / 0.6);
  }
  return { x, rise, sx, acc, tap, sw, cur, draw };
}

/* ---------- the frame loop ---------- */
type Flow = { go: (tab: number) => void; stop: () => void };

/** Runs the bar. go(i) sends the bead to tab i (a call during a move waits for it to land; the last one wins). */
function run(scene: Scene, start: number): Flow {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t0 = performance.now() / 1000;
  let cur = start;
  let pending: number | null = null;
  let moves: Move[] = [];
  let raf = 0;

  const frame = () => {
    const t = performance.now() / 1000 - t0;
    const last = moves[0];
    if (pending !== null && (!last || t >= last.ts + last.d)) {
      if (pending !== cur) {
        moves = reduce
          ? [{ ts: -100, a: pending, b: pending, d: 1 }]
          : [{ ts: t, a: cur, b: pending, d: moveLength(Math.abs(pending - cur)) }];
        cur = pending;
      }
      pending = null;
    }
    scene.draw(state(t, moves, start), t);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return {
    go: (tab) => {
      pending = tab;
    },
    stop: () => cancelAnimationFrame(raf),
  };
}

/* ================= 3. WEBGL SCENE ================= */
type Scene = {
  /** Sizes the canvas (w x h CSS px) and sets the stage scale. */
  layout: (w: number, h: number, scale: number) => void;
  /** Draws one frame: the shader for the glass, then the icons and labels over it. `t` drives the haze (s). */
  draw: (s: SceneState, t: number) => void;
  dispose: () => void;
};

type Parts = { canvas: HTMLCanvasElement; icons: HTMLElement[]; labels: HTMLElement[] };

const UNIFORMS = ["uRes", "uDpr", "uT", "uView", "uB", "uAcc", "uTap", "uSw"] as const;

/** Sets up WebGL2 on the canvas (throws if it isn't there) and returns the scene's layout and draw functions. */
function createScene({ canvas, icons, labels }: Parts): Scene {
  const gl = canvas.getContext("webgl2", { antialias: false, premultipliedAlpha: true });
  if (!gl) throw new Error("WebGL2 is not available");
  const DPR = Math.min(2, window.devicePixelRatio || 1);
  let VW = 1040,
    VH = 320,
    VSC = 1;

  const compile = (type: number, src: string) => {
    const x = gl.createShader(type)!;
    gl.shaderSource(x, src);
    gl.compileShader(x);
    if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x));
    return x;
  };
  const vs = compile(gl.VERTEX_SHADER, VS);
  const fs = compile(gl.FRAGMENT_SHADER, FS);
  const pr = gl.createProgram();
  gl.attachShader(pr, vs);
  gl.attachShader(pr, fs);
  gl.linkProgram(pr);
  gl.useProgram(pr);
  const vb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const al = gl.getAttribLocation(pr, "a");
  gl.enableVertexAttribArray(al);
  gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(UNIFORMS.map((n) => [n, gl.getUniformLocation(pr, n)])) as Record<
    (typeof UNIFORMS)[number],
    WebGLUniformLocation | null
  >;

  // every stroke of every icon can be erased and redrawn: a dash as long as the whole path (pathLength 1)
  const strokes = icons.map((el) => [...el.querySelectorAll<SVGElement>("[pathLength]")]);

  const layout = (w: number, h: number, scale: number) => {
    VW = w;
    VH = h;
    VSC = scale;
    canvas.width = Math.round(VW * DPR);
    canvas.height = Math.round(VH * DPR);
  };

  const draw = (s: SceneState, t: number) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(U.uRes, canvas.width, canvas.height);
    gl.uniform1f(U.uDpr, DPR);
    gl.uniform1f(U.uT, t);
    // the canvas shows the stage from y 450 to 770, so the stage's centre (540, 540) sits 70 stage px above its middle
    gl.uniform3f(U.uView, VW / 2, VH / 2 - 70 * VSC, VSC);
    gl.uniform3f(U.uB, s.x, s.rise, s.sx);
    gl.uniform3fv(U.uAcc, s.acc);
    gl.uniform3f(U.uTap, s.tap[0], s.tap[1], 0);
    gl.uniform1f(U.uSw, s.sw);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    icons.forEach((el, i) => {
      // w: how close the bead is to this tab; a: how far this icon rides up with it
      const w = Math.pow(clamp(1 - Math.abs(s.x - XS[i]) / 96), 1.5),
        a = w * clamp(s.rise);
      el.style.transform = `translate(${XS[i] - 22}px,${BY - 22 - 72 * a}px) scale(${1 + 0.1 * a})`;
      el.style.opacity = String(lerp(0.34, 1, clamp(a * 1.3)));
      const dr = i === s.cur ? s.draw : 1;
      strokes[i].forEach((q) => (q.style.strokeDashoffset = String(1 - dr)));
      // the label fades in from blur where the icon sat, once the icon is more than halfway up
      const lb = labels[i],
        la = Math.pow(clamp((a - 0.55) / 0.45), 1.5);
      lb.style.opacity = String(la * 0.9);
      lb.style.transform = `translate(${XS[i] - 60}px,${BY - 4 + 10 * (1 - la)}px)`;
      lb.style.filter = `blur(${(1 - la) * 5}px)`;
    });
  };

  const dispose = () => {
    gl.deleteBuffer(vb);
    gl.deleteProgram(pr);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
  };

  return { layout, draw, dispose };
}

/* ================= 4. ICONS ================= */
/** The six tab icons (44 x 44 line art), in the same order as navLinks. Each stroked shape has pathLength 1 so it can be erased and redrawn. */
const draw = { pathLength: 1, style: { strokeDasharray: "1" } };

const ICONS = [
  <svg key="home" viewBox="0 0 44 44">
    <path d="M10 34V20a12 12 0 0 1 24 0v14" {...draw} />
    <path d="M22 34v-8" {...draw} />
  </svg>,
  <svg key="about" viewBox="0 0 44 44">
    <circle cx="22" cy="22" r="13" {...draw} />
    <path d="M22 21v8" {...draw} />
    <circle cx="22" cy="15" r="2" fill="currentColor" stroke="none" />
  </svg>,
  <svg key="services" viewBox="0 0 44 44">
    <path d="M22 8l14 8-14 8-14-8z" {...draw} />
    <path d="M8 24l14 8 14-8" {...draw} />
    <path d="M8 32l14 8 14-8" {...draw} />
  </svg>,
  <svg key="projects" viewBox="0 0 44 44">
    <rect x="9" y="9" width="11" height="11" rx="3" {...draw} />
    <rect x="24" y="9" width="11" height="11" rx="3" {...draw} />
    <rect x="9" y="24" width="11" height="11" rx="3" {...draw} />
    <rect x="24" y="24" width="11" height="11" rx="3" {...draw} />
  </svg>,
  <svg key="blog" viewBox="0 0 44 44">
    <rect x="11" y="8" width="22" height="28" rx="4" {...draw} />
    <path d="M17 17h10" {...draw} />
    <path d="M17 24h10" {...draw} />
  </svg>,
  <svg key="contact" viewBox="0 0 44 44">
    <rect x="8" y="12" width="28" height="20" rx="4" {...draw} />
    <path d="M10 15l12 9 12-9" {...draw} />
  </svg>,
];

/* ================= 5. COMPONENT ================= */
const tabOf = (pathname: string) =>
  navLinks.findIndex(({ to }) => (to === '/' ? pathname === '/' : pathname.startsWith(to)))

export default function FlowNav() {
  const active = tabOf(useLocation().pathname)
  const dock = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const icons = useRef<HTMLDivElement[]>([])
  const labels = useRef<HTMLDivElement[]>([])
  const flow = useRef<Flow | null>(null)
  const start = useRef(Math.max(active, 0))

  useEffect(() => {
    let scene: Scene | null = null
    try {
      scene = createScene({ canvas: canvas.current!, icons: icons.current, labels: labels.current })
    } catch (error) {
      console.error('WebGL2 is not available: showing plain tabs.', error)
      dock.current!.classList.add(styles.fallback)
    }

    const onResize = () => {
      const k = navScale(innerWidth)
      dock.current!.style.width = `${VIEW.w * k}px`
      dock.current!.style.height = `${VIEW.h * k}px`
      dock.current!.style.setProperty('--k', String(k))
      stage.current!.style.transform = `scale(${k})`
      scene?.layout(VIEW.w * k, VIEW.h * k, k)
    }
    onResize()
    addEventListener('resize', onResize)
    flow.current = scene ? run(scene, start.current) : null

    return () => {
      removeEventListener('resize', onResize)
      flow.current?.stop()
      flow.current = null
      scene?.dispose()
    }
  }, [])

  useEffect(() => {
    if (active >= 0) flow.current?.go(active)
  }, [active])

  return (
    <div ref={dock} className={styles.dock}>
      <canvas ref={canvas} className={styles.gl} />
      <div ref={stage} className={styles.stage}>
        {navLinks.map(({ label }, i) => (
          <div key={label} ref={(el) => void (el && (labels.current[i] = el))} className={styles.label} aria-hidden="true">
            {label}
          </div>
        ))}
        {ICONS.map((icon, i) => (
          <div key={navLinks[i].label} ref={(el) => void (el && (icons.current[i] = el))} className={styles.icon} aria-hidden="true">
            {icon}
          </div>
        ))}
        <nav aria-label="Main">
          {navLinks.map(({ label, to }, i) => (
            <Link
              key={to}
              to={to}
              className={styles.tab}
              style={{ left: `${XS[i] - 65}px` }}
              aria-current={active === i ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}
