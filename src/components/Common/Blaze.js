import React, { useEffect, useRef, useState } from 'react';

const canvasDimensionLimits = new WeakMap();

function getCanvasPixelRatio(element, context) {
  const scale = (typeof window !== 'undefined' && window.visualViewport?.scale) || 1;
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
  const requested = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, isMobile ? 1.5 : 2) * scale;
  const width = Math.max(element.clientWidth, 1);
  const height = Math.max(element.clientHeight, 1);
  let maxDimension = 8192;
  if (context) {
    let limit = canvasDimensionLimits.get(context);
    if (limit === undefined) {
      limit = Math.min(
        maxDimension,
        context.getParameter(context.MAX_TEXTURE_SIZE),
        context.getParameter(context.MAX_RENDERBUFFER_SIZE),
      );
      canvasDimensionLimits.set(context, limit);
    }
    maxDimension = limit;
  }
  return Math.min(
    requested,
    maxDimension / Math.max(width, height),
    Math.sqrt(16777216 / (width * height)),
  );
}

function createCanvasResizeObserver(onResize) {
  const viewport = typeof window !== 'undefined' ? window.visualViewport : null;
  let frame = 0;
  let disconnected = false;
  const schedule = () => {
    if (frame || disconnected) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      onResize();
    });
  };
  const observer = new ResizeObserver(schedule);
  window.addEventListener('resize', schedule, { passive: true });
  viewport?.addEventListener('resize', schedule, { passive: true });
  return {
    observe(element, options) {
      observer.observe(element, options);
    },
    disconnect() {
      disconnected = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', schedule);
      viewport?.removeEventListener('resize', schedule);
    },
  };
}

function resolveOptions(defaults, options) {
  const resolved = {};
  for (const key of Object.keys(options)) {
    const value = options[key];
    resolved[key] = value === undefined ? defaults[key] : value;
  }
  return resolved;
}

const DEFAULTS = {
  layer: 'background',
  height: 0.85,
  intensity: 0.85,
  colors: ['#020617', '#0b2a6f', '#2563eb', '#60a5fa', '#e0f2fe'],
  glow: 0.65,
  smoke: 0.45,
  sparks: 0.7,
  sparkSize: 1,
  depth: 0.5,
  turbulence: 0.5,
  haze: 0.5,
  scale: 1,
  speed: 1,
  stir: 0.5,
};

const FIRE_RAMP = ['#1a0400', '#7a1404', '#d9480f', '#ff8a2a', '#ffd27a', '#fff6e0'];
const MAX_PARTICLES = 1000;
const STRIDE = 8;
const GLOW_SCALE = 0.4;
const FIELD_CELL = 8;
const STIR_RADIUS = 95;
const WARMUP_SECONDS = 5;

const QUAD_VERT = `#version 300 es
layout(location = 0) in vec2 aPos;
void main () {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const COMMON = `
float hash12 (vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec2 hash22 (vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy);
}

float gnoise (vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash22(i) * 2.0 - 1.0, f);
  float b = dot(hash22(i + vec2(1.0, 0.0)) * 2.0 - 1.0, f - vec2(1.0, 0.0));
  float c = dot(hash22(i + vec2(0.0, 1.0)) * 2.0 - 1.0, f - vec2(0.0, 1.0));
  float d = dot(hash22(i + vec2(1.0, 1.0)) * 2.0 - 1.0, f - vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm3 (vec2 p) {
  float total = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 3; i++) {
    total += gnoise(p) * amplitude;
    p = mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(17.3, 9.1);
    amplitude *= 0.5;
  }
  return 0.5 + total * 1.15;
}

float hotspot (float x, float t, float scale, float seed) {
  float u = x / (320.0 * scale);
  float v = 0.5
    + 0.25 * sin(u * 1.7 + t * 0.21 + seed * 6.283)
    + 0.15 * sin(u * 3.1 - t * 0.17 + seed * 12.1)
    + 0.10 * sin(u * 5.3 + t * 0.33 + seed * 3.7);
  return smoothstep(0.2, 0.8, v);
}
`;

const GLOW_FRAG = `#version 300 es
precision highp float;
out vec4 outColor;
uniform sampler2D uRamp;
uniform vec2 uSize;
uniform vec2 uView;
uniform float uZone;
uniform float uTime;
uniform float uRise;
uniform float uScale;
uniform float uGlow;
uniform float uSmoke;
uniform float uTurbulence;
uniform float uSeed;
uniform float uGain;
uniform sampler2D uField;
uniform float uFieldOn;
${COMMON}
vec3 hue (float t) {
  vec3 c = texture(uRamp, vec2(clamp(t, 0.0, 1.0), 0.5)).rgb;
  return c / max(max(c.r, max(c.g, c.b)), 0.02);
}

