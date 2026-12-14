import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';

const M = 400; // viewBox size
const P = 36; // frame inset
const F = M - 2 * P;

// Wobbly rings around (cx, cy). Used only when WebGL2 is unavailable.
function rings(cx: number, cy: number, step: number, n: number) {
  return Array.from({ length: n }, (_, k) => {
    const r = (k + 1) * step;
    let d = '';
    for (let a = 0; a <= 64; a++) {
      const t = (a / 64) * Math.PI * 2;
      const rr = r * (1 + 0.12 * Math.sin(3 * t + (k + 1) * 0.7) + 0.06 * Math.sin(5 * t - (k + 1) * 0.4));
      d += `${a ? 'L' : 'M'}${(cx + rr * Math.cos(t)).toFixed(1)} ${(cy + rr * Math.sin(t)).toFixed(1)}`;
    }
    return d + 'Z';
  });
}
const FALLBACK = rings(0, 0, 17.5, 18);

const FS = `#version 300 es
precision highp float;
uniform vec2 res, pin, lag; uniform float t, P; uniform vec4 ink;
out vec4 o;
void main() {
  vec2 uv = gl_FragCoord.xy / res; uv.y = 1. - uv.y;
  vec2 q = abs(uv - .5) - (.5 - P) + .02;
  float box = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .02;
  if (box > 0.) { o = vec4(0); return; }
  vec2 p = uv - mix(pin, lag, clamp(length(uv - pin) * 1.8, 0., 1.));
  float a = atan(p.y, p.x), r = length(p);
  r *= 1. + .12 * sin(3. * a + t * .25 + r * 4.) + .06 * sin(5. * a - t * .18);
  float f = r * 22., e = abs(fract(f + .5) - .5);
  float al = ink.a * (1. - smoothstep(0., fwidth(f) * 1.2, e)) * smoothstep(0., .004, -box);
  o = vec4(ink.rgb * al, al);
}`;

export function ContourMap() {
  const [pin, setPin] = useState<[number, number]>([0.5, 0.5]);
  const [gl, setGl] = useState(false);
  const pinRef = useRef(pin);
  const canvas = useRef<HTMLCanvasElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const dragging = useRef(false);
  useEffect(() => { pinRef.current = pin; }, [pin]);

  // Live shader: the inner rings follow the pin at once, the outer ones ease after it.
  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext('webgl2');
    if (!cv || !ctx) return;
    const sh = (type: number, src: string) => { const s = ctx.createShader(type)!; ctx.shaderSource(s, src); ctx.compileShader(s); return s; };
    const prog = ctx.createProgram();
    ctx.attachShader(prog, sh(ctx.VERTEX_SHADER, '#version 300 es\nin vec2 v;void main(){gl_Position=vec4(v,0,1);}'));
    ctx.attachShader(prog, sh(ctx.FRAGMENT_SHADER, FS));
    ctx.linkProgram(prog);
    if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) return;
    ctx.useProgram(prog);
    ctx.bindBuffer(ctx.ARRAY_BUFFER, ctx.createBuffer());
    ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), ctx.STATIC_DRAW);
    const loc = ctx.getAttribLocation(prog, 'v');
    ctx.enableVertexAttribArray(loc);
    ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);
    const u = Object.fromEntries(['res', 'pin', 'lag', 't', 'P', 'ink'].map((n) => [n, ctx.getUniformLocation(prog, n)]));
    setGl(true);

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const m = (v: number) => P / M + v * (F / M);
    let lag = [...pinRef.current], ink = [0, 0, 0, 0.32], frame = 0, raf = 0, visible = true;
    const tick = (now: number) => {
      if (frame++ % 30 === 0) {
        const c = getComputedStyle(cv).color.match(/[\d.]+/g)!.map(Number);
        ink = [c[0] / 255, c[1] / 255, c[2] / 255, 0.32];
      }
      const d = devicePixelRatio || 1, w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      ctx.viewport(0, 0, w, h);
      const p = pinRef.current;
      lag = still ? [...p] : lag.map((v, i) => v + (p[i] - v) * 0.05); // ponytail: per-frame easing, so it settles faster on 120 Hz screens
      ctx.uniform2f(u.res, w, h);
      ctx.uniform2f(u.pin, m(p[0]), m(p[1]));
      ctx.uniform2f(u.lag, m(lag[0]), m(lag[1]));
      ctx.uniform1f(u.t, still ? 0 : now / 1000);
      ctx.uniform1f(u.P, P / M);
      ctx.uniform4fv(u.ink, ink);
      ctx.drawArrays(ctx.TRIANGLES, 0, 3);
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    // Only animate while the map is on screen.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(cv);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const move = (e: PointerEvent<SVGSVGElement>) => {
    const r = svg.current!.getBoundingClientRect();
    const c = (v: number) => Math.min(1, Math.max(0, v));
    setPin([c((((e.clientX - r.left) / r.width) * M - P) / F), c((((e.clientY - r.top) / r.height) * M - P) / F)]);
  };
  const onKey = (e: KeyboardEvent<SVGGElement>) => {
    const mv = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as Record<string, number[]>)[e.key];
    if (!mv) return;
    e.preventDefault();
    setPin(([x, y]) => [Math.min(1, Math.max(0, x + mv[0] * 0.05)), Math.min(1, Math.max(0, y + mv[1] * 0.05))]);
  };
  const tr = `translate(${P + pin[0] * F} ${P + pin[1] * F})`;

  return (
    <div className="map">
      <canvas ref={canvas} aria-hidden="true" />
      <svg ref={svg} viewBox={`0 0 ${M} ${M}`} role="img" aria-label="Map with four directions: origins left, afterlives right, data up, media down"
        onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e); }}
        onPointerMove={(e) => { if (dragging.current) move(e); }}
        onPointerUp={() => { dragging.current = false; }} onPointerCancel={() => { dragging.current = false; }}>
        <rect className="fr" x={P} y={P} width={F} height={F} rx={8} />
        {!gl && (
          <>
            <clipPath id="mclip"><rect x={P} y={P} width={F} height={F} rx={8} /></clipPath>
            <g clipPath="url(#mclip)"><g transform={tr}>{FALLBACK.map((d) => <path key={d} className="r" d={d} />)}</g></g>
          </>
        )}
        <line className="ax" x1={P} y1={M / 2} x2={M - P} y2={M / 2} />
        <line className="ax" x1={M / 2} y1={P} x2={M / 2} y2={M - P} />
        <text x={M / 2} y={P - 12} textAnchor="middle">Data</text>
        <text x={M / 2} y={M - P + 24} textAnchor="middle">Media</text>
        <text x={P - 10} y={M / 2} textAnchor="middle" transform={`rotate(-90 ${P - 10} ${M / 2})`}>Origins</text>
        <text x={M - P + 10} y={M / 2} textAnchor="middle" transform={`rotate(90 ${M - P + 10} ${M / 2})`}>Afterlives</text>
        <g className="pin" transform={tr} tabIndex={0} role="slider" aria-label="Your position. Arrow keys move it." aria-valuetext={`${Math.round(pin[0] * 100)}% toward afterlives, ${Math.round(pin[1] * 100)}% toward media`} onKeyDown={onKey}>
          <circle className="h" r={22} />
          <circle className="p" r={9} />
        </g>
      </svg>
    </div>
  );
}
