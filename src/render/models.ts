import * as THREE from "three";
import { Geo, mat } from "./geo";
import { LANE_W, POWERS, type PowerType } from "../game/defs";

// Semua model menghadap -z.
const SKIN = 0xe0a878, SKIN2 = 0xc68a5c, HAIR = 0x2a2628, WOOD = 0x8a5a34, WOOD2 = 0xa8743f;
const geos = new Map<string, THREE.BufferGeometry>();
export function cached(k: string, f: (g: Geo) => void, shadow = true) {
  let g = geos.get(k); if (!g) { const b = new Geo(); f(b); g = b.build(); geos.set(k, g); }
  const m = new THREE.Mesh(g, mat); m.castShadow = shadow; m.receiveShadow = true; return m;
}
const pivot = (o: THREE.Object3D, x: number, y: number, z: number) => { const p = new THREE.Group(); p.position.set(x, y, z); p.add(o); return p; };

function head(g: Geo, x: number, y: number, z: number, skin = SKIN, sz = 0.34) {
  g.box(skin, x, y, z, sz, sz, sz * 0.95);
  g.box(0x1a1414, x - sz * 0.22, y + 0.02, z - sz * 0.49, 0.05, 0.07, 0.02);
  g.box(0x1a1414, x + sz * 0.22, y + 0.02, z - sz * 0.49, 0.05, 0.07, 0.02);
}
function paperRoll(g: Geo, x: number, y: number, z: number, sc = 1, c = 0xf2f0ea) {
  g.cyl(c, x, y, z, 0.09 * sc, 0.5 * sc, 8, 1, 0, 0, Math.PI / 2);
  g.cyl(0xd23b2e, x, y, z, 0.1 * sc, 0.06 * sc, 8, 1, 0, 0, Math.PI / 2);
  g.box(0x777777, x - 0.13 * sc, y + 0.085 * sc, z, 0.14 * sc, 0.02, 0.06 * sc);
  g.box(0x777777, x + 0.13 * sc, y + 0.085 * sc, z, 0.14 * sc, 0.02, 0.06 * sc);
}
export const paperMesh = () => cached("paper", (g) => paperRoll(g, 0, 0, 0, 1.5));

export interface Rig { root: THREE.Group; body: THREE.Group; armL: THREE.Group; armR: THREE.Group; legL: THREE.Group; legR: THREE.Group; bubble: THREE.Mesh }

export function bikeMesh(F = 0x2f9e5b, MET = 0xc9d1d9) {
  return cached("bmx" + F, (g) => {
    for (const z of [-0.55, 0.55]) { g.torus(0x222222, 0, 0.36, z, 0.32, 0.06); g.torus(MET, 0, 0.36, z, 0.26, 0.02); g.box(MET, 0, 0.36, z, 0.03, 0.52, 0.03); g.box(MET, 0, 0.36, z, 0.03, 0.03, 0.52); }
    g.rod(F, [0, 0.36, 0.55], [0, 0.85, 0.2], 0.07); g.rod(F, [0, 0.36, 0.05], [0, 0.88, 0.22], 0.08);
    g.rod(F, [0, 0.8, 0.2], [0, 0.85, -0.4], 0.08); g.rod(F, [0, 0.36, 0.05], [0, 0.8, -0.4], 0.08);
    g.rod(MET, [0, 0.36, -0.55], [0, 1.2, -0.36], 0.06); g.box(MET, 0, 1.22, -0.34, 0.7, 0.05, 0.05);
    g.box(0x222222, -0.33, 1.22, -0.34, 0.14, 0.07, 0.07); g.box(0x222222, 0.33, 1.22, -0.34, 0.14, 0.07, 0.07);
    g.box(0x2a2a2a, 0, 0.92, 0.24, 0.18, 0.08, 0.32);
    g.box(0x6b4a2e, 0, 1.0, -0.62, 0.42, 0.24, 0.28); paperRoll(g, 0, 1.16, -0.62, 0.75);
    if (F !== 0x2f9e5b) { g.box(F, -0.33, 1.22, -0.34, 0.16, 0.09, 0.09); g.box(F, 0.33, 1.22, -0.34, 0.16, 0.09, 0.09); g.box(F, 0, 1.0, -0.62, 0.44, 0.26, 0.3); g.box(F, 0, 0.95, 0.24, 0.2, 0.06, 0.34); }
  });
}
export function makeRaka(): Rig {
  const root = new THREE.Group();
  root.add(bikeMesh());
  const body = new THREE.Group(); body.position.set(0, 0.98, 0.2); root.add(body);
  body.add(cached("rakaBody", (g) => {
    g.box(0x2a5fb0, 0, 0.04, 0, 0.42, 0.2, 0.3);
    g.box(0xf5c518, 0, 0.36, -0.08, 0.46, 0.5, 0.28, -0.25);
    g.box(0x8a5a34, 0, 0.38, -0.08, 0.08, 0.62, 0.31, -0.25, 0, 0.6);
    g.box(0xa8743f, -0.27, 0.14, 0.08, 0.16, 0.3, 0.38);
    paperRoll(g, -0.27, 0.32, 0.05, 0.6);
    head(g, 0, 0.82, -0.2, SKIN, 0.36);
    g.box(HAIR, 0, 1.0, -0.18, 0.4, 0.14, 0.4); g.box(HAIR, 0, 0.88, -0.02, 0.4, 0.28, 0.1);
    const sp = [[-0.14, 1.1, -0.25, -0.5, 0.5], [0.12, 1.12, -0.22, -0.3, -0.5], [0, 1.14, -0.1, 0.3, 0], [-0.18, 1.02, -0.05, 0.6, 1.0], [0.18, 1.02, -0.05, 0.6, -1.0], [0, 1.08, -0.36, -1.1, 0], [0.02, 1.0, 0.04, 1.2, 0]];
    for (const [x, y, z, rx, rz] of sp) g.cone(0x35302f, x, y, z, 0.11, 0.32, 4, rx, 0, rz);
    g.cone(0x35302f, -0.1, 0.9, 0.05, 0.1, 0.25, 4, 1.6, 0, 0.3); g.cone(0x35302f, 0.1, 0.9, 0.05, 0.1, 0.25, 4, 1.6, 0, -0.3);
  }));
  const arm = (s: number) => pivot(cached("rakaArm", (g) => { g.box(0xf5c518, 0, -0.08, 0, 0.16, 0.2, 0.17); g.box(SKIN, 0, -0.33, 0, 0.11, 0.34, 0.11); }), s * 0.3, 0.55, -0.13);
  const leg = (s: number) => pivot(cached("rakaLeg", (g) => {
    g.rod(0x2a5fb0, [0, 0, 0], [0, -0.12, -0.36], 0.17); g.box(0x222222, 0, -0.14, -0.44, 0.16, 0.14, 0.1);
    g.rod(SKIN, [0, -0.16, -0.4], [0, -0.55, -0.25], 0.12); g.box(0x24365c, 0, -0.6, -0.3, 0.15, 0.11, 0.26); g.box(0xffffff, 0, -0.66, -0.3, 0.16, 0.04, 0.27);
  }), s * 0.14, 0.98, 0.2);
  const armL = arm(-1), armR = arm(1), legL = leg(-1), legR = leg(1);
  body.add(armL, armR); root.add(legL, legR);
  const bubble = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 1), new THREE.MeshBasicMaterial({ color: 0x6fd0ff, transparent: true, opacity: 0.2, depthWrite: false }));
  bubble.position.y = 1.1; bubble.visible = false; root.add(bubble);
  return { root, body, armL, armR, legL, legR, bubble };
}

