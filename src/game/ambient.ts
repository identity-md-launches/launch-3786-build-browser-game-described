// The air of the place: dust hanging in the lamplight of the tunnels, rings
// spreading on the flood where drips land, and the bolt that splits the sky
// during the cloudburst. Everything here is decoration that follows the play.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { D, H, HILL, W } from './grid';
import { glowTexture } from './textures';

export interface Ambient {
  /** Per frame. `focus` is where the camera looks; `level` the water line; `storm` 0..1. */
  update(dt: number, time: number, focus: THREE.Vector3, level: number, storm: number): void;
  /** A ring spreading on the water at x, z. */
  ripple(x: number, z: number, size: number): void;
  /** A new lightning bolt, as bright as `strength` (0..3). */
  strike(strength: number): void;
}

interface Ring { mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; age: number; life: number; size: number }

export function buildAmbient(kit: Kit, scene: THREE.Scene): Ambient {
  const calm = kit.reducedMotion;

  // Dust motes in a box that travels with the camera's focus.
  const motes = kit.quality === 'low' ? 120 : kit.quality === 'medium' ? 260 : 420;
  const span = 7;
  const motePositions = new Float32Array(motes * 3);
  const moteDrift = new Float32Array(motes * 3);
  for (let i = 0; i < motes; i += 1) {
    motePositions[i * 3] = (Math.random() - 0.5) * span;
    motePositions[i * 3 + 1] = (Math.random() - 0.5) * span;
    motePositions[i * 3 + 2] = (Math.random() - 0.5) * span;
    moteDrift[i * 3] = (Math.random() - 0.5) * 0.12;
    moteDrift[i * 3 + 1] = -0.02 - Math.random() * 0.05;
    moteDrift[i * 3 + 2] = (Math.random() - 0.5) * 0.12;
  }
  const moteGeometry = new THREE.BufferGeometry();
  const moteWorld = new Float32Array(motes * 3);
  moteGeometry.setAttribute('position', new THREE.BufferAttribute(moteWorld, 3).setUsage(THREE.DynamicDrawUsage));
  const moteMaterial = new THREE.PointsMaterial({
    map: glowTexture(kit), color: 0xffd9a8, size: 0.07, sizeAttenuation: true,
    transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const dust = new THREE.Points(moteGeometry, moteMaterial);
  dust.frustumCulled = false;
  scene.add(dust);

  // Rings on the flood.
  const ringGeometry = new THREE.RingGeometry(0.8, 1, 28).rotateX(-Math.PI / 2);
  const rings: Ring[] = [];
  for (let i = 0; i < 12; i += 1) {
    const material = new THREE.MeshBasicMaterial({ color: 0xbfefff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const mesh = new THREE.Mesh(ringGeometry, material);
    mesh.visible = false;
    mesh.renderOrder = 4;
    scene.add(mesh);
    rings.push({ mesh, material, age: 1, life: 1, size: 1 });
  }
  let nextRing = 0;
  let dripIn = 0;
  const ripple = (x: number, z: number, size: number) => {
    const r = rings[nextRing];
    nextRing = (nextRing + 1) % rings.length;
    r.age = 0;
    r.life = 0.9 + size * 0.5;
    r.size = size;
    r.mesh.position.x = x;
    r.mesh.position.z = z;
    r.mesh.visible = true;
  };

  // The bolt: a jagged line from the clouds to the meadow, redrawn each strike.
  const boltPoints = 18;
  const boltPositions = new Float32Array(boltPoints * 3);
  const boltGeometry = new THREE.BufferGeometry();
  boltGeometry.setAttribute('position', new THREE.BufferAttribute(boltPositions, 3).setUsage(THREE.DynamicDrawUsage));
  const boltMaterial = new THREE.LineBasicMaterial({ color: 0xe8f2ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const bolt = new THREE.Line(boltGeometry, boltMaterial);
  bolt.frustumCulled = false;
  scene.add(bolt);
  let boltLight = 0;

  return {
    ripple,
    strike(strength: number) {
      if (calm || strength <= 0) return;
      const side = Math.random() < 0.5 ? -1 : 1;
      let x = HILL.x + side * (14 + Math.random() * 18);
      let z = -10 - Math.random() * 20;
      const top = H + 34;
      const ground = H;
      for (let i = 0; i < boltPoints; i += 1) {
        const t = i / (boltPoints - 1);
        boltPositions[i * 3] = x;
        boltPositions[i * 3 + 1] = top + (ground - top) * t;
        boltPositions[i * 3 + 2] = z;
        x += (Math.random() - 0.5) * 3.2;
        z += (Math.random() - 0.5) * 2;
      }
      (boltGeometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      boltLight = Math.min(1, strength / 2);
    },
    update(dt: number, time: number, focus: THREE.Vector3, level: number, storm: number) {
      // Dust: wraps inside the box around the focus, glows less above ground.
      const drift = calm ? 0.4 : 1;
      const cx = Math.floor(focus.x); const cy = Math.floor(focus.y); const cz = Math.floor(focus.z);
      for (let i = 0; i < motes; i += 1) {
        const o = i * 3;
        for (let a = 0; a < 3; a += 1) {
          let v = motePositions[o + a] + (moteDrift[o + a] + Math.sin(time * 0.7 + i + a) * 0.03) * dt * drift;
          if (v > span / 2) v -= span;
          if (v < -span / 2) v += span;
          motePositions[o + a] = v;
        }
        moteWorld[o] = cx + motePositions[o];
        moteWorld[o + 1] = cy + motePositions[o + 1];
        moteWorld[o + 2] = cz + motePositions[o + 2];
      }
      (moteGeometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      moteMaterial.opacity = focus.y > H ? 0.15 : 0.5 + Math.sin(time * 0.6) * 0.1;

      // Drips from the tunnel roofs land on the water near the camera; more in the storm.
      dripIn -= dt;
      if (dripIn <= 0 && level > 0.4 && level < H) {
        dripIn = (0.35 + Math.random() * 0.6) / (1 + storm * 2);
        const x = Math.min(W - 0.5, Math.max(0.5, focus.x + (Math.random() - 0.5) * 8));
        const z = Math.min(D - 0.5, Math.max(0.5, focus.z + (Math.random() - 0.5) * 8));
        ripple(x, z, 0.25 + Math.random() * 0.25);
      }
      for (const r of rings) {
        if (!r.mesh.visible) continue;
        r.age += dt;
        const t = r.age / r.life;
        if (t >= 1) { r.mesh.visible = false; continue; }
        r.mesh.position.y = level + 0.06;
        r.mesh.scale.setScalar(0.1 + t * r.size * 1.6);
        r.material.opacity = (1 - t) * 0.55;
      }

      boltMaterial.opacity = boltLight > 0.02 ? boltLight * (0.6 + Math.random() * 0.4) : 0;
      boltLight *= Math.exp(-dt * 6);
    },
  };
}
