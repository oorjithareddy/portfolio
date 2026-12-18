import * as THREE from "three";
import { gsap } from "gsap";

/**
 * "The Workbench" diorama — every object is procedural, built from toy-brick
 * parts (boxes + studs) so there are no model files to download.
 *
 * Performance notes
 *  - one WebGL context, one scene, flat Lambert materials (no PBR)
 *  - all studs share ONE InstancedMesh (per-instance colour)
 *  - renders only while on-screen; shadows only on the "high" tier
 *  - "pixel mode" renders at a fraction of the resolution and lets CSS
 *    upscale with nearest-neighbour for a crisp 8-bit look
 */

const PAL = {
  forest: 0x2f5a42,
  forestDark: 0x21402f,
  cream: 0xf1e6cc,
  beige: 0xe3d3ad,
  ink: 0x1f1e1a,
  tomato: 0xe4572e,
  marigold: 0xf2a93b,
  teal: 0x1f6f6e,
  mint: 0x7fb8a4,
  lilac: 0xb9a6f2,
  sky: 0x9cc7e8,
  silver: 0xb9b6ad,
};

const U = 0.5; // one stud pitch
type Hit = "bot" | "computer" | "chip" | "plant" | null;

export type DeskOptions = { tier: "low" | "high"; still?: boolean; onHit?: (what: Exclude<Hit, null>) => void };

