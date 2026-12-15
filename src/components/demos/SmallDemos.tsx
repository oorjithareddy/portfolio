"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const btn = (on: boolean) =>
  `label border px-3 py-2 transition-colors ${on ? "border-ink bg-ink text-ivory" : "border-ink/25 hover:border-ink"}`;

/* ───────────── Vensora: source → briefing trace (illustrative) ───────────── */
export function ProductFlowDemo() {
  const records = {
    source: [{ id: "s1", text: "Competitor A — pricing page" }, { id: "s2", text: "Competitor A — careers page" }],
    evidence: [
      { id: "e1", from: "s1", text: "Captured: new ‘Team’ tier listed" },
      { id: "e2", from: "s2", text: "Captured: three sales roles posted" },
    ],
    observation: [{ id: "o1", from: ["e1", "e2"], text: "Moving toward larger customers" }],
    briefing: [{ id: "b1", from: ["o1"], text: "Weekly brief: Competitor A is moving up-market" }],
  };
  const [hot, setHot] = useState<string | null>("b1");
  const trace = useMemo(() => {
    const ids = new Set<string>();
    const walk = (id: string) => {
      ids.add(id);
      const all = [...records.evidence, ...records.observation, ...records.briefing] as { id: string; from: string | string[] }[];
      const r = all.find((x) => x.id === id);
      if (r) ([] as string[]).concat(r.from).forEach(walk);
    };
    if (hot) walk(hot);
    return ids;
  }, [hot]); // eslint-disable-line react-hooks/exhaustive-deps
  const cols: [string, { id: string; text: string }[]][] = [
    ["Sources", records.source],
    ["Evidence", records.evidence],
    ["Observations", records.observation],
    ["Briefings", records.briefing],
  ];
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-4">
        {cols.map(([title, rs], ci) => (
          <div key={title}>
            <p className="label mb-3 text-graphite">
              {String(ci + 1).padStart(2, "0")} {title}
            </p>
            <ul className="space-y-3">
              {rs.map((r) => (
                <li key={r.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setHot(r.id)}
                    onFocus={() => setHot(r.id)}
                    onClick={() => setHot(r.id)}
                    className={`w-full border p-3 text-left text-sm transition-all duration-500 ${
                      trace.has(r.id) ? "border-burgundy bg-burgundy text-ivory" : "border-ink/20 bg-paper/50"
                    }`}
                  >
                    {r.text}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-graphite">Select any record to trace what it rests on. Example data, not product data.</p>
    </div>
  );
}

/* ───────────── Wonderfoundry: template + personalisation (illustrative) ───────────── */
export function StudioLayersDemo() {
  const [product, setProduct] = useState<"Poster" | "Card" | "Calendar" | "Letter">("Card");
  const [tpl, setTpl] = useState(0);
  const [name, setName] = useState("Ammamma");
  const aspect = { Poster: "aspect-[3/4]", Card: "aspect-[5/7]", Calendar: "aspect-[4/3]", Letter: "aspect-[1/1.414]" }[product];
  const tones = [
    { bg: "#f7f3ea", fg: "#6b2639", ac: "#c3a47a" },
    { bg: "#1c1e1b", fg: "#f2efe6", ac: "#a9b39b" },
  ][tpl];
  return (
    <div className="grid items-center gap-10 md:grid-cols-[1fr_1.1fr]">
      <div className="space-y-6">
        <div>
          <p className="label mb-2 text-graphite">Product</p>
          <div className="flex flex-wrap gap-2">
            {(["Poster", "Card", "Calendar", "Letter"] as const).map((p) => (
              <button key={p} type="button" aria-pressed={product === p} onClick={() => setProduct(p)} className={btn(product === p)}>
                {p}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="label mb-2 text-graphite">Template</p>
          <div className="flex gap-2">
            {["Paper", "Ink"].map((t, i) => (
              <button key={t} type="button" aria-pressed={tpl === i} onClick={() => setTpl(i)} className={btn(tpl === i)}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <label className="block">
          <span className="label text-graphite">Personalisation</span>
          <input value={name} maxLength={24} onChange={(e) => setName(e.target.value)} className="mt-2 w-full border-b border-ink/40 bg-transparent py-2 text-xl focus:border-ink focus:outline-none" />
        </label>
      </div>
      <div className="flex justify-center bg-paper/70 p-8">
        <div className={`${aspect} flex w-full max-w-[18rem] flex-col justify-between p-6 shadow-[0_30px_60px_-30px_rgb(28_30_27/0.5)] transition-all duration-700`} style={{ background: tones.bg, color: tones.fg }}>
          <span className="label" style={{ color: tones.ac }}>
            {product === "Calendar" ? "January" : product === "Letter" ? "Dear" : "For"}
          </span>
          <div>
            <div className="mb-4 h-16 w-16 rounded-full" style={{ background: tones.ac }} />
            <p className="display-italic break-words text-[clamp(1.8rem,4vw,2.6rem)] leading-none">{name || "…"}</p>
          </div>
          {product === "Calendar" ? (
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 28 }, (_, i) => (
                <span key={i} className="h-2" style={{ background: tones.fg, opacity: i === 13 ? 1 : 0.15 }} />
              ))}
            </div>
          ) : (
            <span className="h-px w-full" style={{ background: tones.fg, opacity: 0.3 }} />
          )}
        </div>
      </div>
    </div>
  );
}

/* ───────────── Glove: why fusion helps (illustrative) ───────────── */
export function SensorFusionDemo() {
  const [ch, setCh] = useState({ tactile: true, electrical: false, gas: false });
  const mats = [
    { name: "Wood", c: "#c3a47a", v: { tactile: 0.55, electrical: 0.2, gas: 0.75 } },
    { name: "Plastic", c: "#5d6058", v: { tactile: 0.6, electrical: 0.15, gas: 0.25 } },
    { name: "Metal", c: "#6b2639", v: { tactile: 0.5, electrical: 0.85, gas: 0.2 } },
  ];
  const pts = useMemo(() => {
    let s = 7;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647 - 0.5) * 0.18;
    return mats.flatMap((m) => Array.from({ length: 22 }, () => ({ m, j: [r(), r(), r()] })));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const coord = (p: (typeof pts)[number]) => {
    const t = (ch.tactile ? p.m.v.tactile : 0.5) + p.j[0];
    const e = (ch.electrical ? p.m.v.electrical : 0.5) + p.j[1];
    const g = p.m.v.gas + p.j[2];
    const x = ch.gas ? (t + g) / 2 : t;
    const y = ch.gas ? (e + g) / 2 : e;
    return [40 + x * 320, 260 - y * 220];
  };
  return (
    <div className="grid gap-8 md:grid-cols-[14rem_1fr]">
      <fieldset className="space-y-3">
        <legend className="label mb-2 text-graphite">Sensing channels</legend>
        {(Object.keys(ch) as (keyof typeof ch)[]).map((k) => (
          <label key={k} className="flex items-center gap-3 capitalize">
            <input type="checkbox" checked={ch[k]} onChange={() => setCh((c) => ({ ...c, [k]: !c[k] }))} className="accent-burgundy" />
            {k === "gas" ? "Olfactory (gas)" : k}
          </label>
        ))}
        <ul className="mt-6 space-y-1 text-sm">
          {mats.map((m) => (
            <li key={m.name} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: m.c }} />
              {m.name}
            </li>
          ))}
        </ul>
      </fieldset>
      <div>
        <svg viewBox="0 0 400 280" className="w-full bg-paper/60" role="img" aria-label="Illustrative feature space; clusters separate as channels are added">
          {pts.map((p, i) => {
            const [x, y] = coord(p);
            return <circle key={i} cx={x} cy={y} r={4.5} fill={p.m.c} opacity={0.8} style={{ transition: "cx .8s, cy .8s" }} />;
          })}
        </svg>
        <p className="mt-3 text-sm text-graphite">
          Illustrative data only. With one channel the materials overlap. Adding channels pulls them apart, which is why the glove fuses three.
        </p>
      </div>
    </div>
  );
}

/* ───────────── Smart Diet: real counts from the repository dataset ───────────── */
// Computed from IndianFoodDatasetCSV_edited.csv (6,871 recipes) by keyword-matching TranslatedIngredients.
// Key order: dairy-free, gluten-free, nut-free. See docs/PROJECT_CONTENT.md for the keyword lists.
const DIET_COUNTS: Record<string, number> = { "000": 6871, "001": 5745, "010": 4707, "011": 3953, "100": 3584, "101": 3215, "110": 2906, "111": 2607 };
export function DietFilterDemo() {
  const [f, setF] = useState({ dairy: false, gluten: false, nuts: false });
  const key = `${+f.dairy}${+f.gluten}${+f.nuts}`;
  const steps = [
    { label: "All recipes", n: 6871 },
    { label: "− dairy", n: DIET_COUNTS[`${+f.dairy}00`], on: f.dairy },
    { label: "− gluten", n: DIET_COUNTS[`${+f.dairy}${+f.gluten}0`], on: f.gluten },
    { label: "− nuts", n: DIET_COUNTS[key], on: f.nuts },
  ];
  return (
    <div className="grid gap-8 md:grid-cols-[14rem_1fr]">
      <fieldset className="space-y-3">
        <legend className="label mb-2 text-graphite">Exclude</legend>
        {(["dairy", "gluten", "nuts"] as const).map((k) => (
          <label key={k} className="flex items-center gap-3 capitalize">
            <input type="checkbox" checked={f[k]} onChange={() => setF((x) => ({ ...x, [k]: !x[k] }))} className="accent-burgundy" />
            {k}
          </label>
        ))}
        <p className="display pt-4 text-5xl text-burgundy">{DIET_COUNTS[key].toLocaleString("en-IN")}</p>
        <p className="label text-graphite">recipes remain</p>
      </fieldset>
      <div>
        <ul className="space-y-3">
          {steps.map((s) => (
            <li key={s.label} className="grid grid-cols-[6rem_1fr_4rem] items-center gap-3 text-sm">
              <span className={s.on === false ? "text-graphite line-through" : ""}>{s.label}</span>
              <span className="h-5 bg-ink/10">
                <span className="block h-full bg-ink transition-[width] duration-700" style={{ width: `${(s.n / 6871) * 100}%` }} />
              </span>
              <span className="text-right font-mono text-xs">{s.n.toLocaleString("en-IN")}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-graphite">
          Real counts from the dataset in the repository, using simple ingredient keyword matching for this demo. The published system uses richer
          rules and models.
        </p>
      </div>
    </div>
  );
}

/* ───────────── FOD: pipeline stepper (illustrative frame) ───────────── */
export function DetectionPipelineDemo() {
  const [step, setStep] = useState(3);
  const stepsList = ["Capture", "Stream", "Detect", "Display"];
  return (
    <div className="grid gap-8 md:grid-cols-[1fr_14rem]">
      <svg viewBox="0 0 480 300" className="w-full" role="img" aria-label="Illustrative runway frame">
        <rect width="480" height="300" fill="#3a3d37" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={i * 44 + 6} y={146} width={26} height={8} fill="#f2efe6" opacity={0.7} />
        ))}
        <rect x={0} y={20} width={480} height={4} fill="#f2efe6" opacity={0.5} />
        <rect x={0} y={276} width={480} height={4} fill="#f2efe6" opacity={0.5} />
        {[[120, 90, 8], [300, 210, 6], [390, 70, 5]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={i === 1 ? "#c3a47a" : "#a9b39b"} />
        ))}
        {step >= 1 && <text x={10} y={16} fontSize={10} fill="#f2efe6" fontFamily="JetBrains Mono">ESP32-CAM → host · frame 0142</text>}
        {step >= 2 &&
          [[120, 90], [300, 210], [390, 70]].map(([x, y], i) => (
            <g key={i}>
              <rect x={x - 20} y={y - 20} width={40} height={40} fill="none" stroke="#e3c9a0" strokeWidth={2} />
              {step >= 3 && <text x={x - 20} y={y - 24} fontSize={10} fill="#e3c9a0" fontFamily="JetBrains Mono">FOD</text>}
            </g>
          ))}
      </svg>
      <ol className="space-y-2">
        {stepsList.map((s, i) => (
          <li key={s}>
            <button type="button" aria-pressed={step === i} onClick={() => setStep(i)} className={`w-full text-left ${btn(step === i)}`}>
              {String(i + 1).padStart(2, "0")} {s}
            </button>
          </li>
        ))}
        <li className="pt-2 text-xs text-graphite">Illustrative frame. It is not model output.</li>
      </ol>
    </div>
  );
}

/* ───────────── Water supply: trigger-driven billing ───────────── */
export function BillingFlowDemo() {
  const [bill, setBill] = useState<{ consumption: number; status: "None" | "Unpaid" | "Paid" }>({ consumption: 0, status: "None" });
  const [log, setLog] = useState<string[]>([]);
  const [reading, setReading] = useState(42);
  const say = (s: string) => setLog((l) => [s, ...l].slice(0, 6));
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-5">
        <label className="block">
          <span className="label text-graphite">Meter consumption (units): {reading}</span>
          <input type="range" min={5} max={120} value={reading} onChange={(e) => setReading(+e.target.value)} className="mt-2 w-full accent-burgundy" />
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={btn(false)}
            onClick={() => {
              setBill({ consumption: reading, status: "Unpaid" });
              say(`INSERT INTO billing (consumption=${reading}) → trg_calculate_bill_amount sets amount = ${reading * 10}`);
            }}
          >
            Insert reading
          </button>
          <button
            type="button"
            className={btn(false)}
            disabled={bill.status === "None"}
            onClick={() => {
              if (bill.status === "Paid") {
                say("INSERT INTO payment → trg_prevent_double_payment: ORA-20002 This bill is already paid.");
                return;
              }
              setBill((b) => ({ ...b, status: "Paid" }));
              say("INSERT INTO payment → trigger marks billing_status = 'Paid'");
            }}
          >
            Pay bill
          </button>
        </div>
        <ol className="space-y-1 font-mono text-xs leading-5" aria-live="polite">
          {log.map((l, i) => (
            <li key={i} className={l.includes("ORA-") ? "text-burgundy" : "text-graphite"}>
              {l}
            </li>
          ))}
        </ol>
      </div>
      <table className="w-full self-start border-collapse font-mono text-sm">
        <caption className="label mb-2 text-left text-graphite">BILLING (simulated row)</caption>
        <tbody>
          {[
            ["consumption", bill.status === "None" ? "—" : bill.consumption],
            ["amount", bill.status === "None" ? "—" : `₹${bill.consumption * 10}`],
            ["billing_status", bill.status === "None" ? "—" : bill.status],
          ].map(([k, v]) => (
            <tr key={k as string} className="border-b border-ink/15">
              <th scope="row" className="py-2 text-left font-normal text-graphite">{k}</th>
              <td className={`py-2 text-right ${v === "Paid" ? "text-burgundy" : ""}`}>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ───────────── SafeNav: real example values from the README ───────────── */
export function SafetyScoreDemo() {
  const [time, setTime] = useState<"Morning" | "Night">("Night");
  const data = {
    Morning: [
      { route: "Route I", crime: 1.31, places: 4.2, score: 2.89 },
      { route: "Route II", crime: 1.27, places: 3.33, score: 2.06 },
    ],
    Night: [
      { route: "Route I", crime: 4.09, places: 6.11, score: 2.02 },
      { route: "Route II", crime: 3.68, places: 7.28, score: 3.6 },
    ],
  }[time];
  const best = data.reduce((a, b) => (b.score > a.score ? b : a));
  return (
    <div>
      <div className="mb-6 flex gap-2">
        {(["Morning", "Night"] as const).map((t) => (
          <button key={t} type="button" aria-pressed={time === t} onClick={() => setTime(t)} className={btn(time === t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {data.map((d) => (
          <div key={d.route} className={`border-t-2 pt-4 ${d === best ? "border-burgundy" : "border-ink/20"}`}>
            <p className="flex justify-between">
              <span className="display text-3xl">{d.route}</span>
              {d === best && <span className="label text-burgundy">Safer</span>}
            </p>
            {[
              ["Crime density", d.crime, 8],
              ["Places density", d.places, 8],
              ["Safety score", d.score, 4],
            ].map(([k, v, max]) => (
              <div key={k as string} className="mt-3 grid grid-cols-[8rem_1fr_3rem] items-center gap-3 text-sm">
                <span className="text-graphite">{k}</span>
                <span className="h-2 bg-ink/10">
                  <span className="block h-full bg-ink transition-[width] duration-700" style={{ width: `${((v as number) / (max as number)) * 100}%` }} />
                </span>
                <span className="text-right font-mono text-xs">{(v as number).toFixed(2)}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-graphite">Values from the example analysis in the repository README.</p>
    </div>
  );
}

/* ───────────── Irrigation: threshold control (simulated) ───────────── */
export function IrrigationLoopDemo() {
  const [threshold, setThreshold] = useState(50);
  const series = useMemo(() => {
    const out: { m: number; pump: boolean }[] = [];
    let m = 72;
    for (let t = 0; t < 120; t++) {
      const pump = m < threshold;
      m += pump ? 3.2 : -0.9 - (Math.sin(t / 9) + 1) * 0.25;
      m = Math.max(5, Math.min(95, m));
      out.push({ m, pump });
    }
    return out;
  }, [threshold]);
  const d = series.map((p, i) => `${i ? "L" : "M"}${(i / 119) * 460 + 10} ${200 - p.m * 1.8}`).join(" ");
  return (
    <div>
      <svg viewBox="0 0 480 220" className="w-full bg-paper/60" role="img" aria-label="Simulated soil moisture with pump activity">
        {series.map((p, i) => (p.pump ? <rect key={i} x={(i / 119) * 460 + 10} y={0} width={460 / 119 + 0.5} height={200} fill="#a9b39b" opacity={0.45} /> : null))}
        <line x1={10} x2={470} y1={200 - threshold * 1.8} y2={200 - threshold * 1.8} stroke="#6b2639" strokeDasharray="5 4" />
        <path d={d} fill="none" stroke="#1c1e1b" strokeWidth={2} />
        <text x={14} y={196 - threshold * 1.8} fontSize={10} fill="#6b2639" fontFamily="JetBrains Mono">threshold {threshold}%</text>
      </svg>
      <label className="mt-4 block">
        <span className="label text-graphite">Moisture threshold (the repository uses 50%)</span>
        <input type="range" min={20} max={80} value={threshold} onChange={(e) => setThreshold(+e.target.value)} className="mt-2 w-full accent-burgundy" />
      </label>
      <p className="mt-2 text-sm text-graphite">Simulated soil curve. Shaded bands show when the pump runs.</p>
    </div>
  );
}

/* ───────────── Manan: 4-2-6 paced breathing (same timings as the app) ───────────── */
export function BreathingDemo() {
  const phases = [
    { label: "Breathe in", secs: 4, scale: 1 },
    { label: "Hold", secs: 2, scale: 1 },
    { label: "Breathe out", secs: 6, scale: 0.55 },
  ];
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState(2);
  const [left, setLeft] = useState(0);
  const [rounds, setRounds] = useState(0);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    let p = 0;
    let remaining = phases[0].secs;
    timer.current = window.setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        p = (p + 1) % phases.length;
        if (p === 0) setRounds((r) => r + 1);
        remaining = phases[p].secs;
        setPhase(p);
      }
      setLeft(remaining);
    }, 1000);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [running]); // eslint-disable-line react-hooks/exhaustive-deps

  const ph = phases[phase];
  return (
    <div className="grid items-center gap-10 md:grid-cols-[1fr_16rem]">
      <div className="flex aspect-[16/10] items-center justify-center bg-paper/70">
        <div className="relative flex h-[min(52vw,18rem)] w-[min(52vw,18rem)] items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-ink/15" aria-hidden="true" />
          <span
            className="absolute inset-0 rounded-full bg-sage/70"
            style={{
              transform: `scale(${running ? ph.scale : 0.55})`,
              transition: running ? `transform ${ph.secs}s ${phase === 1 ? "linear" : "ease-in-out"}` : "transform .6s",
            }}
            aria-hidden="true"
          />
          <p className="relative text-center" aria-live="polite">
            <span className="display-italic block text-3xl">{running ? ph.label : "Ready"}</span>
            {running && <span className="label mt-1 block text-graphite">{left}s</span>}
          </p>
        </div>
      </div>
      <div className="space-y-5">
        <p className="text-graphite">Breathe in for 4 seconds, hold for 2, then breathe out for 6. The longer out-breath is what helps you slow down.</p>
        <button
          type="button"
          onClick={() => {
            if (!running) {
              setPhase(0);
              setLeft(phases[0].secs);
            }
            setRunning(!running);
          }}
          className={btn(running)}
        >
          {running ? "Stop" : "Start breathing"}
        </button>
        <p className="label text-graphite">Rounds completed: {rounds}</p>
      </div>
    </div>
  );
}
