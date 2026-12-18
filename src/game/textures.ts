// Every texture is painted here on a canvas from the kit.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

function finish(texture: THREE.CanvasTexture, repeat: boolean): THREE.CanvasTexture {
  texture.colorSpace = THREE.SRGBColorSpace;
  if (repeat) texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/** Grey soil grain with pebbles and a darker rim, tinted per cell by instance colour. */
export function soilTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const g = canvas.getContext('2d');
  if (!g) return finish(new THREE.CanvasTexture(canvas), false);
  g.fillStyle = '#c9c9c9';
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 2600; i += 1) {
    const v = 150 + Math.floor(Math.random() * 100);
    g.fillStyle = `rgba(${v},${v},${v},0.5)`;
    g.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
  for (let i = 0; i < 26; i += 1) {
    const v = 120 + Math.floor(Math.random() * 120);
    g.fillStyle = `rgba(${v},${v},${v},0.85)`;
    g.beginPath();
    g.ellipse(Math.random() * size, Math.random() * size, 2 + Math.random() * 5, 1.5 + Math.random() * 3, Math.random() * 3, 0, Math.PI * 2);
    g.fill();
  }
  // Fine roots and cracks.
  g.strokeStyle = 'rgba(90,90,90,0.45)';
  for (let i = 0; i < 7; i += 1) {
    g.lineWidth = 0.6 + Math.random();
    g.beginPath();
    let x = Math.random() * size;
    let y = Math.random() * size;
    g.moveTo(x, y);
    for (let s = 0; s < 6; s += 1) { x += (Math.random() - 0.5) * 30; y += Math.random() * 18; g.lineTo(x, y); }
    g.stroke();
  }
  const edge = g.createLinearGradient(0, 0, 0, size);
  edge.addColorStop(0, 'rgba(0,0,0,0.28)');
  edge.addColorStop(0.08, 'rgba(0,0,0,0)');
  edge.addColorStop(0.92, 'rgba(0,0,0,0)');
  edge.addColorStop(1, 'rgba(0,0,0,0.28)');
  g.fillStyle = edge;
  g.fillRect(0, 0, size, size);
  const side = g.createLinearGradient(0, 0, size, 0);
  side.addColorStop(0, 'rgba(0,0,0,0.22)');
  side.addColorStop(0.08, 'rgba(0,0,0,0)');
  side.addColorStop(0.92, 'rgba(0,0,0,0)');
  side.addColorStop(1, 'rgba(0,0,0,0.22)');
  g.fillStyle = side;
  g.fillRect(0, 0, size, size);
  return finish(new THREE.CanvasTexture(canvas), false);
}

/** Ripples for the floodwater. */
export function waterTexture(kit: Kit): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const g = canvas.getContext('2d');
  if (!g) return finish(new THREE.CanvasTexture(canvas), true);
  g.fillStyle = '#5f8f9a';
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 160; i += 1) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 6 + Math.random() * 26;
    g.strokeStyle = `rgba(220,245,255,${0.05 + Math.random() * 0.14})`;
    g.lineWidth = 1 + Math.random() * 2;
    for (const ox of [-size, 0, size]) for (const oy of [-size, 0, size]) {
      g.beginPath();
      g.ellipse(x + ox, y + oy, r, r * 0.55, 0, 0, Math.PI * 2);
      g.stroke();
    }
  }
  return finish(new THREE.CanvasTexture(canvas), true);
}

/** Bark and grass blades for the surface. */
export function grassTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const g = canvas.getContext('2d');
  if (!g) return finish(new THREE.CanvasTexture(canvas), true);
  g.fillStyle = '#7d9a5a';
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 900; i += 1) {
    const v = Math.random();
    g.strokeStyle = v < 0.5 ? 'rgba(60,90,40,0.6)' : 'rgba(170,200,120,0.5)';
    g.lineWidth = 1;
    const x = Math.random() * size;
    const y = Math.random() * size;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (Math.random() - 0.5) * 4, y - 3 - Math.random() * 5);
    g.stroke();
  }
  return finish(new THREE.CanvasTexture(canvas), true);
}

/** A soft round glow for sprites. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  const size = 64;
  const canvas = kit.canvas2d(size, size);
  const g = canvas.getContext('2d');
  if (!g) return finish(new THREE.CanvasTexture(canvas), false);
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.45)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return finish(new THREE.CanvasTexture(canvas), false);
}
