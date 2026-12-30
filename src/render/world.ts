import * as THREE from "three";
import { Geo, rng } from "./geo";
import { MAILBOX_X, BALCONY_Y, type ZoneDef } from "../game/defs";
import type { House } from "../game/sim";

export const CHUNK = 20;
const WALLS = [0x3d7fc4, 0xe9d8b4, 0x5b93c9, 0x4a86c8, 0x8fb8a8, 0xe6b98a];
const ROOF = 0xc4572f, ROOF2 = 0xa8462a, WOOD = 0x8a5a34, WOOD2 = 0xa8743f;

export interface Theme { sky: number; fog: number; sun: number; sunI: number; hemi: number; grass: number; style?: string; walls?: number[]; roof?: number; road?: number; hill?: number; fogR?: [number, number]; sign?: number; glow?: boolean }
export const THEMES: Record<string, Theme> = {
  sungai: { sky: 0xb8e2f0, fog: 0xcde8ee, sun: 0xfff1d6, sunI: 2.4, hemi: 1.7, grass: 0x5f9a45, style: "sungai", walls: [0xb98a5a, 0x8fb8a8, 0xc9a070], sign: 9 },
  sawah: { sky: 0xc4e8f7, fog: 0xd8eee8, sun: 0xfff0c8, sunI: 2.4, hemi: 1.7, grass: 0x8cc63f, style: "sawah", walls: [0xc9a070, 0xe9d8b4, 0xa8743f], road: 0xd8b890, sign: 10 },
  bukit: { sky: 0xaed8f0, fog: 0xc8e2ea, sun: 0xfff4dc, sunI: 2.4, hemi: 1.7, grass: 0x4f8a3a, style: "bukit", walls: [0xd8c8a8, 0x9a6a44, 0x7fa88a], roof: 0x7a4a3a, hill: 0x4f8a5a, sign: 11 },
  rusun: { sky: 0xc2dcef, fog: 0xd4e2ea, sun: 0xfff4e0, sunI: 2.3, hemi: 1.7, grass: 0x9aa08a, style: "rusun", walls: [0xe8c9a0, 0xa8c8d8, 0xd8a8a0, 0xc8d8a8], sign: 12 },
  gudang: { sky: 0xd8c8b8, fog: 0xd8ccc0, sun: 0xffe0c0, sunI: 2.2, hemi: 1.7, grass: 0x8a8478, style: "industri", walls: [0x9a7a6a, 0x8a8f98, 0xa89070], roof: 0x6a5a70, sign: 13 },
  hujan: { sky: 0x7d8c9c, fog: 0x8a98a6, sun: 0xc8d8f0, sunI: 1.5, hemi: 1.9, grass: 0x6f7468, style: "kolonial", walls: [0xf0ece0, 0xe6dcc4, 0xd8e0d8], roof: 0x8a4a3a, road: 0x8a96a8, hill: 0x5a6a70, fogR: [40, 110], sign: 14 },
  terminal: { sky: 0xc8dcea, fog: 0xd6e0e6, sun: 0xfff4e0, sunI: 2.3, hemi: 1.7, grass: 0x8f8f88, style: "kota", walls: [0xd8b070, 0x90b0c0, 0xc89080, 0xb0c0a0], road: 0xa0a0a8, sign: 15 },
  pesisir: { sky: 0x9fdcf5, fog: 0xc4eaf5, sun: 0xfff4d8, sunI: 2.5, hemi: 1.7, grass: 0xe6cf98, style: "pesisir", walls: [0x4aa8b8, 0xe8e0c8, 0xd88a5a], roof: 0x9a7a4a, hill: 0x3a90c0, sign: 16 },
  malam: { sky: 0x141a3a, fog: 0x1c2244, sun: 0x9aa8ff, sunI: 1.1, hemi: 1.25, grass: 0x3f5a40, style: "malam", hill: 0x1e2a40, fogR: [30, 85], sign: 17, glow: true },
  festival: { sky: 0xf6c890, fog: 0xf2d4b0, sun: 0xffd8a0, sunI: 2.3, hemi: 1.7, grass: 0x6aa040, style: "festival", sign: 18 },
  industri: { sky: 0xb8c4cc, fog: 0xc4ccd0, sun: 0xfff0e0, sunI: 2.2, hemi: 1.7, grass: 0x7f8078, style: "industri", walls: [0x7a8a98, 0xa86a50, 0x8a9a8a], roof: 0x4f5a66, road: 0xa8a8b0, hill: 0x707a80, sign: 19 },
  rel: { sky: 0xc0e4f2, fog: 0xd4eae8, sun: 0xfff0d0, sunI: 2.4, hemi: 1.7, grass: 0x78a83a, style: "rel", sign: 20 },
  kabut: { sky: 0xc8d2d6, fog: 0xc8d2d6, sun: 0xeef4f8, sunI: 1.8, hemi: 1.9, grass: 0x5a7f50, style: "bukit", walls: [0x9a7a5a, 0xc8b8a0, 0x7a8a7a], roof: 0x6a4a40, hill: 0x8a9aa0, fogR: [16, 52], sign: 21 },
  kejar: { sky: 0xe89a70, fog: 0xe0a888, sun: 0xffb080, sunI: 2.2, hemi: 1.7, grass: 0x7a7a70, style: "kota", walls: [0xc8a890, 0x8898b0, 0xb08080], road: 0xa8a0a8, hill: 0x8a6a70, sign: 22 },
  percetakan: { sky: 0x4a3a6a, fog: 0x5a4a78, sun: 0xffc0a0, sunI: 1.8, hemi: 1.6, grass: 0x5a5868, style: "industri", walls: [0x6a5a80, 0x8a6a70, 0x5a6a80], roof: 0x3a2a50, road: 0xb0a8c0, hill: 0x3a3050, sign: 23, glow: true },
  "pagi-cerah": { sky: 0xbfe3f5, fog: 0xcfe6ee, sun: 0xfff1d6, sunI: 2.4, hemi: 1.7, grass: 0x62993a },
  taman: { sky: 0xb5e0f2, fog: 0xcde8e6, sun: 0xfff4dc, sunI: 2.4, hemi: 1.7, grass: 0x5fa83a },
  pasar: { sky: 0xf3d2b0, fog: 0xf0dcc4, sun: 0xffd9a8, sunI: 2.3, hemi: 1.7, grass: 0x7d9a45 },
  jemuran: { sky: 0xbfe0f7, fog: 0xd2e6f2, sun: 0xfff6e0, sunI: 2.4, hemi: 1.7, grass: 0x6aa040 },
  senja: { sky: 0xe8b48e, fog: 0xe6c2a4, sun: 0xffc890, sunI: 2.3, hemi: 1.6, grass: 0x6f8a3c },
};

