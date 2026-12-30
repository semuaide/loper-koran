import * as THREE from "three";

export const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const BOX = new THREE.BoxGeometry(1, 1, 1).toNonIndexed();
const cache = new Map<string, THREE.BufferGeometry>();
const get = (k: string, f: () => THREE.BufferGeometry) => { let g = cache.get(k); if (!g) { g = f(); if (g.index) g = g.toNonIndexed(); cache.set(k, g); } return g; };
const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(), v = new THREE.Vector3(), col = new THREE.Color();

/** Penggabung bentuk low-poly berwarna per verteks menjadi satu geometry. */
export class Geo {
  pos: number[] = []; colr: number[] = [];
  base = new THREE.Matrix4();
  at(x: number, y: number, z: number, ry = 0, sc = 1) { this.base.compose(p.set(x, y, z), q.setFromEuler(e.set(0, ry, 0)), s.set(sc, sc, sc)); return this; }
  add(g: THREE.BufferGeometry, c: number, x: number, y: number, z: number, sx: number, sy: number, sz: number, rx = 0, ry = 0, rz = 0) {
    m4.compose(p.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz, "YXZ")), s.set(sx, sy, sz)).premultiply(this.base);
    col.setHex(c);
    const a = g.attributes.position;
    for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(m4); this.pos.push(v.x, v.y, v.z); this.colr.push(col.r, col.g, col.b); }
    return this;
  }
  box(c: number, x: number, y: number, z: number, w: number, h: number, d: number, rx = 0, ry = 0, rz = 0) { return this.add(BOX, c, x, y, z, w, h, d, rx, ry, rz); }
  cyl(c: number, x: number, y: number, z: number, r: number, h: number, seg = 8, top = 1, rx = 0, ry = 0, rz = 0) {
    return this.add(get(`c${seg}_${top}`, () => new THREE.CylinderGeometry(top, 1, 1, seg)), c, x, y, z, r, h, r, rx, ry, rz);
  }
  ball(c: number, x: number, y: number, z: number, rx: number, ry = rx, rz = rx, det = 0) {
    return this.add(get("b" + det, () => new THREE.IcosahedronGeometry(1, det)), c, x, y, z, rx, ry, rz);
  }
  cone(c: number, x: number, y: number, z: number, r: number, h: number, seg = 6, rx = 0, ry = 0, rz = 0) {
    return this.add(get("k" + seg, () => new THREE.ConeGeometry(1, 1, seg)), c, x, y, z, r, h, r, rx, ry, rz);
  }
  torus(c: number, x: number, y: number, z: number, r: number, t: number, ry = Math.PI / 2) {
    return this.add(get(`t${t / r}`, () => new THREE.TorusGeometry(1, t / r, 5, 14)), c, x, y, z, r, r, r, 0, ry, 0);
  }
  /** Batang antara dua titik. */
  rod(c: number, a: number[], b: number[], t: number) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), dir = B.clone().sub(A), len = dir.length();
    const qq = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    const ee = new THREE.Euler().setFromQuaternion(qq, "YXZ");
    const mid = A.add(B).multiplyScalar(0.5);
    return this.box(c, mid.x, mid.y, mid.z, t, len, t, ee.x, ee.y, ee.z);
  }
  /** Atap limas persegi. */
  hip(c: number, x: number, y: number, z: number, w: number, h: number, d: number, top = 0.15) {
    const g = get("h" + top, () => new THREE.CylinderGeometry(top * 0.7071, 0.7071, 1, 4, 1).rotateY(Math.PI / 4));
    return this.add(g, c, x, y + h / 2, z, w, h, d);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.colr, 3));
    g.computeVertexNormals(); g.computeBoundingSphere();
    return g;
  }
  mesh(shadow = true) { const m = new THREE.Mesh(this.build(), mat); m.castShadow = shadow; m.receiveShadow = true; return m; }
}
export function rng(seed: number) { let a = seed; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
