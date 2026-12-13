import { useEffect, useRef } from 'react'
import './Aurora.css'

interface AuroraProps {
  className?: string
}

/** Share of a CSS pixel actually rendered: the light is soft, so it is upscaled. */
const RENDER_SCALE = 0.5
/** Upper bound on rendered pixels, whatever the screen. */
const MAX_PIXELS = 1_200_000
/** Seconds into the loop shown on the first (or only, with reduced motion) frame. */
const START_TIME = 12
/** Skip frames faster than this (ms): 120/144 Hz screens render at ~60-72 fps. */
const MIN_FRAME_MS = 12

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
/** Only a real mouse (or pen) steers the light; touch screens just watch it move. */
const FINE_POINTER = '(hover: hover) and (pointer: fine)'

const VERTEX_SHADER = /* glsl */ `
attribute vec2 a_position;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`

const FRAGMENT_SHADER = /* glsl */ `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_pointer; // eased pointer, 0..1 with y up
uniform float u_hover;  // 0..1, how much the pointer is felt

const vec3 INK = vec3(0.012, 0.020, 0.012);   // #030503, the page background
const vec3 GREEN = vec3(0.043, 0.478, 0.188); // #0b7a30
const vec3 LIME = vec3(0.035, 0.925, 0.259);  // #09ec42, the site accent

// Hash without sine: stable on mobile GPUs.
vec2 hash(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy) * 2.0 - 1.0;
}

// Gradient noise, roughly -1..1.
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash(i), f);
  float b = dot(hash(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return 1.4 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.6;
  for (int i = 0; i < 3; i++) {
    sum += amp * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    amp *= 0.45;
  }
  return sum;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  float aspect = u_resolution.x / u_resolution.y;
  float wide = smoothstep(0.9, 1.5, aspect); // 0 on phones, 1 on landscape screens
  float t = u_time;
  float x = uv.x - 0.5;

  // Pointer distance in panel heights, so the glow stays round.
  vec2 d = vec2((uv.x - u_pointer.x) * aspect, uv.y - u_pointer.y);
  float glow = u_hover * exp(-dot(d, d) * 2.2);
  float lean = u_hover * exp(-d.x * d.x * 3.0);

  // Light curtain hanging from the top. Its lower edge waves along x,
  // drifts with time and reaches for the pointer.
  float wave = fbm(vec2(uv.x * aspect * 0.55 + t * 0.08, t * 0.12));
  float edge = mix(0.42, 0.34, wide) + 0.2 * wave;
  edge = mix(edge, u_pointer.y - 0.1, lean * 0.5);
  float rise = (uv.y - edge) * 2.0; // 0 at the edge, brighter toward the top
  float curtain = smoothstep(-0.1, 0.45, rise);

  // Across the panel the curtain is lit at the sides (left a little more)
  // and dark in the middle, behind the nav and the title. Phones keep
  // light in the middle too: the copy covers the whole width anyway.
  float side = smoothstep(0.0, 0.5, abs(x)) * (x < 0.0 ? 1.0 : 0.72);
  float top = max(rise, 0.0) * curtain * mix(mix(0.5, 0.0, wide), 1.0, side);

  // Under the curtain, a column of light rises from the bottom centre.
  float column = 1.0 - smoothstep(0.0, 0.5, abs(x) * mix(0.85, 1.0, wide));
  float pool = column * (1.0 - curtain) * mix(0.5, 1.0, smoothstep(0.75, 0.0, uv.y));

  // Slow drift inside the light, so it never looks flat.
  float drift = 0.85 + 0.3 * fbm(vec2(uv.x * aspect, uv.y) * 1.3 + vec2(-t * 0.05, t * 0.04));
  float light = (top + pool) * drift;

  // Calmer behind the header (top band) and behind the copy (centre),
  // so text over the light keeps its contrast.
  light *= 1.0 - 0.4 * smoothstep(0.8, 1.0, uv.y);
  vec2 copy = vec2(x / mix(0.5, 0.3, wide), (uv.y - 0.46) / 0.25);
  float behindCopy = exp(-dot(copy, copy));
  light *= 1.0 - 0.35 * behindCopy;
  glow *= 1.0 - 0.5 * behindCopy;

  vec3 col = INK + GREEN * light;
  col += LIME * 0.15 * smoothstep(0.9, 1.6, light); // hot spots
  col = mix(col, LIME * 0.6, glow * 0.4);            // pointer glow
  col += hash(gl_FragCoord.xy).x / 255.0;            // dither: no banding in the darks

  gl_FragColor = vec4(col, 1.0);
}
`

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    if (!gl.isContextLost()) console.warn('[Aurora]', gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

/**
 * Animated green light in WebGL (no library): a wavy curtain from the top,
 * a column from the bottom and, with a mouse, a glow that follows it.
 * Touch screens get the motion only, reduced motion a still frame, and
 * without WebGL the CSS background of the parent stays visible.
 */
function Aurora({ className = '' }: AuroraProps) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    // The canvas is created here (not in JSX) so every mount gets its own
    // context, which the cleanup can release right away.
    const canvas = document.createElement('canvas')
    canvas.className = 'aurora__canvas'
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power'
    })
    if (!gl) return
    host.appendChild(canvas)

    const reducedMotion = window.matchMedia(REDUCED_MOTION)
    const finePointer = window.matchMedia(FINE_POINTER)

    let uniforms: Record<'resolution' | 'time' | 'pointer' | 'hover', WebGLUniformLocation | null> | null = null
    let raf = 0
    let last = 0
    let time = START_TIME
    let inView = false
    let shown = false
    // Pointer target (tx, ty, thover) and the eased values the shader sees.
    const pointer = { x: 0.5, y: 0.5, hover: 0, tx: 0.5, ty: 0.5, thover: 0 }

    const setup = () => {
      const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
      const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
      const program = gl.createProgram()
      if (!vertex || !fragment || !program) return false
      gl.attachShader(program, vertex)
      gl.attachShader(program, fragment)
      gl.bindAttribLocation(program, 0, 'a_position')
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false
      gl.useProgram(program)

      // One triangle larger than the screen covers every pixel.
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
      gl.enableVertexAttribArray(0)
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

      uniforms = {
        resolution: gl.getUniformLocation(program, 'u_resolution'),
        time: gl.getUniformLocation(program, 'u_time'),
        pointer: gl.getUniformLocation(program, 'u_pointer'),
        hover: gl.getUniformLocation(program, 'u_hover')
      }
      return true
    }

    const draw = () => {
      if (!uniforms) return
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height)
      gl.uniform1f(uniforms.time, time)
      gl.uniform2f(uniforms.pointer, pointer.x, pointer.y)
      gl.uniform1f(uniforms.hover, pointer.hover)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!shown) {
        shown = true
        canvas.classList.add('is-ready') // fades in over the CSS fallback
      }
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (now - last < MIN_FRAME_MS) return
      const dt = Math.min((now - last) / 1000, 1 / 15) // no jump after a hidden tab
      last = now
      time += dt
      const follow = 1 - Math.exp(-dt * 3.5)
      pointer.x += (pointer.tx - pointer.x) * follow
      pointer.y += (pointer.ty - pointer.y) * follow
      pointer.hover += (pointer.thover - pointer.hover) * (1 - Math.exp(-dt * 2.5))
      draw()
    }

    // Animate only while visible and allowed; otherwise keep a still frame.
    const sync = () => {
      const animate = inView && !reducedMotion.matches && uniforms !== null
      if (animate && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      } else if (!animate && raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }
    }

    const resize = () => {
      const { width, height } = host.getBoundingClientRect()
      let scale = Math.min(window.devicePixelRatio || 1, 2) * RENDER_SCALE
      const pixels = width * height * scale * scale
      if (pixels > MAX_PIXELS) scale *= Math.sqrt(MAX_PIXELS / pixels)
      const w = Math.max(1, Math.round(width * scale))
      const h = Math.max(1, Math.round(height * scale))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
      if (!raf) draw() // resizing clears the canvas
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !raf) return // touch, or paused off screen
      const rect = host.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = 1 - (e.clientY - rect.top) / rect.height
      pointer.tx = x
      pointer.ty = y
      pointer.thover = x >= 0 && x <= 1 && y >= 0 && y <= 1 ? 1 : 0
    }
    const onPointerOut = (e: PointerEvent) => {
      if (!e.relatedTarget) pointer.thover = 0 // left the window
    }
    const bindPointer = () => {
      if (finePointer.matches && !reducedMotion.matches) {
        window.addEventListener('pointermove', onPointerMove, { passive: true })
        document.addEventListener('pointerout', onPointerOut)
      } else {
        window.removeEventListener('pointermove', onPointerMove)
        document.removeEventListener('pointerout', onPointerOut)
        pointer.thover = 0
        pointer.hover = 0
      }
    }

    const onMotionChange = () => {
      bindPointer()
      sync()
      if (!raf) draw()
    }

    const onContextLost = (e: Event) => {
      e.preventDefault() // allows the context to be restored
      uniforms = null
      sync()
      shown = false
      canvas.classList.remove('is-ready')
    }
    const onContextRestored = () => {
      if (!setup()) return
      resize()
      sync()
    }

    if (!setup()) {
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      canvas.remove()
      return
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      sync()
    })
    intersectionObserver.observe(host)
    reducedMotion.addEventListener('change', onMotionChange)
    finePointer.addEventListener('change', bindPointer)
    canvas.addEventListener('webglcontextlost', onContextLost)
    canvas.addEventListener('webglcontextrestored', onContextRestored)
    bindPointer()

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      reducedMotion.removeEventListener('change', onMotionChange)
      finePointer.removeEventListener('change', bindPointer)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerout', onPointerOut)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      canvas.removeEventListener('webglcontextrestored', onContextRestored)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      canvas.remove()
    }
  }, [])

  return <div ref={hostRef} className={`aurora ${className}`.trim()} aria-hidden="true" />
}

export default Aurora
