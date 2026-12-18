import type { IconName } from "@/components/ui/PixelIcon";

/** Per-project visual personality: pixel icon, accent colour and window bar. */
export const identity: Record<string, { icon: IconName; accent: string; bar: string; file: string }> = {
  vensora: { icon: "radar", accent: "#21402f", bar: "#7fb8a4", file: "vensora.app" },
  wonderfoundry: { icon: "brush", accent: "#e4572e", bar: "#f2a93b", file: "wonderfoundry.studio" },
  manan: { icon: "leaf", accent: "#b9a6f2", bar: "#b9a6f2", file: "manan.care" },
  codeatlas: { icon: "graph", accent: "#1f6f6e", bar: "#9cc7e8", file: "codeatlas.graph" },
  "collaborative-canvas": { icon: "pencil", accent: "#f2a93b", bar: "#f2a93b", file: "canvas.live" },
  "enterprise-knowledge-assistant": { icon: "chat", accent: "#9cc7e8", bar: "#9cc7e8", file: "assistant.rag" },
  "warehouse-robot-scheduler": { icon: "gear", accent: "#1f6f6e", bar: "#7fb8a4", file: "scheduler.c" },
  "material-recognition-glove": { icon: "hand", accent: "#b9a6f2", bar: "#b9a6f2", file: "glove.ino" },
  "smart-diet-curation": { icon: "heart", accent: "#e4572e", bar: "#f2a93b", file: "diet.pdf" },
  "fod-detection": { icon: "eye", accent: "#1f1e1a", bar: "#9cc7e8", file: "fod.pt" },
  "water-supply-management": { icon: "drop", accent: "#9cc7e8", bar: "#9cc7e8", file: "water.sql" },
  safenav: { icon: "pin", accent: "#e4572e", bar: "#f2a93b", file: "safenav.ipynb" },
  "smart-soil-irrigation": { icon: "sprout", accent: "#7fb8a4", bar: "#7fb8a4", file: "irrigation.ino" },
};

export const idOf = (slug: string) => identity[slug] ?? { icon: "folder" as IconName, accent: "#1f1e1a", bar: "#ebe1cc", file: `${slug}.txt` };
