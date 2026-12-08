'use client';

import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import styles from './cinematic-sequence.module.scss';

export interface CloudMixInput {
  x: number;
  y: number;
  vx: number;
  vy: number;
  pulseX: number;
  pulseY: number;
  pulseTime: number;
}

const VERT_SRC = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform vec2 uVel;
uniform vec2 uPulsePos;
uniform float uPulseAge;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves) {
  float value = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    if (i >= octaves) break;
    value += amp * noise(p);
    p = rot * p * 2.04 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return value;
}

mat2 rotate2d(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

void main() {
  vec2 aspect = vec2(uRes.x / max(1.0, uRes.y), 1.0);
  vec2 uv = vUv;
  vec2 p = uv * aspect;

  // Liquid swirl displacement from live cursor + velocity (liquid-shader fluid feel)
  vec2 m = vec2(uMouse.x, 1.0 - uMouse.y) * aspect;
  vec2 dMouse = p - m;
  float distM = length(dMouse);
  float fieldM = exp(-distM * distM * 8.5);
  p += uVel * fieldM * 0.22;
  p = m + rotate2d(fieldM * 1.15) * dMouse;

  // Click cloud-mix shockwave ring expanding & churning adjacent clouds
  vec2 cPos = vec2(uPulsePos.x, 1.0 - uPulsePos.y) * aspect;
  vec2 dPulse = p - cPos;
  float distP = length(dPulse);
  float waveR = uPulseAge * 0.85;
  float pulseBand = exp(-pow(distP - waveR, 2.0) * 32.0) * exp(-uPulseAge * 0.95);
  p += normalize(dPulse + 0.0001) * sin((distP - waveR) * 18.0) * pulseBand * 0.09;
  p = cPos + rotate2d(pulseBand * 1.8) * (p - cPos);

  // Cloudscape billowing horizon & sunlit FBM drift layers
  float t = uTime * 0.16;
  vec2 flow = p * vec2(1.05, 1.35);
  vec2 q = vec2(
    fbm(flow + vec2(t * 0.9, -t * 0.18), 2),
    fbm(flow + vec2(5.2 - t * 0.5, 1.3 + t * 0.25), 2)
  );
  vec2 r = vec2(
    fbm(flow * 1.45 + 2.3 * q + vec2(1.7 + t * 1.15, 9.2), 2),
    fbm(flow * 1.45 + 2.3 * q + vec2(8.3 - t * 0.65, 2.8), 2)
  );

  float cloudBase = fbm(flow * 1.3 + 2.0 * r - vec2(t * 0.72, 0.0), 3);
  float cloudFine = fbm(flow * 2.9 - vec2(t * 1.2, t * 0.16) + r * 0.85, 2);
  float horizonLift = smoothstep(0.05, 0.68, 1.0 - uv.y) * 0.14;
  float density = smoothstep(0.32, 0.80, cloudBase * 0.74 + cloudFine * 0.34 + horizonLift + pulseBand * 0.26 + fieldM * 0.14);

  // Self-shadowing light scattering (crisp sunlit cloud crests over cerulean blue)
  float shade = fbm(flow * 1.3 + 2.0 * r + vec2(-0.08, 0.14) - vec2(t * 0.72, 0.0), 2);
  float rim = clamp((cloudBase - shade) * 3.4 + 0.66, 0.0, 1.0);

  // Cloudscape sky palette (deep cerulean zenith to airy baby-blue horizon)
  vec3 skyTop = vec3(0.08, 0.40, 0.76);
  vec3 skyMid = vec3(0.30, 0.64, 0.92);
  vec3 skyHorizon = vec3(0.75, 0.90, 0.99);
  vec3 sky = mix(skyHorizon, mix(skyMid, skyTop, smoothstep(0.30, 0.96, uv.y)), smoothstep(0.0, 0.86, uv.y));

  vec3 cloudShadow = vec3(0.74, 0.87, 0.98);
  vec3 cloudBright = vec3(1.0, 1.0, 1.0);
  vec3 cloudColor = mix(cloudShadow, cloudBright, rim);
  vec3 mixGlow = vec3(0.88, 0.97, 1.0) * (fieldM * 0.20 + pulseBand * 0.34);

  vec3 col = mix(sky, cloudColor + mixGlow, clamp(density * 0.92, 0.0, 0.94));
  outColor = vec4(col, 1.0);
}`;

export default function SkyCloudShader({
  input,
  active,
}: {
  input: MutableRefObject<CloudMixInput>;
  active: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const wakeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    activeRef.current = active;
    if (active) wakeRef.current?.();
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const vao = gl.createVertexArray();
    const vbo = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'uTime');
    const uRes = gl.getUniformLocation(program, 'uRes');
    const uMouse = gl.getUniformLocation(program, 'uMouse');
    const uVel = gl.getUniformLocation(program, 'uVel');
    const uPulsePos = gl.getUniformLocation(program, 'uPulsePos');
    const uPulseAge = gl.getUniformLocation(program, 'uPulseAge');

    const resize = () => {
      const lowPower = (navigator.hardwareConcurrency || 8) <= 4 || window.innerWidth < 768;
      const scale = lowPower ? 0.28 : 0.36;
      const w = Math.min(640, Math.max(1, Math.floor(canvas.clientWidth * scale)));
      const h = Math.min(360, Math.max(1, Math.floor(canvas.clientHeight * scale)));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let raf = 0;
    let running = false;
    let lost = false;
    const onLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      running = false;
    };

    const start = performance.now();
    let lastDraw = 0;
    let smoothVx = 0;
    let smoothVy = 0;

    const drawFrame = (now: number, force = false) => {
      const s = input.current;
      const isInteractive = Math.abs(s.vx) > 0.02 || Math.abs(s.vy) > 0.02 || (s.pulseTime > 0 && now - s.pulseTime < 2200);
      if (!force && !isInteractive && now - lastDraw < 34) return;
      lastDraw = now;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);
      gl.bindVertexArray(vao);

      smoothVx = smoothVx * 0.88 + s.vx * 0.12;
      smoothVy = smoothVy * 0.88 + s.vy * 0.12;
      s.vx *= 0.9;
      s.vy *= 0.9;

      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, s.x, s.y);
      gl.uniform2f(uVel, smoothVx, -smoothVy);
      gl.uniform2f(uPulsePos, s.pulseX, s.pulseY);
      gl.uniform1f(uPulseAge, s.pulseTime > 0 ? (now - s.pulseTime) / 1000 : 99.0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const render = (now: number) => {
      if (lost || !activeRef.current) {
        running = false;
        raf = 0;
        return;
      }
      drawFrame(now);
      raf = requestAnimationFrame(render);
    };

    const wake = () => {
      if (running || lost || !activeRef.current) return;
      running = true;
      raf = requestAnimationFrame(render);
    };
    wakeRef.current = wake;

    const onRestored = () => {
      lost = false;
      drawFrame(performance.now(), true);
      wake();
    };
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);

    drawFrame(performance.now(), true);
    wake();

    return () => {
      wakeRef.current = null;
      if (raf) cancelAnimationFrame(raf);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      ro.disconnect();
      gl.deleteBuffer(vbo);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [input]);

  return <canvas ref={canvasRef} className={styles.shaderCanvas} />;
}
