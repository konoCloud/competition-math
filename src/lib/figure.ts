// Turns a small figure description (in a problem's YAML) into an SVG diagram
// at build time. Points can be given as coordinates or built from other points,
// so figures stay accurate when they are drawn to scale.
//
// figure:
//   triangle: [14, 15, 13]      # optional: A, B, C with BC = 14, CA = 15, AB = 13
//   points:
//     O: [0, 0]                 # coordinates
//     D: on B C 0.4             # B + 0.4 (C - B)
//     M: mid A C                # midpoint
//     P: meet A D B E           # intersection of lines AD and BE
//     H: foot A B C             # foot of the perpendicular from A to line BC
//     T: circ O 5 120           # point on the circle centered O, radius 5, at 120 degrees
//     _X: [1, 2]                # a leading underscore hides the label
//   draw:
//     - A-B-C-A                 # polyline through named points
//     - ~A-D                    # leading ~ draws it dashed
//     - circle O 5              # circle with center and radius
//     - circle3 A B C           # circle through three points
//     - right A H B             # right-angle mark at H
//     - fill D E F              # shaded polygon
//   labels: { P: s }            # optional label direction: n, s, e, w, ne, nw, se, sw
//   caption: Not drawn to scale

type Pt = [number, number];
export interface FigureSpec {
  triangle?: [number, number, number];
  points?: Record<string, string | number[]>;
  draw?: string[];
  labels?: Record<string, string>;
  caption?: string;
}

const sub = (p: Pt, q: Pt): Pt => [p[0] - q[0], p[1] - q[1]];
const add = (p: Pt, q: Pt): Pt => [p[0] + q[0], p[1] + q[1]];
const mul = (p: Pt, k: number): Pt => [p[0] * k, p[1] * k];
const dot = (p: Pt, q: Pt) => p[0] * q[0] + p[1] * q[1];
const len = (p: Pt) => Math.hypot(p[0], p[1]);

function meet(P: Pt, Q: Pt, R: Pt, S: Pt): Pt {
  const d = (Q[0] - P[0]) * (S[1] - R[1]) - (Q[1] - P[1]) * (S[0] - R[0]);
  if (Math.abs(d) < 1e-12) throw new Error('figure: lines are parallel');
  const t = ((R[0] - P[0]) * (S[1] - R[1]) - (R[1] - P[1]) * (S[0] - R[0])) / d;
  return add(P, mul(sub(Q, P), t));
}

function circumcenter(A: Pt, B: Pt, C: Pt): Pt {
  const mAB = mul(add(A, B), 0.5), mBC = mul(add(B, C), 0.5);
  const rot = (v: Pt): Pt => [-v[1], v[0]];
  return meet(mAB, add(mAB, rot(sub(B, A))), mBC, add(mBC, rot(sub(C, B))));
}

