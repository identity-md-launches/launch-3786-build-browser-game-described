// Markers on the kit's HUD canvas: where the family waits, where the hill is,
// and which walls are leaking. Placed inside the room the kit leaves free,
// read from kit.hud.layout() every frame; a marker off screen sits on the
// edge of that room and points the way.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { hudRoom, keepClear } from './hudroom';

export interface Marker {
  at: THREE.Vector3;
  kind: 'family' | 'hill' | 'leak' | 'grub';
  label: string;
}

const COLOURS: Record<string, string> = { family: '#ffcf8a', hill: '#f6e27a', leak: '#7fd8ff', grub: '#d8f59a' };
const projected = new THREE.Vector3();

export function drawOverlay(kit: Kit, camera: THREE.PerspectiveCamera, markers: Marker[], hurt: number, under: number): void {
  const canvas = kit.hud.canvas;
  const g = canvas.getContext('2d');
  if (!g) return;
  g.clearRect(0, 0, canvas.width, canvas.height);
  const layout = kit.hud.layout();
  const room = hudRoom(layout);
  const scale = canvas.width / Math.max(1, layout.width);
  g.save();
  g.scale(scale, scale);
  // Screen-wide tints first: the flood closing over, a bite.
  if (under > 0) {
    g.fillStyle = `rgba(20,70,95,${0.3 * under})`;
    g.fillRect(0, 0, layout.width, layout.height);
  }
  if (hurt > 0 && !kit.reducedMotion) {
    const grad = g.createRadialGradient(layout.width / 2, layout.height / 2, layout.height * 0.3, layout.width / 2, layout.height / 2, layout.height * 0.8);
    grad.addColorStop(0, 'rgba(160,20,10,0)');
    grad.addColorStop(1, `rgba(160,20,10,${0.45 * hurt})`);
    g.fillStyle = grad;
    g.fillRect(0, 0, layout.width, layout.height);
  }
  keepClear(g, layout);
  const box = room.clear;
  const pad = 18;
  const small = room.shape !== 'wide';
  g.font = `600 ${small ? 12 : 13}px system-ui, sans-serif`;
  g.textAlign = 'center';
  g.textBaseline = 'top';
  const placed: Array<{ x: number; y: number }> = [];
  for (const m of markers) {
    projected.copy(m.at).project(camera);
    let x = (projected.x * 0.5 + 0.5) * layout.width;
    let y = (-projected.y * 0.5 + 0.5) * layout.height;
    const behind = projected.z > 1;
    if (behind) { x = layout.width - x; y = layout.height - y; }
    const inside = !behind && x > box.l + pad && x < box.r - pad && y > box.t + pad && y < box.b - pad;
    const cx = Math.max(box.l + pad, Math.min(box.r - pad, x));
    let cy = Math.max(box.t + pad, Math.min(box.b - pad - 16, y));
    // Keep markers from sitting on one another: step down past any already drawn nearby.
    for (let tries = 0; tries < 6 && placed.some((p) => Math.abs(p.x - cx) < 64 && Math.abs(p.y - cy) < 36); tries += 1) {
      cy = cy + 38 > box.b - pad - 16 ? cy - 38 : cy + 38;
    }
    placed.push({ x: cx, y: cy });
    const colour = COLOURS[m.kind];
    g.lineWidth = 2;
    g.strokeStyle = colour;
    g.fillStyle = 'rgba(14,10,8,0.55)';
    const r = m.kind === 'leak' || m.kind === 'grub' ? 7 : 9;
    g.beginPath();
    g.arc(cx, cy, r, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = colour;
    if (!inside) {
      const a = Math.atan2(y - cy, x - cx);
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * (r + 8), cy + Math.sin(a) * (r + 8));
      g.lineTo(cx + Math.cos(a + 0.5) * (r + 1), cy + Math.sin(a + 0.5) * (r + 1));
      g.lineTo(cx + Math.cos(a - 0.5) * (r + 1), cy + Math.sin(a - 0.5) * (r + 1));
      g.fill();
    } else {
      g.beginPath();
      g.arc(cx, cy, 3, 0, Math.PI * 2);
      g.fill();
    }
    if (m.label && !(room.tight && (m.kind === 'leak' || m.kind === 'grub'))) {
      g.fillStyle = 'rgba(14,10,8,0.6)';
      const w = g.measureText(m.label).width + 10;
      g.fillRect(cx - w / 2, cy + r + 3, w, small ? 15 : 18);
      g.fillStyle = colour;
      g.fillText(m.label, cx, cy + r + 5);
    }
  }
  g.restore();
}

export function clearOverlay(kit: Kit): void {
  const canvas = kit.hud.canvas;
  const g = canvas.getContext('2d');
  if (g) g.clearRect(0, 0, canvas.width, canvas.height);
}