function dog(g: Geo) {
  const B = 0xb86a2c, W = 0xf6efe4;
  g.box(B, 0, 0.62, 0.05, 0.42, 0.42, 0.85); g.box(W, 0, 0.55, -0.3, 0.44, 0.36, 0.3); g.box(W, 0, 0.45, 0.1, 0.36, 0.12, 0.6);
  g.box(B, 0, 0.95, -0.48, 0.4, 0.38, 0.38); g.box(W, 0, 0.88, -0.74, 0.22, 0.18, 0.24); g.box(W, 0, 1.0, -0.675, 0.08, 0.28, 0.02);
  g.box(0x111111, 0, 0.96, -0.87, 0.1, 0.08, 0.05); g.box(0xe86a7a, 0, 0.76, -0.8, 0.1, 0.1, 0.06);
  g.box(0x111111, -0.12, 1.02, -0.675, 0.06, 0.07, 0.02); g.box(0x111111, 0.12, 1.02, -0.675, 0.06, 0.07, 0.02);
  g.cone(B, -0.14, 1.22, -0.45, 0.09, 0.22, 4); g.cone(B, 0.14, 1.22, -0.45, 0.09, 0.22, 4);
  g.box(0xd23b2e, 0, 0.8, -0.36, 0.44, 0.08, 0.3);
  for (const x of [-0.14, 0.14]) for (const z of [-0.28, 0.36]) { g.box(B, x, 0.32, z, 0.13, 0.3, 0.14); g.box(W, x, 0.1, z, 0.13, 0.2, 0.14); }
  g.rod(B, [0, 0.75, 0.45], [0, 1.05, 0.7], 0.1); g.ball(W, 0, 1.08, 0.72, 0.08);
}
function becak(g: Geo) {
  const G = 0x3f7d3a, Y = 0xe8b923;
  for (const x of [-0.62, 0.62]) g.torus(0x222222, x, 0.38, -0.55, 0.34, 0.06);
  g.torus(0x222222, 0, 0.38, 0.85, 0.34, 0.06);
  g.box(G, 0, 0.6, -0.6, 1.15, 0.4, 0.9); g.box(Y, 0, 0.82, -0.6, 1.2, 0.08, 0.94);
  g.box(0xb33a2e, 0, 0.95, -0.35, 1.0, 0.25, 0.4); g.box(0xb33a2e, 0, 1.2, -0.15, 1.0, 0.5, 0.12);
  g.box(G, -0.58, 1.0, -0.6, 0.08, 0.4, 0.9); g.box(G, 0.58, 1.0, -0.6, 0.08, 0.4, 0.9);
  for (const x of [-0.58, 0.58]) g.rod(Y, [x, 1.1, -0.2], [x, 1.95, -0.3], 0.05);
  g.box(0x2c2c30, 0, 2.0, -0.55, 1.3, 0.12, 1.1, 0.12); g.box(0x2c2c30, 0, 1.6, -0.05, 1.3, 0.8, 0.1); g.box(Y, 0, 1.93, -1.1, 1.32, 0.06, 0.06);
  g.rod(G, [0, 0.6, -0.1], [0, 1.05, 0.55], 0.08); g.rod(G, [0, 0.4, 0.85], [0, 1.05, 0.55], 0.08); g.rod(G, [0, 0.45, 0.45], [0, 0.6, -0.1], 0.08);
  g.box(0xbbbbbb, 0, 1.45, 0.15, 0.7, 0.05, 0.05);
  // Pak Udin
  g.box(0x2f6fc0, 0, 1.5, 0.5, 0.48, 0.6, 0.3, -0.15);
  for (const x of [-0.14, 0.14]) { g.rod(0x2b3550, [x, 1.2, 0.52], [x, 1.05, 0.25], 0.16); g.rod(0x2b3550, [x, 1.05, 0.25], [x, 0.6, 0.45], 0.14); }
  for (const x of [-0.3, 0.3]) g.rod(SKIN2, [x, 1.72, 0.45], [x, 1.45, 0.15], 0.11);
  head(g, 0, 2.0, 0.45, SKIN2); g.box(HAIR, 0, 2.05, 0.6, 0.36, 0.22, 0.08);
  g.cone(0xd9b26a, 0, 2.28, 0.45, 0.45, 0.28, 10);
}
function skater(g: Geo, shirt: number, hat: number) {
  g.box(0x333338, 0, 0.18, 0, 0.36, 0.06, 1.2); g.box(0xc89a5a, 0, 0.15, 0, 0.37, 0.03, 1.21);
  for (const x of [-0.15, 0.15]) for (const z of [-0.4, 0.4]) g.cyl(0xf0b030, x, 0.08, z, 0.08, 0.08, 6, 1, 0, 0, Math.PI / 2);
  for (const z of [-0.25, 0.25]) { g.box(0x333333, 0, 0.27, z, 0.26, 0.12, 0.16); g.rod(SKIN, [0, 0.3, z], [-0.1, 0.62, z * 1.1], 0.13); g.rod(0x2b2f3a, [-0.1, 0.6, z * 1.1], [0, 0.9, z * 0.5], 0.18); }
  g.box(shirt, -0.05, 1.15, -0.05, 0.32, 0.55, 0.46, -0.2, 0, 0.15);
  g.rod(SKIN, [-0.08, 1.35, -0.28], [-0.1, 1.15, -0.75], 0.11); g.rod(SKIN, [-0.08, 1.35, 0.2], [0, 1.2, 0.65], 0.11);
  head(g, -0.1, 1.62, -0.12); g.box(HAIR, -0.1, 1.66, 0.04, 0.36, 0.2, 0.08);
  g.box(hat, -0.1, 1.82, -0.12, 0.4, 0.16, 0.4); g.box(hat, -0.1, 1.77, -0.4, 0.34, 0.05, 0.22);
}
function gerobak(g: Geo) {
  g.box(0x2f7fa8, -0.4, 0.85, 0, 1.6, 0.7, 0.8); g.box(0xf0e6d0, -0.4, 1.22, 0, 1.7, 0.08, 0.9);
  g.box(0xe8b923, -0.4, 0.85, 0.41, 1.3, 0.3, 0.03);
  for (const x of [-1.0, 0.2]) g.torus(0x222222, x, 0.32, 0.45, 0.28, 0.06, 0);
  for (const x of [-1.15, 0.35]) for (const z of [-0.38, 0.38]) g.box(WOOD, x, 1.45, z, 0.05, 0.45, 0.05);
  g.box(0x2f7fa8, -0.4, 1.7, 0, 1.7, 0.08, 0.9);
  for (let i = 0; i < 7; i++) g.ball(0xd99a2b, -1.0 + i * 0.2, 1.33, (i % 2) * 0.3 - 0.15, 0.12, 0.08, 0.1);
  g.rod(WOOD, [-0.4, 1.7, 0], [-0.4, 2.5, 0], 0.05); g.cone(0xe0553a, -0.4, 2.55, 0, 1.15, 0.45, 8); g.cone(0xfaf0dc, -0.4, 2.68, 0, 0.62, 0.26, 8);
  // penjual
  const x = 0.85;
  g.box(0x4a3b30, x - 0.11, 0.4, 0, 0.16, 0.8, 0.18); g.box(0x4a3b30, x + 0.11, 0.4, 0, 0.16, 0.8, 0.18);
  g.box(0xf2efe6, x, 1.1, 0, 0.46, 0.62, 0.28); g.box(0xc0392b, x, 1.0, 0.15, 0.36, 0.6, 0.04);
  g.rod(SKIN2, [x - 0.25, 1.35, 0], [0.45, 1.1, 0.1], 0.11); g.rod(SKIN2, [x + 0.27, 1.35, 0], [x + 0.3, 0.85, 0], 0.11);
  g.box(SKIN2, x, 1.62, 0, 0.34, 0.34, 0.32); g.box(0x111111, x - 0.08, 1.64, 0.17, 0.05, 0.07, 0.02); g.box(0x111111, x + 0.08, 1.64, 0.17, 0.05, 0.07, 0.02);
  g.box(HAIR, x, 1.7, -0.15, 0.36, 0.2, 0.08); g.box(0x1f1f1f, x, 1.86, 0, 0.37, 0.16, 0.35);
}
function darto(g: Geo) {
  g.box(0x5b2a86, 0, 0.3, 0, 0.7, 0.12, 2.0); g.box(0xff7a1a, 0, 0.37, 0, 0.3, 0.03, 1.8);
  for (const x of [-0.38, 0.38]) for (const z of [-0.7, 0.7]) g.cyl(0x1a1a1a, x, 0.18, z, 0.18, 0.16, 8, 1, 0, 0, Math.PI / 2);
  g.box(0x777777, 0, 0.5, -0.75, 0.5, 0.35, 0.4); g.cyl(0xcccccc, 0.3, 0.55, -0.95, 0.07, 0.5, 6, 1, Math.PI / 2);
  // Darto menghadap +z (ke arah Raka)
  for (const z of [-0.3, 0.35]) { g.box(0x111111, 0, 0.45, z, 0.3, 0.16, 0.24); g.rod(0x34405e, [0, 0.5, z], [0, 1.25, z * 0.5], 0.24); }
  g.box(0x8e1f2f, 0, 1.65, 0, 0.8, 0.85, 0.45); g.box(0x222222, 0, 1.65, 0.23, 0.3, 0.8, 0.03); g.box(0xf0c040, 0, 1.27, 0, 0.82, 0.1, 0.47);
  g.rod(0x8e1f2f, [-0.5, 1.95, 0], [-0.85, 1.5, 0.15], 0.22); g.ball(SKIN2, -0.88, 1.42, 0.17, 0.14);
  g.rod(0x8e1f2f, [0.5, 1.95, 0], [0.8, 2.4, 0.15], 0.22); g.ball(SKIN2, 0.82, 2.48, 0.16, 0.14); paperRoll(g, 0.82, 2.65, 0.16, 1.3, 0x9a9a9a);
  g.box(SKIN2, 0, 2.35, 0, 0.5, 0.5, 0.48);
  g.box(0x111111, 0, 2.4, 0.25, 0.46, 0.12, 0.04); g.box(0x111111, 0, 2.22, 0.25, 0.24, 0.05, 0.04);
  g.box(HAIR, 0, 2.62, -0.02, 0.54, 0.14, 0.52); g.box(HAIR, 0, 2.45, -0.24, 0.54, 0.4, 0.1);
  g.box(0xff7a1a, 0, 2.55, 0, 0.56, 0.1, 0.54); g.box(HAIR, 0, 2.78, 0.12, 0.4, 0.22, 0.5, 0.3);
}