const DIRS: Record<string, Pt> = {
  n: [0, 1], s: [0, -1], e: [1, 0], w: [-1, 0],
  ne: [0.7071, 0.7071], nw: [-0.7071, 0.7071], se: [0.7071, -0.7071], sw: [-0.7071, -0.7071],
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function renderFigure(spec: FigureSpec, id: string): string {
  const pts: Record<string, Pt> = {};
  const get = (n: string): Pt => {
    const p = pts[n];
    if (!p) throw new Error(`figure in ${id}: unknown point ${n}`);
    return p;
  };
  if (spec.triangle) {
    const [a, b, c] = spec.triangle;
    const x = (c * c - b * b + a * a) / (2 * a);
    pts.A = [x, Math.sqrt(c * c - x * x)]; pts.B = [0, 0]; pts.C = [a, 0];
  }
  for (const [name, def] of Object.entries(spec.points ?? {})) {
    if (Array.isArray(def)) { pts[name] = [Number(def[0]), Number(def[1])]; continue; }
    const [op, ...args] = String(def).trim().split(/\s+/);
    if (op === 'on') pts[name] = add(get(args[0]), mul(sub(get(args[1]), get(args[0])), Number(args[2])));
    else if (op === 'mid') pts[name] = mul(add(get(args[0]), get(args[1])), 0.5);
    else if (op === 'meet') pts[name] = meet(get(args[0]), get(args[1]), get(args[2]), get(args[3]));
    else if (op === 'foot') { const [P, Q, R] = args.map(get); const d = sub(R, Q); pts[name] = add(Q, mul(d, dot(sub(P, Q), d) / dot(d, d))); }
    else if (op === 'circ') { const O = get(args[0]), r = Number(args[1]), t = (Number(args[2]) * Math.PI) / 180; pts[name] = [O[0] + r * Math.cos(t), O[1] + r * Math.sin(t)]; }
    else if (/^-?[\d.]+$/.test(op)) pts[name] = [Number(op), Number(args[0])];
    else throw new Error(`figure in ${id}: cannot read point ${name}: ${def}`);
  }

  // Collect shapes in math coordinates, then fit them to the picture.
  type Shape = { kind: 'line'; pts: Pt[]; dashed: boolean } | { kind: 'circle'; c: Pt; r: number; dashed: boolean } | { kind: 'fill'; pts: Pt[] } | { kind: 'right'; at: Pt; u: Pt; v: Pt };
  const shapes: Shape[] = [];
  const bbox: Pt[] = Object.entries(pts).map(([, p]) => p);
  for (const raw of spec.draw ?? []) {
    let d = raw.trim(); const dashed = d.startsWith('~'); if (dashed) d = d.slice(1);
    const [op, ...args] = d.split(/\s+/);
    if (op === 'circle') { const c = get(args[0]), r = Number(args[1]); shapes.push({ kind: 'circle', c, r, dashed }); bbox.push([c[0] - r, c[1] - r], [c[0] + r, c[1] + r]); }
    else if (op === 'circle3') { const [A, B, C] = args.map(get); const c = circumcenter(A, B, C), r = len(sub(A, c)); shapes.push({ kind: 'circle', c, r, dashed }); bbox.push([c[0] - r, c[1] - r], [c[0] + r, c[1] + r]); }
    else if (op === 'fill') shapes.push({ kind: 'fill', pts: args.map(get) });
    else if (op === 'right') { const [A, H, B] = args.map(get); shapes.push({ kind: 'right', at: H, u: sub(A, H), v: sub(B, H) }); }
    else shapes.push({ kind: 'line', pts: d.split('-').map(get), dashed });
  }

  const xs = bbox.map((p) => p[0]), ys = bbox.map((p) => p[1]);
  const [minX, maxX, minY, maxY] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const W = 340, H = 240, pad = 26;
  const k = Math.min((W - 2 * pad) / Math.max(maxX - minX, 1e-9), (H - 2 * pad) / Math.max(maxY - minY, 1e-9));
  const w = (maxX - minX) * k + 2 * pad, h = (maxY - minY) * k + 2 * pad;
  const X = (p: Pt) => +(pad + (p[0] - minX) * k).toFixed(2);
  const Y = (p: Pt) => +(h - pad - (p[1] - minY) * k).toFixed(2);

  const out: string[] = [];
  for (const s of shapes) {
    if (s.kind === 'fill') out.push(`<polygon class="fig-fill" points="${s.pts.map((p) => `${X(p)},${Y(p)}`).join(' ')}"/>`);
  }
  for (const s of shapes) {
    if (s.kind === 'line') out.push(`<polyline points="${s.pts.map((p) => `${X(p)},${Y(p)}`).join(' ')}"${s.dashed ? ' stroke-dasharray="5 4"' : ''}/>`);
    else if (s.kind === 'circle') out.push(`<circle cx="${X(s.c)}" cy="${Y(s.c)}" r="${+(s.r * k).toFixed(2)}"${s.dashed ? ' stroke-dasharray="5 4"' : ''}/>`);
    else if (s.kind === 'right') {
      const m = 9 / k, u = mul(s.u, m / len(s.u)), v = mul(s.v, m / len(s.v));
      const a = add(s.at, u), b = add(add(s.at, u), v), c = add(s.at, v);
      out.push(`<polyline class="fig-thin" points="${X(a)},${Y(a)} ${X(b)},${Y(b)} ${X(c)},${Y(c)}"/>`);
    }
  }
  // Labels sit just outside each point, pushed away from the middle of the figure.
  const named = Object.entries(pts);
  const cx = named.reduce((s, [, p]) => s + p[0], 0) / named.length, cy = named.reduce((s, [, p]) => s + p[1], 0) / named.length;
  for (const [name, p] of named) {
    if (name.startsWith('_')) continue;
    out.push(`<circle class="fig-dot" cx="${X(p)}" cy="${Y(p)}" r="2.4"/>`);
    let dir: Pt = DIRS[spec.labels?.[name] ?? ''] ?? sub(p, [cx, cy]);
    if (len(dir) < 1e-9) dir = [0, 1];
    dir = mul(dir, 1 / len(dir));
    const lx = X(p) + dir[0] * 13, ly = Y(p) - dir[1] * 13 + 5;
    out.push(`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle">${esc(name)}</text>`);
  }
  const label = `Figure for problem ${id}`;
  return `<figure class="fig"><svg viewBox="${-14} ${-14} ${(w + 28).toFixed(1)} ${(h + 28).toFixed(1)}" width="${Math.round(w + 28)}" role="img" aria-label="${label}">${out.join('')}</svg>${spec.caption ? `<figcaption>${esc(spec.caption)}</figcaption>` : ''}</figure>`;
}
