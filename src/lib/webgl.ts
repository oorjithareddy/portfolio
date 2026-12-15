/** Capability check + a coarse quality tier for adaptive rendering. */
export type GLTier = "none" | "low" | "high";

let cached: GLTier | null = null;
/** Detected once per page load. */
export function glTier(): GLTier {
  if (cached === null) cached = detectGLTier();
  return cached;
}

export function detectGLTier(): GLTier {
  if (typeof window === "undefined") return "none";
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") || canvas.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return "none";
    const nav = navigator as Navigator & { deviceMemory?: number };
    const cores = nav.hardwareConcurrency ?? 4;
    const mem = nav.deviceMemory ?? 4;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const small = Math.min(window.innerWidth, window.innerHeight) < 700;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    if (cores <= 4 || mem <= 4 || coarse || small) return "low";
    return "high";
  } catch {
    return "none";
  }
}
