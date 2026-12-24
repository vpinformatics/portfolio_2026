import * as THREE from 'three';
import { Kit, light, press } from './factory';

/** Draws one project model on a canvas: 'printing', 'pcb', 'textile', 'embroidery', or 'gifting'.
 * The site does not load this file. Its pictures are saved in public/home/*.webp. To make them again,
 * call drawModel from a temporary page and save the canvas. */
export function drawModel(canvas, name, size) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(2); renderer.setSize(size[0], size[1], false);
  const scene = new THREE.Scene(); light(scene, renderer, 8);
  const k = new Kit();
  k.box(9, 0.5, 6.4, 'base', 0, -0.92, 0, 0, 0.2).box(8.4, 0.3, 5.8, 'floor', 0, -0.42, 0, 0, 0.1);
  if (name === 'printing') { k.box(8, 0.03, 0.1, 'line', 0, -0.12, 2.6); press(k, -2.6, -0.6, 3); k.pallet(3, -0.6, 3, 3, 3, -0.12).person(-0.5, 2.1, -0.12, 'orange', Math.PI).person(2.6, 1.9, -0.12, 'teal', 2.4).screen(-3.6, 1.8, -0.12); }
  if (name === 'pcb') {
    k.box(6.6, 0.24, 4.4, 'leaf', 0, 0.1, 0, 0, 0.06);
    for (const x of [-3, 3]) for (const z of [-1.9, 1.9]) k.cyl(0.18, 0.28, 'yellow', x, 0.09, z).cyl(0.1, 0.7, 'steel', x, -0.4, z);
    k.box(1.7, 0.3, 1.7, 'dark', -0.4, 0.34, 0.1, 0, 0.05).box(0.9, 0.04, 0.9, 'red', -0.4, 0.63, 0.1);
    for (let i = 0; i < 7; i++) { const o = -0.72 + i * 0.24; k.box(0.1, 0.08, 0.3, 'steel', -0.4 + o, 0.34, 1.05).box(0.1, 0.08, 0.3, 'steel', -0.4 + o, 0.34, -0.85).box(0.3, 0.08, 0.1, 'steel', 0.55, 0.34, 0.1 + o).box(0.3, 0.08, 0.1, 'steel', -1.35, 0.34, 0.1 + o); }
    [[2, 1.2], [2.55, 1.2], [2, 0.4], [2.55, 0.4]].forEach(([x, z], i) => k.cyl(0.21, 0.6, i % 2 ? 'machine2' : 'dark', x, 0.34, z).cyl(0.2, 0.03, 'steel', x, 0.94, z));
    for (let i = 0; i < 6; i++) k.box(0.34, 0.14, 0.18, i % 2 ? 'carton2' : 'white', -2.7 + i * 0.5, 0.34, -1.75).box(0.07, 0.02, 0.9, 'line', -2.7 + i * 0.5, 0.33, -1.25);
    k.box(1.6, 0.5, 0.7, 'white', 2.1, 0.34, -1.4).box(1.3, 0.2, 0.5, 'dark', 2.1, 0.72, -1.4).box(0.07, 0.02, 1.9, 'line', 1.2, 0.33, 0.5).box(0.07, 0.02, 1.9, 'line', 1.45, 0.33, 0.5).box(1.6, 0.02, 0.07, 'line', -2.3, 0.33, 0.4).box(1.6, 0.02, 0.07, 'line', -2.3, 0.33, 0.7);
    k.box(0.55, 0.2, 0.55, 'machine2', -2.4, 0.34, 1.3).box(0.55, 0.2, 0.55, 'machine2', -1.55, 0.34, 1.6);
  }
  if (name === 'textile') {
    [['red', -3], ['teal', -2.1], ['yellow', -1.2]].forEach(([c, x]) => k.cyl(0.4, 3.6, c, x, 0.28, -0.7, 'z').cyl(0.12, 3.8, 'carton2', x, 0.28, -0.7, 'z'));
    [['machine2', -2.55], ['orange', -1.65]].forEach(([c, x]) => k.cyl(0.4, 3.6, c, x, 0.98, -0.7, 'z').cyl(0.12, 3.8, 'carton2', x, 0.98, -0.7, 'z'));
    ['red', 'yellow', 'teal', 'white', 'orange', 'machine2'].forEach((c, i) => k.cyl(0.42, 0.95, c, 0.5 + (i % 3) * 1.15, -0.12, i < 3 ? -1.9 : -0.8, 'y', 0.17).cyl(0.1, 1.12, 'carton3', 0.5 + (i % 3) * 1.15, -0.12, i < 3 ? -1.9 : -0.8));
    ['white', 'red', 'machine2', 'yellow', 'teal'].forEach((c, i) => k.box(1.7, 0.17, 1.15, c, 1, -0.12 + i * 0.18, 1.3, (i % 2) * 0.05, 0.07)); ['orange', 'white', 'teal'].forEach((c, i) => k.box(1.5, 0.17, 1.15, c, 3, -0.12 + i * 0.18, 1.3, 0.04, 0.07));
    k.person(-1.4, 2.1, -0.12, 'white', Math.PI);
  }
  if (name === 'embroidery') {
    k.box(7.4, 0.2, 1.9, 'machine2', 0, 0.65, 0.4).box(7.2, 0.05, 1.5, 'paper', 0, 0.86, 0.5);
    for (const x of [-3.4, 3.4]) k.box(0.3, 0.8, 1.6, 'steel', x, -0.12, 0.4);
    k.box(7.4, 0.7, 0.8, 'machine', 0, 2, -0.7, 0, 0.12).box(0.4, 2.2, 0.7, 'machine', -3.4, -0.1, -0.7).box(0.4, 2.2, 0.7, 'machine', 3.4, -0.1, -0.7);
    for (let i = 0; i < 4; i++) { const x = -2.5 + i * 1.65; k.box(0.75, 1.05, 0.9, i === 2 ? 'red' : 'machine', x, 1.5, 0.1, 0, 0.1).cyl(0.04, 0.55, 'steel', x, 0.95, 0.35).cyl(0.42, 0.05, 'steel', x, 0.9, 0.5).cyl(0.3, 0.06, i === 2 ? 'steel' : 'teal', x, 0.91, 0.5); ['yellow', 'red', 'teal'].forEach((c, n) => k.cyl(0.13, 0.42, c, x - 0.3 + n * 0.3, 2.7, -0.7, 'y', 0.07)); k.cyl(0.11, 0.32, i === 2 ? 'red' : 'green', x, 2.55, 0.1); }
    k.screen(3.5, 2.2, -0.12).person(0.8, 2.3, -0.12, 'orange', Math.PI);
  }
  if (name === 'gifting') {
    const gift = (x, z, w, h, d, c, r, y = -0.12) => {
      k.box(w, h, d, c, x, y, z, 0, 0.06).box(w + 0.16, h * 0.26, d + 0.16, c, x, y + h * 0.76, z, 0, 0.06).box(0.26, h + 0.05, d + 0.2, r, x, y + 0.01, z, 0, 0.02).box(w + 0.2, h + 0.05, 0.26, r, x, y + 0.01, z, 0, 0.02);
      for (const s of [-1, 1]) k.put(new THREE.TorusGeometry(0.27, 0.08, 10, 24), r, x + s * 0.27, y + h + 0.27, z, 0, 0.5, s * 0.5);
    };
    gift(-2, -0.8, 2.5, 1.9, 2.3, 'red', 'white'); gift(0.75, -1.35, 1.7, 1.3, 1.6, 'white', 'red'); gift(-0.35, 1.55, 1.3, 0.85, 1.2, 'yellow', 'red'); gift(3, -1.4, 1.3, 2.1, 1.3, 'machine2', 'white'); gift(-2.9, 1.7, 1.2, 0.9, 1.2, 'white', 'machine2');
    k.pallet(2.9, 1.2, 3, 2, 2, -0.12).person(1.15, 1.75, -0.12, 'orange', 2.6);
  }
  scene.add(k.build());
  const camera = new THREE.PerspectiveCamera(24, size[0] / size[1], 1, 100);
  const d = new THREE.Vector3(0.52, 0.5, 0.8).normalize().multiplyScalar(22.5);
  camera.position.copy(d).add(new THREE.Vector3(0, 0.55, 0)); camera.lookAt(0, 0.55, 0);
  renderer.render(scene, camera);
}
