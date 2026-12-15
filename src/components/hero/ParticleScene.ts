import * as THREE from "three";
import { graph, panes, signals, silicon } from "./shapes";

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uStage;     // 0..3, fractional while morphing
  uniform vec3  uPointer;   // pointer ray hit in object space
  uniform float uPointerOn;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute vec3 p1;
  attribute vec3 p2;
  attribute vec3 p3;
  attribute vec4 aRand;     // x: delay, y: size, z: hue, w: phase
  varying float vLight;
  varying float vHue;
  varying float vAlpha;

  // cheap hash noise
  vec3 hash3(vec3 p){
    p = vec3(dot(p,vec3(127.1,311.7,74.7)), dot(p,vec3(269.5,183.3,246.1)), dot(p,vec3(113.5,271.9,124.6)));
    return fract(sin(p)*43758.5453)*2.0-1.0;
  }

  vec3 pick(float s){
    if (s < 0.5) return position;
    if (s < 1.5) return p1;
    if (s < 2.5) return p2;
    return p3;
  }

  void main(){
    float from = floor(uStage);
    float t = uStage - from;
    // staggered morph: each particle leaves at its own moment
    float d = aRand.x * 0.45;
    float k = clamp((t - d) / 0.55, 0.0, 1.0);
    k = k < 0.5 ? 4.0*k*k*k : 1.0 - pow(-2.0*k + 2.0, 3.0) / 2.0;
    vec3 a = pick(from);
    vec3 b = pick(min(from + 1.0, 3.0));
    vec3 pos = mix(a, b, k);

    // in-flight scatter: particles lift off the surface mid-morph
    float flight = sin(k * 3.14159);
    pos += hash3(a * 3.1 + aRand.w) * flight * 0.35;

    // idle breathing
    pos += 0.012 * vec3(sin(uTime*0.9 + aRand.w*6.28), cos(uTime*0.7 + aRand.w*4.0), sin(uTime*0.6 + aRand.w*5.0));

    // pointer: a soft lens that pushes points away and lights them
    vec3 toP = pos - uPointer;
    float dist = length(toP.xy);
    float lens = smoothstep(0.65, 0.0, dist) * uPointerOn;
    pos.xy += normalize(toP.xy + 1e-4) * lens * 0.12;
    pos.z  += lens * 0.15;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.6 + aRand.y) * uPixelRatio * (1.0 + lens * 1.4) / -mv.z;

    vLight = lens;
    vHue = aRand.z;
    vAlpha = 0.35 + 0.5 * smoothstep(-1.5, 1.2, pos.z);
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  uniform vec3 uIvory;
  uniform vec3 uSand;
  uniform vec3 uWine;
  varying float vLight;
  varying float vHue;
  varying float vAlpha;
  void main(){
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;
    float soft = smoothstep(0.5, 0.15, r);
    vec3 col = mix(uIvory, uSand, step(0.82, vHue));
    col = mix(col, uWine, step(0.95, vHue));
    col = mix(col, uSand, vLight * 0.8);
    gl_FragColor = vec4(col, soft * vAlpha * (0.78 + vLight * 0.22));
  }
