// Dominos : la chute est calculée une fois par Rapier, puis rejouée par dominos.py (à l'endroit, puis à l'envers).
// usage : npm i @dimforge/rapier3d-compat, puis node dominos-physique.mjs sortie.bin
import RAPIER from '@dimforge/rapier3d-compat'; import fs from 'fs';
export const NX = 56, NY = 124, DX = .56, DY = .50, w = .47, e = .11, hh = 1, VITE = 2.95, IMAGES = 156, BILLE = 1.15;   // BILLE : temps de film pour longer la première rangée
await RAPIER.init(); const W = new RAPIER.World({ x: 0, y: 0, z: -9.81 }); W.timestep = 1 / 132; const N = NX * NY, B = [];
W.createCollider(RAPIER.ColliderDesc.cuboid(60, 90, .5).setTranslation(0, 0, -.5).setFriction(.7));
for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const b = W.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation((i - (NX - 1) / 2) * DX, ((NY - 1) / 2 - j) * DY, hh / 2)); W.createCollider(RAPIER.ColliderDesc.cuboid(w / 2, e / 2, hh / 2).setFriction(.25).setRestitution(.02), b); b.sleep(); B.push(b); }
const pas = Math.round(VITE * 132 / 24 * 1000) / 1000, F = new Float32Array(IMAGES * N * 7); let s = 0, fait = 0;
for (let f = 0; f < IMAGES; f++) { const fin = Math.round((f + 1) * pas); B.forEach((b, k) => { const p = b.translation(), q = b.rotation(); F.set([p.x, p.y, p.z, q.w, q.x, q.y, q.z], (f * N + k) * 7); });
  for (; s < fin; s++) { while (fait < NX && s / 132 / VITE >= fait / (NX - 1) * BILLE) { const b = B[fait++]; b.wakeUp(); b.setAngvel({ x: 2.4, y: 0, z: 0 }, true); } W.step(); }
  if (f % 26 === 25) { let n = 0; for (const b of B) { const q = b.rotation(); if (1 - 2 * (q.x * q.x + q.y * q.y) < .7) n++; } console.log((f + 1) / 24, 's :', n, 'tombés sur', N); } }
fs.writeFileSync(process.argv[2], Buffer.from(F.buffer)); console.log('écrit', F.byteLength / 1e6 | 0, 'Mo');
