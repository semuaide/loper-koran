import * as THREE from "three";
import { makeRaka, bikeMesh, actorMesh, powerMesh, paperMesh, type Rig } from "./models";
import { buildChunk, disposeTree, roadTexture, THEMES, CHUNK } from "./world";
import { MAILBOX_X, LANE_W, BALCONY_Y, BMX } from "../game/defs";
import { CHASE_MAX, type Sim, type GameEvent } from "../game/sim";
import type { Quality } from "../core/save";

function iconTex(kind: "target" | "done" | "alert" | "high" | "fake" | "arrow" | "arrowL") {
  const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d")!;
  x.fillStyle = kind === "alert" || kind === "fake" || kind === "arrow" || kind === "arrowL" ? "#e53935" : kind === "high" ? "#1e88e5" : kind === "done" ? "#2e7d4f" : "#1fae55"; x.strokeStyle = "#fff"; x.lineWidth = 8;
  x.beginPath(); x.arc(64, 56, 48, 0, 7); x.fill(); x.stroke();
  x.beginPath(); x.moveTo(48, 100); x.lineTo(80, 100); x.lineTo(64, 124); x.fill();
  x.fillStyle = "#fff"; x.strokeStyle = "#fff";
  if (kind === "target") { x.fillRect(38, 34, 52, 44); x.fillStyle = "#1fae55"; x.fillRect(44, 40, 18, 14); for (let i = 0; i < 3; i++) x.fillRect(66, 40 + i * 7, 18, 4); x.fillRect(44, 62, 40, 4); x.fillRect(44, 69, 40, 4); }
  else if (kind === "done") { x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(42, 58); x.lineTo(58, 74); x.lineTo(88, 40); x.stroke(); }
  else if (kind === "high") { x.beginPath(); x.moveTo(64, 24); x.lineTo(92, 56); x.lineTo(74, 56); x.lineTo(74, 86); x.lineTo(54, 86); x.lineTo(54, 56); x.lineTo(36, 56); x.fill(); }
  else if (kind === "arrow" || kind === "arrowL") { if (kind === "arrowL") { x.translate(128, 0); x.scale(-1, 1); } x.beginPath(); x.moveTo(98, 56); x.lineTo(64, 26); x.lineTo(64, 44); x.lineTo(32, 44); x.lineTo(32, 68); x.lineTo(64, 68); x.lineTo(64, 86); x.fill(); }
  else if (kind === "fake") { x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.moveTo(44, 36); x.lineTo(84, 76); x.moveTo(84, 36); x.lineTo(44, 76); x.stroke(); }
  else { x.font = "900 70px sans-serif"; x.textAlign = "center"; x.fillText("!", 64, 82); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true });
}

