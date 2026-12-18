// What the soil, the surface and the flood look like. The soil is one
// instanced block per cell; a cut-away in its shader opens a window between
// the camera and the mole so the tunnels can always be seen into.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { D, GH, GRASS, GRUB, Grid, H, HILL, OPEN, SKY, W } from './grid';
import { glowTexture, grassTexture, soilTexture, waterTexture } from './textures';

const KIND_COLOUR: readonly number[] = [0x000000, 0x6f9a44, 0x5e4130, 0x80573a, 0xa8653f, 0x9a968a, 0x4d525c, 0xc09062, 0xe6c07e, 0x000000, 0xb07a40, 0xffe9a8];

interface CutUniforms {
  uEye: { value: THREE.Vector3 };
  uFocus: { value: THREE.Vector3 };
  uCut: { value: number };
}

/** Adds the see-through window to a standard material. */
function cutaway(material: THREE.MeshStandardMaterial, uniforms: CutUniforms): void {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uEye = uniforms.uEye;
    shader.uniforms.uFocus = uniforms.uFocus;
    shader.uniforms.uCut = uniforms.uCut;
    shader.vertexShader = 'varying vec3 vCutPos;\n' + shader.vertexShader.replace(
      '#include <project_vertex>',
      `#include <project_vertex>
      vec4 cutWorld = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
      cutWorld = instanceMatrix * cutWorld;
      #endif
      vCutPos = (modelMatrix * cutWorld).xyz;`,
    );
    shader.fragmentShader = 'varying vec3 vCutPos;\nuniform vec3 uEye;\nuniform vec3 uFocus;\nuniform float uCut;\n' + shader.fragmentShader.replace(
      '#include <clipping_planes_fragment>',
      `#include <clipping_planes_fragment>
      if (uCut > 0.0) {
        vec3 seg = uFocus - uEye;
        float len2 = max(dot(seg, seg), 0.0001);
        float t = clamp(dot(vCutPos - uEye, seg) / len2, 0.0, 1.0);
        float dist = length(vCutPos - (uEye + seg * t));
        float rad = mix(uCut, 0.5, t * t);
        if (t < 0.985 && dist < rad) discard;
      }`,
    );
  };
}

export interface Terrain {
  /** Call after the grid has been generated. */
  rebuild(grid: Grid): void;
  /** Apply the grid's changed cells and the wear on the cell being dug. */
  sync(grid: Grid, digging: number, wear: number): void;
  /** Per frame: the window, the water, the rain, the trees. */
  update(dt: number, time: number, eye: THREE.Vector3, focus: THREE.Vector3, cut: number, level: number, rain: number): void;
  water: THREE.Mesh;
  beacon: THREE.Sprite;
}

