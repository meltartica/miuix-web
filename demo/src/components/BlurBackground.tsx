// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// WebGL adaptation of BgEffectConfig, BgEffectPainter and OS2/OS3BgFrag.
import { useEffect, useRef } from "react";

const presets = {
  OS2_PHONE_LIGHT: {
    points: [0.67, 0.42, 1, 0.69, 0.75, 1, 0.14, 0.71, 0.95, 0.14, 0.27, 0.8],
    colors1: [0.57, 0.76, 0.98, 1, 0.98, 0.85, 0.68, 1, 0.98, 0.75, 0.93, 1, 0.73, 0.7, 0.98, 1],
    colors2: [0.57, 0.76, 0.98, 1, 0.98, 0.85, 0.68, 1, 0.98, 0.75, 0.93, 1, 0.73, 0.7, 0.98, 1],
    colors3: [0.57, 0.76, 0.98, 1, 0.98, 0.85, 0.68, 1, 0.98, 0.75, 0.93, 1, 0.73, 0.7, 0.98, 1],
    colorInterpPeriod: 100,
    lightOffset: 0.1,
    saturateOffset: 0.2,
    pointOffset: 0.1,
  },
  OS2_PHONE_DARK: {
    points: [0.63, 0.5, 0.88, 0.69, 0.75, 0.8, 0.17, 0.66, 0.81, 0.14, 0.24, 0.72],
    colors1: [0, 0.31, 0.58, 1, 0.53, 0.29, 0.15, 1, 0.46, 0.06, 0.27, 1, 0.16, 0.12, 0.45, 1],
    colors2: [0, 0.31, 0.58, 1, 0.53, 0.29, 0.15, 1, 0.46, 0.06, 0.27, 1, 0.16, 0.12, 0.45, 1],
    colors3: [0, 0.31, 0.58, 1, 0.53, 0.29, 0.15, 1, 0.46, 0.06, 0.27, 1, 0.16, 0.12, 0.45, 1],
    colorInterpPeriod: 100,
    lightOffset: -0.1,
    saturateOffset: 0.2,
    pointOffset: 0.1,
  },
  OS2_PAD_LIGHT: {
    points: [0.67, 0.37, 0.88, 0.54, 0.66, 1, 0.37, 0.71, 0.68, 0.28, 0.26, 0.62],
    colors1: [0.57, 0.76, 0.98, 1, 0.98, 0.85, 0.68, 1, 0.98, 0.75, 0.93, 0.95, 0.73, 0.7, 0.98, 0.9],
    colors2: [0.57, 0.76, 0.98, 1, 0.98, 0.85, 0.68, 1, 0.98, 0.75, 0.93, 0.95, 0.73, 0.7, 0.98, 0.9],
    colors3: [0.57, 0.76, 0.98, 1, 0.98, 0.85, 0.68, 1, 0.98, 0.75, 0.93, 0.95, 0.73, 0.7, 0.98, 0.9],
    colorInterpPeriod: 100,
    lightOffset: 0.1,
    saturateOffset: 0,
    pointOffset: 0.1,
  },
  OS2_PAD_DARK: {
    points: [0.55, 0.42, 1, 0.56, 0.75, 1, 0.4, 0.59, 0.71, 0.43, 0.09, 0.75],
    colors1: [0, 0.31, 0.58, 1, 0.53, 0.29, 0.15, 1, 0.46, 0.06, 0.27, 1, 0.16, 0.12, 0.45, 1],
    colors2: [0, 0.31, 0.58, 1, 0.53, 0.29, 0.15, 1, 0.46, 0.06, 0.27, 1, 0.16, 0.12, 0.45, 1],
    colors3: [0, 0.31, 0.58, 1, 0.53, 0.29, 0.15, 1, 0.46, 0.06, 0.27, 1, 0.16, 0.12, 0.45, 1],
    colorInterpPeriod: 100,
    lightOffset: -0.1,
    saturateOffset: 0.2,
    pointOffset: 0.1,
  },
  OS3_PHONE_LIGHT: {
    points: [0.8, 0.2, 1, 0.8, 0.9, 1, 0.2, 0.9, 1, 0.2, 0.2, 1],
    colors1: [1, 0.9, 0.94, 1, 1, 0.84, 0.89, 1, 0.97, 0.73, 0.82, 1, 0.64, 0.65, 0.98, 1],
    colors2: [0.58, 0.74, 1, 1, 1, 0.9, 0.93, 1, 0.74, 0.76, 1, 1, 0.97, 0.77, 0.84, 1],
    colors3: [0.98, 0.86, 0.9, 1, 0.6, 0.73, 0.98, 1, 0.92, 0.93, 1, 1, 0.56, 0.69, 1, 1],
    colorInterpPeriod: 5,
    lightOffset: 0.1,
    saturateOffset: 0.2,
    pointOffset: 0.2,
  },
  OS3_PHONE_DARK: {
    points: [0.8, 0.2, 1, 0.8, 0.9, 1, 0.2, 0.9, 1, 0.2, 0.2, 1],
    colors1: [0.2, 0.06, 0.88, 0.4, 0.3, 0.14, 0.55, 0.5, 0, 0.64, 0.96, 0.5, 0.11, 0.16, 0.83, 0.4],
    colors2: [0.07, 0.15, 0.79, 0.5, 0.62, 0.21, 0.67, 0.5, 0.06, 0.25, 0.84, 0.5, 0, 0.2, 0.78, 0.5],
    colors3: [0.58, 0.3, 0.74, 0.4, 0.27, 0.18, 0.6, 0.5, 0.66, 0.26, 0.62, 0.5, 0.12, 0.16, 0.7, 0.6],
    colorInterpPeriod: 8,
    lightOffset: 0,
    saturateOffset: 0.17,
    pointOffset: 0.4,
  },
  OS3_PAD_LIGHT: {
    points: [0.8, 0.2, 1, 0.8, 0.9, 1, 0.2, 0.9, 1, 0.2, 0.2, 1],
    colors1: [0.99, 0.77, 0.86, 1, 0.74, 0.76, 1, 1, 0.72, 0.74, 1, 1, 0.98, 0.76, 0.8, 1],
    colors2: [0.66, 0.75, 1, 1, 1, 0.86, 0.91, 1, 0.74, 0.76, 1, 1, 0.97, 0.77, 0.84, 1],
    colors3: [0.97, 0.79, 0.85, 1, 0.65, 0.68, 0.98, 1, 0.66, 0.77, 1, 1, 0.72, 0.73, 0.98, 1],
    colorInterpPeriod: 7,
    lightOffset: 0.1,
    saturateOffset: 0.2,
    pointOffset: 0.2,
  },
  OS3_PAD_DARK: {
    points: [0.8, 0.2, 1, 0.8, 0.9, 1, 0.2, 0.9, 1, 0.2, 0.2, 1],
    colors1: [0.66, 0.26, 0.62, 0.4, 0.06, 0.25, 0.84, 0.5, 0, 0.64, 0.96, 0.5, 0.14, 0.18, 0.55, 0.5],
    colors2: [
      0.07, 0.15, 0.79, 0.5, 0.11, 0.16, 0.83, 0.5, 0.06, 0.25, 0.84, 0.5, 0.66, 0.26, 0.62, 0.5,
    ],
    colors3: [0.58, 0.3, 0.74, 0.5, 0.11, 0.16, 0.83, 0.5, 0.66, 0.26, 0.62, 0.5, 0.27, 0.18, 0.6, 0.6],
    colorInterpPeriod: 7,
    lightOffset: 0,
    saturateOffset: 0,
    pointOffset: 0.2,
  },
};
const fragment = `precision highp float;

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
        vec2 i = floor(x); vec2 f = fract(x);

        float a = hash(i); float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0)); float d = hash(i + vec2(1.0, 1.0));

        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
    }

    float gradientNoise(in vec2 uv) {
        return fract(52.9829189 * fract(dot(uv, vec2(0.06711056, 0.00583715))));
    }

    vec4 background(vec2 fragCoord){
        vec2 vUv = fragCoord/uResolution;
        vUv.y = 1.0-vUv.y;
        vec2 uv = vUv;
        uv -= vec2(0., uTranslateY);
        uv.xy -= uBound.xy;
        uv.xy /= uBound.zw;

        vec4 color = vec4(0.0);
        float noiseValue = perlin(vUv * uNoiseScale + vec2(-uAnimTime, -uAnimTime));

        for (int i = 0; i < 4; i++){
            vec4 pointColor = uColors[i];
            pointColor.rgb *= pointColor.a;
            vec2 point = uPointsAnim[i];
            float rad = uPoints[i].z * uPointRadiusMulti;

            float d = distance(uv, point);
            float pct = 1. - smoothstep(0., rad, d);
            color.rgb = mix(color.rgb, pointColor.rgb, pct);
            color.a = mix(color.a, pointColor.a, pct);
        }

        float oppositeNoise = smoothstep(0., 1., noiseValue);
        color.rgb /= max(color.a, 0.00001);
        vec3 hsv = rgb2hsv(color.rgb);
        hsv.y = mix(hsv.y, 0.0, oppositeNoise * uSaturateOffset);
        color.rgb = hsv2rgb(hsv);
        color.rgb += oppositeNoise * uLightOffset;

        color.a = clamp(color.a, 0., 1.);
        color.a *= uAlphaMulti;

        color += (10.0 / 255.0) * gradientNoise(fragCoord.xy) - (5.0 / 255.0);
        return vec4(color.rgb * color.a, color.a);
    }

void main() { gl_FragColor = background(vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y)); }`;

