import type { Project } from "@/content/projects";

/**
 * Generative cover artwork — a technical drawing for each project's motif.
 * These are illustrations, never presented as screenshots.
 */

const palettes = [
  { bg: "#21402f", fg: "#f5eedf", ac: "#f2a93b" },
  { bg: "#e4572e", fg: "#1f1e1a", ac: "#fffaf0" },
  { bg: "#fffaf0", fg: "#1f1e1a", ac: "#e4572e" },
  { bg: "#b9a6f2", fg: "#1f1e1a", ac: "#fffaf0" },
  { bg: "#9cc7e8", fg: "#1f1e1a", ac: "#e4572e" },
  { bg: "#f2a93b", fg: "#1f1e1a", ac: "#1f6f6e" },
];

function rng(seed: number) {
  let s = seed;
  for (let i = 0; i < 6; i++) s = (s * 16807) % 2147483647;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function ProjectCover({ project, className = "", tone }: { project: Project; className?: string; tone?: number }) {
  const n = parseInt(project.index, 10);
  const pal = palettes[tone ?? n % palettes.length];
  const r = rng(n * 977 + 13);
  const W = 400;
  const H = 300;
  const els: React.ReactNode[] = [];
  const stroke = { stroke: pal.fg, fill: "none", strokeWidth: 0.8, vectorEffect: "non-scaling-stroke" as const };

  switch (project.motif) {
    case "graph": {
      const nodes = Array.from({ length: 18 }, (_, i) => [60 + r() * 280, 40 + r() * 220, i % 5 === 0 ? 7 : 3] as const);
      nodes.forEach((a, i) => {
        const b = nodes[Math.floor(r() * (i || 1))];
        els.push(<line key={`e${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} {...stroke} opacity={0.55} />);
      });
      nodes.forEach((a, i) =>
        els.push(<circle key={`n${i}`} cx={a[0]} cy={a[1]} r={a[2]} fill={i % 5 === 0 ? pal.ac : pal.fg} />)
      );
      break;
    }
    case "strokes": {
      for (let k = 0; k < 7; k++) {
        let d = `M ${30 + r() * 60} ${50 + k * 30}`;
        for (let j = 0; j < 5; j++) d += ` Q ${80 + j * 60 + r() * 40} ${30 + k * 30 + r() * 60}, ${110 + j * 60} ${45 + k * 30 + r() * 30}`;
        els.push(<path key={k} d={d} stroke={k === 3 ? pal.ac : pal.fg} strokeWidth={k === 3 ? 3 : 1.2} fill="none" strokeLinecap="round" />);
      }
      els.push(<path key="c1" d="M300 70 l10 22 l6 -8 l10 2 z" fill={pal.ac} />);
      els.push(<path key="c2" d="M120 210 l10 22 l6 -8 l10 2 z" fill={pal.fg} />);
      break;
    }
    case "layers": {
      for (let k = 0; k < 6; k++) {
        const y = 60 + k * 32;
        els.push(<path key={k} d={`M ${80 + k * 8} ${y} L 220 ${y - 34} L ${340 - k * 8} ${y} L 220 ${y + 34} Z`} {...stroke} fill={k === 2 ? pal.ac : pal.bg} fillOpacity={k === 2 ? 0.9 : 1} />);
      }
      break;
    }
    case "blocks": {
      const rows = [1000, 2000, 5000, 10000];
      rows.forEach((p, i) => {
        els.push(<line key={`l${i}`} x1={40} x2={370} y1={70 + i * 50} y2={70 + i * 50} {...stroke} opacity={0.35} />);
        let x = 40;
        const c = [20, 50, 100, 100][i] / 3;
        while (x < 360) {
          els.push(<rect key={`${i}-${x}`} x={x} y={52 + i * 50} width={c} height={18} fill={i === 0 ? pal.ac : pal.fg} />);
          x += (p / 1000) * 33;
        }
      });
      break;
    }
    case "signal": {
      for (let k = 0; k < 9; k++) {
        let d = "";
        for (let x = 0; x <= W; x += 4) {
          const y = 40 + k * 26 + Math.sin(x * (0.03 + k * 0.004) + k) * 9 * Math.exp(-Math.pow((x - 200) / 120, 2)) * (1 + (k % 3));
          d += `${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)} `;
        }
        els.push(<path key={k} d={d} stroke={k === 4 ? pal.ac : pal.fg} strokeWidth={k === 4 ? 2 : 0.9} fill="none" />);
      }
      break;
    }
    case "leaf": {
      for (let k = 0; k < 16; k++) {
        const w = 300 - k * 17;
        els.push(<rect key={k} x={50} y={30 + k * 15} width={w} height={8} fill={k > 12 ? pal.ac : pal.fg} opacity={0.25 + k * 0.045} />);
      }
      break;
    }
    case "grid": {
      for (let x = 40; x < 380; x += 20) els.push(<line key={`x${x}`} x1={x} x2={x} y1={30} y2={270} {...stroke} opacity={0.25} />);
      for (let y = 30; y < 280; y += 20) els.push(<line key={`y${y}`} y1={y} y2={y} x1={40} x2={370} {...stroke} opacity={0.25} />);
      [[90, 70, 44, 30], [230, 160, 36, 36], [300, 60, 28, 22]].forEach(([x, y, w, h], i) => {
        els.push(<rect key={`b${i}`} x={x} y={y} width={w} height={h} fill="none" stroke={pal.ac} strokeWidth={2} />);
        els.push(<circle key={`o${i}`} cx={x + w / 2} cy={y + h / 2} r={4} fill={pal.fg} />);
      });
      break;
    }
    case "rings": {
      for (let k = 1; k < 10; k++) els.push(<circle key={k} cx={200} cy={150} r={k * 15} {...stroke} opacity={1 - k * 0.08} />);
      els.push(<path key="d" d="M200 150 L 320 90" stroke={pal.ac} strokeWidth={2} />);
      els.push(<circle key="c" cx={200} cy={150} r={6} fill={pal.ac} />);
      break;
    }
    case "route": {
      els.push(<path key="a" d="M50 250 C 120 200, 140 90, 210 120 S 320 60, 350 50" stroke={pal.fg} strokeWidth={1.5} fill="none" strokeDasharray="4 5" />);
      els.push(<path key="b" d="M50 250 C 160 260, 260 230, 290 160 S 330 80, 350 50" stroke={pal.ac} strokeWidth={2.5} fill="none" />);
      for (let k = 0; k < 40; k++) els.push(<circle key={k} cx={40 + r() * 320} cy={40 + r() * 220} r={1.6} fill={pal.fg} opacity={0.5} />);
      break;
    }
    case "wave": {
      for (let k = 0; k < 12; k++) {
        const y = 60 + k * 17;
        els.push(<path key={k} d={`M 30 ${y} Q 120 ${y - 20 + k * 2}, 200 ${y} T 370 ${y}`} stroke={k < 5 ? pal.ac : pal.fg} strokeWidth={0.9} fill="none" />);
      }
      break;
    }
    case "radar": {
      for (let k = 1; k < 6; k++) els.push(<circle key={k} cx={200} cy={150} r={k * 24} {...stroke} opacity={0.5} />);
      els.push(<path key="sw" d="M200 150 L 200 30 A 120 120 0 0 1 300 85 Z" fill={pal.ac} opacity={0.35} />);
      els.push(<line key="h" x1={70} x2={330} y1={150} y2={150} {...stroke} opacity={0.4} />);
      els.push(<line key="v" y1={20} y2={280} x1={200} x2={200} {...stroke} opacity={0.4} />);
      [[260, 90], [150, 110], [230, 210], [130, 190]].forEach(([x, y], i) =>
        els.push(<rect key={`p${i}`} x={x - 4} y={y - 4} width={8} height={8} fill={i === 0 ? pal.ac : pal.fg} />)
      );
      break;
    }
    case "calm": {
      for (let k = 6; k >= 1; k--) els.push(<circle key={k} cx={200} cy={140} r={k * 19} fill={k === 2 ? pal.ac : "none"} stroke={pal.fg} strokeWidth={0.8} opacity={k === 2 ? 0.9 : 0.25 + k * 0.08} />);
      let d = "";
      for (let x = 30; x <= 370; x += 5) d += `${x === 30 ? "M" : "L"}${x} ${(258 - Math.sin(x / 34) * 9 - Math.sin(x / 11) * 3).toFixed(1)} `;
      els.push(<path key="mood" d={d} stroke={pal.fg} strokeWidth={1.4} fill="none" />);
      break;
    }
    case "studio": {
      els.push(<rect key="s" x={90} y={40} width={150} height={210} fill={pal.fg} opacity={0.08} stroke={pal.fg} strokeWidth={0.8} transform="rotate(-6 165 145)" />);
      els.push(<rect key="m" x={140} y={45} width={150} height={210} fill={pal.bg} stroke={pal.fg} strokeWidth={0.8} />);
      els.push(<circle key="c" cx={215} cy={115} r={34} fill={pal.ac} />);
      for (let k = 0; k < 4; k++) els.push(<line key={k} x1={160} x2={270 - k * 18} y1={180 + k * 14} y2={180 + k * 14} stroke={pal.fg} strokeWidth={1.4} />);
      break;
    }
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={`block h-full w-full ${className}`}
      role="img"
      aria-label={`Illustration for ${project.title}`}
      style={{ background: pal.bg }}
    >
      {els}
      <rect x={10} y={H - 27} width={(`FIG. ${project.index} — ${project.motif.toUpperCase()}`.length * 6.1) + 10} height={17} fill="#fffaf0" stroke="#1f1e1a" strokeWidth={1.5} />
      <text x={15} y={H - 15} fill="#1f1e1a" fontFamily="JetBrains Mono, monospace" fontSize={9.5} letterSpacing={0.6}>
        FIG. {project.index} — {project.motif.toUpperCase()}
      </text>
    </svg>
  );
}