export function buildTerrain(kit: Kit, scene: THREE.Scene): Terrain {
  const uniforms: CutUniforms = { uEye: { value: new THREE.Vector3() }, uFocus: { value: new THREE.Vector3() }, uCut: { value: 0 } };
  const count = W * GH * D;
  const soilMaterial = new THREE.MeshStandardMaterial({ map: soilTexture(kit), roughness: 0.95, metalness: 0 });
  cutaway(soilMaterial, uniforms);
  const soil = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), soilMaterial, count);
  soil.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  soil.receiveShadow = true;
  soil.frustumCulled = false;
  scene.add(soil);

  const matrix = new THREE.Matrix4();
  const colour = new THREE.Color();
  const hidden = new THREE.Matrix4().makeScale(0, 0, 0);
  const jitter = new Float32Array(count);
  for (let i = 0; i < count; i += 1) jitter[i] = 0.86 + Math.random() * 0.24;

  const place = (grid: Grid, i: number, wear: number) => {
    const kind = grid.cells[i];
    if (kind === OPEN || kind === SKY) { soil.setMatrixAt(i, hidden); return; }
    const x = i % W;
    const z = Math.floor(i / W) % D;
    const y = Math.floor(i / (W * D));
    const s = 1 - wear * 0.28;
    matrix.makeScale(s, s, s).setPosition(x + 0.5, y + 0.5, z + 0.5);
    soil.setMatrixAt(i, matrix);
    colour.setHex(KIND_COLOUR[kind]).multiplyScalar(jitter[i] * (kind === GRASS ? 1 : kind === GRUB ? 2.1 : 0.85 + (y / H) * 0.25));
    if (wear > 0) colour.lerp(new THREE.Color(0x3a281c), wear * 0.5);
    soil.setColorAt(i, colour);
  };

  // Glowing fungus on tunnel floors.
  const fungusCount = kit.quality === 'low' ? 30 : 70;
  const fungusMaterial = new THREE.MeshStandardMaterial({ color: 0x9ff7e0, emissive: 0x3fe0c0, emissiveIntensity: 0.9, roughness: 0.6 });
  const fungi = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2), fungusMaterial, fungusCount);
  fungi.frustumCulled = false;
  scene.add(fungi);

  // The surface: turf texture on top cells is the soil's; trees and the hill stand on it.
  const surface = new THREE.Group();
  scene.add(surface);
  const barkMaterial = new THREE.MeshStandardMaterial({ color: 0x4a3626, roughness: 1, flatShading: true });
  const leafMaterial = new THREE.MeshStandardMaterial({ color: 0x35532c, roughness: 0.9, flatShading: true });
  const trunkGeometry = new THREE.CylinderGeometry(0.18, 0.32, 3.2, 7).translate(0, 1.6, 0);
  const crownGeometry = new THREE.IcosahedronGeometry(1.2, 0);
  const crowns: THREE.Object3D[] = [];

  const hillMaterial = new THREE.MeshStandardMaterial({ map: grassTexture(kit), color: 0x9fbf78, roughness: 1, side: THREE.DoubleSide, flatShading: true });
  cutaway(hillMaterial, uniforms);
  const hillGeometry = new THREE.SphereGeometry(3.4, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2);
  const hillPositions = hillGeometry.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < hillPositions.count; i += 1) {
    const x = hillPositions.getX(i);
    const z = hillPositions.getZ(i);
    const y = hillPositions.getY(i);
    const n = 1 + Math.sin(x * 2.1 + z) * 0.06 + Math.cos(z * 1.7) * 0.05;
    hillPositions.setXYZ(i, x * n, y * n * 0.95, z * n);
  }
  hillGeometry.computeVertexNormals();
  const hill = new THREE.Mesh(hillGeometry, hillMaterial);
  hill.position.set(HILL.x + 0.5, H, HILL.z + 0.5);
  hill.castShadow = true;
  hill.receiveShadow = true;
  scene.add(hill);

  const beacon = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(kit), color: 0xffd58a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  beacon.position.set(HILL.x + 0.5, H + 4.2, HILL.z + 0.5);
  beacon.scale.setScalar(3.2);
  scene.add(beacon);
  const denLight = new THREE.PointLight(0xffc27a, 6, 9, 1.6);
  denLight.position.set(HILL.x + 0.5, H + 1.2, HILL.z + 0.5);
  scene.add(denLight);

  // Floodwater: one sheet at the water line, across the whole soil block.
  const waterTex = waterTexture(kit);
  waterTex.repeat.set(4, 3);
  const waterMaterial = new THREE.MeshStandardMaterial({
    map: waterTex, color: 0x6fb2c4, emissive: 0x0d3442, emissiveIntensity: 1, roughness: 0.15, metalness: 0.1,
    transparent: true, opacity: 0.78, side: THREE.DoubleSide, depthWrite: false,
  });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2), waterMaterial);
  water.position.set(W / 2, 0.2, D / 2);
  water.renderOrder = 3;
  scene.add(water);

  // Rain over the surface.
  const drops = kit.quality === 'low' ? 300 : kit.quality === 'medium' ? 700 : 1200;
  const rainPositions = new Float32Array(drops * 6);
  const rainSeeds = new Float32Array(drops * 3);
  for (let i = 0; i < drops; i += 1) {
    rainSeeds[i * 3] = -8 + Math.random() * (W + 16);
    rainSeeds[i * 3 + 1] = Math.random() * 22;
    rainSeeds[i * 3 + 2] = -8 + Math.random() * (D + 16);
  }
  const rainGeometry = new THREE.BufferGeometry();
  rainGeometry.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3).setUsage(THREE.DynamicDrawUsage));
  const rainMaterial = new THREE.LineBasicMaterial({ color: 0x9fb8cc, transparent: true, opacity: 0.45 });
  const rain = new THREE.LineSegments(rainGeometry, rainMaterial);
  rain.frustumCulled = false;
  scene.add(rain);

  // Lights: a stormy moon over the surface, a cool fill underground.
  const moon = new THREE.DirectionalLight(0xb9c8e8, 1.4);
  moon.position.set(W / 2 - 14, H + 22, D / 2 + 10);
  moon.target.position.set(W / 2, H, D / 2);
  moon.castShadow = kit.quality !== 'low';
  const shadowSize = kit.quality === 'high' ? 2048 : 1024;
  moon.shadow.mapSize.set(shadowSize, shadowSize);
  moon.shadow.camera.left = -22;
  moon.shadow.camera.right = 22;
  moon.shadow.camera.top = 22;
  moon.shadow.camera.bottom = -22;
  moon.shadow.camera.far = 80;
  moon.shadow.bias = -0.0008;
  scene.add(moon, moon.target);
  scene.add(new THREE.HemisphereLight(0x8fa6c4, 0x3a2416, 0.75));
  scene.add(new THREE.AmbientLight(0x6b5040, 0.65));

  // The ground outside the soil block, so the surface does not end in a cliff.
  const meadowTex = grassTexture(kit);
  meadowTex.repeat.set(20, 20);
  const meadow = new THREE.Mesh(new THREE.PlaneGeometry(160, 160).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: meadowTex, color: 0x6d8a52, roughness: 1 }));
  meadow.position.set(W / 2, H - 0.02, D / 2);
  meadow.receiveShadow = true;
  scene.add(meadow);
  // The banks around the soil block, as solid blocks so their cut faces show earth.
  meadow.visible = false;
  const bankSide = new THREE.MeshStandardMaterial({ map: soilMaterial.map, color: 0x6a4a34, roughness: 1 });
  const bankMaterials = [bankSide, bankSide, meadow.material, bankSide, bankSide, bankSide];
  const bank = (w: number, d: number, x: number, z: number) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, H + 6, d), bankMaterials);
    m.position.set(x, H - 0.02 - (H + 6) / 2, z);
    m.receiveShadow = true;
    scene.add(m);
  };
  bank(160, 70, W / 2, -35);
  bank(70, D, -35, D / 2);
  bank(70, D, W + 35, D / 2);
  // On the near side the meadow falls away to the swollen river, so the soil shows its layers like a cut bank.
  const river = new THREE.Mesh(new THREE.PlaneGeometry(220, 90).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({
    map: waterTex, color: 0x4f8494, emissive: 0x0b2630, roughness: 0.1, metalness: 0.2,
  }));
  river.position.set(W / 2, H - 6.5, D + 45);
  scene.add(river);

  let built = false;
  return {
    water,
    beacon,
    rebuild(grid: Grid) {
      for (let i = 0; i < count; i += 1) place(grid, i, 0);
      grid.changed.length = 0;
      soil.instanceMatrix.needsUpdate = true;
      if (soil.instanceColor) soil.instanceColor.needsUpdate = true;
      // Fungus on floors of open tunnels.
      let placed = 0;
      for (let attempt = 0; attempt < 4000 && placed < fungusCount; attempt += 1) {
        const x = Math.floor(grid.random() * W);
        const y = 1 + Math.floor(grid.random() * (H - 3));
        const z = Math.floor(grid.random() * D);
        if (!grid.isOpen(x, y, z) || grid.isOpen(x, y - 1, z)) continue;
        const s = 0.7 + grid.random() * 0.9;
        matrix.makeScale(s, s * 1.3, s).setPosition(x + 0.2 + grid.random() * 0.6, y, z + 0.2 + grid.random() * 0.6);
        fungi.setMatrixAt(placed, matrix);
        placed += 1;
      }
      for (let i = placed; i < fungusCount; i += 1) fungi.setMatrixAt(i, hidden);
      fungi.instanceMatrix.needsUpdate = true;
      if (!built) {
        built = true;
        for (const t of grid.trees) {
          const tree = new THREE.Group();
          const trunk = new THREE.Mesh(trunkGeometry, barkMaterial);
          trunk.castShadow = true;
          tree.add(trunk);
          for (let k = 0; k < 3; k += 1) {
            const crown = new THREE.Mesh(crownGeometry, leafMaterial);
            crown.position.set((k - 1) * 0.6, 3.2 + k * 0.5, (k % 2) * 0.5 - 0.25);
            crown.scale.setScalar(1 - k * 0.18);
            crown.castShadow = true;
            tree.add(crown);
            crowns.push(crown);
          }
          tree.position.set(t.x, H, t.z);
          tree.scale.setScalar(t.size);
          surface.add(tree);
        }
      }
    },
    sync(grid: Grid, digging: number, wear: number) {
      let dirty = false;
      for (const i of grid.changed) { place(grid, i, 0); dirty = true; }
      grid.changed.length = 0;
      if (digging >= 0) { place(grid, digging, wear); dirty = true; }
      if (dirty) {
        soil.instanceMatrix.needsUpdate = true;
        if (soil.instanceColor) soil.instanceColor.needsUpdate = true;
      }
    },
    update(dt: number, time: number, eye: THREE.Vector3, focus: THREE.Vector3, cut: number, level: number, rainAmount: number) {
      uniforms.uEye.value.copy(eye);
      uniforms.uFocus.value.copy(focus);
      uniforms.uCut.value = cut;
      water.position.y = level;
      waterTex.offset.set(time * 0.03, time * 0.017);
      waterMaterial.emissiveIntensity = 0.8 + Math.sin(time * 1.3) * 0.2;
      fungusMaterial.emissiveIntensity = 0.75 + Math.sin(time * 0.9) * 0.25;
      beacon.material.opacity = 0.65 + Math.sin(time * 2) * 0.2;
      crowns.forEach((c, i) => { c.rotation.z = Math.sin(time * 1.6 + i) * 0.06; c.rotation.x = Math.cos(time * 1.3 + i * 0.7) * 0.05; });
      const fall = 18;
      for (let i = 0; i < drops; i += 1) {
        let y = rainSeeds[i * 3 + 1] - dt * fall;
        if (y < 0) y += 22;
        rainSeeds[i * 3 + 1] = y;
        const x = rainSeeds[i * 3];
        const z = rainSeeds[i * 3 + 2];
        const o = i * 6;
        rainPositions[o] = x; rainPositions[o + 1] = H + y; rainPositions[o + 2] = z;
        rainPositions[o + 3] = x + 0.08; rainPositions[o + 4] = H + y + 0.7; rainPositions[o + 5] = z;
      }
      (rainGeometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      rainMaterial.opacity = 0.2 + rainAmount * 0.35;
    },
  };
}

