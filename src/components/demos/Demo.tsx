"use client";

import dynamic from "next/dynamic";
import type { DemoKind } from "@/content/projects";

const Loading = () => <div className="flex h-64 items-center justify-center"><span className="label text-graphite">Loading model…</span></div>;
const pick = (name: string) => dynamic(() => import("./SmallDemos").then((m) => (m as unknown as Record<string, React.ComponentType>)[name]), { ssr: false, loading: Loading });

const map: Record<DemoKind, React.ComponentType> = {
  "dependency-graph": dynamic(() => import("./DependencyGraphDemo"), { ssr: false, loading: Loading }),
  "canvas-sync": dynamic(() => import("./CanvasSyncDemo"), { ssr: false, loading: Loading }),
  "query-router": dynamic(() => import("./QueryRouterDemo"), { ssr: false, loading: Loading }),
  scheduler: dynamic(() => import("./SchedulerDemo"), { ssr: false, loading: Loading }),
  "product-flow": pick("ProductFlowDemo"),
  "studio-layers": pick("StudioLayersDemo"),
  "sensor-fusion": pick("SensorFusionDemo"),
  "diet-filter": pick("DietFilterDemo"),
  "detection-pipeline": pick("DetectionPipelineDemo"),
  "billing-flow": pick("BillingFlowDemo"),
  "safety-score": pick("SafetyScoreDemo"),
  "irrigation-loop": pick("IrrigationLoopDemo"),
  breathing: pick("BreathingDemo"),
};

export default function Demo({ kind }: { kind: DemoKind }) {
  const C = map[kind];
  return <C />;
}