`;

export type SceneOptions = { count: number; pixelRatio: number; still?: boolean };

/**
 * Vanilla three.js scene. Kept outside React so the render loop is explicit:
 * it renders only while visible, and only when something changed or time is
 * advancing.
 */
export class ParticleScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  private points: THREE.Points;
  private material: THREE.ShaderMaterial;
  private raf = 0;
  private running = false;
  private last = 0;
  private pointer = { x: 0, y: 0, tx: 0, ty: 0, on: 0, ton: 0 };
  private stage = 0;
  private stageTarget = 0;
  private still: boolean;
  private frames: number[] = [];
  onSlow?: () => void;

  constructor(private canvas: HTMLCanvasElement, opts: SceneOptions) {
    this.still = !!opts.still;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(opts.pixelRatio);
    this.renderer.setClearColor(0x000000, 0);
    this.camera.position.set(0, 0, 6.2);

    const n = opts.count;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(panes(n), 3));
    geo.setAttribute("p1", new THREE.BufferAttribute(graph(n), 3));
    geo.setAttribute("p2", new THREE.BufferAttribute(signals(n), 3));
    geo.setAttribute("p3", new THREE.BufferAttribute(silicon(n), 3));
    const rand = new Float32Array(n * 4);
    for (let i = 0; i < n * 4; i++) rand[i] = Math.random();
    geo.setAttribute("aRand", new THREE.BufferAttribute(rand, 4));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3);

    this.material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uStage: { value: 0 },
        uPointer: { value: new THREE.Vector3(9, 9, 0) },
        uPointerOn: { value: 0 },
        uSize: { value: n > 12000 ? 10 : 12 },
        uPixelRatio: { value: opts.pixelRatio },
        uIvory: { value: new THREE.Color("#f2efe6") },
        uSand: { value: new THREE.Color("#c3a47a") },
        uWine: { value: new THREE.Color("#b2475f") },
      },
    });
    this.points = new THREE.Points(geo, this.material);
    this.scene.add(this.points);
    this.resize();
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // keep the object a sensible size on portrait screens
    // Desktop: object lives in the right half, clear of the name.
    // Portrait: object sits in the upper half, name below it.
    const portrait = w / h < 0.9;
    this.camera.position.z = portrait ? 9.5 : 7.2;
    this.camera.updateProjectionMatrix();
    this.points.position.set(portrait ? 0 : 1.75, portrait ? 0.55 : 0.25, 0);
    this.points.scale.setScalar(portrait ? 0.78 : 0.9);
    this.renderOnce();
  }

  setPointer(nx: number, ny: number, active: boolean) {
    this.pointer.tx = nx;
    this.pointer.ty = ny;
    this.pointer.ton = active ? 1 : 0;
  }

  setStage(s: number) {
    this.stageTarget = Math.max(0, Math.min(3, s));
    if (this.still) {
      this.stage = Math.round(this.stageTarget);
      this.renderOnce();
    }
  }

  start() {
    if (this.running || this.still) return;
    this.running = true;
    this.last = performance.now();
    const loop = () => {
      if (!this.running) return;
      this.raf = requestAnimationFrame(loop);
      this.tick();
    };
    loop();
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  private tick() {
    const now = performance.now();
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    this.watchFrameRate(dt);
    const p = this.pointer;
    const e = 1 - Math.pow(0.002, dt);
    p.x += (p.tx - p.x) * e;
    p.y += (p.ty - p.y) * e;
    p.on += (p.ton - p.on) * e;
    this.stage += (this.stageTarget - this.stage) * (1 - Math.pow(0.02, dt));

    const u = this.material.uniforms;
    u.uTime.value += dt;
    u.uStage.value = this.stage;
    u.uPointerOn.value = p.on;

    // perspective follows the cursor
    this.points.rotation.y = p.x * 0.45 + Math.sin(u.uTime.value * 0.15) * 0.08;
    this.points.rotation.x = -p.y * 0.3;

    // project pointer into object space on the z=0 plane
    const v = new THREE.Vector3(p.x, p.y, 0.5).unproject(this.camera);
    const dir = v.sub(this.camera.position).normalize();
    const hit = this.camera.position.clone().add(dir.multiplyScalar(-this.camera.position.z / dir.z));
    this.points.worldToLocal(hit);
    (u.uPointer.value as THREE.Vector3).copy(hit);

    this.renderer.render(this.scene, this.camera);
  }

  /** If the device can't hold ~40fps, ask the host to drop quality once. */
  private watchFrameRate(dt: number) {
    if (!this.onSlow) return;
    this.frames.push(dt);
    if (this.frames.length < 90) return;
    const avg = this.frames.reduce((a, b) => a + b, 0) / this.frames.length;
    this.frames = [];
    if (avg > 1 / 40) {
      const cb = this.onSlow;
      this.onSlow = undefined;
      cb();
    }
  }

  setPixelRatio(pr: number) {
    this.renderer.setPixelRatio(pr);
    this.material.uniforms.uPixelRatio.value = pr;
    this.resize();
  }

  renderOnce() {
    this.material.uniforms.uStage.value = this.stage;
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.stop();
    this.points.geometry.dispose();
    this.material.dispose();
    this.renderer.dispose();
  }
}