void main () {
  vec2 css = gl_FragCoord.xy / uSize * uView;
  float y = max(css.y, 0.0);
  float h = y / uZone;
  if (h > 1.2) {
    outColor = vec4(0.0);
    return;
  }

  vec2 pos = css;
  if (uFieldOn > 0.5) pos += texture(uField, gl_FragCoord.xy / uSize).ba;

  vec2 seed = vec2(uSeed * 31.0, uSeed * 17.0);
  float hot = hotspot(pos.x, uTime, uScale, uSeed);
  float flicker = 0.9 + 0.1 * gnoise(vec2(pos.x / (150.0 * uScale), uTime * 2.2) + seed);
  float base = exp(-y / (uZone * 0.26)) * mix(0.3, 1.0, hot) * flicker;
  float spill = exp(-y / (uZone * 0.7)) * mix(0.55, 1.0, hot) * 0.1;

  float smoke = 0.0;
  if (uSmoke > 0.001) {
    float cell = 340.0 * uScale;
    vec2 p = pos / cell * vec2(1.0, 0.7);
    float climb = uTime * uRise / cell * 0.4;
    float warp = 0.5 + 0.9 * uTurbulence;
    vec2 q = vec2(
      fbm3(p + vec2(0.0, -climb * 0.8) + seed + uTime * 0.015),
      fbm3(p + vec2(5.2, 1.3 - climb * 0.7)));
    float f = fbm3(p + (q - 0.5) * 2.0 * warp + vec2(0.0, -climb));
    float billow = smoothstep(0.42, 0.95, f);
    float lit = exp(-y / (uZone * 0.62));
    smoke = billow * lit * mix(0.55, 1.0, hot) * uSmoke * 1.25;
  }

  float heat = (base * 0.8 + spill) * uGlow + smoke;
  heat *= 1.0 - smoothstep(0.8, 1.2, h);
  vec3 tone = hue(0.27 + 0.36 * clamp(heat * 1.1, 0.0, 1.0));
  outColor = vec4(tone * heat * 0.75 * uGain, 1.0);
}`;

const STIR_FRAG = `#version 300 es
precision highp float;
out vec4 outColor;
uniform sampler2D uField;
uniform vec2 uGrid;
uniform vec2 uView;
uniform float uDt;
uniform float uDrift;
uniform vec4 uSegment;
uniform vec4 uSplat;
void main () {
  vec2 uv = gl_FragCoord.xy / uGrid;
  vec2 css = uv * uView;
  vec2 here = texture(uField, uv).rg;
  vec2 back = (css - (here + vec2(0.0, uDrift)) * uDt) / uView;
  vec4 prev = texture(uField, back);
  vec2 velocity = prev.rg * exp(-uDt * 1.1);
  vec2 offset = (prev.ba - here * uDt) * exp(-uDt * 0.65);
  if (uSplat.w > 0.0) {
    vec2 a = uSegment.xy;
    vec2 ab = uSegment.zw - a;
    float t = clamp(dot(css - a, ab) / max(dot(ab, ab), 0.0001), 0.0, 1.0);
    vec2 r = css - (a + ab * t);
    float r2 = uSplat.z * uSplat.z;
    float g = exp(-dot(r, r) / r2);
    vec2 push = uSplat.xy;
    float swirl = push.x * r.y - push.y * r.x;
    velocity += (push * g + swirl * g * vec2(-2.0 * r.y, 2.0 * r.x) / r2) * uSplat.w;
  }
  velocity = clamp(velocity, vec2(-2400.0), vec2(2400.0));
  offset = clamp(offset, vec2(-180.0), vec2(180.0));
  outColor = vec4(velocity, offset);
}`;

const SPARK_VERT = `#version 300 es
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 aMotion;
layout(location = 2) in vec4 aLook;
uniform vec2 uView;
uniform float uShutter;
out vec2 vLocal;
out float vHalf;
out float vRadius;
out float vBlur;
out float vHeat;
out float vAlpha;
out float vReach;
void main () {
  vec2 velocity = aMotion.zw;
  float speed = length(velocity);
  vec2 dir = speed > 0.001 ? velocity / speed : vec2(0.0, 1.0);
  vec2 across = vec2(-dir.y, dir.x);
  float radius = aLook.x;
  float blur = aLook.y;
  float halfLength = min(0.5 * speed * uShutter, 28.0) * (1.0 - 0.8 * blur);
  float reach = radius * mix(5.0, 1.2, blur);
  vec2 local = aCorner * vec2(halfLength + reach, reach);
  vec2 center = aMotion.xy - dir * halfLength;
  vec2 position = center + dir * local.x + across * local.y;
  vLocal = local;
  vHalf = halfLength;
  vRadius = radius;
  vBlur = blur;
  vHeat = aLook.z;
  vAlpha = aLook.w;
  vReach = reach;
  gl_Position = vec4(position / uView * 2.0 - 1.0, 0.0, 1.0);
}`;

const SPARK_FRAG = `#version 300 es
precision highp float;
in vec2 vLocal;
in float vHalf;
in float vRadius;
in float vBlur;
in float vHeat;
in float vAlpha;
in float vReach;
out vec4 outColor;
uniform sampler2D uRamp;
uniform float uGain;
void main () {
  float along = max(abs(vLocal.x) - vHalf, 0.0);
  float d = length(vec2(along, vLocal.y));
  float r = vRadius;
  float core = exp(-d * d / (r * r * 0.6));
  float halo = exp(-d * d / (r * r * 10.0)) * 0.2 * (1.0 - vBlur);
  float disc = (1.0 - smoothstep(r * 0.72, r, d)) * (0.55 + 0.45 * smoothstep(0.0, r, d));
  float shape = mix(core + halo, disc * 0.42, vBlur) * (1.0 - smoothstep(vReach * 0.7, vReach, d));
  float head = vHalf > 0.01 ? clamp((vLocal.x + vHalf) / (2.0 * vHalf), 0.0, 1.0) : 1.0;
  float trail = mix(0.3, 1.0, head * head);
  float spread = clamp(2.2 * r / (2.2 * r + 2.0 * vHalf), 0.4, 1.0);
  vec3 tint = texture(uRamp, vec2(0.42 + 0.4 * vHeat, 0.5)).rgb;
  tint /= max(max(tint.r, max(tint.g, tint.b)), 0.02);
  outColor = vec4(tint * shape * trail * spread * vAlpha * 5.0 * uGain, 0.0);
}`;

const COMPOSITE_FRAG = `#version 300 es
precision highp float;
out vec4 outColor;
uniform sampler2D uGlowTex;
uniform sampler2D uSparkTex;
uniform vec2 uResolution;
uniform float uIntensity;
uniform float uFrame;
uniform float uGlowGain;
uniform float uSparkGain;
${COMMON}
void main () {
  vec2 px = gl_FragCoord.xy;
  vec2 uv = px / uResolution;
  vec3 glow = texture(uGlowTex, uv).rgb * uGlowGain;
  vec3 sparks = texture(uSparkTex, uv).rgb * uSparkGain;
  vec3 lit = 1.0 - exp(-glow * uIntensity * 1.15);
  vec3 embers = 1.0 - exp(-sparks * uIntensity * 1.15);
  vec3 fire = 1.0 - (1.0 - lit) * (1.0 - embers);
  float dither = (hash12(px + uFrame * vec2(17.0, 59.0)) + hash12(px.yx + uFrame * vec2(41.0, 7.0)) - 1.0) / 255.0;
  fire = clamp(fire + dither, 0.0, 1.0);
  float alpha = max(fire.r, max(fire.g, fire.b));
  outColor = vec4(fire, alpha);
}`;

const colorProbe = { ctx: null };

function readColor(value) {
  if (typeof document === 'undefined') return null;
  if (!colorProbe.ctx) {
    const canvas = document.createElement('canvas');
    canvas.width = 1;
    canvas.height = 1;
    colorProbe.ctx = canvas.getContext('2d', { willReadFrequently: true });
  }
  const ctx = colorProbe.ctx;
  if (!ctx) return null;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = '#000';
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255, a / 255];
}

function toLinear(v) {
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

function toSrgb(v) {
  const c = Math.min(Math.max(v, 0), 1);
  return c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
}

function toOklab([r, g, b]) {
  const lr = toLinear(r);
  const lg = toLinear(g);
  const lb = toLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function fromOklab([L, A, B]) {
  const l = Math.pow(L + 0.3963377774 * A + 0.2158037573 * B, 3);
  const m = Math.pow(L - 0.1055613458 * A - 0.0638541728 * B, 3);
  const s = Math.pow(L - 0.0894841775 * A - 1.291485548 * B, 3);
  return [
    toSrgb(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    toSrgb(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    toSrgb(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

function buildBlazeRamp(colors, size = 256) {
  const stops = (colors && colors.length ? colors : FIRE_RAMP).map((color) => {
    const parsed = readColor(color);
    return toOklab(parsed ? [parsed[0], parsed[1], parsed[2]] : [1, 1, 1]);
  });
  if (stops.length === 1) stops.push(stops[0]);
  const data = new Uint8Array(size * 4);
  for (let i = 0; i < size; i++) {
    const x = (i / (size - 1)) * (stops.length - 1);
    const index = Math.min(Math.floor(x), stops.length - 2);
    const f = x - index;
    const a = stops[index];
    const b = stops[index + 1];
    const rgb = fromOklab([
      a[0] + (b[0] - a[0]) * f,
      a[1] + (b[1] - a[1]) * f,
      a[2] + (b[2] - a[2]) * f,
    ]);
    data[i * 4] = Math.round(rgb[0] * 255);
    data[i * 4 + 1] = Math.round(rgb[1] * 255);
    data[i * 4 + 2] = Math.round(rgb[2] * 255);
    data[i * 4 + 3] = 255;
  }
  return data;
}

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max);
}

function smoothstep(e0, e1, x) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

function blazeHotspot(x, t, scale, seed) {
  const u = x / (320 * scale);
  const v =
    0.5 +
    0.25 * Math.sin(u * 1.7 + t * 0.21 + seed * 6.283) +
    0.15 * Math.sin(u * 3.1 - t * 0.17 + seed * 12.1) +
    0.1 * Math.sin(u * 5.3 + t * 0.33 + seed * 3.7);
  return smoothstep(0.2, 0.8, v);
}

function createNoise(seed) {
  const perm = new Uint8Array(512);
  const table = new Uint8Array(256);
  for (let i = 0; i < 256; i++) table[i] = i;
  let state = Math.floor(seed * 2147483646) + 1;
  for (let i = 255; i > 0; i--) {
    state = (state * 16807) % 2147483647;
    const j = state % (i + 1);
    const swap = table[i];
    table[i] = table[j];
    table[j] = swap;
  }
  for (let i = 0; i < 512; i++) perm[i] = table[i & 255];
  const gx = [1, -1, 1, -1, 1.41, -1.41, 0, 0];
  const gy = [1, 1, -1, -1, 0, 0, 1.41, -1.41];
  return (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const X = xi & 255;
    const Y = yi & 255;
    const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10);
    const v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
    const aa = perm[perm[X] + Y] & 7;
    const ba = perm[perm[X + 1] + Y] & 7;
    const ab = perm[perm[X] + Y + 1] & 7;
    const bb = perm[perm[X + 1] + Y + 1] & 7;
    const n00 = gx[aa] * xf + gy[aa] * yf;
    const n10 = gx[ba] * (xf - 1) + gy[ba] * yf;
    const n01 = gx[ab] * xf + gy[ab] * (yf - 1);
    const n11 = gx[bb] * (xf - 1) + gy[bb] * (yf - 1);
    return n00 + (n10 - n00) * u + (n01 + (n11 - n01) * u - (n00 + (n10 - n00) * u)) * v;
  };
}

function createBlaze(output, options) {
  const config = { ...DEFAULTS, ...resolveOptions(DEFAULTS, options) };
  const gl = output.getContext('webgl2', {
    alpha: true,
    depth: false,
    stencil: false,
    antialias: false,
    premultipliedAlpha: true,
  });
  if (!gl || gl.isContextLost()) return null;

  let destroyed = false;
  const floatTargets = Boolean(
    gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'),
  );
  const glowGain = floatTargets ? 1 : 0.5;
  const sparkGain = floatTargets ? 1 : 0.25;

  const shaders = [];
  const programs = [];

  function compile(type, text) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, text);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const msg = gl.getShaderInfoLog(shader) || 'Shader error';
      gl.deleteShader(shader);
      throw new Error(msg);
    }
    return shader;
  }

  function link(vert, frag) {
    const vs = compile(gl.VERTEX_SHADER, vert);
    const fs = compile(gl.FRAGMENT_SHADER, frag);
    shaders.push(vs, fs);
    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const msg = gl.getProgramInfoLog(program) || 'Program link error';
      gl.deleteProgram(program);
      throw new Error(msg);
    }
    const uniforms = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i++) {
      const info = gl.getActiveUniform(program, i);
      uniforms[info.name] = gl.getUniformLocation(program, info.name);
    }
    programs.push(program);
    return { program, uniforms };
  }

  const glowPass = link(QUAD_VERT, GLOW_FRAG);
  const stirPass = link(QUAD_VERT, STIR_FRAG);
  const sparkPass = link(SPARK_VERT, SPARK_FRAG);
  const compositePass = link(QUAD_VERT, COMPOSITE_FRAG);

  const corners = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
  const quadVao = gl.createVertexArray();
  gl.bindVertexArray(quadVao);
  const quadBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, corners, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const sparkVao = gl.createVertexArray();
  gl.bindVertexArray(sparkVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const instanceBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, MAX_PARTICLES * STRIDE * 4, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 4, gl.FLOAT, false, STRIDE * 4, 0);
  gl.vertexAttribDivisor(1, 1);
  gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(2, 4, gl.FLOAT, false, STRIDE * 4, 16);
  gl.vertexAttribDivisor(2, 1);
  gl.bindVertexArray(null);

  function createTexture() {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
    return tex;
  }

  function createTarget() {
    return { texture: createTexture(), framebuffer: gl.createFramebuffer(), width: 0, height: 0 };
  }

  function sizeTarget(target, width, height) {
    if (target.width === width && target.height === height) return;
    target.width = width;
    target.height = height;
    gl.bindTexture(gl.TEXTURE_2D, target.texture);
    if (floatTargets) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.HALF_FLOAT, null);
    } else {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target.texture, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  const glowTarget = createTarget();
  const fieldTargets = [createTarget(), createTarget()];
  let fieldIndex = 0;
  const sparkTarget = createTarget();
  const rampTexture = createTexture();

  let rampKey = null;
  function syncRamp() {
    const key = (config.colors || []).join(',');
    if (key === rampKey) return;
    rampKey = key;
    gl.bindTexture(gl.TEXTURE_2D, rampTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, buildBlazeRamp(config.colors));
  }

  let dpr = 1;
  const cssWidth = () => Math.max(output.clientWidth, 1);
  const zoneCss = () => Math.max(output.clientHeight * clamp(config.height, 0.05, 1), 60);
  const riseSpeed = () => 110;
  const scaleVal = () => Math.max(config.scale, 0.2);

  function syncCanvasSize() {
    dpr = getCanvasPixelRatio(output, gl);
    const width = Math.max(1, Math.round(output.clientWidth * dpr));
    const height = Math.max(1, Math.round(output.clientHeight * dpr));
    if (output.width !== width || output.height !== height) {
      output.width = width;
      output.height = height;
    }
    sizeTarget(
      glowTarget,
      Math.min(1024, Math.max(1, Math.ceil(output.clientWidth * GLOW_SCALE))),
      Math.min(1024, Math.max(1, Math.ceil(output.clientHeight * GLOW_SCALE))),
    );
    if (floatTargets) {
      for (const target of fieldTargets) {
        sizeTarget(
          target,
          Math.min(256, Math.max(1, Math.ceil(output.clientWidth / FIELD_CELL))),
          Math.min(256, Math.max(1, Math.ceil(output.clientHeight / FIELD_CELL))),
        );
      }
    }
    const sparkScale = Math.min(1, 2 / dpr);
    sizeTarget(
      sparkTarget,
      Math.min(4096, Math.max(1, Math.round(width * sparkScale))),
      Math.min(4096, Math.max(1, Math.round(height * sparkScale))),
    );
  }

  syncRamp();
  syncCanvasSize();

  const seed = Math.random();
  const noise = createNoise(seed);
  let elapsed = 0;
  let frameIndex = 0;
  const stir = { x: 0, y: 0, vx: 0, vy: 0, presence: 0, target: 0, lastX: 0, lastY: 0, lastTime: 0, debt: 0, frameX: 0, frameY: 0 };
  const splat = { fromX: 0, fromY: 0, toX: 0, toY: 0, vx: 0, vy: 0, amount: 0 };
  let fieldDt = 0;

  const px = new Float32Array(MAX_PARTICLES);
  const py = new Float32Array(MAX_PARTICLES);
  const pvx = new Float32Array(MAX_PARTICLES);
  const pvy = new Float32Array(MAX_PARTICLES);
  const page = new Float32Array(MAX_PARTICLES);
  const plife = new Float32Array(MAX_PARTICLES);
  const psize = new Float32Array(MAX_PARTICLES);
  const pdepth = new Float32Array(MAX_PARTICLES);
  const pphase = new Float32Array(MAX_PARTICLES);
  const fields = [px, py, pvx, pvy, page, plife, psize, pdepth, pphase];
  const instances = new Float32Array(MAX_PARTICLES * STRIDE);
  let count = 0;
  let instanceCount = 0;
  let spawnDebt = 0;

  function spawn(x0, y0, vx0 = 0, vy0 = 0) {
    if (count >= MAX_PARTICLES) return;
    const width = cssWidth();
    const zone = zoneCss();
    const rise = riseSpeed();
    let x = x0 ?? 0;
    if (x0 === undefined) {
      for (let tries = 0; tries < 6; tries++) {
        x = Math.random() * width;
        if (Math.random() < 0.15 + 0.85 * blazeHotspot(x, elapsed, scaleVal(), seed)) break;
      }
    }
    const y = y0 ?? (Math.random() < 0.6 ? -Math.random() * 12 : Math.random() * zone * 0.3);
    const depth = clamp(config.depth, 0, 1);
    const near = depth * 0.08;
    const far = 0.1 + depth * 0.3;
    const roll = Math.random();
    const z = roll < near ? 0.86 + Math.random() * 0.14 : roll < near + far ? Math.random() * 0.3 : 0.32 + Math.random() * 0.46;
    const i = count++;
    px[i] = x;
    py[i] = y;
    pvx[i] = vx0 + (Math.random() - 0.5) * 24;
    pvy[i] = vy0 + rise * (0.45 + Math.random() * 0.5);
    page[i] = 0;
    plife[i] = clamp((zone / rise) * (0.3 + Math.random() * 0.75), 0.6, 8);
    psize[i] = 0.6 + Math.random() * 0.9;
    pdepth[i] = z;
    pphase[i] = Math.random();
  }

  function kill(i) {
    const last = --count;
    if (i === last) return;
    for (const f of fields) f[i] = f[last];
  }

  function potential(x, y, t) {
    return noise(x, y) + 0.5 * noise(x * 2.03 + 5.3 + t * 0.11, y * 2.03 - 1.7);
  }

  const flow = { x: 0, y: 0 };
  function sampleFlow(x, y, t) {
    const s = 1 / (240 * scaleVal());
    const X = x * s;
    const Y = y * s - t * 0.16;
    const e = 0.02;
    flow.x = (potential(X, Y + e, t) - potential(X, Y - e, t)) / (2 * e);
    flow.y = -(potential(X + e, Y, t) - potential(X - e, Y, t)) / (2 * e);
  }

  function prepareSplat(delta) {
    const strength = stir.presence * clamp(config.stir, 0, 1);
    const jump = Math.hypot(stir.x - stir.frameX, stir.y - stir.frameY) > 240;
    splat.fromX = jump ? stir.x : stir.frameX;
    splat.fromY = jump ? stir.y : stir.frameY;
    splat.toX = stir.x;
    splat.toY = stir.y;
    splat.vx = stir.vx;
    splat.vy = stir.vy;
    splat.amount = strength > 0.005 ? strength * delta * 6 : 0;
    stir.frameX = stir.x;
    stir.frameY = stir.y;
  }

  function simulate(dt) {
    const width = cssWidth();
    const zone = zoneCss();
    const rise = riseSpeed();
    const amount = clamp(config.sparks, 0, 1);
    const target = Math.pow(amount, 1.5) * (width / 1440) * 180;
    const meanLife = clamp((zone / rise) * 0.68, 0.6, 8);
    spawnDebt += (target / meanLife) * dt;
    while (spawnDebt >= 1) {
      spawn();
      spawnDebt -= 1;
    }

    const swirl = clamp(config.turbulence, 0, 1) * 95;
    const ease = 1 - Math.exp(-dt * 1.6);
    const stirRadius = STIR_RADIUS * Math.pow(scaleVal(), 0.5);
    const r2 = stirRadius * stirRadius;
    const segX = splat.toX - splat.fromX;
    const segY = splat.toY - splat.fromY;
    const segLength = Math.max(segX * segX + segY * segY, 0.0001);

    for (let i = count - 1; i >= 0; i--) {
      page[i] += dt;
      const x = px[i];
      const y = py[i];
      if (page[i] >= plife[i] || y > zone * 1.2 || y < -60 || x < -60 || x > width + 60) {
        kill(i);
        continue;
      }
      const heat = 1 - page[i] / plife[i];
      const parallax = 0.55 + 0.8 * pdepth[i];
      sampleFlow(x, y, elapsed);
      const flutter = Math.sin(elapsed * (1.3 + 1.7 * pphase[i]) + pphase[i] * 31) * 42 * (0.4 + heat);
      const tx = (flow.x * swirl + flutter) * parallax;
      const ty = (rise * (0.35 + 0.75 * heat) + flow.y * swirl) * parallax;
      pvx[i] += (tx - pvx[i]) * ease;
      pvy[i] += (ty - pvy[i]) * ease;
      if (splat.amount > 0) {
        const t = clamp(((x - splat.fromX) * segX + (y - splat.fromY) * segY) / segLength, 0, 1);
        const rx = x - (splat.fromX + segX * t);
        const ry = y - (splat.fromY + segY * t);
        const d2 = rx * rx + ry * ry;
        if (d2 < r2 * 9) {
          const g = Math.exp(-d2 / r2) * splat.amount * (0.6 + 0.6 * pdepth[i]);
          const twist = splat.vx * ry - splat.vy * rx;
          pvx[i] += (splat.vx - (twist * 2 * ry) / r2) * g;
          pvy[i] += (splat.vy + (twist * 2 * rx) / r2) * g;
        }
      }
      px[i] = x + pvx[i] * dt;
      py[i] = y + pvy[i] * dt;
    }
  }

  function pack() {
    const zone = zoneCss();
    const size = Math.max(config.sparkSize, 0.2);
    let n = 0;
    for (let i = 0; i < count; i++) {
      const heat = clamp(1 - page[i] / plife[i], 0, 1);
      const z = pdepth[i];
      const blur = z > 0.84 ? (z - 0.84) / 0.16 : 0;
      const flicker = 0.72 + 0.28 * Math.sin(elapsed * (7 + 9 * pphase[i]) + pphase[i] * 40);
      const alpha =
        Math.min(page[i] / 0.25, 1) *
        (1 - smoothstep(zone * 0.85, zone * 1.15, py[i])) *
        Math.pow(heat, 1.2) *
        flicker *
        (0.45 + 0.55 * z) *
        (1 - 0.7 * blur);
      if (alpha < 0.004) continue;
      const o = n * STRIDE;
      instances[o] = px[i];
      instances[o + 1] = py[i];
      instances[o + 2] = pvx[i];
      instances[o + 3] = pvy[i];
      instances[o + 4] = 1.6 * size * psize[i] * (0.55 + 0.6 * z) * (1 + blur * 4) * (0.65 + 0.35 * heat);
      instances[o + 5] = blur;
      instances[o + 6] = heat;
      instances[o + 7] = alpha;
      n++;
    }
    instanceCount = n;
  }

  function render() {
    const viewWidth = cssWidth();
    const viewHeight = Math.max(output.clientHeight, 1);
    const zone = zoneCss();

    gl.bindVertexArray(quadVao);
    let u = stirPass.uniforms;
    if (floatTargets && fieldDt > 0) {
      const from = fieldTargets[fieldIndex];
      const to = fieldTargets[1 - fieldIndex];
      gl.useProgram(stirPass.program);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, from.texture);
      gl.uniform1i(u.uField, 0);
      gl.uniform2f(u.uGrid, to.width, to.height);
      gl.uniform2f(u.uView, viewWidth, viewHeight);
      gl.uniform1f(u.uDt, fieldDt);
      gl.uniform1f(u.uDrift, riseSpeed() * 0.55);
      gl.uniform4f(u.uSegment, splat.fromX, splat.fromY, splat.toX, splat.toY);
      gl.uniform4f(u.uSplat, splat.vx, splat.vy, STIR_RADIUS * Math.pow(scaleVal(), 0.5), splat.amount);
      gl.bindFramebuffer(gl.FRAMEBUFFER, to.framebuffer);
      gl.viewport(0, 0, to.width, to.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      fieldIndex = 1 - fieldIndex;
    }

    gl.useProgram(glowPass.program);
    u = glowPass.uniforms;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, rampTexture);
    gl.uniform1i(u.uRamp, 0);
    gl.uniform2f(u.uSize, glowTarget.width, glowTarget.height);
    gl.uniform2f(u.uView, viewWidth, viewHeight);
    gl.uniform1f(u.uZone, zone);
    gl.uniform1f(u.uTime, elapsed);
    gl.uniform1f(u.uRise, riseSpeed());
    gl.uniform1f(u.uScale, scaleVal());
    gl.uniform1f(u.uGlow, clamp(config.glow, 0, 1));
    gl.uniform1f(u.uSmoke, clamp(config.smoke, 0, 1));
    gl.uniform1f(u.uTurbulence, clamp(config.turbulence, 0, 1));
    gl.uniform1f(u.uSeed, seed);
    gl.uniform1f(u.uGain, glowGain);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, fieldTargets[fieldIndex].texture);
    gl.uniform1i(u.uField, 1);
    gl.uniform1f(u.uFieldOn, floatTargets ? 1 : 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, glowTarget.framebuffer);
    gl.viewport(0, 0, glowTarget.width, glowTarget.height);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    gl.bindFramebuffer(gl.FRAMEBUFFER, sparkTarget.framebuffer);
    gl.viewport(0, 0, sparkTarget.width, sparkTarget.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (instanceCount > 0) {
      gl.bindVertexArray(sparkVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, instances, 0, instanceCount * STRIDE);
      gl.useProgram(sparkPass.program);
      u = sparkPass.uniforms;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, rampTexture);
      gl.uniform1i(u.uRamp, 0);
      gl.uniform2f(u.uView, viewWidth, viewHeight);
      gl.uniform1f(u.uShutter, 0.045);
      gl.uniform1f(u.uGain, sparkGain);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, instanceCount);
      gl.disable(gl.BLEND);
      gl.bindVertexArray(quadVao);
    }

    gl.useProgram(compositePass.program);
    u = compositePass.uniforms;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, glowTarget.texture);
    gl.uniform1i(u.uGlowTex, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, sparkTarget.texture);
    gl.uniform1i(u.uSparkTex, 1);
    gl.uniform2f(u.uResolution, output.width, output.height);
    gl.uniform1f(u.uIntensity, clamp(config.intensity, 0, 1));
    gl.uniform1f(u.uFrame, frameIndex % 1024);
    gl.uniform1f(u.uGlowGain, 1 / glowGain);
    gl.uniform1f(u.uSparkGain, 1 / sparkGain);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, output.width, output.height);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindVertexArray(null);
  }

  let raf = 0;
  let lastTime = performance.now();
  let running = false;
  let visible = true;
  let warm = true;

  function warmUp() {
    const step = 1 / 30;
    for (let t = 0; t < WARMUP_SECONDS; t += step) {
      elapsed += step;
      simulate(step);
    }
    warm = false;
  }

  function frame(now) {
    if (destroyed) return;
    if (!visible) {
      running = false;
      return;
    }
    const delta = Math.min((now - lastTime) / 1000, 1 / 30);
    lastTime = now;
    if (warm) warmUp();
    const fade = 1 - Math.exp(-delta * 3);
    stir.presence += (stir.target - stir.presence) * fade;
    const damping = Math.exp(-delta * 4);
    stir.vx *= damping;
    stir.vy *= damping;
    const dt = delta * Math.max(config.speed, 0);
    elapsed += dt;
    frameIndex += 1;
    prepareSplat(delta);
    fieldDt = Math.max(dt, 0.001);
    simulate(dt);
    pack();
    render();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (destroyed || running || !visible) return;
    running = true;
    lastTime = performance.now();
    raf = requestAnimationFrame(frame);
  }

  start();

  let outputRect = output.getBoundingClientRect();
  const refreshOutputRect = () => {
    outputRect = output.getBoundingClientRect();
  };

  const observer = createCanvasResizeObserver(() => {
    refreshOutputRect();
    syncCanvasSize();
    start();
  });
  observer.observe(output);
  window.addEventListener('resize', refreshOutputRect, { passive: true });
  window.addEventListener('scroll', refreshOutputRect, { capture: true, passive: true });

  let intersecting = true;
  function syncVisibility() {
    visible = intersecting && document.visibilityState !== 'hidden';
    if (visible) start();
    else if (running) {
      cancelAnimationFrame(raf);
      running = false;
    }
  }
  const intersection = new IntersectionObserver((entries) => {
    intersecting = entries[entries.length - 1]?.isIntersecting ?? true;
    syncVisibility();
  });
  document.addEventListener('visibilitychange', syncVisibility);
  intersection.observe(output);

  function onPointerMove(event) {
    const x = event.clientX - outputRect.left;
    const y = outputRect.height - (event.clientY - outputRect.top);
    const inside = x >= 0 && x <= outputRect.width && y >= -40 && y <= zoneCss() * 1.2;
    const now = performance.now() / 1000;
    if (inside && stir.target > 0) {
      const dt = Math.max(now - stir.lastTime, 1 / 240);
      stir.vx += (clamp((x - stir.lastX) / dt, -1600, 1600) - stir.vx) * 0.35;
      stir.vy += (clamp((y - stir.lastY) / dt, -1600, 1600) - stir.vy) * 0.35;
    }
    stir.x = x;
    stir.y = y;
    stir.lastX = x;
    stir.lastY = y;
    stir.lastTime = now;
    stir.target = inside ? 1 : 0;
  }

  function onPointerLeave() {
    stir.target = 0;
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onPointerLeave, { passive: true });

  return {
    setOptions(next) {
      Object.assign(config, resolveOptions(DEFAULTS, next));
      syncRamp();
      start();
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('resize', refreshOutputRect);
      window.removeEventListener('scroll', refreshOutputRect, true);
      intersection.disconnect();
      document.removeEventListener('visibilitychange', syncVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      for (const target of [glowTarget, sparkTarget, ...fieldTargets]) {
        gl.deleteTexture(target.texture);
        gl.deleteFramebuffer(target.framebuffer);
      }
      gl.deleteTexture(rampTexture);
      for (const program of programs) gl.deleteProgram(program);
      for (const shader of shaders) gl.deleteShader(shader);
      gl.deleteBuffer(quadBuffer);
      gl.deleteBuffer(instanceBuffer);
      gl.deleteVertexArray(quadVao);
      gl.deleteVertexArray(sparkVao);
    },
  };
}

export default function Blaze({ children, fixed = false, className, style, ...options }) {
  const outputRef = useRef(null);
  const instanceRef = useRef(null);
  const [initialOptions] = useState(options);

  useEffect(() => {
    const output = outputRef.current;
    if (!output) return undefined;
    try {
      instanceRef.current = createBlaze(output, initialOptions);
    } catch {
      instanceRef.current = null;
    }
    return () => {
      instanceRef.current?.destroy();
      instanceRef.current = null;
    };
  }, [initialOptions]);

  useEffect(() => {
    instanceRef.current?.setOptions(options);
  });

  if (fixed) {
    return (
      <div
        className={className}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 50,
          pointerEvents: 'none',
          isolation: 'isolate',
          ...style,
        }}
      >
        <canvas
          ref={outputRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        isolation: 'isolate',
        overflow: 'hidden',
        ...style,
      }}
    >
      <canvas
        ref={outputRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, width: '100%' }}>
        {children}
      </div>
    </div>
  );
}
