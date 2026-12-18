// The badger: walks the tunnels toward the mole cell by cell, digs straight
// through soft soil when no tunnel leads there, and hates the water. If the
// flood closes over it, it gives up and comes back later from higher ground.
import * as THREE from 'three';
import { animateBody, buildBadger, type Body } from './creatures';
import { BADGER_DEN, D, DIG_TIME, GH, Grid, H, OPEN, PLUG, W, type Cell } from './grid';

export interface BadgerEvents {
  bite(fromX: number, fromY: number, fromZ: number): void;
  growl(): void;
  dug(x: number, y: number, z: number): void;
  fled(): void;
  back(): void;
  /** Chewing at a root plug (called now and then while it gnaws). */
  gnaw(x: number, y: number, z: number): void;
}

const STEPS: readonly Cell[] = [
  { x: 1, y: 0, z: 0 }, { x: -1, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: -1 }, { x: 0, y: 1, z: 0 }, { x: 0, y: -1, z: 0 },
];

export class Badger {
  readonly model: Body = buildBadger();
  readonly position = new THREE.Vector3();
  active = false;
  /** Seconds until it comes (back). */
  wait = 0;
  speed = 1.7;
  private cell: Cell = { x: 0, y: 0, z: 0 };
  private target: Cell | null = null;
  private dig = 0;
  private digNeed = 0;
  private stun = 0;
  private wet = 0;
  private growlIn = 3;
  private stride = 0;
  private time = 0;
  private heading = 0;
  private readonly seen = new Int32Array(W * GH * D);
  private stamp = 0;
  private readonly queue = new Int32Array(W * GH * D);
  private readonly from = new Int32Array(W * GH * D);

  /** Puts the (hidden) badger into the scene. */
  attach(scene: THREE.Scene): void {
    this.model.group.visible = false;
    scene.add(this.model.group);
  }

  reset(delay: number): void {
    this.active = false;
    this.wait = delay;
    this.model.group.visible = false;
    this.target = null;
    this.stun = 0;
    this.wet = 0;
  }

  get stunned(): boolean { return this.stun > 0; }

  /** Knocks the badger back on its haunches for a moment. */
  daze(seconds: number): void { this.stun = Math.max(this.stun, seconds); }

  /** True while its body is in the cell or on its way into it, so the cell cannot be filled. */
  occupies(x: number, y: number, z: number): boolean {
    if (!this.active) return false;
    const inCell = (c: Cell | null): boolean => !!c && c.x === x && c.y === y && c.z === z;
    return inCell(this.cell) || (Math.floor(this.position.x) === x && Math.floor(this.position.y) === y && Math.floor(this.position.z) === z);
  }

  /** The cell is being filled: if it was heading into it, stop and choose again (dig or go round). */
  giveWay(x: number, y: number, z: number): void {
    const t = this.target;
    if (t && t.x === x && t.y === y && t.z === z) { this.target = null; this.digNeed = 0; }
  }

  /** True while it stands within the given distance of the centre of a cell. */
  near(x: number, y: number, z: number, reach: number): boolean {
    return this.active && Math.hypot(this.position.x - x - 0.5, this.position.y - y - 0.4, this.position.z - z - 0.5) < reach;
  }

  private appear(grid: Grid, level: number): void {
    let at: Cell = { x: BADGER_DEN.x, y: BADGER_DEN.y, z: BADGER_DEN.z };
    if (BADGER_DEN.y < level + 1.5) {
      // The den is flooded: come in from the highest open cell far from the hill.
      for (let y = H - 2; y > Math.ceil(level) + 1; y -= 1) {
        for (let tries = 0; tries < 40; tries += 1) {
          const x = Math.floor(grid.random() * W);
          const z = Math.floor(grid.random() * D);
          if (grid.isOpen(x, y, z) && !grid.inHill(x, z)) { at = { x, y, z }; y = 0; break; }
        }
      }
      if (BADGER_DEN.y === at.y) { at = { x: 2, y: H - 2, z: 2 }; grid.set(2, H - 2, 2, OPEN); }
    }
    this.cell = at;
    this.position.set(at.x + 0.5, at.y + 0.4, at.z + 0.5);
    this.active = true;
    this.model.group.visible = true;
    this.target = null;
    this.wet = 0;
    this.stun = 1;
  }

  private submerged(y: number, level: number): boolean { return level > y + 0.55; }

  /** One breadth-first step toward the goal through open, dry tunnel. */
  private path(grid: Grid, goal: Cell, level: number): Cell | null {
    this.stamp += 1;
    const idx = (c: Cell) => grid.index(c.x, c.y, c.z);
    const start = idx(this.cell);
    const end = idx(goal);
    let head = 0;
    let tail = 0;
    this.queue[tail++] = start;
    this.seen[start] = this.stamp;
    this.from[start] = -1;
    let found = false;
    while (head < tail && tail < 2600) {
      const i = this.queue[head++];
      if (i === end) { found = true; break; }
      const x = i % W;
      const z = Math.floor(i / W) % D;
      const y = Math.floor(i / (W * D));
      for (const s of STEPS) {
        const nx = x + s.x; const ny = y + s.y; const nz = z + s.z;
        if (!grid.inside(nx, ny, nz) || ny >= H || !grid.isOpen(nx, ny, nz) || this.submerged(ny, level)) continue;
        const n = grid.index(nx, ny, nz);
        if (this.seen[n] === this.stamp) continue;
        this.seen[n] = this.stamp;
        this.from[n] = i;
        this.queue[tail++] = n;
      }
    }
    if (!found) return null;
    let i = end;
    while (this.from[i] !== start && this.from[i] !== -1) i = this.from[i];
    if (i === start) return null;
    return { x: i % W, y: Math.floor(i / (W * D)), z: Math.floor(i / W) % D };
  }