export class World {
  renderer: THREE.WebGLRenderer; scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(60, 1, 0.5, 220);
  sun = new THREE.DirectionalLight(0xffffff, 2.4); hemi = new THREE.HemisphereLight(0xdff1ff, 0x8a7a60, 1.7);
  raka: Rig; sim: Sim | null = null;
  chunks = new Map<number, THREE.Group>();
  road: THREE.Mesh; far: THREE.Group;
  objs = new Map<number, THREE.Object3D>();
  coins: THREE.InstancedMesh; dots: THREE.InstancedMesh; ring: THREE.Mesh; parts: THREE.InstancedMesh;
  plist: { p: THREE.Vector3; v: THREE.Vector3; life: number; c: THREE.Color; s: number }[] = [];
  mTarget = iconTex("target"); mDone = iconTex("done"); mAlert = iconTex("alert"); mHigh = iconTex("high"); mFake = iconTex("fake"); mArrow = iconTex("arrow"); mArrowL = iconTex("arrowL");
  weather: THREE.InstancedMesh; beam: THREE.Mesh; chaser: THREE.Object3D; aimLob = false; bmx = "hijau-todak";
  bossParts: THREE.Object3D[] = [];
  warnMat = new THREE.MeshBasicMaterial({ color: 0xff3020, transparent: true, opacity: 0.4, depthWrite: false });
  warnGeo = new THREE.PlaneGeometry(LANE_W, 14).rotateX(-Math.PI / 2);
  bossObj: THREE.Object3D | null = null; bossShield: THREE.Mesh;
  throwT = 0; throwSide = 0; shake = 0; time = 0; camX = 0;
  reduceMotion = false; menuMode = true; aimSide = 0; quality: Quality = "auto";
  private m4 = new THREE.Matrix4(); private v3 = new THREE.Vector3();

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(1024, 1024);
    const sc = this.sun.shadow.camera; sc.left = -16; sc.right = 16; sc.top = 22; sc.bottom = -22; sc.near = 1; sc.far = 70;
    this.sun.shadow.bias = -0.0008; this.sun.shadow.normalBias = 0.04;
    this.scene.add(this.sun, this.sun.target, this.hemi);
    this.road = new THREE.Mesh(new THREE.PlaneGeometry(7.2, CHUNK * 7).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: roadTexture() }));
    (this.road.material as THREE.MeshLambertMaterial).map!.repeat.set(1, 10);
    this.road.receiveShadow = true; this.scene.add(this.road);
    this.far = new THREE.Group();
    const hill = new THREE.MeshLambertMaterial({ color: 0x6f9a6a, flatShading: true });
    for (let i = -4; i <= 4; i++) { const h = new THREE.Mesh(new THREE.ConeGeometry(22, 14 + ((i * 7 + 30) % 10), 6), hill); h.position.set(i * 26, 4, -150); this.far.add(h); }
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(300, 300).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x5f8f3a })); ground.position.y = -0.15; this.far.add(ground);
    this.scene.add(this.far);
    this.raka = makeRaka(); this.raka.root.scale.setScalar(1.2); this.scene.add(this.raka.root);
    this.coins = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.32, 0.32, 0.08, 10).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0xffc21a, emissive: 0x7a5200, flatShading: true }), 60);
    this.dots = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.13, 0), new THREE.MeshBasicMaterial({ color: 0xffffff }), 14);
    this.parts = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff }), 160);
    this.parts.setColorAt(0, new THREE.Color());
    for (const m of [this.coins, this.dots, this.parts]) { m.frustumCulled = false; m.count = 0; this.scene.add(m); }
    this.ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.75, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: 0.9 }));
    this.scene.add(this.ring);
    this.bossShield = new THREE.Mesh(new THREE.IcosahedronGeometry(2.4, 1), new THREE.MeshBasicMaterial({ color: 0xb07cff, wireframe: true, transparent: true, opacity: 0.5 }));
    this.weather = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xddeeff, transparent: true, opacity: 0.55, depthWrite: false }), 120);
    this.weather.frustumCulled = false; this.weather.count = 0; this.scene.add(this.weather);
    const bc = document.createElement("canvas"); bc.width = 64; bc.height = 128; const bx = bc.getContext("2d")!;
    const gr = bx.createLinearGradient(0, 128, 0, 0); gr.addColorStop(0, "rgba(255,240,180,.6)"); gr.addColorStop(1, "rgba(255,240,180,0)");
    bx.fillStyle = gr; bx.beginPath(); bx.moveTo(28, 128); bx.lineTo(36, 128); bx.lineTo(64, 0); bx.lineTo(0, 0); bx.fill();
    this.beam = new THREE.Mesh(new THREE.PlaneGeometry(7, 24).rotateX(-Math.PI / 2).translate(0, 0.2, -12.5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bc), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    this.scene.add(this.beam);
    this.chaser = actorMesh("pengejar", 1); this.chaser.scale.setScalar(0.85); this.chaser.visible = false; this.scene.add(this.chaser);
    this.resize(); addEventListener("resize", () => this.resize());
  }
  setBmx(id: string) {
    if (id === this.bmx) return;
    const b = BMX.find((x) => x.id === id) ?? BMX[0]; this.bmx = id;
    (this.raka.root.children[0] as THREE.Mesh).geometry = bikeMesh(b.color, b.accent).geometry;
  }
  setQuality(q: Quality) {
    this.quality = q;
    const dpr = devicePixelRatio || 1;
    const pr = q === "low" ? 1 : q === "high" ? Math.min(2, dpr) : Math.min(1.5, dpr);
    this.renderer.setPixelRatio(pr);
    this.sun.castShadow = q !== "low";
    this.resize();
  }
  resize() {
    const w = innerWidth, h = innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // jaga lebar pandang horizontal agar jalan muat di layar potret
    const hf = THREE.MathUtils.degToRad(this.camera.aspect < 1 ? 46 : 70);
    this.camera.fov = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(hf / 2) / this.camera.aspect)), 45, 82);
    this.camera.updateProjectionMatrix();
  }
  load(sim: Sim, menu: boolean) {
    for (const c of this.chunks.values()) { this.scene.remove(c); disposeTree(c); }
    this.chunks.clear();
    for (const o of this.objs.values()) this.scene.remove(o);
    this.objs.clear();
    if (this.bossObj) { this.scene.remove(this.bossObj); this.bossObj = null; }
    this.plist = []; this.sim = sim; this.menuMode = menu; this.camX = sim.x;
    const T = THEMES[sim.level.theme] ?? THEMES["pagi-cerah"];
    (this.road.material as THREE.MeshLambertMaterial).color.setHex(T.road ?? 0xffffff);
    this.far.children.forEach((c, i) => ((c as THREE.Mesh).material as THREE.MeshLambertMaterial).color.setHex(i === this.far.children.length - 1 ? (T.style ? T.grass : 0x5f8f3a) : T.hill ?? 0x6f9a6a));
    this.beam.visible = !!sim.level.rules.night; this.chaser.visible = !!sim.level.rules.chase; this.aimLob = false;
    this.scene.background = new THREE.Color(T.sky); this.scene.fog = new THREE.Fog(T.fog, T.fogR?.[0] ?? 60, T.fogR?.[1] ?? 130);
    this.sun.color.setHex(T.sun); this.sun.intensity = T.sunI; this.hemi.intensity = T.hemi;
  }
  burst(x: number, y: number, d: number, color: number, n = 12, sp = 4) {
    if (this.reduceMotion) n = Math.ceil(n / 3);
    for (let i = 0; i < n && this.plist.length < 160; i++) this.plist.push({ p: new THREE.Vector3(x, y, -d), v: new THREE.Vector3((Math.random() - 0.5) * sp, Math.random() * sp + 1, (Math.random() - 0.5) * sp), life: 0.5 + Math.random() * 0.3, c: new THREE.Color(color), s: 0.1 + Math.random() * 0.12 });
  }
  onEvent(e: GameEvent) {
    const s = this.sim!;
    switch (e.k) {
      case "throw": this.throwT = 0.3; this.throwSide = e.side; break;
      case "score": this.burst(e.x, 1.4, e.d, e.good ? 0xffd23f : 0xff4030, 14); if (e.good) this.burst(e.x, 1.4, e.d, 0xffffff, 6); break;
      case "coin": this.burst(e.x, 0.8, e.d, 0xffd23f, 4, 2); break;
      case "crash": this.shake = this.reduceMotion ? 0 : 0.4; this.burst(s.x, 1, s.d + 0.5, 0xffffff, 16); break;
      case "shield": this.burst(s.x, 1.2, s.d, 0x6fd0ff, 16); break;
      case "startle": this.burst(e.x, 1.5, e.d, 0xffffff, 8); break;
      case "bossHit": this.burst(e.x, 2, e.d, 0xffffff, 18, 6); break;
      case "bossDown": this.burst(s.boss!.x, 2, s.boss!.d, 0xffd23f, 50, 8); break;
      case "splash": this.burst(e.x, 0.3, e.d, e.mud ? 0x6a4a2a : 0x8fd0ff, 14); break;
      case "bump": this.shake = this.reduceMotion ? 0 : 0.2; this.burst(s.x, 1, s.d, 0xffa040, 10); break;
      case "bell": if (s.level.rules.fog) this.burst(s.x, 1.5, s.d + 2, 0xffd23f, 12, 6); break;
      case "jump": this.burst(s.x, 0.2, s.d, 0xe8e0d0, 6, 2); break;
    }
  }
  project(x: number, y: number, d: number) { this.v3.set(x, y, -d).project(this.camera); return { x: (this.v3.x * 0.5 + 0.5) * innerWidth, y: (-this.v3.y * 0.5 + 0.5) * innerHeight }; }
  private obj(id: number, make: () => THREE.Object3D) { let o = this.objs.get(id); if (!o) { o = make(); this.objs.set(id, o); this.scene.add(o); } return o; }

  render(dt: number) {
    const s = this.sim; if (!s) return;
    this.time += dt; const t = this.time;
    // chunk
    const ci = Math.floor(s.d / CHUNK);
    for (let i = ci - 1; i <= ci + 5; i++) if (!this.chunks.has(i)) { const c = buildChunk(i, s.level.theme, s.level.seed, s.houses, s.level.boss || this.menuMode ? null : s.level.layout.length, s.zones, !!s.level.rules.fog, s.level.boss ? s.level.layout.length : Infinity); this.chunks.set(i, c); this.scene.add(c); }
    for (const [i, c] of this.chunks) if (i < ci - 1) { this.scene.remove(c); disposeTree(c); this.chunks.delete(i); }
    this.road.position.z = -(ci + 2) * CHUNK;
    this.far.position.z = -s.d;
    this.sun.position.set(s.x * 0.5 - 10, 24, -s.d + 2); this.sun.target.position.set(0, 0, -s.d - 10);

    // Raka
    const R = this.raka;
    R.root.position.set(s.x, s.y, -s.d);
    const lean = THREE.MathUtils.clamp((s.tx - s.x) * 0.35, -0.35, 0.35);
    R.root.rotation.z = -lean; R.root.rotation.y = -lean * 0.8; R.root.rotation.x = s.y > 0 ? s.vy * 0.025 : 0;
    R.root.visible = !(s.invuln > 0 && !this.reduceMotion && Math.floor(t * 12) % 2 === 0);
    const ped = s.d * 1.6;
    R.legL.rotation.x = Math.sin(ped) * 0.3; R.legR.rotation.x = -Math.sin(ped) * 0.3;
    R.body.rotation.x += ((s.duckT > 0 ? -0.95 : 0) - R.body.rotation.x) * Math.min(1, dt * 18);
    R.body.position.y = 0.98 + Math.abs(Math.sin(ped)) * 0.03;
    this.throwT = Math.max(0, this.throwT - dt);
    const th = this.throwT > 0;
    R.armL.rotation.set(th && this.throwSide < 0 ? 0.3 : 1.0, 0, th && this.throwSide < 0 ? -1.9 : 0);
    R.armR.rotation.set(th && this.throwSide === 0 ? 2.4 : th && this.throwSide > 0 ? 0.3 : 1.0, 0, th && this.throwSide > 0 ? 1.9 : 0);
    R.bubble.visible = !!s.active.gelembung;
    if (s.active.kopi && Math.random() < 0.5) this.burst(s.x, 0.3, s.d - 0.6, 0xffa040, 1, 1);

    const live = new Set<number>();
    let nc = 0;
    for (const p of s.pickups) {
      const rel = p.d - s.d; if (p.taken || rel > 70 || rel < -8) continue;
      if (p.kind === "koin") { if (nc < 60) this.coins.setMatrixAt(nc++, this.m4.makeRotationY(t * 4 + p.d).setPosition(p.x, 0.7, -p.d)); }
      else { live.add(p.id); const o = this.obj(p.id, () => powerMesh(p.kind as any)); o.position.set(p.x, 1.1 + Math.sin(t * 4) * 0.15, -p.d); o.rotation.set(-0.5, Math.sin(t * 2) * 0.4, 0); }
    }
    this.coins.count = nc; this.coins.instanceMatrix.needsUpdate = true;

    this.warnMat.opacity = 0.3 + 0.2 * Math.sin(t * 20);
    const sprite = (m: THREE.SpriteMaterial, y: number, sc = 1.1) => { const sp = new THREE.Sprite(m); sp.scale.set(sc, sc, 1); sp.position.y = y; sp.renderOrder = 5; return sp; };
    for (const a of s.actors) {
      const rel = a.d - s.d; if (a.gone || rel > 75) continue;
      if (a.type === "liar" && a.mode === "idle") continue;
      live.add(a.id);
      const shotLike = a.type === "gulungan" || a.type === "gunting" || a.type === "bola" || a.type === "tumpukan";
      const o = this.obj(a.id, () => {
        const g = new THREE.Group(); g.add(actorMesh(a.type, a.half));
        if (a.type === "anjing" || a.type === "monyet") g.add(sprite(this.mAlert, 2.6, 1));
        if (a.type === "liar" || a.type === "angkot") g.add(sprite(this.mArrow, 3.2, 1.6));
        if (shotLike || a.type === "bubur" || a.type === "angkot") { const w = new THREE.Mesh(this.warnGeo, this.warnMat); w.position.set(0, 0.08, 5); w.scale.x = Math.max(1, Math.round((a.half + 0.15) * 2 / LANE_W)); if (a.type === "bubur") { w.position.z = 0; w.scale.z = 0.16; } if (a.type === "angkot") { w.position.z = 0; w.scale.z = 0.35; } g.add(w); }
        return g;
      });
      o.position.set(a.x, 0, -a.d);
      const m = o.children[0], ex = o.children[1];
      if (a.type === "anjing") {
        ex.visible = a.mode === "bark";
        m.position.y = a.stopT > 0 ? 0 : a.mode === "chase" ? Math.abs(Math.sin(t * 14)) * 0.25 : a.mode === "bark" ? Math.abs(Math.sin(t * 18)) * 0.12 : 0;
        m.scale.y = a.stopT > 0 ? 1.0 : 1.4;
      } else if (a.type === "skater") { m.rotation.y = Math.PI + (a.mode === "stop" ? 0.8 : Math.cos(a.t * 2.2) * 0.6); m.rotation.z = a.mode === "stop" ? 0 : Math.cos(a.t * 2.2) * 0.2; }
      else if (shotLike) {
        ex.visible = a.warn > 0; m.visible = a.warn <= 0;
        if (a.warn <= 0) {
          if (a.type === "gulungan") { m.position.set(0, 0.4 - 0.4 * Math.cos(t * 12), -0.4 * Math.sin(t * 12)); m.rotation.x = t * 12; }
          else if (a.type === "gunting") m.rotation.y = Math.sin(t * 18) * 0.5;
          else m.position.y = Math.abs(Math.sin(t * 10)) * (a.type === "bola" ? 0.8 : 0.2);
        }
      }
      else if (a.type === "becak" || a.type === "gerobak") m.position.y = Math.sin(t * 10) * 0.015;
      else if (a.type === "ayam") { m.rotation.y = -a.dir * Math.PI / 2; m.position.y = a.mode === "idle" ? 0 : Math.abs(Math.sin(t * 16)) * 0.2; }
      else if (a.type === "monyet") { ex.visible = a.mode === "chase" && a.t < 1.2; m.position.y = a.mode === "idle" ? 0 : Math.abs(Math.sin(t * 12)) * 0.4; if (a.mode === "stop") m.rotation.y = a.tx < 0 ? -1.5 : 1.5; }
      else if (a.type === "liar") { ex.visible = a.mode === "bark"; (ex as THREE.Sprite).material = a.dir < 0 ? this.mArrowL : this.mArrow; ex.position.x = a.dir * 1.5; m.rotation.z = a.mode === "chase" ? -a.dir * 0.4 : 0; }
      else if (a.type === "angkot") { const w = a.mode === "bark"; ex.visible = w; (ex as THREE.Sprite).material = a.dir < 0 ? this.mArrowL : this.mArrow; o.children[2].visible = w; o.children[2].position.x = a.tx - a.x; m.rotation.y = -(a.tx - a.x) * (a.mode === "chase" ? 0.25 : 0); }
      else if (a.type === "drone") { m.position.y = a.mode === "stop" ? Math.max(0.3, 3.4 - a.t * 6) : 3.4 + Math.sin(t * 5) * 0.2; m.rotation.z = a.mode === "stop" ? a.t * 3 : Math.sin(t * 3) * 0.1; }
      else if (a.type === "bubur") { ex.visible = a.warn > 0; m.visible = a.warn <= 0; }
      else if (a.type === "listrik") m.scale.y = 0.6 + Math.abs(Math.sin(t * 25)) * 1.2;
    }
    const view = s.level.rules.night ? 40 : 60;
    for (const h of s.houses) {
      const rel = h.d - s.d; if (!h.customer || rel > view || rel < -6 || h.state === "missed" || !s.visible(h)) continue;
      const done = h.state === "box" || h.state === "porch";
      if (h.fake && done) continue;
      live.add(h.id);
      const o = this.obj(h.id, () => { const g = new THREE.Group(); g.add(sprite(this.mTarget, 0, 1.5)); if (h.fake) { const f = actorMesh("palsu", 1); f.position.y = -2.6; f.scale.setScalar(1.3); g.add(f); } return g; });
      (o.children[0] as THREE.Sprite).material = done ? this.mDone : h.fake ? this.mFake : h.high ? this.mHigh : this.mTarget;
      o.position.set(h.side * (h.high ? 4.3 : MAILBOX_X), (h.fake ? 2.6 : h.high ? BALCONY_Y + 1.6 : 3.2) + (this.reduceMotion || h.fake ? 0 : Math.sin(t * 4) * 0.15), -h.d);
    }
    for (const sh of s.shots) {
      live.add(sh.id); const o = this.obj(sh.id, paperMesh); const k = Math.min(1, sh.t);
      const y0 = sh.y0 ?? 1.6, bend = Math.sin(k * Math.PI) * (sh.bend ?? 0);
      o.position.set(sh.x0 + (sh.x1 - sh.x0) * k + bend * 0.5, y0 + (sh.y1 - y0) * k + Math.sin(k * Math.PI) * sh.arc, -(sh.d0 + (sh.d1 - sh.d0) * k + bend));
      o.rotation.set(k * 12, k * 6, 0);
    }
    for (const [id, o] of this.objs) if (!live.has(id)) { this.scene.remove(o); this.objs.delete(id); }

    // bidik
    let aim = this.menuMode || s.status !== "run" ? null : s.aim(this.aimSide, this.aimLob);
    if (aim && !this.aimLob) { const hi = s.aim(this.aimSide, true); if (hi?.house.high && (aim.result !== "box" || Math.abs(hi.house.d - s.d - 8) < Math.abs(aim.house.d - s.d - 8))) aim = hi; }
    let nd = 0; this.ring.visible = !!aim;
    if (aim) {
      const h = aim.house;
      const c = aim.result === "box" ? (h.high ? 0x6fd0ff : 0xffd23f) : aim.result === "porch" ? 0xffffff : 0xff4030;
      (this.dots.material as THREE.MeshBasicMaterial).color.setHex(c); (this.ring.material as THREE.MeshBasicMaterial).color.setHex(c);
      const x1 = h.side * (h.high ? 4.3 : MAILBOX_X), y1 = h.high ? BALCONY_Y : 1.3, arc = h.high ? 3 : 1.3, bend = s.wind * 3;
      for (let i = 1; i < 14; i++) { const k = i / 14, b = Math.sin(k * Math.PI) * bend; this.dots.setMatrixAt(nd++, this.m4.makeTranslation(s.x + (x1 - s.x) * k + b * 0.5, 1.6 + (y1 - 1.6) * k + Math.sin(k * Math.PI) * arc, -(s.d + (h.d - s.d) * k + b))); }
      this.ring.position.set(x1, h.high ? BALCONY_Y + 0.15 : 0.16, -h.d); this.ring.scale.setScalar(1 + Math.sin(t * 8) * 0.1);
    }
    this.dots.count = nd; this.dots.instanceMatrix.needsUpdate = true;
    if (s.boss) {
      const b = s.boss;
      if (!this.bossObj) {
        this.bossObj = new THREE.Group(); this.bossShield.position.y = 2; this.bossShield.scale.setScalar(b.id === "timbul" ? 1.5 : 1);
        if (b.id === "kembar") this.bossParts = [actorMesh("bimo", 1), actorMesh("bayu", 1)];
        else if (b.id === "warsi") this.bossParts = [actorMesh("warsi", 1), actorMesh("payung", 1)];
        else if (b.id === "timbul") this.bossParts = [actorMesh("timbul", 1), actorMesh("cerobong", 1), actorMesh("tutup", 1)];
        else this.bossParts = [actorMesh("darto", 1)];
        this.bossObj.add(...this.bossParts, this.bossShield); this.scene.add(this.bossObj);
      }
      if (b.id === "kembar") {
        this.bossObj.position.set(0, 0, -b.d); this.bossShield.visible = false;
        b.riders.forEach((r, i) => { const p = this.bossParts[i]; p.visible = r.hp > 0 || b.dead > 0; p.position.set(r.x + (r.flash > 0 ? Math.sin(t * 80) * 0.15 : 0), 0, i ? -1.2 : 0); p.rotation.z = b.dead > 0 ? 1.2 : (r.tx - r.x) * -0.12;  });
      } else {
        this.bossObj.position.set(b.x + (b.flash > 0 ? Math.sin(t * 80) * 0.15 : 0), 0, -b.d);
        this.bossObj.rotation.z = b.dead > 0 ? Math.min(b.id === "timbul" ? 0.4 : 1.4, (1.8 - b.dead) * 3) : (b.tx - b.x) * -0.05;
        this.bossShield.visible = b.guard > 0 && b.hp > 0 && b.shield === 0 && b.id !== "timbul"; this.bossShield.rotation.y = t;
        if (b.id === "warsi") this.bossParts[1].visible = b.shield > 0;
        if (b.id === "timbul") { this.bossParts[1].visible = b.phase === 3 && s.ventOpen; this.bossParts[2].visible = !s.ventOpen; if (b.phase === 3 && Math.random() < 0.3) this.burst(b.x + 1, 4.4, b.d + 1.2, 0x555555, 1, 2); }
      }
    }
    // cuaca, lampu, pengejar
    if (this.beam.visible) this.beam.position.set(s.x, 0, -s.d);
    if (this.chaser.visible) { const gap = 2.8 + (s.chaseGap / CHASE_MAX) * 3; this.chaser.position.set(this.chaser.position.x + (s.x - this.chaser.position.x) * Math.min(1, dt * 3), 0, -s.d + gap); }
    const rain = s.level.theme === "hujan", wind = s.wind;
    let nw = 0;
    if ((rain || wind) && !this.menuMode) {
      const n = this.reduceMotion ? 20 : rain ? 120 : 40;
      for (let i = 0; i < n; i++) {
        const u = (i * 0.618) % 1, v = (i * 0.382 + i * 0.137) % 1;
        if (rain) { const y = 14 - ((t * 22 + i * 3.7) % 14); this.m4.makeScale(0.04, 0.9, 0.04).setPosition((u - 0.5) * 22, y, -s.d - v * 40 + 6); }
        else { const x = (((t * 14 + i * 5.3) % 24) - 12) * wind; this.m4.makeScale(1.6, 0.05, 0.05).setPosition(x, 1 + ((i * 0.71) % 1) * 5, -s.d - v * 30); }
        this.weather.setMatrixAt(nw++, this.m4);
      }
    }
    this.weather.count = nw; if (nw) this.weather.instanceMatrix.needsUpdate = true;
    // partikel
    let np = 0;
    for (const p of this.plist) { p.life -= dt; p.v.y -= 12 * dt; p.p.addScaledVector(p.v, dt); const k = Math.max(0, p.life * 2) * p.s; this.parts.setMatrixAt(np, this.m4.makeScale(k, k, k).setPosition(p.p)); this.parts.setColorAt(np++, p.c); }
    this.plist = this.plist.filter((p) => p.life > 0);
    this.parts.count = np; this.parts.instanceMatrix.needsUpdate = true; if (this.parts.instanceColor) this.parts.instanceColor.needsUpdate = true;

    // kamera tinggi dari belakang, sedikit miring
    this.camX += (s.x * 0.55 - this.camX) * Math.min(1, dt * 5);
    this.shake = Math.max(0, this.shake - dt);
    const sx = (Math.random() - 0.5) * this.shake, sy = (Math.random() - 0.5) * this.shake;
    const portrait = this.camera.aspect < 1;
    const back = portrait ? 8.0 : 7, up = portrait ? 11.0 : 7.5;
    const ch = this.chaser.visible ? 1 : 0;
    this.camera.position.set(this.camX + 2.2 + sx, up + sy + s.y * 0.3 + ch * 1.5, -s.d + back + ch * 2.5);
    this.camera.lookAt(this.camX * 0.8 - 0.2, 0, -s.d - (this.menuMode ? 1.5 : this.camera.aspect > 0.52 && portrait ? 5.4 : 6.3) + ch * 2);
    this.renderer.render(this.scene, this.camera);
  }
}
