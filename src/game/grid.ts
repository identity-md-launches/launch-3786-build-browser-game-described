// The soil: a block of cells, one unit each. Cell (x, y, z) fills the cube from
// (x, y, z) to (x+1, y+1, z+1) in world units. y is up; the grass is the top
// underground layer and the hill's den rises above it in one corner.

export const W = 24;
export const D = 18;
/** Underground layers. Layer H-1 is the grass. */
export const H = 16;
/** Total layers, the den in the hill included. */
export const GH = H + 3;

export const OPEN = 0;
export const GRASS = 1;
export const TOPSOIL = 2;
export const LOAM = 3;
export const CLAY = 4;
export const GRAVEL = 5;
export const ROCK = 6;
export const ROOT = 7;
export const BRACED = 8;
export const SKY = 9;
/** A tunnel the mole has plugged with a root. The badger has to gnaw through it. */
export const PLUG = 10;
/** A nest of fat grubs: digging it gives back strength. */
export const GRUB = 11;

/** Seconds of digging to clear one cell of each kind, by the mole. Infinity cannot be dug. */
export const DIG_TIME: readonly number[] = [0, 0.82, 0.8, 1.05, 1.9, 0.55, Infinity, 1.2, Infinity, Infinity, 3.8, 0.6];

export const NAMES: readonly string[] = ['tunnel', 'turf', 'topsoil', 'loam', 'clay', 'gravel', 'bedrock', 'root', 'braced root', 'sky', 'root plug', 'grub nest'];

export interface Cell { x: number; y: number; z: number }

/** The hill's den: the goal. Its footprint centre in cells. */
export const HILL = { x: W - 4, z: D - 4 };
export const START: Cell = { x: 3, y: 2, z: 3 };
/** Where the four other moles start. Only the first waits there; the others are placed when they call. */
export const FAMILY: readonly Cell[] = [
  { x: 9, y: 3, z: 7 },
  { x: 4, y: 7, z: D - 5 },
  { x: 12, y: 9, z: 9 },
  { x: W - 4, y: 11, z: 9 },
];
export const FAMILY_NAMES: readonly string[] = ['Pip', 'Bramble', 'Moss', 'Tuck'];
export const BADGER_DEN: Cell = { x: 10, y: 12, z: D - 3 };