// Tokoh berdiri menghadap +z.
function face(g: Geo, x: number, y: number, z: number, skin = SKIN2, s = 0.4) {
  g.box(skin, x, y, z, s, s, s * 0.95);
  for (const k of [-1, 1]) g.box(0x1a1414, x + k * s * 0.22, y + s * 0.05, z + s * 0.49, s * 0.14, s * 0.2, 0.03);
}
function person(g: Geo, x: number, y: number, z: number, shirt: number, pants: number, k = 1) {
  for (const s of [-1, 1]) { g.box(pants, x + s * 0.14 * k, y + 0.4 * k, z, 0.2 * k, 0.8 * k, 0.22 * k); g.rod(shirt, [x + s * 0.32 * k, y + 1.35 * k, z], [x + s * 0.45 * k, y + 0.9 * k, z + 0.1 * k], 0.16 * k); g.ball(SKIN2, x + s * 0.46 * k, y + 0.85 * k, z + 0.1 * k, 0.1 * k); }
  g.box(shirt, x, y + 1.12 * k, z, 0.54 * k, 0.66 * k, 0.32 * k);
  face(g, x, y + 1.68 * k, z, SKIN2, 0.4 * k);
}
function stack(g: Geo, x: number, y: number, z: number, n = 6, c = 0x8a8494) {
  for (let i = 0; i < n; i++) g.box(i % 2 ? c : 0x5e5868, x + (i % 2) * 0.05, y + 0.08 + i * 0.15, z, 0.9, 0.14, 0.65);
  g.box(0xd23b2e, x, y + n * 0.075, z, 0.1, n * 0.15 + 0.03, 0.68);
}
function chicken(g: Geo) {
  g.ball(0xf4ead8, 0, 0.45, 0, 0.26, 0.25, 0.34); g.ball(0xb5652a, 0, 0.5, 0.25, 0.14, 0.2, 0.14);
  g.ball(0xc8762e, 0, 0.75, -0.25, 0.15); g.box(0xe02a2a, 0, 0.92, -0.25, 0.05, 0.12, 0.16); g.box(0xe02a2a, 0, 0.64, -0.38, 0.05, 0.1, 0.05);
  g.box(0xf0b020, 0, 0.74, -0.42, 0.07, 0.06, 0.12);
  for (const s of [-1, 1]) { g.box(0x111111, s * 0.14, 0.78, -0.28, 0.03, 0.05, 0.05); g.box(0xf0b020, s * 0.1, 0.12, 0, 0.05, 0.25, 0.05); g.box(0xd8c4a0, s * 0.25, 0.47, 0.02, 0.06, 0.2, 0.36); }
}
function monkey(g: Geo) {
  const M = 0x7a5236, F = 0xe0b48c;
  g.box(M, 0, 0.62, 0, 0.42, 0.5, 0.34); g.box(F, 0, 0.6, 0.18, 0.26, 0.34, 0.03);
  g.box(M, 0, 1.08, 0, 0.44, 0.4, 0.4); g.box(F, 0, 1.05, 0.21, 0.32, 0.28, 0.03);
  for (const s of [-1, 1]) { g.ball(F, s * 0.26, 1.1, 0, 0.1); g.box(0x111111, s * 0.08, 1.1, 0.23, 0.05, 0.07, 0.02); g.box(M, s * 0.13, 0.2, 0, 0.14, 0.4, 0.16); g.rod(M, [s * 0.24, 0.82, 0], [s * 0.42, 0.6, 0.3], 0.11); g.ball(F, s * 0.42, 0.58, 0.32, 0.08); }
  g.box(0x222222, 0, 1.11, 0.215, 0.36, 0.1, 0.02);
  for (const s of [-1, 1]) g.box(0xffffff, s * 0.08, 1.11, 0.23, 0.06, 0.06, 0.02);
  g.rod(M, [0, 0.45, -0.15], [0, 0.8, -0.55], 0.08); g.rod(M, [0, 0.8, -0.55], [0, 1.2, -0.5], 0.08);
}
function moto(g: Geo, c: number, jacket: number, helmet: number) {
  for (const z of [-0.7, 0.7]) g.torus(0x1a1a1a, 0, 0.36, z, 0.3, 0.1);
  g.box(c, 0, 0.7, 0, 0.4, 0.4, 1.2); g.box(c, 0, 0.95, -0.6, 0.42, 0.7, 0.25, 0.2); g.box(0x222222, 0, 0.95, 0.3, 0.36, 0.12, 0.7);
  g.box(0x333333, 0, 1.32, -0.55, 0.8, 0.06, 0.06); g.box(0xff3020, 0, 0.9, 0.68, 0.2, 0.1, 0.06);
  g.box(jacket, 0, 1.4, 0.1, 0.5, 0.65, 0.32, -0.3);
  for (const s of [-1, 1]) { g.rod(jacket, [s * 0.3, 1.6, 0], [s * 0.36, 1.32, -0.55], 0.13); g.rod(0x2b3550, [s * 0.2, 1.05, 0.2], [s * 0.3, 0.65, -0.15], 0.17); }
  head(g, 0, 1.95, -0.05); g.box(helmet, 0, 2.08, -0.03, 0.44, 0.3, 0.44); g.box(helmet, 0, 1.95, 0.12, 0.44, 0.3, 0.16); g.box(0xffffff, 0, 2.24, -0.03, 0.1, 0.03, 0.45);
}
function drone(g: Geo) {
  g.box(0x3a3550, 0, 0, 0, 0.7, 0.3, 0.7); g.box(0xff3b30, 0, 0, 0.36, 0.3, 0.12, 0.04);
  for (const x of [-0.6, 0.6]) for (const z of [-0.6, 0.6]) { g.rod(0x555566, [0, 0, 0], [x, 0.1, z], 0.08); g.cyl(0xcfd6e0, x, 0.2, z, 0.38, 0.03, 8); }
  g.box(0x9a94a4, 0, -0.35, 0, 0.45, 0.35, 0.4);
}
function angkot(g: Geo, c: number) {
  g.box(c, 0, 0.85, 0, 1.6, 0.9, 3.6); g.box(c, 0, 1.6, 0.25, 1.5, 0.7, 2.9); g.box(0xf2f2f2, 0, 1.98, 0.25, 1.5, 0.1, 2.9);
  g.box(0x2a3a4a, 0, 1.6, 0.25, 1.54, 0.45, 2.5); g.box(0x2a3a4a, 0, 1.6, 0.25, 1.3, 0.45, 2.94);
  g.box(0xf5c518, 0, 1.0, 0, 1.63, 0.14, 3.62); g.box(0x333333, 0, 0.45, 1.82, 1.6, 0.18, 0.1);
  for (const s of [-1, 1]) { g.box(0xe02a2a, s * 0.6, 0.8, 1.81, 0.3, 0.2, 0.04); for (const z of [-1.1, 1.1]) g.cyl(0x1a1a1a, s * 0.78, 0.35, z, 0.35, 0.2, 8, 1, 0, 0, Math.PI / 2); }
}
function warsi(g: Geo) {
  g.box(0x7a3b69, 0, 0.8, 0, 2.0, 0.9, 1.4); g.box(0xe8b923, 0, 1.28, 0, 2.1, 0.1, 1.5);
  for (const s of [-1, 1]) g.cyl(0x222222, s * 1.05, 0.4, 0, 0.4, 0.15, 10, 1, 0, 0, Math.PI / 2);
  stack(g, -0.5, 1.3, -0.3, 4);
  person(g, 0.2, 1.0, -0.1, 0x2f6f6a, 0x3a2a40, 1.15);
  g.box(0x3a2a2a, 0.2, 3.15, -0.12, 0.52, 0.18, 0.5); g.ball(0x3a2a2a, 0.2, 3.35, -0.25, 0.2); g.box(0x3a2a2a, 0.2, 2.95, -0.33, 0.52, 0.45, 0.1);
  g.box(0xd23b2e, 0.2, 2.98, 0.14, 0.44, 0.1, 0.03);
  // gunting raksasa
  for (const s of [-1, 1]) { g.box(0xd8dee6, s * 0.25, 1.9, 0.9, 0.16, 2.0, 0.06, 0, 0, s * 0.35); g.torus(0xe0302a, s * 0.45, 0.85, 0.92, 0.28, 0.08, 0); }
  g.ball(0x333333, 0, 1.75, 0.95, 0.1);
}
function twin(g: Geo, c: number) {
  moto(g, c, c, c);
  g.box(0xffffff, 0, 1.45, 0.3, 0.3, 0.2, 0.04, -0.3);
}
function timbul(g: Geo) {
  const C = 0xe8dcc0, D = 0x4a2a5e;
  g.box(C, 0, 1.9, 0, 3.0, 2.6, 4.2); g.box(D, 0, 1.2, 0, 3.05, 0.5, 4.25); g.box(D, 0, 1.6, -2.9, 2.8, 2.2, 1.6);
  g.box(0x2a2a2a, 0, 0.55, 2.15, 3.0, 0.3, 0.2);
  for (const s of [-1, 1]) for (const z of [-2.8, -1.2, 1.3]) g.cyl(0x1a1a1a, s * 1.45, 0.5, z, 0.5, 0.3, 10, 1, 0, 0, Math.PI / 2);
  g.box(0x15121a, 0, 2.1, 2.11, 1.6, 1.3, 0.04);
  g.cyl(0x555555, 1.0, 3.7, -1.2, 0.3, 1.2, 8); g.cyl(0x222222, 1.0, 4.3, -1.2, 0.36, 0.15, 8);
  stack(g, 0.9, 3.2, 1.0, 3);
  person(g, -0.5, 3.2, 0.6, 0x6a2c3a, 0x2a2a30, 1.2);
  g.box(0x6a2c3a, -0.5, 4.5, 0.62, 0.85, 0.75, 0.5); g.box(0xf0c040, -0.5, 4.5, 0.88, 0.12, 0.6, 0.03);
  g.box(0x111111, -0.5, 5.12, 0.84, 0.3, 0.07, 0.03); g.box(HAIR, -0.5, 5.25, 0.36, 0.5, 0.3, 0.1);
  g.cyl(0x2a2a30, -0.5, 5.45, 0.6, 0.48, 0.06, 10); g.cyl(0x2a2a30, -0.5, 5.62, 0.6, 0.3, 0.32, 10); g.cyl(0xf0c040, -0.5, 5.52, 0.6, 0.31, 0.08, 10);
}
export function actorMesh(type: string, half: number): THREE.Object3D {
  const w = Math.round((half + 0.15) * 2 / LANE_W);
  switch (type) {
    case "anjing": { const m = cached("dog", dog); m.rotation.y = Math.PI; m.scale.setScalar(1.4); const g = new THREE.Group(); g.add(m); return g; }
    case "becak": { const m = cached("becak", becak); m.rotation.y = Math.PI; m.scale.setScalar(1.15); return m; }
    case "skater": { const m = cached("skater", (g) => skater(g, 0x4c9a3c, 0x5aa845)); m.scale.setScalar(1.25); return m; }
    case "gerobak": return cached("gerobak", gerobak);
    case "darto": { const m = cached("darto", darto); m.scale.setScalar(1.45); return m; }
    case "lubang": return cached("lubang" + w, (g) => {
      const W = w * LANE_W;
      g.box(0x6b4a32, 0, 0.02, 0, W - 0.1, 0.04, 1.9); g.box(0x1e1612, 0, 0.04, 0, W - 0.5, 0.04, 1.4);
      for (let i = 0; i < w * 3; i++) { const x = -W / 2 + 0.3 + (i * (W - 0.6)) / (w * 3 - 1); g.ball(0x8c8078, x, 0.08, i % 2 ? 0.95 : -0.95, 0.18, 0.1, 0.14); }
      for (let i = 0; i < w * 2; i++) g.box(i % 2 ? 0x222222 : 0xf5c518, -W / 2 + (i + 0.5) * (W / (w * 2)), 0.07, 1.15, W / (w * 2), 0.04, 0.18);
    }, false);
    case "ramp": return cached("ramp", (g) => {
      g.box(WOOD2, 0, 0.35, 0, 1.3, 0.1, 2.4, 0.3);
      for (let i = 0; i < 3; i++) g.box(0xf5c518, 0, 0.2 + i * 0.2, 0.7 - i * 0.65, 0.8, 0.06, 0.2, 0.3);
      g.box(WOOD, -0.55, 0.35, -1.0, 0.12, 0.7, 0.12); g.box(WOOD, 0.55, 0.35, -1.0, 0.12, 0.7, 0.12);
    });
    case "jemuran": return cached("jem" + w, (g) => {
      const W = w * LANE_W + (w === 5 ? 0.6 : 0);
      for (const x of [-W / 2, W / 2]) g.cyl(0xc9a55a, x, 1.2, 0, 0.07, 2.4, 6);
      g.box(0xeeeeee, 0, 2.25, 0, W, 0.04, 0.04);
      const cs = [0xe74c3c, 0x3498db, 0xf1c40f, 0xecf0f1, 0x9b59b6, 0x1abc9c, 0xe67e22];
      const n = Math.floor(W / 0.75);
      for (let i = 0; i < n; i++) { const x = -W / 2 + (i + 0.5) * (W / n), h = 0.7 + (i % 3) * 0.12; g.box(cs[i % cs.length], x, 2.25 - h / 2, 0, 0.6, h, 0.05); g.box(cs[i % cs.length], x, 2.1, 0, 0.74, 0.25, 0.05); }
    });
    case "ayam": { const m = cached("ayam", chicken); m.scale.setScalar(1.6); return m; }
    case "monyet": { const m = cached("monyet", monkey); m.scale.setScalar(1.35); return m; }
    case "liar": { const m = cached("liar", (g) => moto(g, 0x222831, 0xc0392b, 0x1c1c1c)); m.scale.setScalar(1.1); return m; }
    case "drone": { const m = cached("drone", drone); m.scale.setScalar(1.2); return m; }
    case "angkot": return cached("angkot", (g) => angkot(g, 0x2e8b57));
    case "lumpur": return cached("lumpur" + w, (g) => { const W = w * LANE_W; g.box(0x5a3d26, 0, 0.03, 0, W, 0.05, 3.4); for (let i = 0; i < w * 4; i++) g.cyl(i % 2 ? 0x7a5534 : 0x3e2a1a, -W / 2 + 0.3 + ((i * 0.77) % (W - 0.5)), 0.06, -1.4 + ((i * 1.13) % 2.8), 0.3, 0.04, 7); }, false);
    case "listrik": return cached("listrik" + w, (g) => { const W = w * LANE_W; g.box(0x1f5f9a, 0, 0.03, 0, W, 0.05, 2.0); g.box(0x3aa0e8, 0, 0.05, 0, W - 0.3, 0.04, 1.6); for (let i = 0; i < w * 2; i++) { const x = -W / 2 + 0.35 + i * 0.65; g.box(0xffe600, x, 0.1, -0.25, 0.1, 0.05, 0.6, 0, 0.6); g.box(0xffe600, x, 0.1, 0.25, 0.1, 0.05, 0.6, 0, 0.6); g.box(0xffe600, x, 0.1, 0, 0.35, 0.05, 0.1); } g.rod(0x111111, [W / 2, 0.05, 0], [W / 2 + 0.3, 1.2, -0.3], 0.06); }, false);
    case "palang": return cached("palang" + w, (g) => { const W = w * LANE_W + 0.8; for (const z of [-1.6, -2.8]) g.box(0x9aa0a6, 0, 0.05, z, 16, 0.08, 0.12); for (let i = -10; i <= 10; i++) g.box(0x5a4030, i * 0.8, 0.02, -2.2, 0.3, 0.04, 1.8); for (const x of [-W / 2, W / 2]) { g.box(0x444444, x, 1.2, 0, 0.25, 2.4, 0.25); g.ball(0xff2020, x, 2.6, 0, 0.22); } for (let i = 0; i < 12; i++) g.box(i % 2 ? 0xffffff : 0xe02a2a, -W / 2 + (i + 0.5) * (W / 12), 1.85, 0, W / 12, 0.22, 0.18); });
    case "barikade": return cached("bar" + w, (g) => { const W = w * LANE_W; for (let i = 0; i < w * 2; i++) g.box(i % 2 ? 0xffffff : 0xf07a1a, -W / 2 + (i + 0.5) * 0.65, 0.75, 0, 0.65, 0.35, 0.15); for (const x of [-W / 2 + 0.2, W / 2 - 0.2]) g.box(0x444444, x, 0.45, 0, 0.12, 0.9, 0.5); });
    case "gunting": return cached("gun" + w, (g) => { const W = w * LANE_W; for (const s of [-1, 1]) { g.box(0xe8eef6, 0, 0.9, 0, 0.22, 1.9 + W * 0.2, 0.1, 0, 0, s * 0.45); g.torus(0xff3020, s * 0.42, 0.35, 0, 0.28, 0.1, 0); } });
    case "bola": return cached("bola", (g) => { g.ball(0xff7a1a, 0, 0.45, 0, 0.45, 0.45, 0.45, 1); g.box(0xffffff, 0, 0.45, 0, 0.92, 0.12, 0.92); });
    case "tumpukan": return cached("tumpukan", (g) => { stack(g, 0, 0, 0, 6); });
    case "palsu": return cached("palsu", (g) => { stack(g, 0, 0, 0, 7); stack(g, 0.3, 0, -0.8, 4); g.box(0xe53935, 0, 0.6, 0.36, 0.8, 0.12, 0.04, 0, 0, 0.7); g.box(0xe53935, 0, 0.6, 0.36, 0.8, 0.12, 0.04, 0, 0, -0.7); });
    case "bubur": return cached("bubur", (g) => { g.cyl(0xb8b0a0, 0, 0.08, 0, 0.75, 0.16, 8, 0.7); for (let i = 0; i < 6; i++) g.box(0xe8e4da, Math.sin(i * 2) * 0.4, 0.2, Math.cos(i * 2) * 0.4, 0.4, 0.04, 0.3, 0.3, i); });
    case "warsi": { const m = cached("warsi", warsi); m.scale.setScalar(1.4); return m; }
    case "payung": return cached("payung", (g) => { g.cone(0xd94f9a, 0, 1.3, 1.9, 1.5, 0.7, 10, 1.3); g.cone(0xfaf0dc, 0, 1.4, 2.2, 0.8, 0.4, 10, 1.3); });
    case "bimo": { const m = cached("bimo", (g) => twin(g, 0x2f6fd0)); m.scale.setScalar(1.8); return m; }
    case "bayu": { const m = cached("bayu", (g) => twin(g, 0xe0701a)); m.scale.setScalar(1.8); return m; }
    case "timbul": return cached("timbul", timbul);
    case "cerobong": return cached("cerobong", (g) => { g.box(0xffb020, 0, 2.1, 2.14, 1.4, 1.1, 0.04); g.box(0x8a8f98, 0, 2.9, 2.5, 1.7, 0.1, 0.9, -0.4); });
    case "tutup": return cached("tutup", (g) => { g.box(0x6a6f78, 0, 2.1, 2.16, 1.7, 1.4, 0.1); for (let i = 0; i < 4; i++) g.box(0x4a4f58, 0, 1.6 + i * 0.33, 2.22, 1.6, 0.08, 0.04); });
    case "pengejar": return cached("pengejar", (g) => { g.box(0x3a2a4e, 0, 0.8, 0, 1.9, 0.8, 3.8); g.box(0x2a2038, 0, 1.45, 0.2, 1.6, 0.6, 2.0); g.box(0x556677, 0, 1.45, -0.82, 1.4, 0.45, 0.05); for (const s of [-1, 1]) { g.box(0xfff2a0, s * 0.65, 0.85, -1.92, 0.4, 0.2, 0.05); g.box(0xfff2a0, s * 0.65, 1.25, -1.5, 0.4, 0.12, 0.3); } g.box(0xe0302a, 0, 1.22, 0, 0.4, 0.04, 3.8); });
    case "gulungan": return cached("gulungan", (g) => { g.cyl(0xb8b8c0, 0, 0.4, 0, 0.4, 1.0, 10, 1, 0, 0, Math.PI / 2); g.cyl(0x5b2a86, 0, 0.4, 0, 0.42, 0.3, 10, 1, 0, 0, Math.PI / 2); g.box(0x555555, 0, 0.8, 0, 0.8, 0.04, 0.1); });
  }
  return new THREE.Group();
}

