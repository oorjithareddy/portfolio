"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Two simulated clients sharing one canvas through a simulated server,
 * following the Collaborative Canvas protocol: STROKE on release, UNDO/REDO
 * toggling an `active` flag server-side, SYNC_STATE broadcast after changes,
 * CURSOR for presence. Everything runs in this page; the latency is artificial.
 */

type Pt = [number, number];
type Stroke = { id: number; by: "A" | "B"; color: string; pts: Pt[]; active: boolean };
type Msg = { id: number; dir: string; type: string };

const COLORS = { A: "#6b2639", B: "#1c1e1b" };

export default function CanvasSyncDemo() {
  const [latency, setLatency] = useState(180);
  const [log, setLog] = useState<Msg[]>([]);
  const server = useRef<Stroke[]>([]);
  const views = useRef<Record<"A" | "B", Stroke[]>>({ A: [], B: [] });
  const live = useRef<Record<"A" | "B", Stroke | null>>({ A: null, B: null });
  const cursors = useRef<Record<"A" | "B", Pt | null>>({ A: null, B: null });
  const canvases = { A: useRef<HTMLCanvasElement>(null), B: useRef<HTMLCanvasElement>(null) };
  const nextId = useRef(1);
  const latencyRef = useRef(latency);
  useEffect(() => {
    latencyRef.current = latency;
  }, [latency]);

  const seq = useRef(0);
  const push = (dir: string, type: string) => setLog((l) => [{ id: ++seq.current, dir, type }, ...l].slice(0, 7));

  const draw = useCallback((who: "A" | "B") => {
    const c = canvases[who].current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, c.width, c.height);
    const all = [...views.current[who].filter((s) => s.active), ...(live.current[who] ? [live.current[who]!] : [])];
    for (const s of all) {
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 3;
      ctx.lineCap = ctx.lineJoin = "round";
      ctx.beginPath();
      s.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    }
    const other = who === "A" ? "B" : "A";
    const cur = cursors.current[other];
    if (cur) {
      ctx.fillStyle = COLORS[other];
      ctx.beginPath();
      ctx.moveTo(cur[0], cur[1]);
      ctx.lineTo(cur[0] + 9, cur[1] + 20);
      ctx.lineTo(cur[0] + 13, cur[1] + 12);
      ctx.lineTo(cur[0] + 21, cur[1] + 11);
      ctx.closePath();
      ctx.fill();
      ctx.font = "10px JetBrains Mono, monospace";
      ctx.fillText(`User-${other}`, cur[0] + 16, cur[1] + 26);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const redrawAll = useCallback(() => {
    draw("A");
    draw("B");
  }, [draw]);

  // network: client → server → broadcast, each hop delayed
  const sendToServer = useCallback(
    (from: "A" | "B", type: string, apply: () => void) => {
      push(`${from} → server`, type);
      setTimeout(() => {
        apply();
        const snapshot = server.current.map((s) => ({ ...s }));
        push("server → all", "SYNC_STATE");
        setTimeout(() => {
          views.current.A = snapshot;
          views.current.B = snapshot;
          redrawAll();
        }, latencyRef.current);
      }, latencyRef.current);
    },
    [redrawAll]
  );

  useEffect(() => {
    const fit = () =>
      (["A", "B"] as const).forEach((w) => {
        const c = canvases[w].current;
        if (!c) return;
        const dpr = window.devicePixelRatio || 1;
        c.width = c.clientWidth * dpr;
        c.height = c.clientHeight * dpr;
      });
    fit();
    redrawAll();
    const ro = new ResizeObserver(() => {
      fit();
      redrawAll();
    });
    if (canvases.A.current) ro.observe(canvases.A.current);
    return () => ro.disconnect();
  }, [redrawAll]); // eslint-disable-line react-hooks/exhaustive-deps

  const handlers = (who: "A" | "B") => {
    const pos = (e: React.PointerEvent<HTMLCanvasElement>): Pt => {
      const r = e.currentTarget.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    let lastCursor = 0;
    return {
      onPointerDown: (e: React.PointerEvent<HTMLCanvasElement>) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        live.current[who] = { id: nextId.current++, by: who, color: COLORS[who], pts: [pos(e)], active: true };
        draw(who);
      },
      onPointerMove: (e: React.PointerEvent<HTMLCanvasElement>) => {
        const p = pos(e);
        if (live.current[who]) {
          live.current[who]!.pts.push(p);
          draw(who);
        }
        const now = performance.now();
        if (now - lastCursor > 60) {
          lastCursor = now;
          setTimeout(() => {
            cursors.current[who] = p;
            draw(who === "A" ? "B" : "A");
          }, latencyRef.current);
        }
      },
      onPointerUp: () => {
        const s = live.current[who];
        live.current[who] = null;
        if (!s || s.pts.length < 2) return draw(who);
        // optimistic local render, then authoritative state from the server
        views.current[who] = [...views.current[who], s];
        draw(who);
        sendToServer(who, "STROKE", () => server.current.push(s));
      },
    };
  };

  const undo = (who: "A" | "B") =>
    sendToServer(who, "UNDO", () => {
      const s = [...server.current].reverse().find((x) => x.active);
      if (s) s.active = false;
    });
  const redo = (who: "A" | "B") =>
    sendToServer(who, "REDO", () => {
      const s = server.current.find((x) => !x.active);
      if (s) s.active = true;
    });
  const clear = (who: "A" | "B") => sendToServer(who, "CLEAR", () => (server.current = []));

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2">
        {(["A", "B"] as const).map((w) => (
          <figure key={w}>
            <figcaption className="mb-2 flex items-center justify-between">
              <span className="label" style={{ color: COLORS[w] }}>
                Client {w}
              </span>
              <span className="flex gap-3">
                <button type="button" className="label link-u" onClick={() => undo(w)}>Undo</button>
                <button type="button" className="label link-u" onClick={() => redo(w)}>Redo</button>
                <button type="button" className="label link-u" onClick={() => clear(w)}>Clear</button>
              </span>
            </figcaption>
            <canvas
              ref={canvases[w]}
              {...handlers(w)}
              className="block aspect-[4/3] w-full cursor-crosshair touch-none border border-ink/20 bg-[#f7f5ef]"
              aria-label={`Drawing surface for simulated client ${w}`}
            />
          </figure>
        ))}
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1.4fr]">
        <label className="block">
          <span className="label text-graphite">Simulated one-way latency: {latency} ms</span>
          <input type="range" min={0} max={600} step={20} value={latency} onChange={(e) => setLatency(+e.target.value)} className="mt-2 w-full accent-burgundy" />
        </label>
        <ol className="font-mono text-xs leading-6" aria-label="Message log" aria-live="off">
          {log.length === 0 && <li className="text-graphite">Draw on either canvas to see messages…</li>}
          {log.map((m) => (
            <li key={m.id} className="flex gap-3">
              <span className="w-28 text-graphite">{m.dir}</span>
              <span className={m.type === "SYNC_STATE" ? "text-graphite" : "text-burgundy"}>{m.type}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