export function roadTexture() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 1024;
  const x = c.getContext("2d")!; const r = rng(7);
  x.fillStyle = "#5d5853"; x.fillRect(0, 0, 512, 1024);
  const cols = 9, rows = 18, cw = 512 / cols, ch = 1024 / rows;
  const pts: number[][][] = [];
  for (let j = 0; j <= rows; j++) { pts.push([]); for (let i = 0; i <= cols; i++) pts[j].push([i * cw + (i % cols && j % rows ? (r() - 0.5) * 36 : 0), j * ch + (j % rows && i % cols ? (r() - 0.5) * 36 : 0)]); }
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const q = [pts[j][i], pts[j][i + 1], pts[j + 1][i + 1], pts[j + 1][i]];
    const cx = q.reduce((a, p) => a + p[0], 0) / 4, cy = q.reduce((a, p) => a + p[1], 0) / 4;
    const l = 118 + r() * 50;
    x.fillStyle = `rgb(${l + 14},${l + 4},${l - 6})`;
    x.beginPath();
    q.forEach((p, k) => { const n = q[(k + 1) % 4]; const a = [p[0] + (cx - p[0]) * 0.1, p[1] + (cy - p[1]) * 0.1], b = [n[0] + (cx - n[0]) * 0.1, n[1] + (cy - n[1]) * 0.1];
      const m1 = [a[0] + (b[0] - a[0]) * 0.2, a[1] + (b[1] - a[1]) * 0.2], m2 = [a[0] + (b[0] - a[0]) * 0.8, a[1] + (b[1] - a[1]) * 0.8];
      k ? x.lineTo(m1[0], m1[1]) : x.moveTo(m1[0], m1[1]); x.lineTo(m2[0], m2[1]); });
    x.closePath(); x.fill();
    if (r() < 0.12) { x.fillStyle = "#6f8f3e"; x.fillRect(q[0][0] - 3, q[0][1] - 3, 10, 6); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, CHUNK / 14); t.anisotropy = 4;
  return t;
}

