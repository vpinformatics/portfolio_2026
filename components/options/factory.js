// A scale model of a factory, drawn with three.js. Loaded only in the browser, by FactoryTour.jsx.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export const C = {
  base: '#C9D2D3', floor: '#6FA892', line: '#F5BC35', wall: '#F6F5F0', skirt: '#5C8F7D', wood: '#DDB989', concrete: '#A9B5B7',
  steel: '#8C9BA3', dark: '#2C363B', machine: '#E9EDEE', machine2: '#5E7F92', red: '#D8232A', white: '#FFFFFF',
  carton: '#C9955C', carton2: '#B98249', carton3: '#D9AC74', rackBlue: '#2F62A8', orange: '#EE7B2D', uniform: '#33557F', skin: '#9C6A48',
  yellow: '#F7C531', screen: '#16242B', leaf: '#4F8E5B', leaf2: '#6DA85F', trunk: '#8A6142', paper: '#FFFDF4', teal: '#2AA08A', green: '#38B26B',
};

/** Collects parts by colour and joins them, so the whole model needs only a few draw calls. */
export class Kit {
  constructor() { this.parts = {}; }

  put(geo, color, x, y, z, rx = 0, ry = 0, rz = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.deleteAttribute('uv');
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1)));
    (this.parts[color] ||= []).push(g);
    return this;
  }

  /** `y` is the underside. */
  box(w, h, d, color, x, y, z, ry = 0, r = 0.05) {
    return this.put(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), color, x, y + h / 2, z, 0, ry);
  }

  cyl(r, h, color, x, y, z, axis = 'y', r2 = r) {
    const g = new THREE.CylinderGeometry(r2, r, h, 20);
    return this.put(g, color, x, axis === 'y' ? y + h / 2 : y, z, axis === 'z' ? Math.PI / 2 : 0, 0, axis === 'x' ? Math.PI / 2 : 0);
  }

  ball(r, color, x, y, z, half) {
    return this.put(half ? new THREE.SphereGeometry(r, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2) : new THREE.SphereGeometry(r, 16, 12), color, x, y, z);
  }

  person(x, z, y = 0, vest = 'orange', ry = 0) {
    this.cyl(0.09, 0.5, 'dark', x - 0.11 * Math.cos(ry), y, z + 0.11 * Math.sin(ry)).cyl(0.09, 0.5, 'dark', x + 0.11 * Math.cos(ry), y, z - 0.11 * Math.sin(ry));
    this.box(0.5, 0.56, 0.3, vest, x, y + 0.46, z, ry, 0.13);
    this.cyl(0.075, 0.46, 'uniform', x - 0.3 * Math.cos(ry), y + 0.52, z + 0.3 * Math.sin(ry)).cyl(0.075, 0.46, 'uniform', x + 0.3 * Math.cos(ry), y + 0.52, z - 0.3 * Math.sin(ry));
    return this.ball(0.165, 'skin', x, y + 1.17, z).ball(0.19, 'yellow', x, y + 1.2, z, true).cyl(0.23, 0.03, 'yellow', x, y + 1.19, z);
  }

  tree(x, z, s = 1, y = -0.3) {
    return this.cyl(0.12 * s, 0.9 * s, 'trunk', x, y, z).ball(0.85 * s, 'leaf', x, y + 1.5 * s, z).ball(0.6 * s, 'leaf2', x + 0.4 * s, y + 2.05 * s, z + 0.1);
  }

  pallet(x, z, cols, rows, high, y = 0, size = 0.52) {
    this.box(cols * size + 0.1, 0.12, rows * size + 0.1, 'wood', x, y, z);
    const tones = ['carton', 'carton2', 'carton3'];
    for (let h = 0; h < high; h++) for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) this.box(size - 0.03, size - 0.08, size - 0.03, tones[(i * 2 + j + h * 5) % 3], x + (i - (cols - 1) / 2) * size, y + 0.12 + h * (size - 0.07), z + (j - (rows - 1) / 2) * size);
    return this;
  }

  screen(x, z, y = 0, ry = Math.PI / 4) {
    return this.cyl(0.05, 1.15, 'dark', x, y, z).box(0.86, 0.6, 0.08, 'red', x, y + 1.05, z, ry).box(0.7, 0.44, 0.03, 'white', x + Math.sin(ry) * 0.05, y + 1.13, z + Math.cos(ry) * 0.05, ry, 0.01).box(0.42, 0.1, 0.02, 'teal', x + Math.sin(ry) * 0.075, y + 1.36, z + Math.cos(ry) * 0.075, ry, 0.01).box(0.5, 0.08, 0.02, 'dark', x + Math.sin(ry) * 0.075, y + 1.2, z + Math.cos(ry) * 0.075, ry, 0.01);
  }

  build() {
    const group = new THREE.Group();
    for (const [name, geos] of Object.entries(this.parts)) {
      const metal = ['steel', 'machine', 'machine2', 'rackBlue'].includes(name);
      const mesh = new THREE.Mesh(mergeGeometries(geos), new THREE.MeshStandardMaterial({ color: C[name], roughness: metal ? 0.45 : 0.78, metalness: metal ? 0.12 : 0 }));
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }
}