  /** No tunnel leads there: head straight at the goal, digging. */
  private straight(grid: Grid, goal: Cell, level: number): Cell | null {
    const dx = goal.x - this.cell.x; const dy = goal.y - this.cell.y; const dz = goal.z - this.cell.z;
    const options = STEPS.map((s) => ({ s, score: s.x * dx + s.y * dy * 1.2 + s.z * dz }))
      .filter((o) => o.score > 0)
      .sort((a, b) => b.score - a.score);
    for (const { s } of options) {
      const n = { x: this.cell.x + s.x, y: this.cell.y + s.y, z: this.cell.z + s.z };
      if (!grid.inside(n.x, n.y, n.z) || n.y >= H - 1 || this.submerged(n.y, level)) continue;
      if (grid.isOpen(n.x, n.y, n.z) || grid.diggable(n.x, n.y, n.z)) return n;
    }
    return null;
  }

  update(dt: number, grid: Grid, player: THREE.Vector3, level: number, safe: boolean, events: BadgerEvents): void {
    this.time += dt;
    if (!this.active) {
      if (this.wait > 0) {
        this.wait -= dt;
        if (this.wait <= 0) { this.appear(grid, level); events.back(); }
      }
      return;
    }
    // The flood.
    if (this.submerged(this.cell.y, level)) {
      this.wet += dt;
      if (this.wet > 2.5) { this.reset(22); events.fled(); return; }
    } else this.wet = Math.max(0, this.wet - dt);

    if (this.stun > 0) this.stun -= dt;
    this.growlIn -= dt;
    const goal: Cell = { x: Math.floor(player.x), y: Math.floor(player.y), z: Math.floor(player.z) };
    const near = this.position.distanceTo(player);
    if (this.growlIn <= 0 && near < 9) { events.growl(); this.growlIn = 4 + Math.random() * 4; }

    if (this.stun <= 0 && !this.target) {
      let next = safe ? null : this.path(grid, goal, level);
      if (!next && !safe) next = this.straight(grid, goal, level);
      if (next) {
        this.target = next;
        this.dig = 0;
        this.digNeed = grid.isOpen(next.x, next.y, next.z) ? 0 : DIG_TIME[grid.get(next.x, next.y, next.z)] * 3 + 0.5;
      }
    }
    let moving = 0;
    if (this.target && this.stun <= 0) {
      const t = this.target;
      const tx = t.x + 0.5; const ty = t.y + 0.4; const tz = t.z + 0.5;
      const dx = tx - this.position.x; const dz = tz - this.position.z;
      if (Math.abs(dx) + Math.abs(dz) > 0.01) this.heading = Math.atan2(-dx, -dz);
      if (this.digNeed > 0) {
        this.dig += dt;
        if (Math.random() < dt * 8) events.dug(t.x, t.y, t.z);
        if (grid.get(t.x, t.y, t.z) === PLUG && Math.random() < dt * 3) events.gnaw(t.x, t.y, t.z);
        moving = 0.6;
        if (this.dig >= this.digNeed) {
          if (grid.diggable(t.x, t.y, t.z)) grid.set(t.x, t.y, t.z, OPEN);
          this.digNeed = 0;
        }
        if (!grid.isOpen(t.x, t.y, t.z) && !grid.diggable(t.x, t.y, t.z)) this.target = null;
      } else {
        const step = this.speed * dt;
        const to = new THREE.Vector3(tx - this.position.x, ty - this.position.y, tz - this.position.z);
        const d = to.length();
        if (d <= step) { this.position.set(tx, ty, tz); this.cell = t; this.target = null; }
        else this.position.addScaledVector(to, step / d);
        moving = 1;
      }
    }
    if (this.stun <= 0 && near < 0.75 && !safe) {
      events.bite(this.position.x, this.position.y, this.position.z);
      this.stun = 2.6;
    }
    this.stride += (moving - this.stride) * Math.min(1, dt * 8);
    const g = this.model.group;
    g.position.copy(this.position);
    g.position.y -= 0.1;
    let turn = this.heading - g.rotation.y;
    while (turn > Math.PI) turn -= Math.PI * 2;
    while (turn < -Math.PI) turn += Math.PI * 2;
    g.rotation.y += turn * Math.min(1, dt * 10);
    g.rotation.z = this.stun > 0 ? Math.sin(this.time * 18) * 0.08 : 0;
    animateBody(this.model, this.time, this.stride, 11);
  }
}
