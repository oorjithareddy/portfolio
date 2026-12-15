"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Small force-directed graph using CodeAtlas's data model
 * (Repository, File, Function, Class, Import; CONTAINS, DEFINES, IMPORTS, CALLS).
 * The sample repository is invented for the demo; the model is CodeAtlas's.
 * Hand-written physics so it needs no graph library.
 */

type Kind = "Repository" | "File" | "Function" | "Class" | "Import";
type Rel = "CONTAINS" | "DEFINES" | "IMPORTS" | "CALLS";
type N = { id: string; kind: Kind; x: number; y: number; vx: number; vy: number; fixed?: boolean };
type E = { s: string; t: string; rel: Rel };

const NODES: [string, Kind][] = [
  ["shop-api", "Repository"],
  ["server.js", "File"],
  ["routes/orders.js", "File"],
  ["routes/users.js", "File"],
  ["services/db.js", "File"],
  ["utils/validate.ts", "File"],
  ["createOrder", "Function"],
  ["listOrders", "Function"],
  ["getUser", "Function"],
  ["query", "Function"],
  ["validate", "Function"],
  ["OrderService", "Class"],
  ["express", "Import"],
  ["pg", "Import"],
  ["zod", "Import"],
];
const EDGES: E[] = [
  ...["server.js", "routes/orders.js", "routes/users.js", "services/db.js", "utils/validate.ts"].map((f) => ({ s: "shop-api", t: f, rel: "CONTAINS" as Rel })),
  { s: "routes/orders.js", t: "createOrder", rel: "DEFINES" },
  { s: "routes/orders.js", t: "listOrders", rel: "DEFINES" },
  { s: "routes/orders.js", t: "OrderService", rel: "DEFINES" },
  { s: "routes/users.js", t: "getUser", rel: "DEFINES" },
  { s: "services/db.js", t: "query", rel: "DEFINES" },
  { s: "utils/validate.ts", t: "validate", rel: "DEFINES" },
  { s: "server.js", t: "express", rel: "IMPORTS" },
  { s: "services/db.js", t: "pg", rel: "IMPORTS" },
  { s: "utils/validate.ts", t: "zod", rel: "IMPORTS" },
  { s: "createOrder", t: "validate", rel: "CALLS" },
  { s: "createOrder", t: "query", rel: "CALLS" },
  { s: "listOrders", t: "query", rel: "CALLS" },
  { s: "getUser", t: "query", rel: "CALLS" },
];

const KIND_STYLE: Record<Kind, { r: number; fill: string }> = {
  Repository: { r: 13, fill: "#1c1e1b" },
  File: { r: 8, fill: "#6b2639" },
  Function: { r: 6, fill: "#c3a47a" },
  Class: { r: 7, fill: "#5d6058" },
  Import: { r: 5, fill: "#a9b39b" },
};
const REL_DASH: Record<Rel, string | undefined> = { CONTAINS: undefined, DEFINES: "1 0", IMPORTS: "3 4", CALLS: "1 3" };

