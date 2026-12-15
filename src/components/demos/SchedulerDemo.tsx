"use client";

import { useMemo, useState } from "react";

/**
 * Faithful port of the scheduling loop in rts_code.ino:
 *  - non-preemptive: a selected task runs to completion
 *  - a task is ready when now >= next_release
 *  - RMS: shortest period wins; EDF: earliest (next_release + deadline) wins, ties → shorter period
 *  - after running, next_release = (time it was selected) + period
 * Adds a "response time" view (release → completion) alongside the firmware's own check.
 */

type Task = { name: string; period: number; exec: number; deadline: number; color: string };
const BASE: Task[] = [
  { name: "Motion", period: 1000, exec: 200, deadline: 1000, color: "#6b2639" },
  { name: "Path planning", period: 2000, exec: 500, deadline: 2000, color: "#c3a47a" },
  { name: "Telemetry", period: 5000, exec: 1000, deadline: 5000, color: "#5d6058" },
  { name: "Diagnostics", period: 10000, exec: 1000, deadline: 10000, color: "#a9b39b" },
];
const HORIZON = 20000;

type Run = { task: number; start: number; end: number; release: number; late: boolean };

function simulate(tasks: Task[], mode: "RMS" | "EDF") {
  const next = tasks.map(() => 0);
  const runs: Run[] = [];
  let t = 0;
  let busy = 0;
  while (t < HORIZON) {
    let sel = -1;
    for (let i = 0; i < tasks.length; i++) {
      if (t < next[i]) continue;
      if (sel === -1) sel = i;
      else if (mode === "RMS") {
        if (tasks[i].period < tasks[sel].period) sel = i;
      } else {
        const di = next[i] + tasks[i].deadline;
        const ds = next[sel] + tasks[sel].deadline;
        if (di < ds || (di === ds && tasks[i].period < tasks[sel].period)) sel = i;
      }
    }
    if (sel === -1) {
      t = Math.min(...next);
      continue;
    }
    const release = next[sel];
    const end = t + tasks[sel].exec;
    runs.push({ task: sel, start: t, end, release, late: end - release > tasks[sel].deadline });
    busy += tasks[sel].exec;
    next[sel] = t + tasks[sel].period;
    t = end;
  }
  return { runs, util: busy / Math.max(t, HORIZON), firmwareMisses: runs.filter((r) => r.end - r.start > tasks[r.task].deadline).length, lateRuns: runs.filter((r) => r.late).length };
}

export default function SchedulerDemo() {
  const [mode, setMode] = useState<"RMS" | "EDF">("RMS");
  const [execs, setExecs] = useState(BASE.map((t) => t.exec));
  const tasks = useMemo(() => BASE.map((t, i) => ({ ...t, exec: execs[i] })), [execs]);
  const sim = useMemo(() => simulate(tasks, mode), [tasks, mode]);
  const U = tasks.reduce((a, t) => a + t.exec / t.period, 0);
  const n = tasks.length;
  const bound = n * (Math.pow(2, 1 / n) - 1);
  const W = 1000;
  const rowH = 30;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_18rem]">
      <div>
        <div className="mb-4 flex items-center gap-2" role="radiogroup" aria-label="Scheduling policy">
          {(["RMS", "EDF"] as const).map((m) => (
            <button
              key={m}
              role="radio"
              aria-checked={mode === m}
              onClick={() => setMode(m)}
              className={`label border px-4 py-2 transition-colors ${mode === m ? "border-ink bg-ink text-ivory" : "border-ink/25 hover:border-ink"}`}
            >
              {m === "RMS" ? "Rate Monotonic" : "Earliest Deadline First"}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          <svg viewBox={`0 0 ${W + 110} ${rowH * n + 40}`} className="min-w-[640px]" role="img" aria-label={`${mode} schedule over 20 seconds`}>
            {[0, 5000, 10000, 15000, 20000].map((x) => (
              <g key={x}>
                <line x1={110 + (x / HORIZON) * W} x2={110 + (x / HORIZON) * W} y1={0} y2={rowH * n} stroke="#1c1e1b" strokeOpacity={0.15} />
                <text x={110 + (x / HORIZON) * W} y={rowH * n + 16} fontSize={10} textAnchor="middle" fontFamily="JetBrains Mono" fill="#5d6058">
                  {x / 1000}s
                </text>
              </g>
            ))}
            {tasks.map((t, i) => (
              <text key={t.name} x={0} y={i * rowH + 19} fontSize={11} fontFamily="JetBrains Mono" fill="#1c1e1b">
                {t.name}
              </text>
            ))}
            {sim.runs.map((r, k) =>
              r.start < HORIZON ? (
                <g key={k}>
                  <rect
                    x={110 + (r.start / HORIZON) * W}
                    y={r.task * rowH + 6}
                    width={Math.max(1, (Math.min(r.end, HORIZON) - r.start) / HORIZON * W)}
                    height={rowH - 12}
                    fill={tasks[r.task].color}
                  />
                  {r.late && <circle cx={110 + (Math.min(r.end, HORIZON) / HORIZON) * W} cy={r.task * rowH + 4} r={3} fill="#c0392b" />}
                </g>
              ) : null
            )}
          </svg>
        </div>
        <p className="mt-3 text-sm text-graphite">
          Each bar is one run of a task. A red dot marks a run that finished more than one deadline after its release.
        </p>
      </div>

      <div className="space-y-5">
        <dl className="grid grid-cols-2 border-l border-t border-ink/15">
          {[
            ["Utilisation ΣC/T", `${(U * 100).toFixed(1)}%`],
            ["RMS bound", `${(bound * 100).toFixed(2)}%`],
            ["Firmware misses", String(sim.firmwareMisses)],
            ["Late completions", String(sim.lateRuns)],
          ].map(([k, v]) => (
            <div key={k} className="border-b border-r border-ink/15 p-3">
              <dt className="label text-graphite">{k}</dt>
              <dd className={`display mt-1 text-3xl ${k === "Utilisation ΣC/T" && U > (mode === "RMS" ? bound : 1) ? "text-burgundy" : ""}`}>{v}</dd>
            </div>
          ))}
        </dl>
        <fieldset>
          <legend className="label mb-2 text-graphite">Execution time (ms)</legend>
          {tasks.map((t, i) => (
            <label key={t.name} className="mb-2 grid grid-cols-[7rem_1fr_3rem] items-center gap-2 text-sm">
              {t.name}
              <input
                type="range"
                min={50}
                max={Math.round(t.period * 0.8)}
                step={50}
                value={execs[i]}
                onChange={(e) => setExecs((x) => x.map((v, j) => (j === i ? +e.target.value : v)))}
                className="accent-burgundy"
              />
              <span className="font-mono text-xs">{execs[i]}</span>
            </label>
          ))}
          <button type="button" className="label link-u mt-1 text-burgundy" onClick={() => setExecs(BASE.map((t) => t.exec))}>
            Reset to README task set
          </button>
        </fieldset>
        <p className="text-xs leading-relaxed text-graphite">
          The firmware&rsquo;s own check compares a task&rsquo;s run duration with its deadline. Late completions use release-to-completion time instead.
          Push utilisation past the bound to see where the two disagree.
        </p>
      </div>
    </div>
  );
}