export function press(k, x, z, units = 4) {
  for (let i = 0; i < units; i++) {
    const u = x + i * 1.75;
    k.box(1.15, 2, 2.5, 'machine', u, 0.15, z, 0, 0.12).box(0.9, 0.42, 2.1, 'machine2', u, 2.1, z, 0, 0.1).box(0.8, 0.95, 0.06, i % 2 ? 'machine2' : 'red', u, 0.75, z + 1.26);
    k.box(0.34, 0.2, 0.08, 'screen', u, 1.82, z + 1.26);
    if (i < units - 1) k.box(0.62, 0.07, 1.7, 'paper', u + 0.88, 0.95, z).cyl(0.13, 1.8, 'steel', u + 0.72, 1.3, z, 'z').cyl(0.13, 1.8, 'steel', u + 1.03, 1.3, z, 'z');
  }
  const mid = x + (units - 1) * 0.875;
  const w = units * 1.75;
  k.box(w, 0.16, 0.75, 'steel', mid, 0.1, z + 1.75);
  for (let i = 0; i <= units; i++) k.cyl(0.03, 0.8, 'yellow', x - 0.8 + (i * w) / units, 0.2, z + 2.08);
  k.cyl(0.035, w, 'yellow', mid, 1, z + 2.08, 'x').cyl(0.03, w, 'yellow', mid, 0.62, z + 2.08, 'x');
}

function rack(k, x, z, bays = 3) {
  for (let i = 0; i <= bays; i++) for (const d of [-0.5, 0.5]) k.box(0.1, 3.1, 0.1, 'rackBlue', x + i * 1.75, 0, z + d, 0, 0.02);
  for (let l = 0; l < 3; l++) {
    for (const d of [-0.5, 0.5]) k.box(bays * 1.75, 0.12, 0.08, 'orange', x + bays * 0.875, 0.12 + l * 1.05, z + d, 0, 0.02);
    for (let b = 0; b < bays; b++) if ((b * 3 + l * 2 + Math.round(z)) % 7 !== 3) k.pallet(x + 0.875 + b * 1.75, z, 3, 2, l === 2 ? 1 : 2 - ((b + l) % 2), 0.22 + l * 1.05, 0.46);
  }
}