export class DeskScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.OrthographicCamera;
  private root = new THREE.Group();
  private studs: THREE.InstancedMesh;
  private studCount = 0;
  private studMatrix = new THREE.Matrix4();
  private mats = new Map<number, THREE.MeshLambertMaterial>();
  private disposables: { dispose(): void }[] = [];
  private raf = 0;
  private running = false;
  private last = 0;
  private t = 0;
  private pointer = new THREE.Vector2(0, 0);
  private pTarget = new THREE.Vector2(0, 0);
  private ray = new THREE.Raycaster();
  private hitables: { obj: THREE.Object3D; id: Exclude<Hit, null> }[] = [];
  private scroll = 0;
  private pixel = false;
  private basePR: number;
  private screenCtx: CanvasRenderingContext2D;
  private screenTex: THREE.CanvasTexture;
  private screenMode = 0;
  private lastScreen = 0;
  // animated parts
  private bot = new THREE.Group();
  private botHead = new THREE.Group();
  private botArmR = new THREE.Group();
  private botEyes: THREE.Mesh[] = [];
  private chip = new THREE.Group();
  private floaters: THREE.Group[] = [];
  private computer = new THREE.Group();
  private plant = new THREE.Group();
  private hovering: Hit = null;
  private blinkAt = 2;
  private still: boolean;
  private opts: DeskOptions;

  constructor(private canvas: HTMLCanvasElement, opts: DeskOptions) {
    this.opts = opts;
    this.still = !!opts.still;
    this.basePR = Math.min(window.devicePixelRatio, opts.tier === "high" ? 1.75 : 1.25);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: opts.tier === "high", alpha: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(this.basePR);
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.shadowMap.enabled = opts.tier === "high";
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    this.camera.position.set(11, 10, 11);
    this.camera.lookAt(0, 0.7, 0);

    // light: warm sun + sky/ground fill
    this.scene.add(new THREE.HemisphereLight(0xfff4e0, 0x6a7f6a, 1.35));
    const sun = new THREE.DirectionalLight(0xffffff, 1.6);
    sun.position.set(6, 12, 4);
    sun.castShadow = opts.tier === "high";
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -8;
    sun.shadow.camera.right = 8;
    sun.shadow.camera.top = 8;
    sun.shadow.camera.bottom = -8;
    sun.shadow.bias = -0.0015;
    sun.shadow.radius = 3;
    this.scene.add(sun);

    // studs (shared instanced mesh)
    const studGeo = new THREE.CylinderGeometry(U * 0.3, U * 0.3, U * 0.18, 10);
    this.disposables.push(studGeo);
    this.studs = new THREE.InstancedMesh(studGeo, new THREE.MeshLambertMaterial(), 900);
    this.studs.castShadow = true;
    this.studs.count = 0;

    // pixel screen texture
    const sc = document.createElement("canvas");
    sc.width = 96;
    sc.height = 72;
    this.screenCtx = sc.getContext("2d")!;
    this.screenTex = new THREE.CanvasTexture(sc);
    this.screenTex.magFilter = THREE.NearestFilter;
    this.screenTex.minFilter = THREE.NearestFilter;
    this.screenTex.colorSpace = THREE.SRGBColorSpace;
    this.disposables.push(this.screenTex);

    this.build();
    this.root.add(this.studs);
    this.studs.instanceMatrix.needsUpdate = true;
    if (this.studs.instanceColor) this.studs.instanceColor.needsUpdate = true;
    this.scene.add(this.root);
    this.drawScreen();
    this.resize();
  }

  // ───────────── building blocks ─────────────
  private mat(color: number) {
    let m = this.mats.get(color);
    if (!m) {
      m = new THREE.MeshLambertMaterial({ color, flatShading: true });
      this.mats.set(color, m);
    }
    return m;
  }

  private box(w: number, h: number, d: number, color: number, parent: THREE.Object3D, x = 0, y = 0, z = 0) {
    const g = new THREE.BoxGeometry(w, h, d);
    this.disposables.push(g);
    const m = new THREE.Mesh(g, this.mat(color));
    m.position.set(x, y + h / 2, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  /** Brick of w×d studs and given height; studs on top unless `smooth`. Returns its group. */
  private brick(w: number, d: number, h: number, color: number, parent: THREE.Object3D, x = 0, y = 0, z = 0, smooth = false) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    parent.add(g);
    this.box(w * U, h, d * U, color, g, 0, 0, 0);
    if (!smooth)
      for (let i = 0; i < w; i++)
        for (let j = 0; j < d; j++) this.addStud(g, new THREE.Vector3((i - (w - 1) / 2) * U, h + U * 0.09, (j - (d - 1) / 2) * U), color);
    return g;
  }

  private studOwners: { parent: THREE.Object3D; local: THREE.Vector3; idx: number }[] = [];
  private addStud(parent: THREE.Object3D, local: THREE.Vector3, color: number) {
    if (this.studCount >= 900) return;
    const idx = this.studCount++;
    this.studOwners.push({ parent, local: local.clone(), idx });
    this.studs.setColorAt(idx, new THREE.Color(color));
    this.studs.count = this.studCount;
  }

  /** Recompute stud world transforms (parents move during animation). */
  private syncStuds() {
    const inv = new THREE.Matrix4().copy(this.root.matrixWorld).invert();
    const v = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    for (const o of this.studOwners) {
      o.parent.updateWorldMatrix(true, false);
      const m = new THREE.Matrix4().multiplyMatrices(inv, o.parent.matrixWorld);
      m.decompose(v, q, s);
      this.studMatrix.compose(o.local.clone().multiply(s).applyQuaternion(q).add(v), q, s);
      this.studs.setMatrixAt(o.idx, this.studMatrix);
    }
    this.studs.instanceMatrix.needsUpdate = true;
  }

  // ───────────── the diorama ─────────────
  private build() {
    const r = this.root;

    // baseplate
    const plate = new THREE.Group();
    r.add(plate);
    this.brick(16, 12, 0.22, PAL.forest, plate, 0, -0.22, 0);

    // ── retro computer (left-back)
    const pc = this.computer;
    pc.position.set(-1.5, 0, -1.15);
    r.add(pc);
    this.brick(6, 5, 0.32, PAL.beige, pc, 0, 0, 0); // base unit
    this.box(2.7, 2.05, 2.2, PAL.cream, pc, 0, 0.32, -0.05); // CRT body
    this.box(2.25, 1.6, 0.12, PAL.ink, pc, 0, 0.55, 1.08); // bezel
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.4), new THREE.MeshBasicMaterial({ map: this.screenTex }));
    this.disposables.push(screen.geometry, screen.material as THREE.Material);
    screen.position.set(0, 1.35, 1.15);
    pc.add(screen);
    this.box(0.3, 0.12, 0.08, PAL.tomato, pc, 0.95, 0.4, 1.12); // power led strip
    this.box(0.5, 0.1, 0.08, PAL.ink, pc, -0.7, 0.42, 1.12); // floppy slot
    this.brick(2, 2, 0.32, PAL.marigold, pc, 0.6, 2.37, -0.4); // brick on top
    this.hitables.push({ obj: pc, id: "computer" });

    // keyboard
    const kb = new THREE.Group();
    kb.position.set(-1.45, 0, 1.15);
    r.add(kb);
    this.box(3.1, 0.18, 1.1, PAL.beige, kb, 0, 0, 0);
    const keyGeo = new THREE.BoxGeometry(0.2, 0.1, 0.2);
    this.disposables.push(keyGeo);
    const keys = new THREE.InstancedMesh(keyGeo, new THREE.MeshLambertMaterial({ flatShading: true }), 44);
    let k = 0;
    for (let row = 0; row < 4; row++)
      for (let col = 0; col < 11; col++) {
        const m = new THREE.Matrix4().makeTranslation(-1.3 + col * 0.26, 0.23, -0.38 + row * 0.25);
        keys.setMatrixAt(k, m);
        const special = (row === 3 && col > 2 && col < 8) ? PAL.cream : (row === 0 && col === 10) || (row === 2 && col === 10) ? PAL.tomato : row === 0 && col < 2 ? PAL.teal : 0xf6efdd;
        keys.setColorAt(k, new THREE.Color(special));
        k++;
      }
    keys.castShadow = true;
    kb.add(keys);
    this.disposables.push(keys.material as THREE.Material);

    // ── Bit the robot (right)
    const bot = this.bot;
    bot.position.set(2.45, 0, 1.0);
    bot.rotation.y = Math.PI / 4;
    r.add(bot);
    this.box(0.3, 0.45, 0.35, PAL.ink, bot, -0.2, 0, 0); // legs
    this.box(0.3, 0.45, 0.35, PAL.ink, bot, 0.2, 0, 0);
    this.brick(2, 2, 0.85, PAL.marigold, bot, 0, 0.45, 0, true); // torso
    this.box(0.5, 0.3, 0.06, PAL.teal, bot, 0, 0.75, 0.52); // chest panel
    this.box(0.12, 0.12, 0.07, PAL.tomato, bot, -0.12, 0.84, 0.54);
    const armL = new THREE.Group();
    armL.position.set(-0.62, 1.2, 0);
    bot.add(armL);
    this.box(0.22, 0.65, 0.26, PAL.tomato, armL, 0, -0.65, 0);
    this.botArmR.position.set(0.62, 1.2, 0);
    bot.add(this.botArmR);
    this.box(0.22, 0.65, 0.26, PAL.tomato, this.botArmR, 0, -0.65, 0);
    const head = this.botHead;
    head.position.set(0, 1.32, 0);
    bot.add(head);
    this.brick(2, 2, 0.75, PAL.cream, head, 0, 0, 0);
    this.box(0.82, 0.38, 0.06, PAL.ink, head, 0, 0.2, 0.5); // visor
    for (const x of [-0.18, 0.18]) {
      const eye = this.box(0.12, 0.14, 0.04, PAL.sky, head, x, 0.32, 0.54);
      eye.material = new THREE.MeshLambertMaterial({ color: PAL.sky, emissive: PAL.sky, emissiveIntensity: 0.6 });
      this.disposables.push(eye.material as THREE.Material);
      this.botEyes.push(eye);
    }
    this.box(0.06, 0.4, 0.06, PAL.ink, head, 0, 0.92, 0); // antenna
    const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 0), this.mat(PAL.tomato));
    this.disposables.push(ball.geometry);
    ball.position.set(0, 1.38, 0);
    head.add(ball);
    this.hitables.push({ obj: bot, id: "bot" });

    // ── microchip (front-right)
    const chip = this.chip;
    chip.position.set(0.55, 0, 2.15);
    r.add(chip);
    this.box(1.3, 0.2, 1.3, PAL.ink, chip, 0, 0, 0);
    this.box(0.5, 0.04, 0.5, PAL.teal, chip, 0, 0.2, 0);
    const pinGeo = new THREE.BoxGeometry(0.1, 0.06, 0.22);
    this.disposables.push(pinGeo);
    const pins = new THREE.InstancedMesh(pinGeo, this.mat(PAL.silver), 24);
    for (let i = 0; i < 24; i++) {
      const side = Math.floor(i / 6);
      const t = -0.5 + (i % 6) * 0.2;
      const m = new THREE.Matrix4();
      if (side < 2) m.makeTranslation(t, 0.05, side ? 0.75 : -0.75);
      else m.makeRotationY(Math.PI / 2).setPosition(side === 2 ? 0.75 : -0.75, 0.05, t);
      pins.setMatrixAt(i, m);
    }
    chip.add(pins);
    this.hitables.push({ obj: chip, id: "chip" });

    // ── plant (back-right)
    const plant = this.plant;
    plant.position.set(2.9, 0, -2.0);
    r.add(plant);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.6, 7), this.mat(PAL.tomato));
    pot.position.y = 0.3;
    pot.castShadow = true;
    plant.add(pot);
    this.disposables.push(pot.geometry);
    const leafGeo = new THREE.IcosahedronGeometry(0.32, 0);
    this.disposables.push(leafGeo);
    [[0, 0.95, 0, 1.2], [0.22, 1.3, 0.1, 0.9], [-0.2, 1.25, -0.1, 0.95], [0.02, 1.62, 0, 0.75]].forEach(([x, y, z, s]) => {
      const l = new THREE.Mesh(leafGeo, this.mat(PAL.mint));
      l.position.set(x, y, z);
      l.scale.setScalar(s);
      l.castShadow = true;
      plant.add(l);
    });
    this.hitables.push({ obj: plant, id: "plant" });

    // ── mug
    const mug = new THREE.Group();
    mug.position.set(-3.05, 0, 1.6);
    r.add(mug);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.55, 10), this.mat(PAL.lilac));
    cup.position.y = 0.275;
    cup.castShadow = true;
    mug.add(cup);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.05, 5, 10), this.mat(PAL.lilac));
    handle.position.set(0.32, 0.3, 0);
    mug.add(handle);
    this.disposables.push(cup.geometry, handle.geometry);

    // ── loose bricks on the plate
    this.brick(2, 4, 0.36, PAL.teal, r, -3.0, 0, -1.6);
    this.brick(2, 2, 0.36, PAL.lilac, r, -3.0, 0.36, -1.85);
    this.brick(4, 2, 0.36, PAL.marigold, r, 1.2, 0, -2.35);

    // ── floating bricks
    ([[PAL.tomato, -2.4, 3.6, 0.2], [PAL.sky, 1.0, 4.1, -1.4], [PAL.marigold, -3.4, 2.6, 2.6]] as const).forEach(([c, x, y, z], i) => {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.rotation.set(0.4 * i, 0.6 + i, 0.2);
      r.add(g);
      this.brick(2, i === 1 ? 1 : 2, 0.36, c, g, 0, 0, 0);
      this.floaters.push(g);
    });

    // soft contact shadow under everything on low tier (no shadow maps)
    if (this.opts.tier === "low") {
      const sh = new THREE.Mesh(new THREE.CircleGeometry(5.2, 24), new THREE.MeshBasicMaterial({ color: 0x1f1e1a, transparent: true, opacity: 0.07 }));
      sh.rotation.x = -Math.PI / 2;
      sh.position.y = -0.23;
      sh.scale.set(1, 0.75, 1);
      r.add(sh);
      this.disposables.push(sh.geometry, sh.material as THREE.Material);
    }
  }

  // ───────────── pixel screen ─────────────
  private drawScreen() {
    const c = this.screenCtx;
    const W = 96;
    const H = 72;
    c.fillStyle = "#14261c";
    c.fillRect(0, 0, W, H);
    const t = Math.floor(this.t * 6);
    if (this.screenMode === 0) {
      // scrolling "code": coloured bars of varying length, one per line
      const cols = ["#7fb8a4", "#f2a93b", "#9cc7e8", "#e4572e", "#f5eedf"];
      for (let i = 0; i < 12; i++) {
        const line = i + t;
        const indent = ((line * 7) % 4) * 4;
        const len = 10 + ((line * 37) % 50);
        c.fillStyle = cols[(line * 3) % cols.length];
        c.fillRect(4 + indent, 3 + i * 6, len, 3);
        if (line % 3 === 0) {
          c.fillStyle = "#f5eedf";
          c.fillRect(6 + indent + len, 3 + i * 6, 8, 3);
        }
      }
      if (t % 2) {
        c.fillStyle = "#f5eedf";
        c.fillRect(4, 66, 4, 4); // cursor
      }
    } else if (this.screenMode === 1) {
      // "HI!" in 5x5 pixel letters
      const glyphs: Record<string, string[]> = {
        H: ["1...1", "1...1", "11111", "1...1", "1...1"],
        I: ["111", ".1.", ".1.", ".1.", "111"],
        "!": ["1", "1", "1", ".", "1"],
      };
      let x = 20;
      for (const ch of "HI!") {
        const g = glyphs[ch];
        g.forEach((row, y) => [...row].forEach((p, i) => p === "1" && (c.fillStyle = "#f2a93b", c.fillRect(x + i * 6, 14 + y * 6, 5, 5))));
        x += g[0].length * 6 + 6;
      }
      c.fillStyle = "#7fb8a4";
      c.fillRect(10, 56, ((t % 20) / 20) * 76, 4);
    } else {
      // heart
      const heart = [".11.11.", "1111111", "1111111", ".11111.", "..111..", "...1..."];
      const s = t % 4 < 2 ? 7 : 6;
      heart.forEach((row, y) => [...row].forEach((p, i) => p === "1" && (c.fillStyle = "#e4572e", c.fillRect(48 - 3.5 * s + i * s, 14 + y * s, s - 1, s - 1))));
    }
    // scanlines
    c.fillStyle = "rgba(0,0,0,.18)";
    for (let y = 0; y < H; y += 2) c.fillRect(0, y, W, 1);
    this.screenTex.needsUpdate = true;
  }

  // ───────────── public API ─────────────
  /** Bricks drop in and snap together. */
  assemble() {
    const parts = this.root.children.filter((c) => c !== this.studs);
    if (this.still) return;
    parts.forEach((p) => {
      p.userData.home = p.position.y;
      p.position.y += 7;
      p.visible = false;
    });
    const tl = gsap.timeline({ onUpdate: () => this.syncStuds() });
    parts.forEach((p, i) => {
      tl.add(() => void (p.visible = true), 0.08 * i);
      tl.to(p.position, { y: p.userData.home, duration: 0.9, ease: "bounce.out" }, 0.08 * i);
    });
    // studs stay hidden until their parent lands
    this.studs.visible = false;
    tl.add(() => void (this.studs.visible = true), 0.08 * parts.length);
    this.start();
    return tl;
  }

  setPointer(nx: number, ny: number) {
    this.pTarget.set(nx, ny);
    this.ray.setFromCamera(new THREE.Vector2(nx, ny), this.camera);
    const hit = this.pick();
    if (hit !== this.hovering) {
      this.hovering = hit;
      this.canvas.style.cursor = hit ? "pointer" : "";
    }
  }

  private pick(): Hit {
    const objs = this.hitables.map((h) => h.obj);
    const res = this.ray.intersectObjects(objs, true)[0];
    if (!res) return null;
    let o: THREE.Object3D | null = res.object;
    while (o) {
      const h = this.hitables.find((x) => x.obj === o);
      if (h) return h.id;
      o = o.parent;
    }
    return null;
  }

  click(nx: number, ny: number) {
    this.ray.setFromCamera(new THREE.Vector2(nx, ny), this.camera);
    const hit = this.pick();
    if (hit) this.trigger(hit);
    return hit;
  }

  trigger(hit: Exclude<Hit, null>) {
    if (hit === "bot") this.wave();
    if (hit === "computer") {
      this.screenMode = (this.screenMode + 1) % 3;
      this.drawScreen();
    }
    if (hit === "chip") gsap.to(this.chip.rotation, { y: this.chip.rotation.y + Math.PI, duration: 0.8, ease: "back.out(2)" });
    if (hit === "plant") gsap.fromTo(this.plant.scale, { y: 0.8 }, { y: 1, duration: 0.8, ease: "elastic.out(1.2, 0.4)" });
    this.opts.onHit?.(hit);
    if (this.still) this.renderOnce();
  }

  wave() {
    gsap.timeline()
      .to(this.botArmR.rotation, { z: 2.6, duration: 0.3, ease: "back.out(2)" })
      .to(this.botArmR.rotation, { x: 0.4, duration: 0.18, yoyo: true, repeat: 3 })
      .to(this.botArmR.rotation, { z: 0, x: 0, duration: 0.5, ease: "bounce.out" });
    gsap.fromTo(this.bot.position, { y: 0 }, { y: 0.35, duration: 0.25, yoyo: true, repeat: 1, ease: "power2.out" });
  }

  /** 0..1 as the hero scrolls away — the diorama turns and sinks. */
  setScroll(p: number) {
    this.scroll = p;
    if (this.still) this.renderOnce();
  }

  setPixelMode(on: boolean) {
    this.pixel = on;
    this.renderer.setPixelRatio(on ? 0.28 : this.basePR);
    this.canvas.classList.toggle("pixelated", on);
    this.resize();
  }
  get pixelMode() {
    return this.pixel;
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    const aspect = w / h;
    const view = aspect < 1 ? (5.2 / aspect) * 0.9 : w < 1000 ? 4.7 : 6.0; // tighter framing on phones/tablets // keep the plate in frame on portrait screens
    this.camera.left = -view * aspect;
    this.camera.right = view * aspect;
    this.camera.top = view;
    this.camera.bottom = -view;
    this.camera.updateProjectionMatrix();
    this.renderOnce();
  }

  start() {
    if (this.running) return;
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
    this.t += dt;
    const e = 1 - Math.pow(0.004, dt);
    this.pointer.lerp(this.pTarget, e);

    // idle life
    this.floaters.forEach((f, i) => {
      f.position.y += Math.sin(this.t * 1.3 + i * 2) * 0.004;
      f.rotation.y += dt * (0.25 + i * 0.1);
    });
    this.botHead.rotation.y = this.pointer.x * 0.6;
    this.botHead.rotation.x = -this.pointer.y * 0.25;
    if (this.t > this.blinkAt) {
      this.botEyes.forEach((eye) => (eye.scale.y = 0.15));
      if (this.t > this.blinkAt + 0.12) {
        this.botEyes.forEach((eye) => (eye.scale.y = 1));
        this.blinkAt = this.t + 2 + Math.random() * 3;
      }
    }
    if (this.t - this.lastScreen > 0.16) {
      this.lastScreen = this.t;
      this.drawScreen();
    }
    this.applyRootTransform();
    this.syncStuds();
    this.renderer.render(this.scene, this.camera);
  }

  private applyRootTransform() {
    this.root.rotation.y = -0.2 + this.pointer.x * 0.22 + this.scroll * 0.9;
    this.root.rotation.x = this.pointer.y * -0.06;
    this.root.position.y = -this.scroll * 2.2;
    this.root.updateMatrixWorld(true);
  }

  renderOnce() {
    this.applyRootTransform();
    this.syncStuds();
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.stop();
    gsap.killTweensOf([this.botArmR.rotation, this.bot.position, this.chip.rotation, this.plant.scale]);
    this.disposables.forEach((d) => d.dispose());
    this.mats.forEach((m) => m.dispose());
    (this.studs.material as THREE.Material).dispose();
    this.studs.dispose();
    this.renderer.dispose();
  }
}
