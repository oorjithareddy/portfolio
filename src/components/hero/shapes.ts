/**
 * Procedural point clouds for the hero morph. Each returns `count` xyz points
 * roughly within a radius-1.6 volume. Deterministic (seeded) so the server
 * fallback and client agree, and nothing changes between visits.
 */

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 01 — Interface: a layered stack of panes, like screens in perspective. */
export function panes(count: number) {
  const r = rng(11);
  const out = new Float32Array(count * 3);
  const layers = 4;
  const W = 2.1, H = 1.36;
  for (let i = 0; i < count; i++) {
    const l = i % layers;
    let x: number, y: number;
    const k = r();
    if (k < 0.62) {
      // pane frame
      const t = r();
      if (r() < 0.6) { x = (t - 0.5) * W; y = r() < 0.5 ? -H / 2 : H / 2; }
      else { y = (t - 0.5) * H; x = r() < 0.5 ? -W / 2 : W / 2; }
    } else if (k < 0.92) {
      // a few evenly spaced "content" rules, varying length per pane
      const row = Math.floor(r() * 5);
      const len = [0.75, 0.55, 0.65, 0.4, 0.5][(row + l) % 5];
      y = H / 2 - 0.28 - row * 0.2;
      x = -W / 2 + 0.18 + r() * (W - 0.36) * len;
    } else {
      // title block in the top-left of each pane
      x = -W / 2 + 0.18 + r() * 0.5;
      y = H / 2 - 0.1 - r() * 0.06;
    }
    const z = (l - (layers - 1) / 2) * 0.5;
    out[i * 3] = x + (l - 1.5) * 0.2 + (r() - 0.5) * 0.006;
    out[i * 3 + 1] = y + (l - 1.5) * 0.14 + (r() - 0.5) * 0.006;
    out[i * 3 + 2] = z;
  }
  return out;
}

/** 02 — Systems: clustered nodes joined by edges (a dependency graph). */
export function graph(count: number) {
  const r = rng(23);
  const nodes: [number, number, number][] = [];
  for (let i = 0; i < 16; i++) {
    const phi = Math.acos(1 - 2 * ((i + 0.5) / 16));
    const th = Math.PI * (1 + Math.sqrt(5)) * i;
    const rad = 0.75 + r() * 0.75;
    nodes.push([Math.cos(th) * Math.sin(phi) * rad * 1.2, Math.cos(phi) * rad, Math.sin(th) * Math.sin(phi) * rad]);
  }
  const edges: [number, number][] = [];
  for (let i = 1; i < nodes.length; i++) {
    edges.push([i, Math.floor(r() * i)]);
    if (r() < 0.45) edges.push([i, Math.floor(r() * nodes.length)]);
  }
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    let p: [number, number, number];
    if (r() < 0.55) {
      const n = nodes[Math.floor(r() * nodes.length)];
      const big = nodes.indexOf(n) % 4 === 0 ? 0.2 : 0.11;
      const u = r() * 2 - 1;
      const t = r() * Math.PI * 2;
      const rr = big * Math.cbrt(r());
      const s = Math.sqrt(1 - u * u);
      p = [n[0] + rr * s * Math.cos(t), n[1] + rr * s * Math.sin(t), n[2] + rr * u];
    } else {
      const [a, b] = edges[Math.floor(r() * edges.length)];
      const t = r();
      const j = 0.012;
      p = [
        nodes[a][0] + (nodes[b][0] - nodes[a][0]) * t + (r() - 0.5) * j,
        nodes[a][1] + (nodes[b][1] - nodes[a][1]) * t + (r() - 0.5) * j,
        nodes[a][2] + (nodes[b][2] - nodes[a][2]) * t + (r() - 0.5) * j,
      ];
    }
    out.set(p, i * 3);
  }
  return out;
}

/** 03 — Signals: stacked waveforms, like multichannel sensor traces. */
export function signals(count: number) {
  const r = rng(37);
  const out = new Float32Array(count * 3);
  const ch = 9;
  for (let i = 0; i < count; i++) {
    const c = i % ch;
    const x = (r() - 0.5) * 3.2;
    const z = (c - (ch - 1) / 2) * 0.2;
    const env = Math.exp(-Math.pow(x * 0.9, 2));
    const y =
      (Math.sin(x * (3 + c * 0.7) + c) * 0.22 + Math.sin(x * 11 + c * 2.1) * 0.06 * env) * (0.6 + env) +
      (r() - 0.5) * 0.012;
    out[i * 3] = x;
    out[i * 3 + 1] = y + z * 0.35;
    out[i * 3 + 2] = z;
  }
  return out;
}

/** 04 — Silicon: a die with a lattice of cells and pins on four sides. */
export function silicon(count: number) {
  const r = rng(51);
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const k = r();
    let x: number, y: number, z: number;
    if (k < 0.62) {
      // lattice cells on the die surface
      const g = 14;
      const cx = Math.floor(r() * g);
      const cy = Math.floor(r() * g);
      const inset = 0.12;
      const sx = (cx + inset + r() * (1 - 2 * inset)) / g;
      const sy = (cy + inset + r() * (1 - 2 * inset)) / g;
      const onEdge = r() < 0.7;
      x = (onEdge ? (r() < 0.5 ? (cx + inset) / g : (cx + 1 - inset) / g) : sx) * 2 - 1;
      y = sy * 2 - 1;
      if (r() < 0.5) [x, y] = [y, x];
      z = 0.06 + ((cx * 7 + cy * 3) % 5 === 0 ? 0.08 : 0);
    } else if (k < 0.8) {
      // package body edge
      const t = r() * 2 - 1;
      const side = Math.floor(r() * 4);
      const e = 1.2;
      x = side < 2 ? t * e : side === 2 ? -e : e;
      y = side < 2 ? (side === 0 ? -e : e) : t * e;
      z = (r() - 0.5) * 0.14;
    } else {
      // pins
      const side = Math.floor(r() * 4);
      const pin = Math.floor(r() * 12);
      const along = ((pin + 0.5) / 12) * 2.1 - 1.05 + (r() - 0.5) * 0.05;
      const out2 = 1.22 + r() * 0.32;
      x = side === 0 ? along : side === 1 ? along : side === 2 ? -out2 : out2;
      y = side === 0 ? -out2 : side === 1 ? out2 : along;
      z = -0.04 + (r() - 0.5) * 0.03;
    }
    // tilt the chip so it reads in 3D
    const a = -0.95;
    const yy = y * Math.cos(a) - z * Math.sin(a);
    const zz = y * Math.sin(a) + z * Math.cos(a);
    out[i * 3] = x * 1.05;
    out[i * 3 + 1] = yy * 1.05;
    out[i * 3 + 2] = zz;
  }
  return out;
}

export const stages = [
  { key: "interface", label: "Interfaces", line: "What people see and touch: screens, canvases, motion." },
  { key: "systems", label: "Systems", line: "Services, databases and the graphs that connect them." },
  { key: "signals", label: "Signals", line: "Data and sensor streams, and the models that read them." },
  { key: "silicon", label: "Silicon", line: "Firmware and schedulers, where timing matters." },
] as const;