function truck(k, x, z) {
  k.box(4.6, 2.1, 2, 'white', x + 1, 0.62, z, 0, 0.07).box(4.62, 0.36, 2.02, 'red', x + 1, 1.1, z, 0, 0.05).box(6.4, 0.2, 1.5, 'dark', x + 0.2, 0.42, z);
  k.box(1.5, 1.55, 1.9, 'red', x - 2.2, 0.55, z, 0, 0.16).box(0.1, 0.62, 1.6, 'screen', x - 2.93, 1.3, z).box(0.8, 0.52, 1.94, 'screen', x - 2.35, 1.35, z);
  for (const w of [-2.2, 0.3, 2.4]) for (const d of [-0.86, 0.86]) k.cyl(0.42, 0.34, 'dark', x + w, 0.42, z + d, 'z').cyl(0.2, 0.36, 'steel', x + w, 0.42, z + d, 'z');
}

// The way every job moves: past the cutting table, through the press and quality, to the truck.
const PATH = [[-3.6, -1.2], [11, -1.2], [11, 3.9], [-9.6, 3.9]];
const LEGS = PATH.slice(1).map(([x, z], i) => ({ x: PATH[i][0], z: PATH[i][1], dx: x - PATH[i][0], dz: z - PATH[i][1], n: Math.hypot(x - PATH[i][0], z - PATH[i][1]) }));
const LENGTH = LEGS.reduce((a, l) => a + l.n, 0);
const along = (s) => {
  let d = s;
  for (const l of LEGS) { if (d <= l.n) return [l.x + (l.dx * d) / l.n, l.z + (l.dz * d) / l.n]; d -= l.n; }
  return PATH[PATH.length - 1];
};
const AT_PRESS = LEGS[0].n + LEGS[1].n + 0.4;
const PAST_PRESS = AT_PRESS + 7.4;
const AT_CHECK = LEGS[0].n + LEGS[1].n + 11.4;

/** Points for the labels, in the order of the tour. */
export const PLACES = [[-8.6, 3.6, -5.6], [8.6, 2.4, -5.2], [7.6, 3.2, 3.4], [-0.4, 3.1, 3.9], [-0.9, 4, -5.4], [-13.2, 3.4, 3.9]];
const VIEWS = [
  { at: [-1.6, 0, -0.4], far: 73 },
  { at: [-8.6, 0.8, -5], far: 27 }, { at: [8, 0.6, -4.4], far: 27 }, { at: [7.4, 0.8, 3.8], far: 29 },
  { at: [-0.4, 0.8, 3.7], far: 24 }, { at: [-0.8, 1.2, -5], far: 28 }, { at: [-12, 0.8, 3.6], far: 30 },
  { at: [-1.6, 0, -0.4], far: 73 },
];

export function light(scene, renderer, half = 21) {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.9;
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.62;
  scene.add(new THREE.HemisphereLight('#F2FAFF', '#B7C4B5', 0.75));
  const sun = new THREE.DirectionalLight('#FFF3DF', 2.5);
  sun.position.set(-14, 26, 17);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far: 80 });
  sun.shadow.normalBias = 0.05;
  sun.shadow.radius = 5;
  scene.add(sun);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: 0.16 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.92;
  ground.receiveShadow = true;
  scene.add(ground);
}

