import React, { useEffect, useRef } from "react";
import { useMiuixTheme } from "miuix-web";

interface BgEffectPreset {
  points: number[];
  colors1: number[];
  colors2: number[];
  colors3: number[];
  colorInterpPeriod: number;
  lightOffset: number;
  saturateOffset: number;
  pointOffset: number;
}

const OS2_PHONE_LIGHT_COLORS = [
  0.57, 0.76, 0.98, 1.0, 0.98, 0.85, 0.68, 1.0, 0.98, 0.75, 0.93, 1.0, 0.73, 0.7, 0.98, 1.0,
];
const OS2_PHONE_DARK_COLORS = [
  0.0, 0.31, 0.58, 1.0, 0.53, 0.29, 0.15, 1.0, 0.46, 0.06, 0.27, 1.0, 0.16, 0.12, 0.45, 1.0,
];
const OS2_PAD_LIGHT_COLORS = [
  0.57, 0.76, 0.98, 1.0, 0.98, 0.85, 0.68, 1.0, 0.98, 0.75, 0.93, 0.95, 0.73, 0.7, 0.98, 0.9,
];

function getPreset(isPad: boolean, isDark: boolean, isOs3: boolean): BgEffectPreset {
  if (!isOs3) {
    if (!isPad) {
      return !isDark
        ? {
            points: [0.67, 0.42, 1.0, 0.69, 0.75, 1.0, 0.14, 0.71, 0.95, 0.14, 0.27, 0.8],
            colors1: OS2_PHONE_LIGHT_COLORS,
            colors2: OS2_PHONE_LIGHT_COLORS,
            colors3: OS2_PHONE_LIGHT_COLORS,
            colorInterpPeriod: 100,
            lightOffset: 0.1,
            saturateOffset: 0.2,
            pointOffset: 0.1,
          }
        : {
            points: [0.63, 0.5, 0.88, 0.69, 0.75, 0.8, 0.17, 0.66, 0.81, 0.14, 0.24, 0.72],
            colors1: OS2_PHONE_DARK_COLORS,
            colors2: OS2_PHONE_DARK_COLORS,
            colors3: OS2_PHONE_DARK_COLORS,
            colorInterpPeriod: 100,
            lightOffset: -0.1,
            saturateOffset: 0.2,
            pointOffset: 0.1,
          };
    }
    return !isDark
      ? {
          points: [0.67, 0.37, 0.88, 0.54, 0.66, 1.0, 0.37, 0.71, 0.68, 0.28, 0.26, 0.62],
          colors1: OS2_PAD_LIGHT_COLORS,
          colors2: OS2_PAD_LIGHT_COLORS,
          colors3: OS2_PAD_LIGHT_COLORS,
          colorInterpPeriod: 100,
          lightOffset: 0.1,
          saturateOffset: 0.0,
          pointOffset: 0.1,
        }
      : {
          points: [0.55, 0.42, 1.0, 0.56, 0.75, 1.0, 0.4, 0.59, 0.71, 0.43, 0.09, 0.75],
          colors1: OS2_PHONE_DARK_COLORS,
          colors2: OS2_PHONE_DARK_COLORS,
          colors3: OS2_PHONE_DARK_COLORS,
          colorInterpPeriod: 100,
          lightOffset: -0.1,
          saturateOffset: 0.2,
          pointOffset: 0.1,
        };
  }

  if (!isPad) {
    return !isDark
      ? {
          points: [0.8, 0.2, 1.0, 0.8, 0.9, 1.0, 0.2, 0.9, 1.0, 0.2, 0.2, 1.0],
          colors1: [1.0, 0.9, 0.94, 1.0, 1.0, 0.84, 0.89, 1.0, 0.97, 0.73, 0.82, 1.0, 0.64, 0.65, 0.98, 1.0],
          colors2: [0.58, 0.74, 1.0, 1.0, 1.0, 0.9, 0.93, 1.0, 0.74, 0.76, 1.0, 1.0, 0.97, 0.77, 0.84, 1.0],
          colors3: [0.98, 0.86, 0.9, 1.0, 0.6, 0.73, 0.98, 1.0, 0.92, 0.93, 1.0, 1.0, 0.56, 0.69, 1.0, 1.0],
          colorInterpPeriod: 5.0,
          lightOffset: 0.1,
          saturateOffset: 0.2,
          pointOffset: 0.2,
        }
      : {
          points: [0.8, 0.2, 1.0, 0.8, 0.9, 1.0, 0.2, 0.9, 1.0, 0.2, 0.2, 1.0],
          colors1: [0.2, 0.06, 0.88, 0.4, 0.3, 0.14, 0.55, 0.5, 0.0, 0.64, 0.96, 0.5, 0.11, 0.16, 0.83, 0.4],
          colors2: [0.07, 0.15, 0.79, 0.5, 0.62, 0.21, 0.67, 0.5, 0.06, 0.25, 0.84, 0.5, 0.0, 0.2, 0.78, 0.5],
          colors3: [0.58, 0.3, 0.74, 0.4, 0.27, 0.18, 0.6, 0.5, 0.66, 0.26, 0.62, 0.5, 0.12, 0.16, 0.7, 0.6],
          colorInterpPeriod: 8.0,
          lightOffset: 0.0,
          saturateOffset: 0.17,
          pointOffset: 0.4,
        };
  }

  return !isDark
    ? {
        points: [0.8, 0.2, 1.0, 0.8, 0.9, 1.0, 0.2, 0.9, 1.0, 0.2, 0.2, 1.0],
        colors1: [0.99, 0.77, 0.86, 1.0, 0.74, 0.76, 1.0, 1.0, 0.72, 0.74, 1.0, 1.0, 0.98, 0.76, 0.8, 1.0],
        colors2: [0.66, 0.75, 1.0, 1.0, 1.0, 0.86, 0.91, 1.0, 0.74, 0.76, 1.0, 1.0, 0.97, 0.77, 0.84, 1.0],
        colors3: [0.97, 0.79, 0.85, 1.0, 0.65, 0.68, 0.98, 1.0, 0.66, 0.77, 1.0, 1.0, 0.72, 0.73, 0.98, 1.0],
        colorInterpPeriod: 7.0,
        lightOffset: 0.1,
        saturateOffset: 0.2,
        pointOffset: 0.2,
      }
    : {
        points: [0.8, 0.2, 1.0, 0.8, 0.9, 1.0, 0.2, 0.9, 1.0, 0.2, 0.2, 1.0],
        colors1: [0.66, 0.26, 0.62, 0.4, 0.06, 0.25, 0.84, 0.5, 0.0, 0.64, 0.96, 0.5, 0.14, 0.18, 0.55, 0.5],
        colors2: [0.07, 0.15, 0.79, 0.5, 0.11, 0.16, 0.83, 0.5, 0.06, 0.25, 0.84, 0.5, 0.66, 0.26, 0.62, 0.5],
        colors3: [0.58, 0.3, 0.74, 0.5, 0.11, 0.16, 0.83, 0.5, 0.66, 0.26, 0.62, 0.5, 0.27, 0.18, 0.6, 0.6],
        colorInterpPeriod: 7.0,
        lightOffset: 0.0,
        saturateOffset: 0.0,
        pointOffset: 0.2,
      };
}

