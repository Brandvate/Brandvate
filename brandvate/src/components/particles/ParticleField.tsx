import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { buildShapes, buildWordmark } from './shapes'
import { flow } from './flow'

/** Global animation speed (1 = original). */
const SPEED = 0.2

const vertexShader = /* glsl */ `
  uniform float uTime, uProgress, uAssemble, uPx, uLogo, uPulse, uWord, uBlast, uSize, uDim, uGold;
  uniform vec3 uMouse, uBlastPos;
  attribute vec3 aFrom, aTo, aWord;
  attribute vec4 aRand;
  varying float vRot, vGlint;
  varying vec3 vColor;

  float h(float n) { return fract(sin(n * 127.1) * 43758.5453); }

  void main() {
    float t = smoothstep(0.0, 1.0, uProgress);
    vec3 p = mix(mix(aFrom, aWord, uWord * uLogo), aTo, t);

    // burst apart at the middle of the morph, then reassemble
    float burst = sin(3.14159 * t);
    vec3 dir = vec3(h(aRand.x * 91.7), h(aRand.y * 57.3), h(aRand.z * 33.1)) - 0.5;
    p += dir * burst * 4.0 + 0.8 * burst * vec3(sin(uTime * 1.3 + aRand.w * 30.0), cos(uTime * 1.1 + aRand.x * 30.0), sin(uTime * 0.9 + aRand.y * 30.0));

    // idle noise drift
    p += 0.035 * vec3(sin(uTime * 0.5 + aRand.x * 40.0), cos(uTime * 0.4 + aRand.y * 40.0), sin(uTime * 0.45 + aRand.z * 40.0));

    // loader: particles assemble from random positions
    vec3 scatter = (vec3(h(aRand.w * 12.9), h(aRand.x * 78.2), h(aRand.y * 37.7)) - 0.5) * 28.0;
    p = mix(scatter, p, smoothstep(0.0, 1.0, clamp(uAssemble * 1.6 - aRand.w * 0.6, 0.0, 1.0)));

    // periodic scatter: the hero shape bursts apart, then re-forms
    p += (vec3(h(aRand.z * 21.7), h(aRand.w * 63.1), h(aRand.x * 44.9)) - 0.5) * 9.0 * uPulse * uLogo * (1.0 - t);

    // cursor: particles swirl and scatter around the pointer, then spring back
    vec4 world = modelMatrix * vec4(p, 1.0);
    vec2 away = world.xy - uMouse.xy;
    float d = length(away);
    float push = smoothstep(1.5, 0.0, d);
    vec2 rnd = (vec2(h(aRand.x * 17.3), h(aRand.y * 29.1)) - 0.5) * 2.0;
    vec2 swirl = vec2(-away.y, away.x) / (d + 0.05);
    world.xy += (rnd * 0.8 + swirl * 0.5 + normalize(away + 1e-4) * 0.2) * push * push;

    // click / tap: shockwave pushes everything outward, then it re-forms
    vec2 blastAway = world.xy - uBlastPos.xy;
    world.xy += normalize(blastAway + 1e-4) * sin(3.14159 * uBlast) * 2.4 * exp(-length(blastAway) * 0.3) * (0.6 + h(aRand.z * 3.3));

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;

    gl_PointSize = mix(0.6, 2.2, h(aRand.z * 5.3 + 1.0)) * uPx * clamp(9.0 / -mv.z, 0.6, 1.6) * uSize;
    vRot = aRand.y * 6.2832 + uTime * (h(aRand.x * 3.7) - 0.5);
    vGlint = pow(abs(sin(uTime * (0.6 + h(aRand.w * 8.1) * 1.6) + aRand.x * 6.2832)), 12.0);

    vec3 silver = mix(vec3(0.91, 0.925, 1.0), vec3(0.72, 0.753, 1.0), h(aRand.w * 3.1));
    vec3 accent = mix(vec3(0.369, 0.918, 0.831), vec3(0.898, 0.757, 0.345), h(aRand.x * 6.7));
    vColor = h(aRand.z * 9.7) > 0.88 ? accent : silver;
    vColor = mix(vColor, vec3(0.898, 0.757, 0.345), uLogo * (1.0 - t) * (1.0 - uWord)); // logo champagne gold #E5C158; the name stays white
    vColor = mix(vColor, vec3(0.898, 0.757, 0.345), uGold) * uDim;
  }
`