export function createFactory(canvas, { onLabels, still } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  const scene = new THREE.Scene();
  light(scene, renderer);
  const camera = new THREE.PerspectiveCamera(24, 1, 1, 300);

  // Building
  const k = new Kit();
  k.box(34.4, 0.6, 19, 'base', -2.7, -0.92, -0.2, 0, 0.25).box(26, 0.34, 17, 'floor', 0.2, -0.32, 0, 0, 0.1).box(8, 0.05, 8, 'concrete', -15.4, -0.33, 3.9);
  k.box(26, 3, 0.28, 'wall', 0.2, 0, -8.35).box(26, 0.55, 0.32, 'skirt', 0.2, 0, -8.34).box(0.28, 3, 8.4, 'wall', -12.7, 0, -4.2).box(0.32, 0.55, 8.4, 'skirt', -12.69, 0, -4.2);
  for (let i = 0; i < 6; i++) k.box(2.6, 1, 0.34, 'machine2', -1.4 + i * 2.6, 1.55, -8.35, 0, 0.02);
  for (const [x, z, w, d] of [[3.6, -2.35, 15, 0.12], [3.6, 0, 13, 0.12], [0.4, 2.55, 20, 0.12], [-4.6, -5.1, 0.12, 5.6], [4.7, -5.1, 0.12, 5.6], [12.4, 1.4, 0.12, 7.4]]) k.box(w, 0.03, d, 'line', x, 0.02, z, 0, 0.01);
  k.tree(-16.8, -5.6, 1.15).tree(-15.2, -7.4, 0.85).tree(-17.6, -1.2, 0.8).tree(-18.6, 7.9, 0.8);

  // Planning office
  k.box(7.4, 0.16, 5.9, 'wood', -8.8, 0, -5.2);
  for (const [x, z] of [[-10.6, -4.6], [-7.4, -4.6]]) k.box(2.1, 0.09, 0.95, 'white', x, 0.8, z).box(0.1, 0.65, 0.8, 'steel', x - 0.9, 0.16, z).box(0.1, 0.65, 0.8, 'steel', x + 0.9, 0.16, z).box(0.8, 0.5, 0.06, 'screen', x + 0.3, 1.02, z - 0.2, 0.25).cyl(0.04, 0.2, 'dark', x + 0.3, 0.86, z - 0.2).person(x - 0.2, z + 1, 0.16, 'white', Math.PI);
  k.person(-9, -6.7, 0.16, 'teal');

  // Store
  rack(k, -3.9, -7.2, 4); rack(k, -3.9, -4.7, 3);
  k.person(2.5, -4.3, 0, 'orange', 0.8);

  // Cutting table
  k.box(5.2, 0.75, 2.7, 'machine2', 8.4, 0, -5.4, 0, 0.1).box(5, 0.1, 2.5, 'steel', 8.4, 0.75, -5.4).box(4.4, 0.05, 2.1, 'paper', 8.4, 0.86, -5.4);
  [[-1.5, -0.5, 1.2, 0.85, 'red'], [-0.2, -0.5, 1.2, 0.85, 'carton3'], [1.2, -0.5, 1.3, 0.85, 'teal'], [-1.5, 0.45, 1.2, 0.9, 'teal'], [-0.2, 0.45, 1.2, 0.9, 'red'], [1.2, 0.45, 1.3, 0.9, 'carton3']].forEach(([x, z, w, d, c]) => k.box(w, 0.04, d, c, 8.4 + x, 0.9, -5.4 + z, 0, 0.01));
  for (let i = 0; i < 3; i++) k.cyl(0.42, 2, 'paper', 6.2 + i * 0.92, 0.42, -7.4, 'z').cyl(0.12, 2.04, 'carton2', 6.2 + i * 0.92, 0.42, -7.4, 'z');
  k.person(8.6, -3.3, 0, 'orange', Math.PI);

  // Press, quality desk, and dispatch
  press(k, 4.4, 3.9);
  k.person(6.6, 6.7, 0, 'orange', Math.PI).pallet(11.6, 6.8, 2, 2, 2);
  for (const x of [-1.3, 0.5]) for (const z of [2.95, 4.85]) k.box(0.16, 2.3, 0.16, 'machine', x, 0, z);
  k.box(2.2, 0.4, 2.3, 'machine', -0.4, 2.2, 3.9, 0, 0.12).box(1.7, 0.05, 1.7, 'white', -0.4, 2.16, 3.9);
  k.box(1.6, 0.85, 0.8, 'white', -0.4, 0, 6.3).person(-0.4, 7.2, 0, 'white', Math.PI).box(0.9, 0.7, 0.9, 'red', -2.9, 0, 6.4);
  truck(k, -15, 3.9);
  k.pallet(-9.3, 6.4, 3, 2, 3).pallet(-7, 6.6, 2, 2, 2).person(-10.4, 5.3, 0, 'orange', -1).person(-4.8, 5.6, 0, 'teal', 2.6);

  // Conveyor
  LEGS.forEach((l) => {
    const cx = l.x + l.dx / 2; const cz = l.z + l.dz / 2; const h = l.dx !== 0;
    k.box(h ? l.n + 1 : 1, 0.16, h ? 1 : l.n + 1, 'dark', cx, 0.52, cz);
    for (const e of [-0.54, 0.54]) k.box(h ? l.n + 1 : 0.09, 0.24, h ? 0.09 : l.n + 1, 'steel', cx + (h ? 0 : e), 0.5, cz + (h ? e : 0));
    for (let d = 0.5; d < l.n; d += 2.1) for (const e of [-0.45, 0.45]) k.box(0.1, 0.52, 0.1, 'steel', l.x + (l.dx * d) / l.n + (h ? 0 : e), 0, l.z + (l.dz * d) / l.n + (h ? e : 0), 0, 0.02);
  });
  scene.add(k.build());

  // The planning wall: loose papers today, a live plan with our system
  const today = new Kit();
  [[-10.9, 1.6, 0.1], [-10.1, 1.95, -0.14], [-9.2, 1.5, 0.05], [-8.3, 1.85, 0.16], [-7.5, 1.45, -0.1], [-6.7, 1.9, 0.08], [-9.7, 1.1, -0.07], [-7.9, 1.05, 0.12]].forEach(([x, y, r]) => today.put(new THREE.BoxGeometry(0.62, 0.8, 0.03), 'paper', x, y + 0.2, -8.16, 0, 0, r).put(new THREE.BoxGeometry(0.34, 0.05, 0.02), 'steel', x, y + 0.32, -8.13, 0, 0, r));
  [[-10.8, -4.4], [-7.9, -4.5], [-10.1, -4.8]].forEach(([x, z]) => today.box(0.45, 0.16, 0.55, 'paper', x, 0.89, z, 0.2));
  const papers = today.build();
  const sys = new Kit();
  sys.box(5.6, 1.9, 0.12, 'screen', -8.8, 0.95, -8.12);
  [[0, 0.2, 1.5, 'red'], [1.6, 0.2, 1.1, 'yellow'], [0.5, 0.62, 1.8, 'teal'], [2.5, 0.62, 1.9, 'red'], [0, 1.04, 1.1, 'yellow'], [1.25, 1.04, 2.1, 'white'], [0.9, 1.46, 1.4, 'teal'], [2.6, 1.46, 2.1, 'yellow']].forEach(([x, y, w, c]) => sys.box(w, 0.26, 0.06, c, -11.3 + x + w / 2, 1.02 + y, -8.04, 0, 0.02));
  sys.screen(3.6, -3).screen(10.9, -7.2).screen(3.3, 6.2).screen(1.4, 5.7).screen(-11.2, 2);
  const live = sys.build();
  scene.add(papers, live);

  // Red data line on the floor, from the office to every place
  const wires = [[[-6, -2.3], [3.6, -2.3], [3.6, -3]], [[3.6, -2.3], [12.2, -2.3], [12.2, -7.2], [10.9, -7.2]], [[-6, -2.3], [-6, 1.6], [1.4, 1.6], [1.4, 5.7], [3.3, 5.7], [3.3, 6.2]], [[-6, 1.6], [-11.2, 1.6], [-11.2, 2]]];
  const wk = new Kit();
  wires.forEach((w) => w.slice(1).forEach(([x, z], i) => { const [a, b] = w[i]; wk.box(Math.abs(x - a) + 0.16, 0.06, Math.abs(z - b) + 0.16, 'red', (x + a) / 2, 0.04, (z + b) / 2, 0, 0.02); }));
  const wire = wk.build();
  scene.add(wire);
  const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 14, 10), new THREE.MeshBasicMaterial({ color: '#FFFFFF' }), 8);
  scene.add(beads);

  // Lamps on the machines
  const lamp = new THREE.MeshStandardMaterial({ color: '#F0A02C', emissive: '#F0A02C', emissiveIntensity: 0.6 });
  [[4.4, 2.55, 3.1], [9.65, 2.55, 3.1], [-0.4, 2.62, 3.9], [10.6, 0.9, -4.3]].forEach(([x, y, z]) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.42, 16), lamp); m.position.set(x, y + 0.2, z); m.castShadow = true; scene.add(m); });

  // Moving parts
  const head = new Kit().box(0.3, 0.6, 3, 'red', 0, 0.95, 0, 0, 0.06).box(0.55, 0.5, 0.5, 'dark', 0, 0.98, 0.3).build();
  head.position.set(8.4, 0, -5.4);
  const lift = new Kit().box(1.5, 0.7, 0.95, 'orange', 0, 0.2, 0, 0, 0.1).box(0.7, 0.08, 0.95, 'dark', -0.3, 1.75, 0).box(0.12, 2, 0.8, 'dark', 0.85, 0.12, 0).box(0.9, 0.06, 0.7, 'steel', 1.35, 0.35, 0).pallet(1.45, 0, 2, 2, 1, 0.4, 0.44).person(-0.25, 0, 0.45, 'teal', Math.PI / 2).build();
  for (const x of [-0.45, 0.5]) for (const z of [-0.45, 0.45]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.2, 16), new THREE.MeshStandardMaterial({ color: C.dark })); w.rotation.x = Math.PI / 2; w.position.set(x, 0.22, z); lift.add(w); }
  scene.add(head, lift);

  const N = 17;
  const sheetMesh = new THREE.InstancedMesh(new RoundedBoxGeometry(0.72, 0.2, 0.66, 2, 0.03), new THREE.MeshStandardMaterial({ color: '#F4F1E6', roughness: 0.8 }), N);
  const boxMesh = new THREE.InstancedMesh(new RoundedBoxGeometry(0.62, 0.52, 0.62, 2, 0.04), new THREE.MeshStandardMaterial({ color: C.carton, roughness: 0.85 }), N);
  for (const m of [sheetMesh, boxMesh]) { m.castShadow = true; m.frustumCulled = false; scene.add(m); }
  beads.frustumCulled = false;
  // Today the jobs wait in two queues
  const jobs = [];
  for (let i = 0; i < 7; i++) jobs.push(AT_CHECK - i * 0.74);
  for (let i = 0; i < 10; i++) jobs.push(AT_PRESS - i * 0.76);

  let system = false; let placed = false; let stage = 0; let shift = [0, 0]; let w = 1; let h = 1; let raf = 0; let seen = true; let clock = 0; let last = 0;
  const target = new THREE.Vector3(...VIEWS[0].at); let far = VIEWS[0].far * 1.16; const now = [0, 0];
  const dir = new THREE.Vector3(Math.sin(0.62) * Math.cos(0.6), Math.sin(0.6), Math.cos(0.62) * Math.cos(0.6));
  const m4 = new THREE.Matrix4(); const v = new THREE.Vector3(); const gone = new THREE.Matrix4().makeScale(0, 0, 0);
  const green = new THREE.Color(C.green); const amber = new THREE.Color('#F0A02C');

  function move(dt) {
    const order = jobs.map((_, i) => i).sort((a, b) => jobs[b] - jobs[a]);
    const gap = system ? 1.62 : 0.74;
    order.forEach((i, n) => {
      const s = jobs[i];
      const ahead = n ? jobs[order[n - 1]] : Infinity;
      let limit = ahead - gap;
      if (!system) for (const g of [AT_PRESS, AT_CHECK]) if (s <= g) { limit = Math.min(limit, g); break; }
      jobs[i] = Math.max(s, Math.min(s + dt * (system ? 1.75 : 1.1), limit));
    });
    const lastOne = order[order.length - 1];
    if (jobs[order[0]] > LENGTH && jobs[lastOne] > gap) jobs[order[0]] = 0;
  }

  function frame(t) {
    const dt = Math.min(0.05, Math.max(0.001, (t - last) / 1000)); last = t; clock += dt;
    move(dt);
    jobs.forEach((s, i) => {
      const [x, z] = along(Math.min(s, LENGTH));
      const boxed = s > PAST_PRESS - 3; const hidden = s >= LENGTH;
      sheetMesh.setMatrixAt(i, hidden || boxed ? gone : m4.makeTranslation(x, 0.8, z));
      boxMesh.setMatrixAt(i, hidden || !boxed ? gone : m4.makeTranslation(x, 0.95, z));
    });
    sheetMesh.instanceMatrix.needsUpdate = boxMesh.instanceMatrix.needsUpdate = true;
    if (system) {
      head.position.x = 8.4 + Math.sin(clock * 0.9) * 1.9;
      const f = (clock * 0.09) % 1; const go = f < 0.5 ? f * 2 : 2 - f * 2;
      lift.position.set(-3 + go * 5.6, 0, -3.1); lift.rotation.y = f < 0.5 ? 0 : Math.PI;
      for (let i = 0; i < 8; i++) {
        const w2 = wires[i % 4]; const len = w2.slice(1).map(([x, z], n) => Math.abs(x - w2[n][0]) + Math.abs(z - w2[n][1])); const all = len.reduce((a, b) => a + b, 0);
        let d = ((clock * 2.6) / all + (i < 4 ? 0 : 0.5)) % 1 * all; let n = 0; while (n < len.length - 1 && d > len[n]) d -= len[n++];
        const q = d / (len[n] || 1); beads.setMatrixAt(i, m4.makeTranslation(w2[n][0] + (w2[n + 1][0] - w2[n][0]) * q, 0.16, w2[n][1] + (w2[n + 1][1] - w2[n][1]) * q));
      }
      beads.instanceMatrix.needsUpdate = true;
    }
    lamp.color.lerp(system ? green : amber, 0.08); lamp.emissive.copy(lamp.color); lamp.emissiveIntensity = system ? 0.7 : 0.45 + Math.sin(clock * 5) * 0.4;

    const view = VIEWS[stage]; const ease = still ? 1 : 1 - Math.exp(-dt * 3.2);
    target.lerp(v.set(...view.at), ease);
    const fit = Math.max(1, (stage === 0 || stage === 7 ? 1.62 : 1.15) / (w / h));
    far += (view.far * fit - far) * ease;
    now[0] += (shift[0] - now[0]) * ease; now[1] += (shift[1] - now[1]) * ease;
    camera.position.copy(target).addScaledVector(dir, far); camera.lookAt(target);
    camera.setViewOffset(w, h, -now[0] * w, -now[1] * h, w, h);
    camera.updateMatrixWorld();
    renderer.render(scene, camera);
    onLabels?.(PLACES.map((q) => { v.set(...q).project(camera); return [((v.x + 1) / 2) * w, ((1 - v.y) / 2) * h]; }));
    if (seen && !still) raf = requestAnimationFrame(frame);
  }

  const api = {
    setStage(n, s) { stage = n; shift = s; if (!placed) { placed = true; now[0] = s[0]; now[1] = s[1]; } if (still) frame(last); },
    setSystem(on) { system = on; live.visible = wire.visible = beads.visible = on; papers.visible = !on; if (still) frame(last); },
    setSeen(on) { if (on === seen) return; seen = on; if (on && !still) { last = performance.now(); raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf); },
    resize(nw, nh) { w = nw; h = nh; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, nw < 700 ? 2 : 1.6)); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); if (still) frame(last); },
    run(seconds) { for (let i = 0; i < seconds * 30; i++) move(1 / 30); clock += seconds; },
    start() { last = performance.now(); raf = requestAnimationFrame(frame); },
    dispose() { cancelAnimationFrame(raf); scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); }); renderer.dispose(); },
  };
  lift.position.set(-2, 0, -3.1);
  api.setSystem(false);
  return api;
}