const SIGNS: [string, string, string, string][] = [["KAMPUNG", "BERKAH", "#1f5aa6", "#fff"], ["RT 03 / 07", "", "#1f5aa6", "#fff"], ["POS RONDA", "", "#1f5aa6", "#fff"], ["RT 03", "RW 02", "#c9a77a", "#3a2614"], ["TAMAN", "BACAAN", "#2e7d4f", "#fff"], ["PASAR", "SUBUH", "#b5542a", "#fff"], ["WARUNG", "BU SINTA", "#b5542a", "#fff"], ["POS", "AKHIR", "#2e7d4f", "#fff"], ["KABAR", "WARGA", "#7a4a2a", "#fff"], ["TEPI", "SUNGAI", "#1f7aa6", "#fff"], ["SAWAH", "MAKMUR", "#4f8a2a", "#fff"], ["DESA", "BUKIT", "#7a4a3a", "#fff"], ["RUMAH", "SUSUN", "#b5651d", "#fff"], ["GUDANG", "KERTAS", "#5b2a86", "#fff"], ["KOTA", "LAMA", "#3a5a4a", "#fff"], ["TERMINAL", "ANGKOT", "#c0392b", "#fff"], ["PELELANGAN", "IKAN", "#1f6fa6", "#fff"], ["PASAR", "MALAM", "#c0392b", "#ffe066"], ["ALUN-ALUN", "FESTIVAL", "#d35400", "#fff"], ["KAWASAN", "INDUSTRI", "#34495e", "#fff"], ["STASIUN", "DESA", "#a83232", "#fff"], ["AWAS", "KABUT", "#e0a800", "#222"], ["JALAN", "TERUS", "#2e7d4f", "#fff"], ["CETAK", "GELAP", "#2a1a3a", "#ff6b6b"]];
export const SIGN = { berkah: 0, rt: 1, ronda: 2, rw: 3, taman: 4, pasar: 5, warung: 6, akhir: 7, kabar: 8 };
let signMat: THREE.MeshBasicMaterial | null = null;
function getSignMat() {
  if (signMat) return signMat;
  const c = document.createElement("canvas"); c.width = 1024; c.height = 1024; const x = c.getContext("2d")!;
  SIGNS.forEach(([a, b, bg, fg], i) => {
    const ox = (i % 4) * 256, oy = Math.floor(i / 4) * 160;
    x.fillStyle = bg; x.fillRect(ox, oy, 256, 160); x.strokeStyle = fg; x.lineWidth = 6; x.strokeRect(ox + 10, oy + 10, 236, 140);
    x.fillStyle = fg; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "700 46px 'Fredoka Variable', sans-serif";
    if (b) { x.fillText(a, ox + 128, oy + 56, 210); x.fillText(b, ox + 128, oy + 106, 210); } else x.fillText(a, ox + 128, oy + 82, 210);
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return (signMat = new THREE.MeshBasicMaterial({ map: t }));
}
class SignBatch {
  pos: number[] = []; uv: number[] = [];
  add(i: number, x: number, y: number, z: number, w: number, h: number, ry = 0) {
    const u0 = (i % 4) / 4, v1 = 1 - (Math.floor(i / 4) * 160) / 1024, v0 = v1 - 160 / 1024;
    const cs = Math.cos(ry), sn = Math.sin(ry);
    const P = (a: number, b: number) => [x + a * cs, y + b, z - a * sn];
    const A = P(-w / 2, -h / 2), B = P(w / 2, -h / 2), C = P(w / 2, h / 2), D = P(-w / 2, h / 2);
    this.pos.push(...A, ...B, ...C, ...A, ...C, ...D);
    this.uv.push(u0, v0, u0 + 0.25, v0, u0 + 0.25, v1, u0, v0, u0 + 0.25, v1, u0, v1);
  }
  mesh() { if (!this.pos.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(this.uv, 2)); return new THREE.Mesh(g, getSignMat()); }
}

function bush(g: Geo, x: number, z: number, s = 1, r = Math.random) {
  g.ball(0x4f8f2f, x, 0.4 * s, z, 0.7 * s, 0.55 * s, 0.7 * s); g.ball(0x6aad3a, x + 0.4 * s, 0.5 * s, z + 0.3 * s, 0.5 * s);
  if (r() < 0.5) for (let i = 0; i < 3; i++) g.ball(i % 2 ? 0xf27aa0 : 0xffd34d, x + (r() - 0.5) * s, 0.9 * s, z + (r() - 0.5) * s, 0.1);
}
function banana(g: Geo, x: number, z: number, s = 1) {
  g.cyl(0x7d8a3a, x, 1.1 * s, z, 0.16 * s, 2.2 * s, 6, 0.7);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; g.box(i % 2 ? 0x5fae35 : 0x7cc444, x + Math.sin(a) * 0.8 * s, 2.4 * s, z + Math.cos(a) * 0.8 * s, 0.55 * s, 0.05, 1.7 * s, -0.35 + (i % 2) * 0.5, a); }
}
function mango(g: Geo, x: number, z: number, s = 1) {
  g.cyl(0x7a5232, x, 1.2 * s, z, 0.25 * s, 2.4 * s, 6, 0.8);
  g.ball(0x3f7f2c, x, 3.3 * s, z, 1.9 * s, 1.5 * s, 1.9 * s); g.ball(0x55993a, x + 0.9 * s, 3.0 * s, z + 0.5, 1.3 * s); g.ball(0x4a8a32, x - 0.8 * s, 3.8 * s, z - 0.3, 1.3 * s);
}
function palm(g: Geo, x: number, z: number) {
  g.rod(0x8a6a48, [x, 0, z], [x + 0.5, 5.5, z], 0.3);
  for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.28; g.box(0x4f9a34, x + 0.5 + Math.sin(a) * 1.1, 5.4, z + Math.cos(a) * 1.1, 0.5, 0.06, 2.4, 0.35, a); }
}
function fence(g: Geo, x: number, z0: number, z1: number) {
  for (let z = z0; z <= z1; z += 0.7) g.box(WOOD2, x, 0.5, z, 0.14, 1.0, 0.14);
  const len = z1 - z0; g.box(WOOD, x, 0.35, (z0 + z1) / 2, 0.08, 0.1, len); g.box(WOOD, x, 0.75, (z0 + z1) / 2, 0.08, 0.1, len);
}
function mailbox(g: Geo, side: number, z: number, cust: boolean) {
  const x = side * MAILBOX_X, c = cust ? 0x2fa84f : 0xc8352c;
  g.box(WOOD, x, 0.55, z, 0.14, 1.1, 0.14);
  g.box(c, x, 1.35, z, 0.8, 0.65, 0.75); g.hip(cust ? 0x238a40 : 0xa02a22, x, 1.67, z, 0.95, 0.3, 0.9, 0.3);
  g.box(0x1a1a1a, x - side * 0.41, 1.45, z, 0.03, 0.1, 0.5); g.box(0x1a1a1a, x, 1.45, z + 0.38, 0.5, 0.1, 0.03);
  g.box(0xffffff, x + side * 0.1, 1.95, z - 0.2, 0.05, 0.4, 0.05); g.box(cust ? 0xffd23f : 0xffffff, x + side * 0.1, 2.08, z - 0.08, 0.04, 0.16, 0.26);
}
/** Rumah menghadap jalan. Lokal: depan = +z. */
function house(g: Geo, side: number, z: number, v: number, cust: boolean, walls = WALLS, base = ROOF) {
  const ry = side < 0 ? Math.PI / 2 - 0.45 : -Math.PI / 2 + 0.45;
  g.at(side * 9.0, 0, z - 0.8, ry, 0.92);
  const wall = walls[v % walls.length], trim = v % 3 === 0 ? 0x2c5f9a : WOOD;
  g.box(0x9a9188, 0, 0.15, 0.6, 6.4, 0.3, 6.6);
  g.box(wall, 0, 1.7, -0.6, 6, 2.8, 4);
  g.box(0x6b3f22, 0, 1.35, 1.42, 1.1, 2.1, 0.08);
  for (const x of [-1.9, 1.9]) { g.box(0x7a4a28, x, 1.8, 1.42, 1.2, 1.2, 0.08); g.box(0x9fd3e8, x, 1.8, 1.45, 0.95, 0.95, 0.06); g.box(0x7a4a28, x, 1.8, 1.49, 0.08, 1.0, 0.04); }
  for (const x of [-3.02, 3.02]) { g.box(0x7a4a28, x, 1.8, -0.6, 0.08, 1.2, 1.3); g.box(0x9fd3e8, x * 1.01, 1.8, -0.6, 0.06, 0.95, 1.05); }
  // teras
  for (const x of [-2.8, -0.9, 0.9, 2.8]) g.box(trim, x, 1.5, 3.6, 0.18, 2.5, 0.18);
  for (const x of [-1.85, 1.85]) { g.box(trim, x, 1.1, 3.6, 1.9, 0.1, 0.1); for (let i = 0; i < 4; i++) g.box(trim, x - 0.7 + i * 0.46, 0.7, 3.6, 0.08, 0.8, 0.08); }
  g.box(0xb8ae9f, 0, 0.1, 4.2, 1.6, 0.2, 0.6);
  const roof = cust ? 0x3aa35a : base, roof2 = cust ? 0x2c8a4a : base === ROOF ? ROOF2 : new THREE.Color(base).multiplyScalar(0.8).getHex();
  if (v % 3 === 2) { g.box(roof2, 0, 3.75, 1.0, 7, 0.2, 3.6, 0.5); g.box(roof, 0, 3.75, -2.2, 7, 0.2, 3.6, -0.5); g.box(wall, 0, 3.5, -0.6, 5.8, 1.0, 2.4); g.box(roof2, 0, 2.75, 2.7, 6.6, 0.15, 2.8, 0.25); }
  else {
    g.hip(roof2, 0, 2.7, 1.2, 7.2, 1.1, 6.4, 0.6);
    g.hip(roof, 0, 3.1, -0.6, 7.2, 1.3, 5.2, 0.65);
    g.hip(roof, 0, 4.4, -0.6, 4.8, v % 2 ? 1.8 : 1.3, 3.5, 0.12);
    g.box(roof2, 0, 4.42, -0.6, 4.9, 0.12, 3.6);
    const hh = v % 2 ? 1.8 : 1.3;
    for (let i = 1; i < 5; i++) { const k = i / 5, f = 1 - k * 0.88; g.box(roof2, 0, 4.4 + hh * k, -0.6, 4.8 * f + 0.03, 0.05, 3.5 * f + 0.03); }
  }
  if (cust) { g.box(0xffffff, 0, 5.0, 1.6, 0.1, 1.6, 0.1); g.box(0x3ad06a, 0.5, 5.5, 1.6, 1.0, 0.6, 0.06); }
  g.at(0, 0, 0);
  g.box(0xb0a696, side * 4.6, 0.03, z, 1.8, 0.06, 1.6);
}
function stall(g: Geo, side: number, z: number, c: number) {
  const x = side * 6.2;
  g.box(WOOD, x, 0.5, z, 1.6, 1.0, 3); for (const dx of [-0.8, 0.8]) for (const dz of [-1.5, 1.5]) g.box(WOOD2, x + dx, 1.3, z + dz, 0.1, 2.6, 0.1);
  for (let i = 0; i < 6; i++) g.box(i % 2 ? 0xfaf0dc : c, x, 2.7, z - 1.5 + i * 0.6, 2.3, 0.12, 0.6, 0, 0, side * 0.15);
  const fr = [0xe74c3c, 0xf39c12, 0x7cc444, 0xf1c40f];
  for (let i = 0; i < 8; i++) g.ball(fr[i % 4], x - side * 0.3 + (i % 2) * 0.5, 1.15, z - 1.1 + Math.floor(i / 2) * 0.7, 0.22);
}
function ronda(g: Geo, side: number, z: number) {
  const x = side * 6.5;
  g.box(WOOD2, x, 0.7, z, 2.6, 0.15, 3); for (const dx of [-1.2, 1.2]) for (const dz of [-1.4, 1.4]) g.box(WOOD, x + dx, 1.4, z + dz, 0.16, 2.8, 0.16);
  g.hip(ROOF, x, 2.8, z, 3.4, 1.3, 3.8, 0.1); g.cyl(0x6b3f22, x - side * 1.2, 1.9, z + 1.55, 0.12, 0.7, 6);
}
function shelf(g: Geo, side: number, z: number) {
  const x = side * 5.6; g.box(WOOD, x, 1.0, z, 0.6, 2, 2.4);
  const cs = [0xe74c3c, 0x3498db, 0xf1c40f, 0x2ecc71];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) g.box(cs[(i + r) % 4], x - side * 0.3, 0.5 + r * 0.55, z - 0.9 + i * 0.3, 0.1, 0.4, 0.22);
  g.hip(0x2e7d4f, x, 2.0, z, 1.2, 0.5, 2.9, 0.2);
}