const fragmentShader = /* glsl */ `
  varying float vRot, vGlint;
  varying vec3 vColor;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    uv = mat2(cos(vRot), -sin(vRot), sin(vRot), cos(vRot)) * uv;
    if (abs(uv.x) + abs(uv.y) * 1.35 > 0.5) discard; // hard-edged shard
    float facet = 0.6 + 0.4 * step(0.0, uv.x * uv.y);  // two-tone facets
    gl_FragColor = vec4(vColor * facet * (0.4 + vGlint * 1.8), 1.0);
  }
`

/** Points along the cube and the three rings, centred on 0 and about 2 units tall. */
function packageShapes(count: number) {
  const cube = [[100, 15, 165, 50], [165, 50, 165, 130], [165, 130, 100, 170], [100, 170, 35, 130], [35, 130, 35, 50], [35, 50, 100, 15], [35, 50, 100, 88], [100, 88, 165, 50], [100, 88, 100, 170]]
  const rings = [[100, 58], [70, 112], [130, 112]]
  const out = new Float32Array(count * 2)
  for (let n = 0; n < count; n++) {
    let x: number, y: number
    if (n % 2 === 0) {
      const [x1, y1, x2, y2] = cube[Math.floor(Math.random() * cube.length)]
      const t = Math.random()
      const s = Math.random() < 0.55 ? 1 : 1 - Math.floor(Math.random() * 8) * 0.12
      x = 100 + (x1 + (x2 - x1) * t - 100) * s
      y = 90 + (y1 + (y2 - y1) * t - 90) * s
    } else {
      const [cx, cy] = rings[Math.floor(Math.random() * 3)]
      const a = Math.random() * Math.PI * 2
      const k = Math.random()
      const turn = (Math.floor(Math.random() * 30) / 30) * Math.PI * 2
      // half on the two ring edges, half on the small loops between them
      let dx = Math.cos(a) * (k < 0.25 ? 49 : 23)
      let dy = Math.sin(a) * (k < 0.25 ? 49 : 23)
      if (k > 0.5) {
        const lx = 36 + 13 * Math.cos(a)
        const ly = 6 * Math.sin(a)
        dx = lx * Math.cos(turn) - ly * Math.sin(turn)
        dy = lx * Math.sin(turn) + ly * Math.cos(turn)
      }
      x = cx + dx
      y = cy + dy
    }
    out[n * 2] = (x - 100) / 90
    out[n * 2 + 1] = (90 - y) / 90
  }
  return out
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const count = matchMedia('(max-width: 768px)').matches ? 9000 : 22000
    const dpr = Math.min(devicePixelRatio, matchMedia('(max-width: 768px)').matches ? 1.5 : 2)
    flow.assemble = reduced ? 1 : 0

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
    renderer.setPixelRatio(dpr)
    renderer.setClearColor(new THREE.Color(0x070B14).convertSRGBToLinear(), 1)
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    camera.position.z = 9
    const scene = new THREE.Scene()

    const shapes = buildShapes(count).map((array) => new THREE.BufferAttribute(array, 3))
    const word = new THREE.BufferAttribute(buildWordmark(count), 3)
    document.fonts.ready.then(() => {
      ;(word.array as Float32Array).set(buildWordmark(count))
      word.needsUpdate = true
    })
    // extra stops after the services: scattered over the screen, then the package shapes
    const scatter = new THREE.BufferAttribute(new Float32Array(count * 3), 3)
    const packs = new THREE.BufferAttribute(new Float32Array(count * 3), 3)
    const spread = new Float32Array(count * 2).map(() => Math.random() * 2 - 1)
    const art = packageShapes(count)
    shapes.push(scatter, packs)
    let anchorKey = ''
    const rand = new Float32Array(count * 4).map(Math.random)
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', shapes[0])
    geometry.setAttribute('aRand', new THREE.BufferAttribute(rand, 4))
    geometry.setAttribute('aFrom', shapes[0])
    geometry.setAttribute('aTo', shapes[1])
    geometry.setAttribute('aWord', word)

    const uniforms = {
      uTime: { value: 0 }, uProgress: { value: 0 }, uAssemble: { value: 0 },
      uPx: { value: dpr }, uLogo: { value: 1 }, uPulse: { value: 0 }, uWord: { value: 0 }, uBlast: { value: 0 },
      uSize: { value: 1 }, uDim: { value: 1 }, uGold: { value: 0 },
      uMouse: { value: new THREE.Vector3(99, 99, 0) }, uBlastPos: { value: new THREE.Vector3(99, 99, 0) },
    }
    const material = new THREE.ShaderMaterial({
      uniforms, vertexShader, fragmentShader,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    })
    const points = new THREE.Points(geometry, material)
    points.frustumCulled = false
    scene.add(points)

    const composer = new EffectComposer(renderer)
    composer.setPixelRatio(dpr)
    composer.addPass(new RenderPass(scene, camera))
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), 0.35, 0.6, 0.35))

    let lastW = 0
    let lastH = 0
    const resize = () => {
      // skip the small height changes caused by the mobile address bar
      if (innerWidth === lastW && Math.abs(innerHeight - lastH) < 150) return
      lastW = innerWidth
      lastH = innerHeight
      renderer.setSize(innerWidth, innerHeight, false)
      composer.setSize(innerWidth, innerHeight)
      camera.aspect = innerWidth / innerHeight
      camera.updateProjectionMatrix()
      const h = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z
      for (let n = 0; n < count; n++) scatter.setXYZ(n, spread[n * 2] * h * camera.aspect, spread[n * 2 + 1] * h, 0)
      scatter.needsUpdate = true
      anchorKey = ''
    }
    resize()
    addEventListener('resize', resize)

    const target = new THREE.Vector2()
    const mouse = new THREE.Vector2()
    let moved = false
    const onMove = (e: PointerEvent) => {
      moved = true
      target.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1)
    }
    addEventListener('pointermove', onMove)
    const onLeave = (e: PointerEvent) => {
      if (e.relatedTarget) return
      moved = false
      uniforms.uMouse.value.set(99, 99, 0)
    }
    addEventListener('pointerout', onLeave)

    const ray = new THREE.Vector3()
    const onDown = (e: PointerEvent) => {
      if (reduced || flow.fade < 0.01) return
      const m = new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1)
      const dir = new THREE.Vector3(m.x, m.y, 0.5).unproject(camera).sub(camera.position).normalize()
      uniforms.uBlastPos.value.copy(camera.position).addScaledVector(dir, -camera.position.z / dir.z)
      gsap.fromTo(uniforms.uBlast, { value: 0 }, { value: 1, duration: 1.6, ease: 'power2.out', overwrite: true })
    }
    addEventListener('pointerdown', onDown)
    let segment = 0
    let blank = false
    const render = () => {
      canvas.style.opacity = String(flow.fade)
      if (flow.fade < 0.01) return
      const s = flow.intro + flow.svc + flow.cases + flow.pack
      const i = Math.min(Math.floor(s), shapes.length - 2)
      if (i !== segment) {
        segment = i
        geometry.setAttribute('aFrom', shapes[i])
        geometry.setAttribute('aTo', shapes[i + 1])
        uniforms.uLogo.value = i === 0 ? 1 : 0
      }
      uniforms.uProgress.value = s - i
      uniforms.uAssemble.value = flow.assemble
      uniforms.uTime.value = reduced ? 0 : gsap.ticker.time * SPEED

      // hero: centre-right, large; services: left third, smaller
      const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z
      // same side-by-side composition on every screen, scaled down on narrow ones
      const fit = Math.min(1, camera.aspect / 1.6)
      const halfW = halfH * camera.aspect
      const k = flow.intro
const size = THREE.MathUtils.lerp(0.75, 0.72, k) * Math.max(0.3, fit)
points.position.set(THREE.MathUtils.lerp(-halfW * 0.93 + 5.5 * size, -halfW * 0.55, k), THREE.MathUtils.lerp(-1.75, 0, k), 0)
points.scale.setScalar(size)

      // from the scatter onwards the positions are already in screen space
      const c = flow.cases
      points.position.multiplyScalar(1 - c)
      points.scale.setScalar(THREE.MathUtils.lerp(size, 1, c))
      uniforms.uSize.value = 1 - 0.55 * c + 0.1 * flow.pack
      uniforms.uDim.value = 1 - 0.55 * c * (1 - flow.pack) - 0.4 * flow.pack
      uniforms.uGold.value = flow.pack

      // keep the package shapes on top of their empty slots in the cards
      if (flow.pack > 0) {
        const slots = [0, 1].map((n) => document.querySelector(`[data-art="${n}"]`)?.getBoundingClientRect())
        const key = slots.map((r) => r && `${r.x | 0},${r.y | 0},${r.height | 0}`).join()
        if (key !== anchorKey) {
          anchorKey = key
          for (let n = 0; n < count; n++) {
            const r = slots[n % 2]
            if (!r) continue
            const x = ((r.x + r.width / 2) / innerWidth) * 2 - 1
            const y = 1 - ((r.y + r.height / 2) / innerHeight) * 2
            const unit = (r.height / innerHeight) * halfH * 1.1
            packs.setXYZ(n, x * halfW + art[n * 2] * unit, y * halfH + art[n * 2 + 1] * unit, 0)
          }
          packs.needsUpdate = true
        }
      }

      // cursor position on the z = 0 plane, for the scatter effect
      mouse.lerp(target, 0.06)
      ray.set(mouse.x, mouse.y, 0.5).unproject(camera).sub(camera.position).normalize()
      if (moved) uniforms.uMouse.value.copy(camera.position).addScaledVector(ray, -camera.position.z / ray.z)

      // stop drawing once the particles have faded out
      if (flow.fade === 0 && blank) return
      blank = flow.fade === 0
      composer.render()
    }
    gsap.ticker.add(render)

    const ctx = gsap.context(() => {
      const scrub = reduced ? true : 1
      // every 5 s: scatter, then re-form as the other shape (logo <-> name)
      if (!reduced) {
        gsap.timeline({ repeat: -1, repeatDelay: 2.2, delay: 5 })
          .to(uniforms.uPulse, { value: 1, duration: 1.2, ease: 'power2.out' })
          .call(() => { uniforms.uWord.value = 1 - uniforms.uWord.value })
          .to(uniforms.uPulse, { value: 0, duration: 1.6, ease: 'power2.inOut' })
      }
      gsap.to(flow, { intro: 1, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub } })
      gsap.to(flow, { cases: 1, ease: 'none', scrollTrigger: { trigger: '#cases', start: 'top bottom', end: 'top 40%', scrub } })
      gsap.to(flow, { pack: 1, ease: 'none', scrollTrigger: { trigger: '#packages', start: 'top 60%', end: 'top top', scrub } })
      gsap.to(flow, { fade: 0, ease: 'none', scrollTrigger: { trigger: '#packages', start: 'bottom 70%', end: 'bottom 20%', scrub: true } })
    })
    ScrollTrigger.refresh()

    return () => {
      gsap.ticker.remove(render)
      ctx.revert()
      removeEventListener('resize', resize)
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerout', onLeave)
      removeEventListener('pointerdown', onDown)
      geometry.dispose()
      material.dispose()
      composer.dispose()
      renderer.dispose()
    }
  }, [])

  useEffect(() => {
    if (flow.assemble === 1) return
    const tween = gsap.to(flow, { assemble: 1, duration: 2.8, ease: 'power3.inOut' })
    return () => void tween.kill()
  }, [])

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
}