const VERTEX_SHADER = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uResolution;
uniform float uAnimTime;
uniform vec4 uBound;
uniform float uTranslateY;
uniform vec3 uPoints[4];
uniform vec2 uPointsAnim[4];
uniform vec4 uColors[4];
uniform float uAlphaMulti;
uniform float uNoiseScale;
uniform float uPointRadiusMulti;
uniform float uSaturateOffset;
uniform float uLightOffset;

vec3 rgb2hsv(vec3 c) {
  vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  float e = 1.0e-10;
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}

vec3 hsv2rgb(vec3 c) {
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.13);
  p3 += dot(p3, p3.yzx + 3.333);
  return fract((p3.x + p3.y) * p3.z);
}

float perlin(vec2 x) {
  vec2 i = floor(x);
  vec2 f = fract(x);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

float gradientNoise(vec2 uv) {
  return fract(52.9829189 * fract(dot(uv, vec2(0.06711056, 0.00583715))));
}

void main() {
  vec2 fragCoord = gl_FragCoord.xy;
  vec2 vUv = fragCoord / uResolution;
  vec2 uv = vUv;
  uv -= vec2(0.0, uTranslateY);
  uv.xy -= uBound.xy;
  uv.xy /= uBound.zw;

  vec4 color = vec4(0.0);
  float noiseValue = perlin(vUv * uNoiseScale + vec2(-uAnimTime, -uAnimTime));

  for (int i = 0; i < 4; i++) {
    vec4 pointColor = uColors[i];
    pointColor.rgb *= pointColor.a;
    vec2 point = uPointsAnim[i];
    float rad = uPoints[i].z * uPointRadiusMulti;
    float d = distance(uv, point);
    float pct = smoothstep(rad, 0.0, d);
    color.rgb = mix(color.rgb, pointColor.rgb, pct);
    color.a = mix(color.a, pointColor.a, pct);
  }

  float oppositeNoise = smoothstep(0.0, 1.0, noiseValue);
  if (color.a > 0.0001) {
    color.rgb /= color.a;
  }
  vec3 hsv = rgb2hsv(color.rgb);
  hsv.y = mix(hsv.y, 0.0, oppositeNoise * uSaturateOffset);
  color.rgb = hsv2rgb(hsv);
  color.rgb += oppositeNoise * uLightOffset;

  color.a = clamp(color.a, 0.0, 1.0);
  color.a *= uAlphaMulti;
  color += (10.0 / 255.0) * gradientNoise(fragCoord.xy) - (5.0 / 255.0);
  gl_FragColor = vec4(color.rgb * color.a, color.a);
}
`;

export interface BgEffectFrameInfo {
  presetPoints: number[];
  saturateOffset: number;
  lightOffset: number;
  bound: [number, number, number, number];
  alpha: number;
  width: number;
  height: number;
}

function rgb2hsv(r: number, g: number, b: number): [number, number, number] {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d > 1e-6) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6;
    if (h < 0) h += 1;
  }
  return [h, max <= 0 ? 0 : d / max, max];
}

function hsv2rgb(h: number, s: number, v: number): [number, number, number] {
  const f = (n: number) => {
    const k = (n + h * 6) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return [f(5), f(3), f(1)];
}

/**
 * CPU port of the OS2/OS3 background fragment shader, evaluated at a screen point with the
 * noise term replaced by its mean (the upstream title samples a 100px-blurred backdrop, which
 * averages the noise out). Returns the shader color composited over `surface` (0..1 rgb).
 */
export function sampleBgEffect(
  px: number,
  py: number,
  colors: Float32Array,
  pointsAnim: Float32Array,
  info: BgEffectFrameInfo,
  surface: [number, number, number],
): [number, number, number] {
  const [bx, by, bw, bh] = info.bound;
  const ux = (px / info.width - bx) / bw;
  const uy = (1 - py / info.height - by) / bh;
  let r = 0;
  let g = 0;
  let b = 0;
  let a = 0;
  for (let i = 0; i < 4; i++) {
    const ca = colors[i * 4 + 3];
    const pr = colors[i * 4] * ca;
    const pg = colors[i * 4 + 1] * ca;
    const pb = colors[i * 4 + 2] * ca;
    const rad = info.presetPoints[i * 3 + 2];
    const d = Math.hypot(ux - pointsAnim[i * 2], uy - pointsAnim[i * 2 + 1]);
    const t = Math.min(1, Math.max(0, (d - rad) / (0 - rad)));
    const pct = t * t * (3 - 2 * t);
    r += (pr - r) * pct;
    g += (pg - g) * pct;
    b += (pb - b) * pct;
    a += (ca - a) * pct;
  }
  if (a > 1e-4) {
    r /= a;
    g /= a;
    b /= a;
  }
  const [h, s, v] = rgb2hsv(r, g, b);
  [r, g, b] = hsv2rgb(h, s * (1 - 0.5 * info.saturateOffset), v);
  r += 0.5 * info.lightOffset;
  g += 0.5 * info.lightOffset;
  b += 0.5 * info.lightOffset;
  const fa = Math.min(1, Math.max(0, a)) * info.alpha;
  return [
    Math.min(1, Math.max(0, r)) * fa + surface[0] * (1 - fa),
    Math.min(1, Math.max(0, g)) * fa + surface[1] * (1 - fa),
    Math.min(1, Math.max(0, b)) * fa + surface[2] * (1 - fa),
  ];
}

export interface BgEffectBackgroundProps {
  dynamicBackground: boolean;
  isOs3Effect?: boolean;
  isFullSize?: boolean;
  alpha?: number;
  logoHeight?: number;
  /** Called every frame with the interpolated 4 RGBA colors and animated point positions. */
  onFrame?: (colors: Float32Array, points: Float32Array, info: BgEffectFrameInfo) => void;
  className?: string;
  children: React.ReactNode;
}

export function BgEffectBackground({
  dynamicBackground,
  isOs3Effect = true,
  isFullSize = true,
  alpha = 1,
  logoHeight = 320,
  onFrame,
  className,
  children,
}: BgEffectBackgroundProps) {
  const { resolvedDark } = useMiuixTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const propsRef = useRef({
    dynamicBackground,
    isOs3Effect,
    isFullSize,
    alpha,
    logoHeight,
    resolvedDark,
    onFrame,
  });
  propsRef.current = {
    dynamicBackground,
    isOs3Effect,
    isFullSize,
    alpha,
    logoHeight,
    resolvedDark,
    onFrame,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const loc = {
      uResolution: gl.getUniformLocation(prog, "uResolution"),
      uAnimTime: gl.getUniformLocation(prog, "uAnimTime"),
      uBound: gl.getUniformLocation(prog, "uBound"),
      uTranslateY: gl.getUniformLocation(prog, "uTranslateY"),
      uPoints: gl.getUniformLocation(prog, "uPoints"),
      uPointsAnim: gl.getUniformLocation(prog, "uPointsAnim"),
      uColors: gl.getUniformLocation(prog, "uColors"),
      uAlphaMulti: gl.getUniformLocation(prog, "uAlphaMulti"),
      uNoiseScale: gl.getUniformLocation(prog, "uNoiseScale"),
      uPointRadiusMulti: gl.getUniformLocation(prog, "uPointRadiusMulti"),
      uSaturateOffset: gl.getUniformLocation(prog, "uSaturateOffset"),
      uLightOffset: gl.getUniformLocation(prog, "uLightOffset"),
    };

    gl.uniform1f(loc.uTranslateY, 0);
    gl.uniform1f(loc.uNoiseScale, 1.5);
    gl.uniform1f(loc.uPointRadiusMulti, 1.0);

    let rafId = 0;
    // Upstream: animTime is wall-clock seconds since the animation started (60fps cap),
    // paused (and offset preserved) while not playing or fully faded out.
    let animTime = 0;
    let lastTs = performance.now();
    // colorStage: Animatable(0f) driven by spring(dampingRatio = 0.9, stiffness = 35),
    // advanced by +1 every colorInterpPeriod * 0.5 seconds.
    let stagePos = 0;
    let stageVel = 0;
    let stageTarget = 0;
    let stageTimer = 0;
    const colorsBuf = new Float32Array(16);
    const pointsAnimBuf = new Float32Array(8);
    let lastFrame = 0;

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (now - lastFrame < 1000 / 60 - 1) return;
      lastFrame = now;
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      const {
        dynamicBackground: playing,
        isOs3Effect: os3,
        isFullSize: fullSize,
        alpha: curAlpha,
        resolvedDark: isDark,
      } = propsRef.current;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (curAlpha <= 0) return;

      const isPad = canvas.clientWidth >= 600;
      const preset = getPreset(isPad, isDark, os3);

      if (playing) {
        animTime += dt;
        const animatesColors =
          preset.colors1 !== preset.colors2 || preset.colors2 !== preset.colors3;
        if (animatesColors) {
          stageTimer += dt;
          if (stageTimer >= preset.colorInterpPeriod * 0.5) {
            stageTimer = 0;
            stageTarget += 1;
          }
          const zeta = 0.9;
          const k = 35;
          const c = 2 * zeta * Math.sqrt(k);
          const steps = Math.max(1, Math.ceil(dt / 0.004));
          const sdt = dt / steps;
          for (let s = 0; s < steps; s++) {
            const acc = -k * (stagePos - stageTarget) - c * stageVel;
            stageVel += acc * sdt;
            stagePos += stageVel * sdt;
          }
        }
      }

      const totalH = Math.max(1, canvas.clientHeight);
      const totalW = Math.max(1, canvas.clientWidth);
      const drawHeight = fullSize ? totalH * 0.8 : totalH * 0.5;
      const heightRatio = drawHeight / totalH;
      let bx = 0;
      let by = 1 - heightRatio;
      let bw = 1;
      let bh = heightRatio;
      if (totalW > totalH) {
        const aspect = totalW / totalH;
        const centerY = 1 - heightRatio / 2;
        by = centerY - aspect / 2;
        bh = aspect;
      }

      for (let i = 0; i < 4; i++) {
        const sx = preset.points[i * 3];
        const sy = preset.points[i * 3 + 1];
        const ax = sx + Math.sin(animTime + sy) * preset.pointOffset;
        const ay = sy + Math.cos(animTime + ax) * preset.pointOffset;
        pointsAnimBuf[i * 2] = ax;
        pointsAnimBuf[i * 2 + 1] = ay;
      }

      const base = Math.floor(stagePos);
      const frac = stagePos - base;
      const pick = (idx: number) => {
        const m = ((idx % 4) + 4) % 4;
        return m === 1 ? preset.colors1 : m === 3 ? preset.colors3 : preset.colors2;
      };
      const cStart = pick(base);
      const cEnd = pick(base + 1);
      for (let i = 0; i < 16; i++) {
        colorsBuf[i] = cStart[i] + (cEnd[i] - cStart[i]) * frac;
      }

      gl.uniform2f(loc.uResolution, w, h);
      gl.uniform1f(loc.uAnimTime, animTime);
      gl.uniform4f(loc.uBound, bx, by, bw, bh);
      gl.uniform3fv(loc.uPoints, new Float32Array(preset.points));
      gl.uniform2fv(loc.uPointsAnim, pointsAnimBuf);
      gl.uniform4fv(loc.uColors, colorsBuf);
      gl.uniform1f(loc.uAlphaMulti, curAlpha);
      gl.uniform1f(loc.uSaturateOffset, preset.saturateOffset);
      gl.uniform1f(loc.uLightOffset, preset.lightOffset);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      propsRef.current.onFrame?.(colorsBuf, pointsAnimBuf, {
        presetPoints: preset.points,
        saturateOffset: preset.saturateOffset,
        lightOffset: preset.lightOffset,
        bound: [bx, by, bw, bh],
        alpha: 1,
        width: totalW,
        height: totalH,
      });
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div className={className ?? "relative min-h-dvh w-full bg-[var(--miuix-surface)]"}>
      <div className="pointer-events-none sticky top-0 z-0 h-0 w-full overflow-visible">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none h-dvh w-full"
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