const facing = (side: number) => (side < 0 ? Math.PI / 2 - 0.45 : -Math.PI / 2 + 0.45);
function building(g: Geo, gl: Geo, T: Theme, side: number, z: number, v: number, cust: boolean, high: boolean) {
  const st = T.style;
  const walls = T.walls ?? WALLS, wall = walls[v % walls.length];
  const roof = cust ? 0x3aa35a : T.roof ?? ROOF;
  const win = T.glow ? 0xffd27a : 0x8fc3dc;
  const W = T.glow ? gl : g;
  if (st === "rusun" || st === "kota" || st === "industri" || st === "kolonial") {
    g.at(side * 9.6, 0, z - 0.8, facing(side), 1); gl.at(side * 9.6, 0, z - 0.8, facing(side), 1);
    const floors = st === "rusun" ? 3 + (v % 2) : st === "kota" ? 2 + (v % 2) : st === "kolonial" ? 2 : 1;
    const fh = 3, H = st === "industri" ? 5 : floors * fh;
    g.box(wall, 0, H / 2, -1, 7, H, 5);
    g.box(roof, 0, H + 0.2, -1, 7.4, 0.4, 5.4);
    if (st === "industri") { for (let i = 0; i < 3; i++) g.box(roof, -2.3 + i * 2.3, H + 0.8, -1, 2.4, 0.3, 5, 0, 0, 0.5); g.box(0x555a60, 0, 1.6, 1.52, 3.4, 3.2, 0.1); for (let i = 0; i < 5; i++) g.box(0x70767c, 0, 0.5 + i * 0.6, 1.58, 3.3, 0.08, 0.04); W.box(win, 0, 4.1, 1.52, 5, 0.6, 0.06); }
    else {
      g.box(0x5a3a28, 0, 1.1, 1.52, 1.3, 2.2, 0.1);
      for (let f = 0; f < floors; f++) for (const x of [-2.2, 0, 2.2]) {
        if (f === 0 && x === 0) continue;
        W.box(win, x, f * fh + 1.7, 1.52, 1.2, 1.3, 0.06);
        if (st === "kolonial") { g.box(0x2f6a4a, x - 0.8, f * fh + 1.7, 1.55, 0.35, 1.4, 0.08); g.box(0x2f6a4a, x + 0.8, f * fh + 1.7, 1.55, 0.35, 1.4, 0.08); }
      }
      if (st === "kota") for (let i = 0; i < 7; i++) g.box(i % 2 ? 0xffffff : [0xd9483b, 0x2f7fc0, 0xe8a020][v % 3], -3 + i, 2.7, 2.2, 1, 0.12, 1.5, 0.3);
      if (st === "kolonial") { g.hip(roof, 0, H + 0.4, -1, 7.6, 2, 5.6, 0.3); for (const x of [-3.2, 3.2]) g.cyl(0xffffff, x, H / 2, 1.7, 0.25, H, 8); }
      if (st === "rusun") for (let f = 1; f < floors; f++) { g.box(0xd8d0c4, 0, f * fh, 2.2, 6.4, 0.2, 1.5); g.box(cust && f === 1 ? 0x3ad06a : 0x6a6a70, 0, f * fh + 0.9, 2.9, 6.4, 0.12, 0.1); for (let i = 0; i < 9; i++) g.box(0x6a6a70, -3 + i * 0.75, f * fh + 0.5, 2.9, 0.08, 0.8, 0.08); if (f === 2) for (let i = 0; i < 3; i++) g.box([0xe74c3c, 0xf1c40f, 0x3498db][i], -2 + i * 0.8, f * fh + 0.6, 2.97, 0.6, 0.6, 0.04); }
    }
    if (cust) { g.box(roof, 0, H - 0.3, 1.56, 7.1, 0.6, 0.15); }
    g.at(0, 0, 0); gl.at(0, 0, 0);
    g.box(0xb0a696, side * 4.6, 0.03, z, 1.8, 0.06, 1.6);
  } else if (st === "sungai" || st === "pesisir" || (high && st === "bukit")) {
    const lift = high ? 3 : 1.1;
    g.at(side * 9.2, 0, z - 0.8, facing(side), 0.95);
    for (const x of [-2.6, 0, 2.6]) for (const zz of [-2.4, 2.6]) g.box(WOOD, x, lift / 2, zz, 0.3, lift, 0.3);
    g.box(WOOD2, 0, lift, 0.2, 6.4, 0.25, 6);
    g.box(wall, 0, lift + 1.4, -1, 5.6, 2.6, 3.4);
    g.box(0x5a3a22, 0, lift + 1.1, 0.72, 1.1, 2, 0.08);
    for (const x of [-1.8, 1.8]) g.box(win, x, lift + 1.5, 0.72, 1, 1, 0.06);
    g.box(cust ? 0x3ad06a : WOOD, 0, lift + 0.9, 3.1, 6.4, 0.14, 0.14);
    for (let i = 0; i < 8; i++) g.box(WOOD, -3 + i * 0.86, lift + 0.5, 3.1, 0.1, 0.8, 0.1);
    g.hip(roof, 0, lift + 2.7, 0, 7.2, 2.4, 6.8, 0.1);
    if (high) g.box(0x7a7468, 0, 1.2, -1.5, 8, 2.4, 4);
    g.at(0, 0, 0);
  } else house(g, side, z, v, cust, walls, T.roof ?? ROOF);
  if (high) { g.box(0x2fa84f, side * 4.3, BALCONY_Y - 0.3, z + 1.2, 0.9, 0.6, 0.9); g.box(0xffd23f, side * 4.3, BALCONY_Y + 0.02, z + 1.2, 1.0, 0.1, 1.0); g.box(WOOD, side * 5.6, BALCONY_Y - 0.7, z + 1.2, 3.6, 0.2, 1.4); }
}
function pine(g: Geo, x: number, z: number, s = 1) { g.cyl(0x6a4a30, x, 0.8 * s, z, 0.25 * s, 1.6 * s, 6); for (let i = 0; i < 3; i++) g.cone(i % 2 ? 0x2f6f40 : 0x3a8048, x, (2.2 + i * 1.3) * s, z, (1.7 - i * 0.4) * s, 2.4 * s, 7); }
function boat(g: Geo, x: number, z: number, c: number) { g.box(c, x, 0.4, z, 1.4, 0.6, 4.5); g.box(0xffffff, x, 0.72, z, 1.45, 0.1, 4.55); g.cone(c, x, 0.45, z - 2.8, 0.7, 1.4, 4, -Math.PI / 2); g.box(WOOD, x, 0.8, z, 4, 0.1, 0.12); for (const s of [-1, 1]) g.box(0xd8c090, x + s * 2, 0.3, z, 0.2, 0.2, 3.5); }
function decor(g: Geo, gl: Geo, T: Theme, side: number, z: number, r: () => number) {
  const roll = r(), C = [0xd9483b, 0x2f7fc0, 0xe8a020, 0x8e44ad][Math.floor(r() * 4)];
  switch (T.style) {
    case "sawah":
      for (let i = 0; i < 2; i++) { const x = side * (6.5 + i * 4.5); g.box(i ? 0xa8d040 : 0x6fb8c8, x, 0.02, z, 4, 0.06, 4.6); for (let k = 0; k < 6; k++) g.cone(0x5aa02a, x - 1.2 + (k % 3) * 1.2, 0.35, z - 1 + Math.floor(k / 3) * 2, 0.35, 0.7, 4); }
      if (roll < 0.15) { g.box(WOOD, side * 6, 1, z, 0.1, 2, 0.1); g.box(0xc0392b, side * 6, 1.4, z, 1.4, 0.5, 0.2); g.cone(0xd9b26a, side * 6, 2.2, z, 0.5, 0.4, 8); }
      break;
    case "bukit": pine(g, side * (6 + r() * 2), z, 1 + r() * 0.5); if (roll < 0.4) g.ball(0x8a8a84, side * 5, 0.3, z + 1.5, 0.7, 0.5, 0.6); break;
    case "sungai": if (roll < 0.5) palm(g, side * 6.5, z); else { g.cyl(0x4a9ac8, side * 8, 0.02, z, 3, 0.04, 9); banana(g, side * 5.3, z); } break;
    case "pesisir": if (side > 0) { if (roll < 0.6) boat(g, 9, z, C); else palm(g, 6, z); } else if (roll < 0.5) palm(g, -6, z); else { for (const d of [-1.5, 1.5]) g.box(WOOD, -6, 0.8, z + d, 0.1, 1.6, 0.1); g.box(0x4a6a8a, -6, 1.1, z, 0.05, 1, 3); } break;
    case "malam": case "festival": stall(g, side, z, C); if (T.glow) gl.ball(0xffb040, side * 5.2, 2.3, z, 0.3); break;
    case "industri":
      if (roll < 0.5) { g.box(C, side * 8, 1.3, z, 5, 2.6, 2.6); for (let i = 0; i < 6; i++) g.box(0x000000 + 0x333333, side * 5.48, 1.3, z - 1.1 + i * 0.45, 0.05, 2.3, 0.08); }
      else for (let i = 0; i < 3; i++) { g.box(0xc8c0b0, side * 6 + (i % 2) * side, 0.6 + (i === 2 ? 1.2 : 0), z + (i === 1 ? 1.3 : 0), 1.2, 1.2, 1.2); }
      break;
    case "rel": if (side < 0) { if (roll < 0.3) { g.box(0xe8e0d0, -9, 1.6, z, 3, 2.4, 5); g.box(0xe07a20, -9, 1.0, z, 3.05, 0.5, 5); g.box(0x334455, -9, 2.1, z, 3.05, 0.6, 4.4); } } else if (roll < 0.5) banana(g, 6, z); else mango(g, 8, z); break;
    case "kolonial": g.cyl(0x2a3a30, side * 4.8, 1.8, z, 0.1, 3.6, 6); gl.ball(0xffe0a0, side * 4.8, 3.8, z, 0.35); mango(g, side * 8, z, 0.9); break;
    default:
      if (roll < 0.4) { g.box(0x9a9a9a, side * 5, 0.3, z, 1, 0.6, 2.4); bush(g, side * 5, z, 0.9, r); }
      else if (roll < 0.7 && T.style === "kota") { g.box(C, side * 6.5, 1.1, z, 1.8, 1.6, 3.8); g.box(0x334455, side * 6.5, 1.5, z, 1.85, 0.5, 3); }
      else mango(g, side * 7, z, 0.9);
  }
}
function backdrop(g: Geo, T: Theme, side: number, z: number, r: () => number) {
  const x = side * 18;
  switch (T.style) {
    case "sawah": g.box(r() < 0.5 ? 0xb5d84a : 0x7cc04a, side * 20, 0.02, z, 12, 0.06, 9.5); if (r() < 0.4) palm(g, side * 14, z); break;
    case "bukit": g.cone(0x4a7a48, side * 24, 6, z, 10, 12 + r() * 6, 6); pine(g, side * 14, z, 1.8); break;
    case "sungai": g.box(0x3f92c4, side * 20, 0.03, z, 10, 0.05, 10); if (r() < 0.4) boat(g, side * 20, z, 0x8a5a34); break;
    case "pesisir": if (side > 0) { g.box(0x2f9ad0, 40, 0.03, z, 56, 0.05, 10); g.box(0xeaf8ff, 12.2, 0.06, z, 0.6, 0.05, 10); } else palm(g, -15, z); break;
    case "rel": for (const d of [-0.7, 0.7]) g.box(0x8a8f96, -9 + d, 0.06, z, 0.12, 0.1, 10); if (side > 0 || true) mango(g, x, z, 1.8); break;
    case "rusun": case "kota": case "industri": case "kolonial": {
      const h = 8 + r() * 10, c = (T.walls ?? WALLS)[Math.floor(r() * (T.walls ?? WALLS).length)];
      g.box(c, x + side * 2, h / 2, z, 8, h, 8);
      if (T.style === "industri" && r() < 0.5) { g.cyl(0x9a5a48, x, 8, z, 1.1, 16, 8, 0.7); g.cyl(0xffffff, x, 14, z, 0.9, 1, 8); }
      break;
    }
    default: mango(g, side * 16, z, 1.8); mango(g, side * (24 + r() * 6), z + 3, 2.4);
  }
}
function zoneChunk(g: Geo, zn: ZoneDef, d0: number) {
  const a = Math.max(zn.from, d0), b = Math.min(zn.to, d0 + CHUNK);
  if (b <= a) return;
  const len = b - a, zc = -((a + b) / 2 - d0);
  if (zn.type === "jembatan") {
    g.box(0x3f92c4, 0, 0.04, zc, 80, 0.04, len);
    g.box(0xa8743f, 0, 0.08, zc, 4.4, 0.08, len);
    for (let k = 0; k < len; k += 1) g.box(k % 2 ? 0x8a5a34 : 0xb8844f, 0, 0.13, -(a - d0) - k - 0.5, 4.3, 0.03, 0.9);
    for (const s of [-1, 1]) { g.box(WOOD, s * 2.25, 1.0, zc, 0.15, 0.15, len); g.box(WOOD, s * 2.25, 0.55, zc, 0.1, 0.1, len); for (let k = 0; k <= len; k += 2.5) g.box(WOOD, s * 2.25, 0.55, -(a - d0) - k, 0.2, 1.1, 0.2); }
    if (len >= 20) { boat(g, -8, zc, 0xc0392b); boat(g, 11, zc + 4, 0xe8a020); }
    for (let k = 0; k < 6; k++) g.box(0x8fd0f0, (k % 2 ? 1 : -1) * (5 + k * 2), 0.07, zc + ((k * 7) % len) - len / 2, 1.6, 0.02, 0.15);
  } else if (zn.type === "cabang") {
    g.box(0x9a9188, 0, 0.2, zc, 1.1, 0.4, len); g.box(0x5f9a3a, 0, 0.42, zc, 0.9, 0.06, len);
    for (let k = 2; k < len; k += 4) bush(g, 0, -(a - d0) - k, 0.6);
    if (zn.from >= d0) { const z = -(zn.from - d0); g.box(0xf5c518, 0, 0.6, z, 1.2, 1.2, 0.4); g.box(0x222222, -0.25, 0.7, z + 0.22, 0.4, 0.12, 0.04, 0, 0, 0.6); g.box(0x222222, 0.25, 0.7, z + 0.22, 0.4, 0.12, 0.04, 0, 0, -0.6); }
  } else if (zn.type === "turunan") {
    for (let k = 3; k < len; k += 6) for (const s of [-1, 1]) g.box(0xf5c518, s * 0.6, 0.04, -(a - d0) - k, 1.6, 0.04, 0.35, 0, s * 0.6);
  } else if (zn.type === "angin") {
    const dir = zn.dir ?? 1;
    for (const k of [4, 14]) { if (k > len) continue; const z = -(a - d0) - k, x = -dir * 4.6; g.cyl(0xdddddd, x, 2.2, z, 0.07, 4.4, 6); for (let i = 0; i < 4; i++) g.cyl(i % 2 ? 0xffffff : 0xff6a1a, x + dir * (0.3 + i * 0.45), 4.3, z, 0.3 - i * 0.05, 0.45, 8, 0.85, 0, 0, -dir * Math.PI / 2); }
  }
}
const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true });
export function buildChunk(idx: number, theme: string, seed: number, houses: House[], finish: number | null, zones: ZoneDef[] = [], fog = false, arena = Infinity) {
  const r = rng(seed * 31 + idx * 977 + 1000);
  const g = new Geo(), gl = new Geo(), sb = new SignBatch();
  const d0 = idx * CHUNK;
  const T = THEMES[theme] ?? THEMES["pagi-cerah"];
  const inC = houses.filter((h) => h.d >= d0 && h.d < d0 + CHUNK && !h.fake);
  const bridge = zones.find((z) => z.type === "jembatan" && z.from <= d0 && z.to >= d0 + CHUNK);
  for (const zn of zones) zoneChunk(g, zn, d0);
  const urban = ["rusun", "kota", "industri", "kolonial", "pesisir", "sawah"].includes(T.style ?? "");
  const H = (side: number, z: number, v: number, cust: boolean, high = false) => (T.style ? building(g, gl, T, side, z, v, cust, high) : house(g, side, z, v, cust));
  if (!bridge) for (const side of [-1, 1]) {
    g.box(T.grass, side * 18.5, -0.06, -CHUNK / 2, 30, 0.1, CHUNK);
    if (!T.style) for (let k = 0; k < 6; k++) g.cyl(k % 2 ? 0x5a8f34 : 0x78a844, side * (5 + r() * 6), -0.005, -r() * CHUNK, 1 + r() * 1.5, 0.02, 7);
    g.box(0x8d867e, side * 3.6, 0.03, -CHUNK / 2, 0.25, 0.1, CHUNK);
    const mine = inC.filter((h) => h.side === side);
    for (const h of mine) {
      const z = -(h.d - d0), mark = h.customer && !fog;
      if (!h.high) mailbox(g, side, z, mark);
      H(side, z - 1.2, h.variant, mark, !!h.high);
      if (!urban) { fence(g, side * 4.3, z - 5, z - 2.3); fence(g, side * 4.3, z + 0.6, z + 2.6); bush(g, side * 4.9, z - 4.6, 0.9, r); }
    }
    const near = (z: number, m: number) => houses.some((h) => h.side === side && Math.abs(-(h.d - d0) - 1.5 - z) < m);
    const filled: number[] = [];
    const fill = !T.style ? 0.85 : ["sawah", "malam", "festival", "rel"].includes(T.style) || (T.style === "pesisir" && side > 0) ? 0 : 0.5;
    if (theme !== "pasar" && theme !== "taman" && fill) for (const z of [-5, -15]) if (!near(z, 10) && r() < fill) { H(side, z, Math.floor(r() * 6), false); filled.push(z); }
    if (theme === "taman" && !near(-10, 10) && r() < 0.5) { house(g, side, -10, Math.floor(r() * 6), false); filled.push(-10); }
    for (let k = 0; k < 4; k++) {
      const z = -2.5 - k * 5;
      if (T.style) {
        if (near(z, 5.5) || filled.some((f) => Math.abs(f - z) < 5)) continue;
        if (T.style === "rel" && side > 0) fence(g, 4.3, z - 2.5, z + 2.4);
        decor(g, gl, T, side, z, r); continue;
      }
      bush(g, side * 4.75, z + 1.2, 0.55, r);
      if (near(z, 5.5)) continue;
      if (filled.some((f) => Math.abs(f - z) < 5)) { fence(g, side * 4.3, z - 2.5, z + 2.4); bush(g, side * 4.9, z, 0.7, r); continue; }
      fence(g, side * 4.3, z - 2.5, z + 2.4);
      const roll = r();
      if (theme === "pasar" && roll < 0.6) stall(g, side, z, [0xd9483b, 0x2f7fc0, 0xe8a020][Math.floor(r() * 3)]);
      else if (theme === "taman" && roll < 0.3) shelf(g, side, z);
      else if (roll < 0.12) { ronda(g, side, z); g.box(WOOD, side * 4.9, 0.8, z + 1.8, 0.12, 1.6, 0.12); sb.add(SIGN.ronda, side * 4.9, 1.7, z + 1.9, 1.5, 0.9, -side * 0.3); }
      else if (roll < 0.45) banana(g, side * (5.2 + r()), z, 1 + r() * 0.3);
      else if (roll < 0.7) mango(g, side * (7 + r() * 2), z, 1 + r() * 0.3);
      else if (roll < 0.8) palm(g, side * 6, z);
      else if (theme === "jemuran") { for (const dz of [-2, 2]) g.box(0xc9a55a, side * 5.5, 1, z + dz, 0.1, 2, 0.1); for (let i = 0; i < 5; i++) g.box([0xe74c3c, 0x3498db, 0xf1c40f, 0xffffff, 0x9b59b6][i], side * 5.5, 1.5, z - 1.6 + i * 0.8, 0.05, 0.8, 0.65); }
      else { bush(g, side * 5.3, z, 1.2, r); bush(g, side * 6.5, z + 1.5, 1, r); }
      if (roll > 0.5 && theme !== "pasar") bush(g, side * 5, z + 1.8, 0.8, r);
    }
    for (let k = 0; k < 2; k++) {
      const z = -5 - k * 10;
      if (T.style) { backdrop(g, T, side, z, r); continue; }
      if (r() < 0.55) { g.at(side * 17, 0, z, 0); g.box(WALLS[Math.floor(r() * 6)], 0, 1.8, 0, 7, 3.6, 7); g.hip(ROOF, 0, 3.6, 0, 8, 2.8, 8, 0.15); g.at(0, 0, 0); }
      else mango(g, side * 16, z, 1.8);
      mango(g, side * (24 + r() * 6), z + 3, 2.4);
    }
  }
  if (T.style === "malam" || T.style === "festival" || T.style === "percetakan") {
    for (const s of [-1, 1]) {
      g.box(0x3a3030, s * 4.5, 2.2, -1, 0.15, 4.4, 0.15); g.box(0x222222, s * 4.5, 4.3, -10, 0.04, 0.04, 20);
      for (let i = 0; i < 10; i++) { const z = -1 - i * 2, y = 4.0 - Math.sin((i / 10) * Math.PI) * 0.4; if (T.style === "festival") g.cone([0xe74c3c, 0xf1c40f, 0x3498db, 0x2ecc71][i % 4], s * 4.5, 4.0, z, 0.35, 0.6, 3, Math.PI); else gl.ball(T.style === "malam" ? [0xff5a3a, 0xffb030, 0xff7aa0][i % 3] : 0xb07cff, s * 4.5, y, z, 0.3, 0.36, 0.3); }
    }
  }
  // genangan
  if (r() < 0.7 && (!T.style || theme === "hujan")) { const x = (r() - 0.5) * 4.5, z = -r() * CHUNK; g.cyl(0x6f6a66, x, 0.012, z, 1.0, 0.02, 9); g.cyl(0x5aa6e0, x, 0.025, z, 0.85, 0.02, 9); g.cyl(0x5aa6e0, x + 0.6, 0.025, z + 0.4, 0.5, 0.02, 8);  }
  // papan
  const free = (side: number, z: number) => !inC.some((h) => h.side === side && Math.abs(-(h.d - d0) - z) < 3);
  if (idx % 3 === 1 && free(1, -10) && !bridge) {
    const si = T.sign ?? (theme === "taman" ? SIGN.taman : theme === "pasar" ? SIGN.pasar : theme === "senja" ? SIGN.kabar : SIGN.berkah);
    g.cyl(0x1f5aa6, 5.2, 1.8, -10.1, 0.09, 3.6, 6); sb.add(si, 4.5, 3.0, -10, 1.7, 1.06); if (si === SIGN.berkah) sb.add(SIGN.rt, 4.5, 2.0, -10, 1.5, 0.94);
  }
  if (idx % 3 === 2 && free(-1, -6) && !bridge) { g.box(WOOD, -4.5, 0.7, -6.08, 0.12, 1.4, 0.12); sb.add(T.style || idx % 2 ? SIGN.warung : SIGN.rw, -4.5, 1.5, -6, 1.3, 0.82, 0.35); }
  if (idx % 2 === 0 && !bridge) { g.cyl(0x777777, 4.7, 3.2, -18, 0.1, 6.4, 6); g.box(0x555555, 4.7, 6.1, -18, 1.4, 0.1, 0.1); }
  if (finish !== null && finish >= d0 && finish < d0 + CHUNK) {
    const z = -(finish - d0);
    for (const x of [-3.8, 3.8]) g.box(0x2e7d4f, x, 2.6, z, 0.4, 5.2, 0.4);
    g.box(0x2e7d4f, 0, 5.2, z, 8, 0.5, 0.4);
    for (let i = 0; i < 14; i++) for (let j = 0; j < 2; j++) g.box((i + j) % 2 ? 0x222222 : 0xffffff, -3.25 + i * 0.5, 0.03, z + j * 0.5, 0.5, 0.04, 0.5);
    sb.add(SIGN.akhir, 0, 5.2, z + 0.25, 2.6, 1.6);
  }
  const grp = new THREE.Group(); grp.position.z = -d0;
  grp.add(g.mesh());
  if (gl.pos.length) grp.add(new THREE.Mesh(gl.build(), glowMat));
  const sm = sb.mesh(); if (sm) grp.add(sm);
  return grp;
}

export function disposeTree(o: THREE.Object3D) { o.traverse((c) => { if ((c as THREE.Mesh).isMesh) (c as THREE.Mesh).geometry.dispose(); }); }