export function powerMesh(p: PowerType) {
  const c = parseInt(POWERS[p].color.slice(1), 16);
  const pm = cached("pw" + p, (g) => {
    g.torus(c, 0, 0, 0, 0.62, 0.08, 0);
    g.add(new THREE.CircleGeometry(0.6, 16).toNonIndexed(), 0x1c2430, 0, 0, -0.4, 1, 1, 1);
    switch (p) {
      case "kopi": g.cyl(0xffffff, 0, -0.05, 0, 0.24, 0.4, 8, 1.25); g.cyl(0x5a3218, 0, 0.16, 0, 0.27, 0.04, 8); g.box(0xffffff, 0.34, -0.03, 0, 0.1, 0.22, 0.08); break;
      case "magnet": g.box(0xe53935, -0.22, 0, 0, 0.16, 0.5, 0.16); g.box(0xe53935, 0.22, 0, 0, 0.16, 0.5, 0.16); g.box(0xe53935, 0, -0.25, 0, 0.6, 0.16, 0.16); g.box(0xeeeeee, -0.22, 0.3, 0, 0.16, 0.14, 0.16); g.box(0xeeeeee, 0.22, 0.3, 0, 0.16, 0.14, 0.16); break;
      case "pelangi": [0xe53935, 0xff9800, 0xffeb3b, 0x4caf50, 0x2196f3].forEach((k, i) => g.cyl(k, -0.28 + i * 0.14, 0, 0, 0.17, 0.14, 8, 1, 0, 0, Math.PI / 2)); break;
      case "gelembung": g.ball(0x38b6ff, 0, 0, 0, 0.36, 0.32, 0.36, 1); g.box(0x1b3a5c, 0, 0, 0.3, 0.4, 0.14, 0.1); break;
      case "roti": g.box(0xc9822e, 0, 0, 0, 0.56, 0.5, 0.18); g.box(0xf3d08a, 0, 0, 0, 0.44, 0.4, 0.2); g.box(0xffe066, 0, 0.02, 0.11, 0.16, 0.14, 0.04); break;
      case "paket": for (let i = 0; i < 4; i++) g.box(i % 2 ? 0xdddddd : 0xfafafa, 0, -0.2 + i * 0.12, 0, 0.6, 0.1, 0.42); g.box(0xd23b2e, 0, -0.02, 0, 0.08, 0.52, 0.45); break;
    }
  });
  pm.scale.setScalar(1.3); return pm;
}