function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class Grid {
  readonly cells = new Uint8Array(W * GH * D);
  /** Dig progress 0..1 per cell. */
  readonly worn = new Float32Array(W * GH * D);
  /** Bumped every time a cell changes, so the renderer knows. */
  version = 0;
  readonly changed: number[] = [];
  readonly trees: Array<{ x: number; z: number; size: number }> = [];
  random: () => number = rng(1);

  index(x: number, y: number, z: number): number { return (y * D + z) * W + x; }

  inside(x: number, y: number, z: number): boolean {
    return x >= 0 && y >= 0 && z >= 0 && x < W && y < GH && z < D;
  }

  get(x: number, y: number, z: number): number {
    if (!this.inside(x, y, z)) return y >= GH ? SKY : ROCK;
    return this.cells[this.index(x, y, z)];
  }

  isOpen(x: number, y: number, z: number): boolean { return this.get(x, y, z) === OPEN; }

  set(x: number, y: number, z: number, kind: number): void {
    if (!this.inside(x, y, z)) return;
    const i = this.index(x, y, z);
    if (this.cells[i] === kind) return;
    this.cells[i] = kind;
    this.worn[i] = 0;
    this.changed.push(i);
    this.version += 1;
  }

  diggable(x: number, y: number, z: number): boolean {
    return DIG_TIME[this.get(x, y, z)] < Infinity;
  }

  inHill(x: number, z: number): boolean {
    return Math.abs(x - HILL.x) <= 1 && Math.abs(z - HILL.z) <= 1;
  }

  /** Builds a fresh soil block. The same seed gives the same soil. */
  generate(seed: number): void {
    this.random = rng(seed);
    const r = this.random;
    this.changed.length = 0;
    this.worn.fill(0);
    this.trees.length = 0;
    // Layer boundaries wander a little so the strata are not flat.
    const wobble = (x: number, z: number, k: number): number => Math.sin(x * 0.45 + k) * 0.7 + Math.cos(z * 0.38 + k * 1.7) * 0.7;
    for (let y = 0; y < GH; y += 1) {
      for (let z = 0; z < D; z += 1) {
        for (let x = 0; x < W; x += 1) {
          let kind = SKY;
          if (y === H - 1) kind = GRASS;
          else if (y < H - 1) {
            const w = wobble(x, z, y * 0.3);
            if (y + w * 0.6 > 12.5) kind = TOPSOIL;
            else if (y + w > 8.5) kind = LOAM;
            else if (y + w > 3.2) kind = CLAY;
            else kind = r() < 0.2 ? ROCK : CLAY;
            if (y === 0) kind = ROCK;
          }
          this.cells[this.index(x, y, z)] = kind;
        }
      }
    }
    const blob = (cx: number, cy: number, cz: number, radius: number, kind: number, keep: (k: number) => boolean) => {
      const R = Math.ceil(radius);
      for (let y = cy - R; y <= cy + R; y += 1) for (let z = cz - R; z <= cz + R; z += 1) for (let x = cx - R; x <= cx + R; x += 1) {
        if (!this.inside(x, y, z) || y >= H - 1 || y <= 0) continue;
        const d = Math.hypot(x - cx, (y - cy) * 1.3, z - cz);
        if (d <= radius + r() * 0.4 && keep(this.get(x, y, z))) this.cells[this.index(x, y, z)] = kind;
      }
    };
    // Gravel lenses (quick digging) and boulders (no digging).
    for (let i = 0; i < 16; i += 1) blob(Math.floor(r() * W), 2 + Math.floor(r() * 11), Math.floor(r() * D), 1 + r() * 1.6, GRAVEL, (k) => k !== SKY && k !== GRASS);
    for (let i = 0; i < 20; i += 1) blob(Math.floor(r() * W), 1 + Math.floor(r() * 12), Math.floor(r() * D), 0.8 + r() * 1.4, ROCK, (k) => k !== SKY && k !== GRASS);
    // Trees on the surface, with taproots that reach down through the soil.
    for (let i = 0; i < 9; i += 1) {
      const tx = 1 + Math.floor(r() * (W - 2));
      const tz = 1 + Math.floor(r() * (D - 2));
      if (Math.hypot(tx - HILL.x, tz - HILL.z) < 5) continue;
      this.trees.push({ x: tx + 0.5, z: tz + 0.5, size: 0.8 + r() * 0.6 });
      let x = tx;
      let z = tz;
      const depth = 4 + Math.floor(r() * 7);
      for (let y = H - 2; y > H - 2 - depth && y > 1; y -= 1) {
        if (this.get(x, y, z) !== SKY) this.cells[this.index(x, y, z)] = ROOT;
        if (r() < 0.35) x = Math.max(0, Math.min(W - 1, x + (r() < 0.5 ? -1 : 1)));
        if (r() < 0.35) z = Math.max(0, Math.min(D - 1, z + (r() < 0.5 ? -1 : 1)));
      }
    }
    // Loose root runs just under the turf.
    for (let i = 0; i < 26; i += 1) {
      let x = Math.floor(r() * W);
      let z = Math.floor(r() * D);
      let y = 6 + Math.floor(r() * 8);
      for (let s = 0; s < 3; s += 1) {
        if (this.inside(x, y, z) && y < H - 1 && this.get(x, y, z) !== ROCK) this.cells[this.index(x, y, z)] = ROOT;
        x = Math.max(0, Math.min(W - 1, x + Math.round(r() * 2 - 1)));
        z = Math.max(0, Math.min(D - 1, z + Math.round(r() * 2 - 1)));
      }
    }
    // Old runs: tunnels left by earlier seasons, at a few depths.
    const carve = (x: number, y: number, z: number) => {
      if (this.inside(x, y, z) && y > 0 && y < H - 1) this.cells[this.index(x, y, z)] = OPEN;
    };
    for (let i = 0; i < 4; i += 1) {
      let x = Math.floor(r() * W);
      let z = Math.floor(r() * D);
      let y = 2 + Math.floor(r() * 10);
      let dir = Math.floor(r() * 4);
      for (let s = 0; s < 14 + r() * 14; s += 1) {
        carve(x, y, z);
        if (r() < 0.25) dir = Math.floor(r() * 4);
        if (r() < 0.1) y = Math.max(1, Math.min(H - 3, y + (r() < 0.5 ? -1 : 1)));
        x = Math.max(0, Math.min(W - 1, x + (dir === 0 ? 1 : dir === 1 ? -1 : 0)));
        z = Math.max(0, Math.min(D - 1, z + (dir === 2 ? 1 : dir === 3 ? -1 : 0)));
      }
    }
    const room = (c: Cell, size: number) => {
      for (let y = c.y; y < c.y + 2; y += 1) for (let z = c.z - size; z <= c.z + size; z += 1) for (let x = c.x - size; x <= c.x + size; x += 1) carve(x, y, z);
    };
    // No boulder right in front of the start: the first push always digs.
    for (let x = START.x; x < START.x + 9; x += 1) for (let y = START.y; y < START.y + 2; y += 1) {
      if (this.get(x, y, START.z) === ROCK) this.cells[this.index(x, y, START.z)] = CLAY;
    }
    room(START, 1);
    // Only the first of the family waits in a known chamber; the others call out later, from wherever the flood has driven them.
    room(FAMILY[0], 1);
    room(BADGER_DEN, 1);
    // A short lead out of the start chamber, so the first move is obvious.
    for (let x = START.x + 2; x < START.x + 5; x += 1) carve(x, START.y, START.z);
    // Grub nests, more of them deep down where the water comes first: strength costs risk.
    for (let i = 0; i < 34; i += 1) {
      const x = Math.floor(r() * W);
      const z = Math.floor(r() * D);
      const y = 1 + Math.floor(Math.pow(r(), 1.6) * 12);
      const k = this.get(x, y, z);
      if (k !== OPEN && k !== ROCK && k !== SKY && k !== GRASS && y < H - 2) this.cells[this.index(x, y, z)] = GRUB;
    }
    // The first lessons lie on the lead out of the start: a root, then a grub nest.
    this.cells[this.index(START.x + 5, START.y, START.z)] = ROOT;
    this.cells[this.index(START.x + 8, START.y, START.z)] = GRUB;
    // The den in the hill: open above the turf, the turf under it left for the mole to break.
    for (let y = H; y < GH; y += 1) for (let z = HILL.z - 1; z <= HILL.z + 1; z += 1) for (let x = HILL.x - 1; x <= HILL.x + 1; x += 1) {
      this.cells[this.index(x, y, z)] = y === GH - 1 ? SKY : OPEN;
    }
    this.version += 1;
  }

  /** A solid, diggable cell beside a tunnel, above the given level and near a point, or null. */
  findWall(nearX: number, nearY: number, nearZ: number, reach: number, above: number): Cell | null {
    const r = this.random;
    for (let attempt = 0; attempt < 80; attempt += 1) {
      const x = Math.floor(nearX + (r() * 2 - 1) * reach);
      const y = Math.floor(nearY + (r() * 2 - 1) * reach * 0.6);
      const z = Math.floor(nearZ + (r() * 2 - 1) * reach);
      if (!this.inside(x, y, z) || y >= H - 1 || y < above) continue;
      const k = this.get(x, y, z);
      if (k === OPEN || !this.diggable(x, y, z)) continue;
      if (this.isOpen(x + 1, y, z) || this.isOpen(x - 1, y, z) || this.isOpen(x, y, z + 1) || this.isOpen(x, y, z - 1)) return { x, y, z };
    }
    return null;
  }
}