export default function DependencyGraphDemo() {
  const W = 640;
  const H = 420;
  const [rels, setRels] = useState<Record<Rel, boolean>>({ CONTAINS: true, DEFINES: true, IMPORTS: true, CALLS: true });
  const [selected, setSelected] = useState<string>("createOrder");
  const [pos, setPos] = useState<Record<string, [number, number]>>({});
  const nodes = useRef<N[]>(
    NODES.map(([id, kind], i) => ({ id, kind, x: W / 2 + Math.cos(i * 2.4) * 200, y: H / 2 + Math.sin(i * 2.4) * 150, vx: 0, vy: 0 }))
  );
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<N | null>(null);
  const energy = useRef(1);

  const edges = useMemo(() => EDGES.filter((e) => rels[e.rel]), [rels]);

  useEffect(() => {
    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (svg.current) io.observe(svg.current);
    const byId = (id: string) => nodes.current.find((n) => n.id === id)!;
    const step = () => {
      raf = requestAnimationFrame(step);
      if (!visible || energy.current < 0.002) return;
      const ns = nodes.current;
      for (let i = 0; i < ns.length; i++)
        for (let j = i + 1; j < ns.length; j++) {
          const a = ns[i], b = ns[j];
          const dx = b.x - a.x, dy = b.y - a.y;
          const d2 = Math.max(dx * dx + dy * dy, 40);
          const f = 5200 / d2;
          const d = Math.sqrt(d2);
          a.vx -= (dx / d) * f; a.vy -= (dy / d) * f;
          b.vx += (dx / d) * f; b.vy += (dy / d) * f;
        }
      for (const e of edges) {
        const a = byId(e.s), b = byId(e.t);
        const dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        const rest = e.rel === "CONTAINS" ? 120 : 80;
        const f = (d - rest) * 0.02;
        a.vx += (dx / d) * f; a.vy += (dy / d) * f;
        b.vx -= (dx / d) * f; b.vy -= (dy / d) * f;
      }
      let en = 0;
      for (const n of ns) {
        n.vx += (W / 2 - n.x) * 0.0015;
        n.vy += (H / 2 - n.y) * 0.0025;
        if (n === drag.current) { n.vx = n.vy = 0; continue; }
        n.vx *= 0.82; n.vy *= 0.82;
        n.x = Math.min(W - 20, Math.max(20, n.x + n.vx));
        n.y = Math.min(H - 20, Math.max(20, n.y + n.vy));
        en += n.vx * n.vx + n.vy * n.vy;
      }
      energy.current = en / ns.length;
      setPos(Object.fromEntries(ns.map((n) => [n.id, [n.x, n.y] as [number, number]])));
    };
    energy.current = 1;
    step();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [edges]);

  const toLocal = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
  };

  const incident = edges.filter((e) => e.s === selected || e.t === selected);
  const neighbours = new Set(incident.flatMap((e) => [e.s, e.t]));
  const selKind = NODES.find(([id]) => id === selected)![1];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_17rem]">
      <div>
        <svg
          ref={svg}
          viewBox={`0 0 ${W} ${H}`}
          className="w-full touch-none select-none bg-paper/60"
          role="img"
          aria-label="Interactive dependency graph of a sample repository"
          onPointerMove={(e) => {
            if (!drag.current) return;
            const p = toLocal(e);
            drag.current.x = p.x;
            drag.current.y = p.y;
            energy.current = 1;
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerLeave={() => (drag.current = null)}
        >
          {edges.map((e, i) => {
            const a = pos[e.s];
            const b = pos[e.t];
            if (!a || !b) return null;
            const hot = e.s === selected || e.t === selected;
            return (
              <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={hot ? "#6b2639" : "#1c1e1b"} strokeOpacity={hot ? 0.9 : 0.25} strokeWidth={hot ? 1.6 : 1} strokeDasharray={REL_DASH[e.rel]} />
            );
          })}
          {NODES.map(([id, kind]) => {
            const p = pos[id];
            if (!p) return null;
            const n = { id, kind };
            const st = KIND_STYLE[kind];
            const dim = !neighbours.has(n.id) && n.id !== selected;
            return (
              <g
                key={n.id}
                transform={`translate(${p[0]},${p[1]})`}
                className="cursor-grab"
                opacity={dim ? 0.4 : 1}
                onPointerDown={(e) => {
                  (e.target as Element).setPointerCapture?.(e.pointerId);
                  drag.current = nodes.current.find((x) => x.id === id) ?? null;
                  setSelected(n.id);
                }}
              >
                <circle r={st.r} fill={st.fill} stroke={n.id === selected ? "#6b2639" : "none"} strokeWidth={3} strokeOpacity={0.35} />
                <text x={st.r + 4} y={4} fontSize={11} fontFamily="JetBrains Mono" fill="#1c1e1b">
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2" role="group" aria-label="Relationship types">
          {(Object.keys(rels) as Rel[]).map((r) => (
            <label key={r} className="label flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={rels[r]} onChange={() => setRels((x) => ({ ...x, [r]: !x[r] }))} className="accent-burgundy" />
              {r}
            </label>
          ))}
        </div>
      </div>

      <aside aria-live="polite">
        <label className="label text-graphite" htmlFor="node-pick">
          Node details
        </label>
        <select id="node-pick" value={selected} onChange={(e) => setSelected(e.target.value)} className="mt-2 w-full border border-ink/25 bg-transparent p-2 font-mono text-sm">
          {NODES.map(([id]) => (
            <option key={id}>{id}</option>
          ))}
        </select>
        <p className="display mt-4 text-3xl break-words">{selected}</p>
        <p className="label mt-1 text-burgundy">:{selKind}</p>
        <ul className="mt-4 space-y-1.5 font-mono text-xs">
          {incident.map((e, i) => (
            <li key={i}>
              {e.s === selected ? (
                <>
                  —[{e.rel}]→ <button className="link-u" onClick={() => setSelected(e.t)}>{e.t}</button>
                </>
              ) : (
                <>
                  <button className="link-u" onClick={() => setSelected(e.s)}>{e.s}</button> —[{e.rel}]→
                </>
              )}
            </li>
          ))}
          {!incident.length && <li className="text-graphite">No visible relationships</li>}
        </ul>
        <pre className="mt-6 overflow-x-auto bg-ink p-3 font-mono text-[11px] leading-5 text-ivory/85">
{`MATCH (n) WHERE n.name = "${selected}"
OPTIONAL MATCH (n)-[r]->(m)
OPTIONAL MATCH (p)-[r2]->(n)
RETURN n, r, m, p`}
        </pre>
      </aside>
    </div>
  );
}