export function BlurBackground({
  dark,
  os3,
  dynamic,
}: {
  dark: boolean;
  os3: boolean;
  dynamic: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const gl = el.getContext("webgl", { preserveDrawingBuffer: true });
    if (!gl) return;
    const program = gl.createProgram()!;
    function attach(type: number, src: string) {
      const shader = gl!.createShader(type)!;
      gl!.shaderSource(shader, src);
      gl!.compileShader(shader);
      gl!.attachShader(program, shader);
      gl!.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}");
    attach(gl.FRAGMENT_SHADER, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn(gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const vertex = gl.getAttribLocation(program, "p");
    gl.vertexAttribPointer(vertex, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(vertex);
    const uniform = (key: string) => gl.getUniformLocation(program, "u" + key);
    gl.uniform1f(uniform("NoiseScale"), 1.5);
    gl.uniform1f(uniform("AlphaMulti"), 1);
    gl.uniform1f(uniform("PointRadiusMulti"), 1);
    const colors = new Float32Array(16),
      points = new Float32Array(8);
    const timeLoc = uniform("AnimTime"),
      colorLoc = uniform("Colors[0]"),
      pointLoc = uniform("PointsAnim[0]");
    let frame = 0;
    const origin = performance.now();
    function resize() {
      const pad = innerWidth >= 840 || (innerWidth >= 600 && innerHeight / innerWidth < 1.2);
      const preset =
        presets[
          `${os3 ? "OS3" : "OS2"}_${pad ? "PAD" : "PHONE"}_${dark ? "DARK" : "LIGHT"}` as keyof typeof presets
        ];
      el.width = Math.max(1, Math.round(el.clientWidth * devicePixelRatio));
      el.height = Math.max(1, Math.round(el.clientHeight * devicePixelRatio));
      const aspect = el.width / el.height;
      gl!.viewport(0, 0, el.width, el.height);
      gl!.uniform2f(uniform("Resolution"), el.width, el.height);
      gl!.uniform4f(
        uniform("Bound"),
        0,
        aspect > 1 ? 0.6 - aspect / 2 : 0.2,
        1,
        aspect > 1 ? aspect : 0.8,
      );
      gl!.uniform3fv(uniform("Points[0]"), preset.points);
      gl!.uniform1f(uniform("LightOffset"), preset.lightOffset);
      gl!.uniform1f(uniform("SaturateOffset"), preset.saturateOffset);
      const cycle = [preset.colors2, preset.colors1, preset.colors2, preset.colors3];
      function draw(now: number) {
        const t = dynamic ? (now - origin) / 1000 : 0;
        const hold = preset.colorInterpPeriod / 2;
        const stage = Math.floor(t / (hold + 1.5));
        const x = Math.max(0, (t % (hold + 1.5)) - hold) * Math.sqrt(35);
        const w = Math.sqrt(1 - 0.9 ** 2);
        const mix = 1 - Math.exp(-0.9 * x) * (Math.cos(w * x) + (0.9 / w) * Math.sin(w * x));
        for (let i = 0; i < 16; i++)
          colors[i] = cycle[stage % 4][i] * (1 - mix) + cycle[(stage + 1) % 4][i] * mix;
        for (let i = 0; i < 4; i++) {
          const y = preset.points[i * 3 + 1];
          points[i * 2] = preset.points[i * 3] + Math.sin(t + y) * preset.pointOffset;
          points[i * 2 + 1] = y + Math.cos(t + points[i * 2]) * preset.pointOffset;
        }
        gl!.uniform1f(timeLoc, t);
        gl!.uniform2fv(pointLoc, points);
        gl!.uniform4fv(colorLoc, colors);
        gl!.drawArrays(gl!.TRIANGLES, 0, 3);
        if (dynamic) frame = requestAnimationFrame(draw);
      }
      cancelAnimationFrame(frame);
      draw(performance.now());
    }
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    window.addEventListener("resize", resize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [dark, os3, dynamic]);
  return <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full bg-[var(--miuix-surface)]" />;
}
