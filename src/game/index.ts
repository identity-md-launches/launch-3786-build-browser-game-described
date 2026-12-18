// BURROW: a mole leads its family up through layered soil to the hill before
// the floodwater fills the tunnels.
//
// This file is the rules of the run. The soil is in grid.ts and terrain.ts,
// the moles and the badger in creatures.ts and badger.ts, sound in audio.ts,
// textures in textures.ts and the HUD markers in overlay.ts.
//
// The game has no items: items.json is an empty list, nothing asks kit.owns,
// and there is no resume() and no preview.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { buildAmbient } from './ambient';
import { createSound } from './audio';
import { Badger, type BadgerEvents } from './badger';
import { animateBody, buildMole, useFur, type Body } from './creatures';
import { BRACED, CLAY, D, DIG_TIME, FAMILY, FAMILY_NAMES, GH, GRUB, Grid, H, HILL, OPEN, PLUG, ROCK, ROOT, START, W, type Cell } from './grid';
import { clearOverlay, drawOverlay, type Marker } from './overlay';
import { Particles } from './particles';
import { buildTerrain } from './terrain';
import { furTexture } from './textures';

const RADIUS = 0.27;
const SPEED = 2.3;
const SCURRY_SPEED = 6.5;
const SCURRY_TIME = 0.32;
const SCURRY_RECHARGE = 2.4;
const ROOT_CAPACITY = 6;
const BREATH_SECONDS = 6;
const LEAK_BURST = 30;
const SHORE_REACH = 1.9;
const FAMILY_DROWN = 8;
/** Strength a grub nest gives back, and the health that comes with it. */
const GRUB_STRENGTH = 0.4;
const GRUB_HEAL = 0.12;
/** Below this the mole is tired: digging is slow and it cannot scurry. */
const TIRED = 0.15;
const SURGE_TIME = 35;

/** How hard the storm is. Each difficulty changes the flood, the leaks, the badger and how fast digging tires. */
interface Tuning {
  /** Flood rise in layers a second at the start, and how much that grows each second. */
  flood: number;
  accel: number;
  /** Multiplies the gap between new leaks. */
  leakGap: number;
  badgerSpeed: number;
  bite: number;
  /** Multiplies the strength digging and scurrying cost. */
  tire: number;
  /** Seconds before the badger first comes, unless finding family wakes it sooner. */
  badgerAt: number;
  /** Score multiplier. */
  pace: number;
}
const TUNING: { drizzle: Tuning; steady: Tuning; storm: Tuning } = {
  drizzle: { flood: 0.0145, accel: 0.00004, leakGap: 1.3, badgerSpeed: 0.85, bite: 0.25, tire: 0.75, badgerAt: 75, pace: 0.8 },
  steady: { flood: 0.018, accel: 0.00005, leakGap: 1, badgerSpeed: 1, bite: 0.34, tire: 1, badgerAt: 60, pace: 1 },
  storm: { flood: 0.021, accel: 0.00006, leakGap: 0.8, badgerSpeed: 1.1, bite: 0.38, tire: 1.25, badgerAt: 45, pace: 1.3 },
};

interface Kin {
  name: string;
  body: Body;
  home: Cell;
  pos: THREE.Vector3;
  state: 'hidden' | 'waiting' | 'following' | 'home';
  order: number;
  wet: number;
  heading: number;
  stride: number;
  /** Which point of the trail it walks toward, counted from the start of the run. */
  cursor: number;
}

interface Leak { x: number; y: number; z: number; age: number; drip: number }

const AXES: readonly Cell[] = [{ x: 1, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }, { x: 0, y: 0, z: 1 }];

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.04, 260);
  kit.renderer.toneMappingExposure = 1.1;
  const skyColour = new THREE.Color(0x283246);
  const soilFog = new THREE.Color(0x1b130d);
  const waterFog = new THREE.Color(0x0f3442);
  const fog = new THREE.FogExp2(0x1b130d, 0.06);
  scene.fog = fog;
  scene.background = new THREE.Color(0x1b130d);
  const background = scene.background;

  useFur(furTexture(kit));
  const grid = new Grid();
  const terrain = buildTerrain(kit, scene);
  const ambient = buildAmbient(kit, scene);
  const particles = new Particles().reserve(kit.quality === 'low' ? 600 : 1500);
  scene.add(particles.points);
  const sound = createSound(kit);
  const badger = new Badger();
  badger.attach(scene);

  const mole = buildMole(0x6a5a62, 1);
  scene.add(mole.group);
  const glow = new THREE.PointLight(0xffe2b8, 7, 9, 1.4);
  const halo = new THREE.PointLight(0xa8d8ff, 2.5, 4, 1.5);
  scene.add(glow, halo);
  const kin: Kin[] = FAMILY.map((home, i) => {
    const body = buildMole([0x5a4a44, 0x4a3c48, 0x60503a, 0x3c4048][i], 0.78);
    scene.add(body.group);
    return { name: FAMILY_NAMES[i], body, home: { x: home.x, y: home.y, z: home.z }, pos: new THREE.Vector3(), state: 'waiting', order: 0, wet: 0, heading: 0, stride: 0, cursor: 0 };
  });
  const leakMaterial = new THREE.MeshBasicMaterial({ color: 0x7fd8ff, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false });
  const leakMeshes: THREE.Mesh[] = [];
  const leakGeometry = new THREE.TorusGeometry(0.32, 0.05, 6, 20);
  // Every action answers in light: a pulse that flares where it happened and fades.
  const pulse = new THREE.PointLight(0xffc27a, 0, 6, 1.5);
  scene.add(pulse);
  let pulseLevel = 0;
  const flash = (colour: number, strength: number, x: number, y: number, z: number) => {
    if (strength < pulseLevel * 0.6) return;
    pulse.color.setHex(colour);
    pulse.position.set(x, y, z);
    pulseLevel = strength;
  };
  // Lightning over the meadow during the cloudburst.
  const lightning = new THREE.HemisphereLight(0xcfe0ff, 0x223040, 0);
  scene.add(lightning);
  let bolt = 0;
  let boltIn = 0;

  // ---- run state -----------------------------------------------------------
  const pos = new THREE.Vector3();
  const vel = new THREE.Vector3();
  const eye = new THREE.Vector3();
  const focus = new THREE.Vector3();
  const look = new THREE.Vector3();
  const viewSize = new THREE.Vector2();
  const trail: THREE.Vector3[] = [];
  /** Points dropped off the front of the trail, so a follower's cursor stays put. */
  let trailShift = 0;
  const KIN_SPEED = 1.8;
  const leaks: Leak[] = [];
  let yaw = -Math.PI / 2;
  let pitch = -0.1;
  let heading = 0;
  let stride = 0;
  let pace = 1;
  let time = 0;
  let clock = 0;
  let score = 0;
  let progress = 0;
  let health = 1;
  let breath = 1;
  let level = 0.6;
  let roots = 0;
  let dug = 0;
  let shored = 0;
  let scurry = 0;
  let scurryCharge = 1;
  let digCell = -1;
  let digTick = 0;
  let leakIn = 14;
  let hurt = 0;
  let underTint = 0;
  let wasUnder = false;
  let shake = 0;
  let over = false;
  let started = false;
  let warned = 0;
  let inDen = false;
  let lastSaid = '';
  let lastSaidUntil = 0;
  let tune: Tuning = TUNING.steady;
  let strength = 1;
  let grubs = 0;
  let plugs = 0;
  let wasTired = false;
  let surge = 0;
  let surged = false;
  let badgerWoken = false;
  let firstPlug = true;
  let grubHint: THREE.Vector3 | null = null;
  let grubScan = 0;
  let stepIn = 0;
  let sweatIn = 0;
  /** Seconds of celebration left on the hill after a win, shown behind the end screen. */
  let celebrate = 0;
  let fizzIn = 0;

  const found = (): number => kin.filter((k) => k.state === 'following' || k.state === 'home').length;
  const safe = (): number => kin.filter((k) => k.state === 'home').length;
  let callIn = 0;
  // The next of the family calls from just above the water, far from the hill: another trip down.
  const reveal = () => {
    const k = kin.find((m) => m.state === 'hidden');
    if (!k) return;
    const y0 = Math.min(H - 3, Math.max(2, Math.ceil(level) + 3));
    let at: Cell = { x: 3, y: y0, z: 3 };
    let far = 0;
    for (let attempt = 0; attempt < 60; attempt += 1) {
      const x = 2 + Math.floor(Math.random() * (W - 4));
      const z = 2 + Math.floor(Math.random() * (D - 4));
      const y = Math.min(H - 3, y0 + Math.floor(Math.random() * 2));
      const d = Math.hypot(x - HILL.x, z - HILL.z) + Math.random() * 4;
      if (d < 11 || d < far || grid.get(x, y, z) === ROCK) continue;
      at = { x, y, z };
      far = d;
    }
    for (let y = at.y; y < at.y + 2; y += 1) for (let z = at.z - 1; z <= at.z + 1; z += 1) for (let x = at.x - 1; x <= at.x + 1; x += 1) grid.set(x, y, z, OPEN);
    k.home = at;
    k.state = 'waiting';
    k.wet = 0;
    k.pos.set(at.x + 0.5, at.y + 0.25, at.z + 0.5);
    k.body.group.visible = true;
    sound.play('call');
    particles.burst(k.pos.x, k.pos.y + 0.4, k.pos.z, 26, 1.6, 1.1, 0.14, 1.4, 1.1, 0.5, 1.5);
    flash(0xffe08a, 6, k.pos.x, k.pos.y + 0.6, k.pos.z);
    say(`${k.name} is calling from down near the water. Go and get them.`, 4);
  };
  const homeCount = (): number => kin.filter((k) => k.state === 'home').length + (inDen ? 1 : 0);
  const say = (text: string, seconds: number) => {
    // Only drop a repeat while the same line is still on screen.
    if (text === lastSaid && seconds < 4 && time < lastSaidUntil) return;
    lastSaid = text;
    lastSaidUntil = time + seconds;
    kit.hud.say(text, seconds);
  };

  const finish = (won: boolean, title: string, reason: string) => {
    if (over) return;
    over = true;
    const bonus = won ? Math.round(1500 * pace + Math.max(0, H - level) * 120) : 0;
    score += bonus;
    const key = pace > 1 ? 'bestStorm' : pace < 1 ? 'bestDrizzle' : 'best';
    const best = Math.max(Math.floor(score), Number(kit.store.get(key)) || 0);
    kit.store.set(key, best);
    sound.play(won ? 'win' : 'lose');
    if (won) { sound.play('cheer'); celebrate = 12; }
    else particles.burst(pos.x, pos.y + 0.2, pos.z, 40, 2.5, 1, 0.15, 0.5, 0.85, 1.2, 1);
    clearOverlay(kit);
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    kit.end({
      won, title, reason,
      results: [
        { label: 'Time underground', value: `${minutes}:${seconds.toString().padStart(2, '0')}` },
        { label: 'Family on the hill', value: `${kin.filter((k) => k.state === 'home').length + (won ? 1 : 0)} of 5` },
        { label: 'Cells dug', value: `${dug}` },
        { label: 'Roots used', value: `${shored} walls, ${plugs} plugs` },
        { label: 'Grubs eaten', value: `${grubs}` },
        { label: 'Water line', value: `${Math.min(H, level).toFixed(1)} of ${H} layers` },
      ],
    });
  };

  // ---- collision ------------------------------------------------------------
  const solidAt = (x: number, y: number, z: number): boolean => !grid.isOpen(Math.floor(x), Math.floor(y), Math.floor(z));
  const blockedAt = (p: THREE.Vector3): boolean => {
    const r = RADIUS;
    for (const dx of [-r, r]) for (const dy of [-r, r]) for (const dz of [-r, r]) if (solidAt(p.x + dx, p.y + dy, p.z + dz)) return true;
    return false;
  };
  const tryMove = (axis: number, amount: number): boolean => {
    if (amount === 0) return true;
    const next = pos.clone();
    next.setComponent(axis, next.getComponent(axis) + amount);
    if (blockedAt(next)) return false;
    pos.copy(next);
    return true;
  };

  const badgerEvents: BadgerEvents = {
    bite(fx, fy, fz) {
      if (over) return;
      health = Math.max(0, health - tune.bite);
      hurt = 1;
      flash(0xff3020, 9, pos.x, pos.y + 0.4, pos.z);
      sound.play('hurt');
      if (!kit.reducedMotion) shake = 0.25;
      const away = new THREE.Vector3(pos.x - fx, 0, pos.z - fz);
      if (away.lengthSq() > 0.0001) vel.copy(away.normalize().multiplyScalar(6));
      particles.burst(pos.x, pos.y, pos.z, 18, 3, 0.5, 0.25, 1.6, 0.4, 0.3);
      if (health > 0) say(roots > 0 ? 'The badger bit you. Scurry off and plug the tunnel behind you.' : 'The badger bit you. Scurry away, or lure it into the water.', 3.5);
    },
    growl() { sound.play('growl'); },
    dug(x, y, z) {
      particles.emit({ x: x + 0.5, y: y + 0.5, z: z + 0.5, vx: (Math.random() - 0.5) * 2, vy: Math.random() * 1.5, vz: (Math.random() - 0.5) * 2, life: 0.6, size: 0.12, r: 0.5, g: 0.35, b: 0.2, lift: -6, drag: 1 });
      if (Math.random() < 0.3 && badger.position.distanceTo(pos) < 10) sound.play('clay');
    },
    gnaw(x, y, z) {
      sound.play('gnaw');
      particles.burst(x + 0.5, y + 0.5, z + 0.5, 4, 1.4, 0.4, 0.1, 0.9, 0.7, 0.4, -5);
      if (Math.hypot(x + 0.5 - pos.x, y + 0.5 - pos.y, z + 0.5 - pos.z) < 6) say('The badger is gnawing at your plug.', 2);
    },
    fled() {
      particles.burst(badger.position.x, badger.position.y, badger.position.z, 30, 2.6, 0.8, 0.15, 0.5, 0.85, 1.2, -5);
      ambient.ripple(badger.position.x, badger.position.z, 1.2);
      say('The water drove the badger off. It will be back.', 4); score += Math.round(120 * pace); },
    back() { say('The badger is in the tunnels. Do not let it corner you.', 4); sound.play('growl'); },
  };

  // ---- the run -----------------------------------------------------------------
  const spawnLeak = () => {
    const wall = grid.findWall(pos.x, pos.y + 1.5, pos.z, 7, Math.ceil(level + 0.5));
    if (!wall || leaks.some((l) => l.x === wall.x && l.y === wall.y && l.z === wall.z)) return;
    leaks.push({ x: wall.x, y: wall.y, z: wall.z, age: 0, drip: 0 });
    sound.play('leak');
    particles.burst(wall.x + 0.5, wall.y + 0.5, wall.z + 0.5, 20, 1.6, 0.8, 0.12, 0.45, 0.85, 1.2, -5);
    flash(0x6fd8ff, 4, wall.x + 0.5, wall.y + 0.5, wall.z + 0.5);
    say(roots > 0 ? 'A wall is weeping water. Shore it up with a root.' : 'A wall is weeping water. Dig a root to shore it up.', 4);
  };

  const shore = () => {
    let best = -1;
    let bestD = SHORE_REACH;
    leaks.forEach((l, i) => {
      if (!grid.diggable(l.x, l.y, l.z) || grid.isOpen(l.x, l.y, l.z)) return;
      const d = Math.hypot(l.x + 0.5 - pos.x, l.y + 0.5 - pos.y, l.z + 0.5 - pos.z);
      if (d < bestD) { bestD = d; best = i; }
    });
    if (best < 0) { plug(); return; }
    if (roots <= 0) { say('You need a root. Dig through the pale root cells.', 3); sound.play('rock'); return; }
    const l = leaks[best];
    // Never brace a cell with a body in it.
    const inside = (p: THREE.Vector3): boolean => Math.floor(p.x) === l.x && Math.floor(p.y) === l.y && Math.floor(p.z) === l.z;
    if (inside(pos) || kin.some((k) => k.state === 'following' && inside(k.pos)) || badger.occupies(l.x, l.y, l.z)) { say('Something is in the way of that wall.', 2); sound.play('rock'); return; }
    leaks.splice(best, 1);
    roots -= 1;
    shored += 1;
    score += Math.round(75 * pace);
    grid.set(l.x, l.y, l.z, BRACED);
    sound.play('shore');
    particles.burst(l.x + 0.5, l.y + 0.5, l.z + 0.5, 26, 2.5, 0.7, 0.18, 1.2, 0.9, 0.5, -3);
    flash(0xffc27a, 10, l.x + 0.5, l.y + 0.5, l.z + 0.5);
    if (!kit.reducedMotion) shake = Math.max(shake, 0.06);
    say(`Wall shored. ${roots} root${roots === 1 ? '' : 's'} left.`, 2.5);
  };

  // No leak in reach: plug the tunnel where you face with a root. The badger has to gnaw through it.
  const plug = () => {
    const lx = Math.abs(look.x); const ly = Math.abs(look.y) * 1.3; const lz = Math.abs(look.z);
    const a = lx >= ly && lx >= lz ? 0 : ly >= lz ? 1 : 2;
    const o = AXES[a];
    const dir = Math.sign(look.getComponent(a)) || 1;
    const c: Cell = { x: Math.floor(pos.x) + o.x * dir, y: Math.round(pos.y - 0.3) + o.y * dir, z: Math.floor(pos.z) + o.z * dir };
    if (grid.get(c.x, c.y, c.z) !== OPEN || c.y >= H - 1 || c.y < 1) {
      say(leaks.length ? 'Get right up to the weeping wall to shore it, or face open tunnel to plug it.' : 'Face an open tunnel to plug it with a root.', 2.5);
      sound.play('rock');
      return;
    }
    if (roots <= 0) { say('You need a root. Dig through the pale root cells.', 3); sound.play('rock'); return; }
    const centre = new THREE.Vector3(c.x + 0.5, c.y + 0.4, c.z + 0.5);
    if (kin.some((k) => k.state === 'following' && k.pos.distanceTo(centre) < 0.8)) { say('Family is in the way.', 2); return; }
    let dazed = false;
    if (badger.near(c.x, c.y, c.z, 0.9)) {
      // Rammed in the badger's face: it reels back and the plug goes in. Risky, and worth it.
      badger.daze(3);
      dazed = true;
      score += Math.round(60 * pace);
      if (badger.occupies(c.x, c.y, c.z)) {
        // Its body fills the cell: the root is not spent, so plug it the moment it backs off.
        sound.play('plug');
        particles.burst(centre.x, centre.y, centre.z, 20, 2.4, 0.7, 0.16, 1.1, 0.75, 0.4, -4);
        flash(0xffb060, 8, centre.x, centre.y + 0.2, centre.z);
        say('Root to the snout! The badger reels back. Plug it now.', 2.5);
        return;
      }
    }
    roots -= 1;
    plugs += 1;
    score += Math.round(20 * pace);
    badger.giveWay(c.x, c.y, c.z);
    grid.set(c.x, c.y, c.z, PLUG);
    sound.play('plug');
    particles.burst(centre.x, centre.y, centre.z, 30, 2.8, 0.7, 0.18, 1.1, 0.75, 0.4, -4);
    flash(0xffb060, 11, centre.x, centre.y + 0.2, centre.z);
    if (!kit.reducedMotion) shake = Math.max(shake, 0.08);
    if (dazed) say(`Root to the snout! The badger reels back behind your plug. ${roots} root${roots === 1 ? '' : 's'} left.`, 2.5);
    else if (firstPlug) say(`Tunnel plugged. The badger must gnaw through or dig around. ${roots} root${roots === 1 ? '' : 's'} left.`, 4);
    else say(`Tunnel plugged. ${roots} root${roots === 1 ? '' : 's'} left.`, 2.5);
    firstPlug = false;
  };

  const finishDig = (x: number, y: number, z: number, kind: number) => {
    grid.set(x, y, z, OPEN);
    dug += 1;
    score += 2;
    if (kind === ROOT) {
      if (roots < ROOT_CAPACITY) {
        roots += 1;
        score += 15;
        sound.play('root');
        particles.burst(x + 0.5, y + 0.5, z + 0.5, 18, 1.8, 0.7, 0.13, 1.2, 0.8, 0.4, 0.5);
        say(`Root gathered: ${roots} of ${ROOT_CAPACITY}.`, 2);
      } else say('Your arms are full of roots.', 2);
    }
    if (kind === GRUB) {
      const before = strength;
      strength = Math.min(1, strength + GRUB_STRENGTH);
      health = Math.min(1, health + GRUB_HEAL);
      grubs += 1;
      score += 30;
      sound.play('grub');
      particles.burst(x + 0.5, y + 0.5, z + 0.5, 24, 2, 0.8, 0.14, 1.3, 1.25, 0.6, 1);
      flash(0xd8ff8a, 8, x + 0.5, y + 0.5, z + 0.5);
      say(before < 0.5 ? 'Grubs! Strength back, digging is easy again.' : grubs === 1 ? 'Grubs give back strength. Digging wears you out.' : 'Grubs. Strength back.', 2.5);
    } else if (kind === ROOT) flash(0xffc27a, 5, x + 0.5, y + 0.5, z + 0.5);
    else flash(0xffd8a0, 2.2, x + 0.5, y + 0.5, z + 0.5);
    particles.burst(x + 0.5, y + 0.5, z + 0.5, 14, 2.2, 0.6, 0.16, 0.55, 0.38, 0.22, -6);
    if (!kit.reducedMotion) shake = Math.max(shake, 0.035);
  };

  const digInto = (dt: number, c: Cell, fast: boolean) => {
    const kind = grid.get(c.x, c.y, c.z);
    if (kind === OPEN) return;
    if (!grid.inside(c.x, c.y, c.z) || DIG_TIME[kind] === Infinity) {
      if (kind === ROCK || kind === BRACED) sound.play('rock');
      if (warned <= 0) {
        say(c.y >= H ? 'Only the hill opens to the sky.' : kind === BRACED ? 'That wall is braced with roots.' : 'Bedrock. Dig around it.', 2);
        warned = 2;
      }
      return;
    }
    const i = grid.index(c.x, c.y, c.z);
    digCell = i;
    const tired = strength < TIRED;
    grid.worn[i] += (dt / DIG_TIME[kind]) * (fast ? 1.6 : 1) * (tired ? 0.45 : 1);
    strength = Math.max(0, strength - dt * 0.017 * tune.tire * (fast ? 2 : 1));
    digging = true;
    digTick -= dt;
    if (digTick <= 0) {
      digTick = 0.1;
      sound.play(kind === CLAY ? 'clay' : 'dig');
      particles.emit({ x: c.x + 0.5 + (Math.random() - 0.5) * 0.6, y: c.y + 0.5, z: c.z + 0.5 + (Math.random() - 0.5) * 0.6, vx: (pos.x - c.x - 0.5) * 2, vy: 1 + Math.random(), vz: (pos.z - c.z - 0.5) * 2, life: 0.5, size: 0.1, r: 0.6, g: 0.42, b: 0.26, lift: -7, drag: 1 });
    }
    if (grid.worn[i] >= 1) { finishDig(c.x, c.y, c.z, kind); digCell = -1; }
  };

  const placeCamera = (dt: number, snap: boolean) => {
    look.set(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch));
    focus.set(pos.x, pos.y + 0.25, pos.z);
    const want = new THREE.Vector3().copy(focus).addScaledVector(look, -2.3);
    want.y += 0.3;
    if (snap) eye.copy(want); else eye.lerp(want, 1 - Math.exp(-dt * 12));
    camera.position.copy(eye);
    if (shake > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.max(0, 1 - dt * 8);
    }
    camera.lookAt(focus.x + look.x, focus.y + look.y, focus.z + look.z);
  };

  let digging = false;
  const atmosphere = (dt: number) => {
    const camUnder = camera.position.y < level;
    const depth = Math.max(0, Math.min(1, (H - camera.position.y) / 2));
    background.copy(skyColour).lerp(soilFog, depth);
    fog.color.copy(background);
    fog.density = 0.018 + depth * 0.045;
    if (camUnder) { fog.color.copy(waterFog); background.copy(waterFog); fog.density = 0.16; }
    underTint += ((camUnder ? 1 : 0) - underTint) * Math.min(1, dt * 6);
  };

  const animateWorld = (dt: number, cut: number) => {
    clock += dt;
    terrain.sync(grid, digCell, digCell >= 0 ? Math.min(1, grid.worn[digCell]) : 0);
    terrain.update(dt, clock, camera.position, focus, cut, level, 1 + Math.min(1, surge / 5) * 1.5);
    // A lamp from just behind the camera's shoulder lights the mole and the tunnel ahead; a softer one sits above the mole.
    glow.position.copy(camera.position).lerp(focus, 0.3);
    glow.position.y += 0.3;
    halo.position.set(pos.x + look.x * 0.8, pos.y + 0.5, pos.z + look.z * 0.8);
    pulse.intensity = pulseLevel;
    pulseLevel *= Math.exp(-dt * 5);
    lightning.intensity = bolt;
    bolt *= Math.exp(-dt * 7);
    // Leak rings and drips.
    while (leakMeshes.length < leaks.length) {
      const m = new THREE.Mesh(leakGeometry, leakMaterial);
      scene.add(m);
      leakMeshes.push(m);
    }
    leakMeshes.forEach((m, i) => {
      const l = leaks[i];
      m.visible = Boolean(l);
      if (!l) return;
      m.position.set(l.x + 0.5, l.y + 0.5, l.z + 0.5);
      m.rotation.set(clock * 1.5, clock * 2 + i, 0);
      const urgency = l.age / LEAK_BURST;
      m.scale.setScalar(1.6 + Math.sin(clock * (4 + urgency * 10)) * 0.15 + urgency * 0.5);
      l.drip -= dt;
      if (l.drip <= 0) {
        l.drip = 0.12 - urgency * 0.08;
        const side = AXES[Math.floor(Math.random() * 3)];
        particles.emit({ x: l.x + 0.5 + side.x * 0.55, y: l.y + 0.3, z: l.z + 0.5 + side.z * 0.55, vx: (Math.random() - 0.5) * 0.4, vy: -0.5, vz: (Math.random() - 0.5) * 0.4, life: 0.9, size: 0.09, r: 0.4, g: 0.8, b: 1.1, lift: -9, drag: 0.5 });
      }
    });
    leakMaterial.opacity = 0.55 + Math.sin(clock * 6) * 0.25;
    ambient.update(dt, clock, focus, level, Math.min(1, surge / 5));
    kit.renderer.getDrawingBufferSize(viewSize);
    particles.update(dt, viewSize.y, camera.fov);
  };

  const placeKin = (k: Kin, dt: number) => {
    const g = k.body.group;
    g.position.copy(k.pos);
    // Waiting moles hop to be seen; moles on the hill bounce for joy.
    if (k.state === 'waiting') g.position.y += Math.max(0, Math.sin(clock * 4.5 + k.order * 2)) ** 3 * 0.14;
    else if (k.state === 'home') g.position.y += Math.abs(Math.sin(clock * (celebrate > 0 ? 7 : 2.5) + kin.indexOf(k) * 1.3)) * (celebrate > 0 ? 0.3 : 0.06);
    let turn = k.heading - g.rotation.y;
    while (turn > Math.PI) turn -= Math.PI * 2;
    while (turn < -Math.PI) turn += Math.PI * 2;
    g.rotation.y += turn * Math.min(1, dt * 10);
    animateBody(k.body, clock + k.order, k.stride, 14);
  };

  const updateKin = (dt: number) => {
    for (const k of kin) {
      if (k.state === 'hidden') continue;
      if (k.state === 'waiting') {
        k.stride = 0;
        k.heading += dt * 0.3;
        if (pos.distanceTo(k.pos) < 1.3) {
          k.state = 'following';
          k.order = kin.filter((m) => m.state === 'following').length;
          k.state = 'following';
          k.cursor = trailShift + trail.length - 1;
          score += Math.round(150 * pace);
          sound.play('find');
          flash(0xffe08a, 9, k.pos.x, k.pos.y + 0.5, k.pos.z);
          if (!badgerWoken && !badger.active) {
            badgerWoken = true;
            badger.wait = Math.min(badger.wait, 22);
            if (roots === 0) say('Something big is sniffing the tunnels. Gather roots: they plug a tunnel shut.', 4);
          }
          particles.burst(k.pos.x, k.pos.y, k.pos.z, 30, 2.5, 0.8, 0.2, 1.6, 1.3, 0.6, 1);
          say(found() === 1 ? `${k.name} is with you. Lead them up through the soil to the hill.` : `${k.name} is with you. Back up to the hill.`, 3.5);
        }
      }
      if (k.state === 'following') {
        // Walk the trail the mole dug, a few steps behind; in the den, come all the way in.
        const back = inDen ? 0 : k.order * 3 + 3;
        const last = trailShift + trail.length - 1;
        const stop = Math.max(trailShift, last - back);
        k.cursor = Math.max(trailShift, k.cursor);
        const before = k.pos.clone();
        let budget = KIN_SPEED * dt * (k.cursor < stop - 10 ? 1.5 : 1);
        for (let guard = 0; guard < 8 && budget > 0 && trail.length; guard += 1) {
          const target = trail[Math.min(trail.length - 1, k.cursor - trailShift)];
          const d = k.pos.distanceTo(target);
          if (d <= budget) {
            k.pos.copy(target);
            budget -= d;
            if (k.cursor < stop) k.cursor += 1; else break;
          } else { k.pos.lerp(target, budget / d); budget = 0; }
        }
        const moved = k.pos.clone().sub(before);
        if (moved.lengthSq() > 0.00001) k.heading = Math.atan2(-moved.x, -moved.z);
        k.stride = Math.min(1, moved.length() / dt / 3);
        if (k.pos.y >= H + 0.1 && grid.inHill(Math.floor(k.pos.x), Math.floor(k.pos.z))) {
          k.state = 'home';
          score += Math.round(250 * pace);
          sound.play('home');
          flash(0xffe08a, 8, k.pos.x, k.pos.y + 0.5, k.pos.z);
          const spot = kin.indexOf(k);
          k.pos.set(HILL.x - 0.5 + (spot % 2) * 2, H + 0.3, HILL.z - 0.5 + Math.floor(spot / 2) * 2);
          if (kin.some((m) => m.state === 'hidden')) { callIn = 4; say(`${k.name} is safe on the hill. Listen: someone else is calling.`, 3); }
          else if (safe() < 4) say(`${k.name} is safe on the hill.`, 2.5);
        }
      }
      if (k.state === 'home') { k.stride = 0; k.heading = Math.atan2(k.pos.x - HILL.x - 0.5, k.pos.z - HILL.z - 0.5); }
      if (k.state !== 'home' && level > k.pos.y + 0.12) {
        k.wet += dt;
        if (k.wet > 2 && Math.random() < dt * 4) particles.emit({ x: k.pos.x, y: level, z: k.pos.z, vx: 0, vy: 0.8, vz: 0, life: 0.6, size: 0.08, r: 0.6, g: 0.9, b: 1.2 });
        if (k.wet > FAMILY_DROWN) {
          finish(false, 'The water took them', `${k.name} was caught by the flood ${k.state === 'waiting' ? 'before you reached them' : 'on the way up'}.`);
          return;
        }
      } else k.wet = Math.max(0, k.wet - dt * 2);
      placeKin(k, dt);
    }
  };

  const nearestGrub = (): THREE.Vector3 | null => {
    let best: THREE.Vector3 | null = null;
    let bestD = 7;
    const cx = Math.floor(pos.x); const cy = Math.floor(pos.y); const cz = Math.floor(pos.z);
    for (let y = Math.max(1, cy - 4); y <= Math.min(GH - 1, cy + 4); y += 1) for (let z = Math.max(0, cz - 7); z <= Math.min(D - 1, cz + 7); z += 1) for (let x = Math.max(0, cx - 7); x <= Math.min(W - 1, cx + 7); x += 1) {
      if (grid.get(x, y, z) !== GRUB) continue;
      const d = Math.hypot(x + 0.5 - pos.x, y + 0.5 - pos.y, z + 0.5 - pos.z);
      if (d < bestD) { bestD = d; best = new THREE.Vector3(x + 0.5, y + 0.5, z + 0.5); }
    }
    return best;
  };

  const markers = (): Marker[] => {
    const list: Marker[] = [];
    for (const k of kin) if (k.state === 'waiting') list.push({ at: k.pos, kind: 'family', label: level > k.pos.y - 1.5 ? `${k.name}: water!` : k.name });
    if (kin.some((k) => k.state === 'following') || pos.y > H - 4) list.push({ at: new THREE.Vector3(HILL.x + 0.5, H + 1, HILL.z + 0.5), kind: 'hill', label: 'The hill' });
    if (grubHint && strength < 0.45) list.push({ at: grubHint, kind: 'grub', label: 'Grubs' });
    for (const l of leaks) list.push({ at: new THREE.Vector3(l.x + 0.5, l.y + 0.5, l.z + 0.5), kind: 'leak', label: 'Leak' });
    return list;
  };

  const hudUpdate = () => {
    const n = homeCount();
    const waiting = kin.find((k) => k.state === 'waiting');
    const following = kin.filter((k) => k.state === 'following').map((k) => k.name);
    const goal = following.length
      ? `Lead ${following.join(' and ')} up into the hill: ${n} of 5 safe`
      : waiting
        ? `Find ${waiting.name}${waiting.home.y <= START.y + 2 ? ' in the deep tunnels' : ' before the water does'}: ${n} of 5 safe`
        : safe() < 4 ? `Listen for your family: ${n} of 5 safe` : 'Everyone is safe on the hill';
    kit.hud.objective(surge > 0 ? `Cloudburst! ${goal}` : goal);
    kit.hud.meter('health', 'Health', health);
    kit.hud.meter('breath', 'Breath', breath);
    kit.hud.meter('strength', strength < TIRED ? 'Strength: tired' : 'Strength', strength);
    kit.hud.counter('roots', 'Roots', `${roots}/${ROOT_CAPACITY}`);
    const gap = pos.y - 0.3 - level;
    kit.hud.counter('water', 'Water', gap > 0 ? `${gap.toFixed(1)} below` : 'over you');
  };

  // ---- drawing, with a soft glow on the bright things --------------------------
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let composedAt = '';
  const render = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      // sized is already the drawing buffer: the composer must not multiply it by the pixel ratio again.
      composer.setPixelRatio(1);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.55, 0.6, 0.85));
      composer.addPass(new OutputPass());
    }
    const key = `${sized.x}x${sized.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  const resetRun = (seed: number) => {
    grid.generate(seed);
    terrain.rebuild(grid);
    pos.set(START.x + 0.5, START.y + 0.3, START.z + 0.5);
    vel.set(0, 0, 0);
    trail.length = 0;
    trailShift = 0;
    leaks.length = 0;
    kin.forEach((k, i) => {
      k.state = i === 0 ? 'waiting' : 'hidden';
      k.wet = 0;
      k.home = { x: FAMILY[i].x, y: FAMILY[i].y, z: FAMILY[i].z };
      k.pos.set(k.home.x + 0.5, k.home.y + 0.25, k.home.z + 0.5);
      k.body.group.visible = i === 0;
      placeKin(k, 1);
    });
    callIn = 0;
  };

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      tune = options.rain === 'storm' ? TUNING.storm : options.rain === 'drizzle' ? TUNING.drizzle : TUNING.steady;
      pace = tune.pace;
      resetRun(1000 + Math.floor(Math.random() * 100000));
      yaw = -Math.PI / 2;
      pitch = -0.15;
      heading = yaw;
      time = 0; score = 0; progress = 0; health = 1; breath = 1; level = 0.6;
      roots = 0; dug = 0; shored = 0; scurry = 0; scurryCharge = 1; digCell = -1;
      strength = 1; grubs = 0; plugs = 0; wasTired = false; surge = 0; surged = false; badgerWoken = false; firstPlug = true;
      grubHint = null; grubScan = 0; stepIn = 0; sweatIn = 0; celebrate = 0; pulseLevel = 0; bolt = 0; boltIn = 0;
      leakIn = 32 * tune.leakGap; hurt = 0; shake = 0; over = false; started = true; inDen = false; warned = 0; lastSaid = ''; lastSaidUntil = 0;
      wasUnder = false; underTint = 0;
      badger.reset(tune.badgerAt);
      badger.speed = 1.3 * tune.badgerSpeed;
      particles.clear();
      placeCamera(0, true);
      kit.hud.crosshair(false);
      hudUpdate();
      say('Floodwater is rising from below. Push into the soil to dig. Pip is close by.', 5);
    },
    update(dt: number, input: InputState) {
      if (over) return;
      time += dt;
      warned -= dt;
      yaw -= input.look.x;
      pitch = Math.max(-1.25, Math.min(1.25, pitch + input.look.y));

      // Movement intent, in world axes.
      const fx = -Math.sin(yaw); const fz = -Math.cos(yaw);
      const rx = Math.cos(yaw); const rz = -Math.sin(yaw);
      let vertical = (input.held('jump') ? 1 : 0) - (input.held('secondary') ? 1 : 0);
      let flat = 1;
      if (vertical === 0 && Math.abs(pitch) > 0.55 && input.move.y !== 0) {
        vertical = Math.sign(pitch) * input.move.y * Math.min(1, (Math.abs(pitch) - 0.45) * 2);
        flat = Math.cos(pitch);
      }
      const ix = (fx * input.move.y + rx * input.move.x) * flat;
      const iz = (fz * input.move.y + rz * input.move.x) * flat;
      const intent = new THREE.Vector3(ix, vertical, iz);
      if (intent.lengthSq() > 1) intent.normalize();

      if (input.pressed('dash') && scurryCharge >= 1 && strength < TIRED) { say('Too tired to scurry. Find grubs.', 2); sound.play('tired'); }
      else if (input.pressed('dash') && scurryCharge >= 1) {
        scurryCharge = 0;
        strength = Math.max(0, strength - 0.05 * tune.tire);
        flash(0xa8d8ff, 3, pos.x, pos.y + 0.3, pos.z);
        scurry = SCURRY_TIME;
        sound.play('scurry');
        particles.burst(pos.x, pos.y - 0.1, pos.z, 10, 1.5, 0.4, 0.12, 0.5, 0.4, 0.3, -3);
      }
      scurryCharge = Math.min(1, scurryCharge + dt / SCURRY_RECHARGE);
      if (scurry > 0) scurry -= dt;
      const speed = (scurry > 0 ? SCURRY_SPEED : SPEED) * (pos.y < level ? 0.6 : 1);
      vel.multiplyScalar(Math.max(0, 1 - dt * 6));
      const step = intent.clone().multiplyScalar(speed).add(vel).multiplyScalar(dt);

      // Dominant axis decides which wall a push digs into.
      const ax = Math.abs(intent.x); const ay = Math.abs(intent.y) * 1.15; const az = Math.abs(intent.z);
      const main = ax >= ay && ax >= az ? 0 : ay >= az ? 1 : 2;
      digCell = -1;
      digging = false;
      const pushing = intent.length() > 0.3;
      const cell: Cell = { x: Math.floor(pos.x), y: vertical === 0 ? Math.round(pos.y - 0.3) : Math.floor(pos.y), z: Math.floor(pos.z) };
      for (let axis = 0; axis < 3; axis += 1) {
        const amount = step.getComponent(axis);
        if (tryMove(axis, amount)) continue;
        // Blocked: slide, and dig if this is the way we mean to go.
        if (axis === main && pushing) {
          const dir = Math.sign(intent.getComponent(axis));
          const a = AXES[axis];
          digInto(dt, { x: cell.x + a.x * dir, y: cell.y + a.y * dir, z: cell.z + a.z * dir }, input.held('primary'));
        }
      }
      if (input.held('primary') && !pushing) {
        // Dig where you look without moving.
        const lx = Math.abs(look.x); const ly = Math.abs(look.y) * 1.3; const lz = Math.abs(look.z);
        const a = lx >= ly && lx >= lz ? 0 : ly >= lz ? 1 : 2;
        const dir = Math.sign(look.getComponent(a));
        const o = AXES[a];
        digInto(dt, { x: cell.x + o.x * dir, y: cell.y + o.y * dir, z: cell.z + o.z * dir }, true);
      }
      // Settle toward the middle of the tunnel and onto its floor.
      const pull = 1 - Math.exp(-dt * 7);
      if (main !== 0 || !pushing) tryMove(0, (cell.x + 0.5 - pos.x) * pull);
      if (main !== 2 || !pushing) tryMove(2, (cell.z + 0.5 - pos.z) * pull);
      if (vertical === 0) {
        // Settle onto the nearest layer's floor, so a sideways push always meets one cell to dig.
        const layer = Math.round(pos.y - 0.3);
        if (!tryMove(1, (layer + 0.3 - pos.y) * pull * 1.5)) tryMove(1, (Math.floor(pos.y) + 0.3 - pos.y) * pull);
      }
      const moved = Math.hypot(step.x, step.z) / Math.max(dt, 0.0001);
      stride += (Math.min(1, (moved + Math.abs(step.y) / dt) / SPEED) - stride) * Math.min(1, dt * 10);
      if (Math.hypot(intent.x, intent.z) > 0.2) heading = Math.atan2(-intent.x, -intent.z);
      else if (digCell >= 0 || pushing) heading = yaw;

      if (!trail.length || trail[trail.length - 1].distanceTo(pos) > 0.25) {
        trail.push(pos.clone());
        if (trail.length > 400) { trail.shift(); trailShift += 1; }
      }

      // Paws on the tunnel floor, and sweat when worn out.
      stepIn -= dt * stride;
      if (stepIn <= 0 && stride > 0.3 && digCell < 0) { stepIn = 0.17; sound.play('step'); }
      sweatIn -= dt;
      if (strength < TIRED && sweatIn <= 0) {
        sweatIn = 0.5;
        particles.emit({ x: pos.x + (Math.random() - 0.5) * 0.3, y: pos.y + 0.35, z: pos.z + (Math.random() - 0.5) * 0.3, vx: 0, vy: 0.6, vz: 0, life: 0.7, size: 0.07, r: 0.7, g: 0.85, b: 1, lift: -4 });
      }

      // The flood.
      const rate = tune.flood + tune.accel * time + leaks.length * 0.008 + (surge > 0 ? 0.03 : 0);
      level = Math.min(H + 0.2, level + rate * dt);
      const under = pos.y + 0.15 < level;
      if (under && !wasUnder) { sound.play('splash'); ambient.ripple(pos.x, pos.z, 1); particles.burst(pos.x, level, pos.z, 16, 1.8, 0.5, 0.1, 0.55, 0.85, 1.2, -6); say('Under water! Get your head above it.', 2.5); }
      if (!under && wasUnder) { sound.play('gasp'); ambient.ripple(pos.x, pos.z, 0.7); }
      wasUnder = under;
      if (under) {
        breath = Math.max(0, breath - dt / BREATH_SECONDS);
        if (breath <= 0) health = Math.max(0, health - dt * 0.5);
        if (Math.random() < dt * 5) particles.emit({ x: pos.x, y: pos.y + 0.2, z: pos.z, vx: 0, vy: 1, vz: 0, life: 0.8, size: 0.07, r: 0.7, g: 0.9, b: 1.2, lift: 1 });
      } else {
        breath = Math.min(1, breath + dt / 2);
        health = Math.min(1, health + dt * 0.012);
      }
      // Strength: digging spends it, resting gives a little back, grubs give a lot.
      if (!digging) strength = Math.min(1, strength + dt * (under ? 0 : 0.008));
      const tired = strength < TIRED;
      if (tired && !wasTired) { sound.play('tired'); say('You are worn out. Digging is slow: dig into a glowing grub nest.', 4); }
      wasTired = tired;
      grubScan -= dt;
      if (grubScan <= 0) { grubScan = 0.5; grubHint = nearestGrub(); }

      // The peak: a cloudburst when the third family member is found, or late in the run.
      if (!surged && (found() >= 3 || time >= 230)) {
        surged = true;
        surge = SURGE_TIME;
        sound.play('thunder');
        bolt = kit.reducedMotion ? 0 : 3;
        ambient.strike(bolt);
        boltIn = 4;
        spawnLeak();
        spawnLeak();
        if (!badger.active) badger.wait = Math.min(badger.wait, 3);
        say('Cloudburst! The river is over its banks. Hurry everyone up.', 4.5);
      }
      if (surge > 0) {
        surge -= dt;
        boltIn -= dt;
        if (boltIn <= 0) { boltIn = 5 + Math.random() * 6; sound.play('thunder'); if (!kit.reducedMotion) { bolt = 2 + Math.random() * 1.5; ambient.strike(bolt); } }
        if (surge <= 0) say('The cloudburst eases. The water is still rising.', 3);
      }

      // Weak walls.
      leakIn -= dt;
      if (leakIn <= 0) {
        leakIn = Math.max(9, 26 - time / 12) * tune.leakGap * (surge > 0 ? 0.5 : 1);
        spawnLeak();
      }
      for (let i = leaks.length - 1; i >= 0; i -= 1) {
        const l = leaks[i];
        l.age += dt;
        if (l.y < level - 0.5) { leaks.splice(i, 1); continue; }
        // Its wall was dug away (by the mole or the badger): the water breaks through at once.
        const opened = grid.isOpen(l.x, l.y, l.z);
        if (opened || !grid.diggable(l.x, l.y, l.z)) {
          leaks.splice(i, 1);
          if (!opened) continue;
          level = Math.min(H + 0.2, level + 0.35);
          sound.play('burst');
          flash(0x6fd8ff, 10, l.x + 0.5, l.y + 0.5, l.z + 0.5);
          particles.burst(l.x + 0.5, l.y + 0.5, l.z + 0.5, 50, 4, 1, 0.2, 0.5, 0.9, 1.3, -6);
          if (!kit.reducedMotion) shake = Math.max(shake, 0.3);
          say('The weeping wall gave way. The water is rising faster.', 3.5);
          continue;
        }
        if (l.age > LEAK_BURST) {
          leaks.splice(i, 1);
          grid.set(l.x, l.y, l.z, OPEN);
          level = Math.min(H + 0.2, level + 0.35);
          sound.play('burst');
          flash(0x6fd8ff, 10, l.x + 0.5, l.y + 0.5, l.z + 0.5);
          particles.burst(l.x + 0.5, l.y + 0.5, l.z + 0.5, 50, 4, 1, 0.2, 0.5, 0.9, 1.3, -6);
          if (!kit.reducedMotion) shake = Math.max(shake, 0.3);
          say('A wall burst! The water is rising faster.', 3.5);
        }
      }
      if (input.pressed('use')) shore();

      // The badger leaves the hill alone.
      inDen = pos.y >= H + 0.05 && grid.inHill(Math.floor(pos.x), Math.floor(pos.z));
      // Always a little slower than the mole on open ground, so running is a real answer; digging is not.
      badger.speed = (1.3 + Math.min(0.55, time / 260) + (surge > 0 ? 0.25 : 0)) * tune.badgerSpeed;
      badger.update(dt, grid, pos, level, inDen, badgerEvents);

      if (callIn > 0) { callIn -= dt; if (callIn <= 0) reveal(); }
      updateKin(dt);
      if (over) return;

      // Body.
      const g = mole.group;
      g.position.copy(pos);
      let turn = heading - g.rotation.y;
      while (turn > Math.PI) turn -= Math.PI * 2;
      while (turn < -Math.PI) turn += Math.PI * 2;
      g.rotation.y += turn * Math.min(1, dt * 12);
      g.rotation.x = vertical !== 0 ? -vertical * 0.6 : 0;
      animateBody(mole, clock, Math.max(stride, digCell >= 0 ? 1 : 0), digCell >= 0 ? 22 : 14);

      hurt = Math.max(0, hurt - dt * 1.8);
      placeCamera(dt, false);
      atmosphere(dt);
      animateWorld(dt, 1.15);
      const gap = pos.y - level;
      const bDist = badger.active ? badger.position.distanceTo(pos) : 99;
      sound.update(dt, {
        flood: Math.max(0, Math.min(1, 1 - gap / 4)),
        danger: Math.max(0, Math.min(1, 1 - bDist / 8)),
        under,
        surface: Math.max(0, Math.min(1, 1 - (H - pos.y) / 5)),
        storm: Math.min(1, surge / 5),
      });

      progress = Math.max(progress, Math.min(1, found() * 0.12 + homeCount() * 0.104));
      hudUpdate();
      drawOverlay(kit, camera, markers(), hurt, underTint);

      if (inDen && homeCount() >= 5) {
        progress = 1;
        finish(true, 'Safe on the hill', 'All five moles are dry on high ground while the flood fills the tunnels below.');
        return;
      }
      if (health <= 0) {
        finish(false, under ? 'The water caught you' : 'The badger caught you', under ? 'You ran out of breath in a flooded tunnel.' : 'The badger cornered you in the dark.');
        return;
      }
      if (level >= H - 0.6 && !inDen) finish(false, 'The tunnels are full', 'The flood reached the turf before everyone was on the hill.');
    },
    idle(dt: number) {
      // Behind the menus: circle the hill in the rain.
      const t = Math.sin(clock * 0.09);
      eye.set(W / 2 + t * 16, H + 6 + Math.cos(clock * 0.07) * 1.5, D + 17);
      focus.set(W / 2 + t * 3, H - 5, D / 2);
      camera.position.copy(eye);
      camera.lookAt(focus);
      atmosphere(dt);
      fog.density = 0.012;
      clearOverlay(kit);
      if (celebrate > 0) {
        // After a win: sparks rise over the hill, where the family bounces.
        celebrate -= dt;
        fizzIn -= dt;
        if (fizzIn <= 0) {
          fizzIn = kit.reducedMotion ? 0.6 : 0.25;
          const hue = [[1.4, 1.1, 0.5], [1.2, 1.3, 0.6], [0.8, 1.2, 1.4]][Math.floor(Math.random() * 3)];
          particles.burst(HILL.x + 0.5 + (Math.random() - 0.5) * 3, H + 3 + Math.random() * 2, HILL.z + 0.5 + (Math.random() - 0.5) * 3, 24, 2.2, 1.3, 0.16, hue[0], hue[1], hue[2], -1.2);
        }
        kin.forEach((k) => placeKin(k, dt));
      }
      animateWorld(dt, 0);
      if (!started) kin.forEach((k) => placeKin(k, dt));
      sound.update(dt, { flood: 0.2, danger: 0, under: false, surface: 1 });
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress,
        health,
        stats: {
          moveSpeed: SPEED,
          scurrySpeed: SCURRY_SPEED,
          scurryReady: Math.round(scurryCharge * 100) / 100,
          roots,
          rootCapacity: ROOT_CAPACITY,
          breath: Math.round(breath * 100) / 100,
          familyFound: found(),
          familyHome: homeCount(),
          familySafe: safe(),
          waterLevel: Math.round(level * 10) / 10,
          leaks: leaks.length,
          biteDamage: tune.bite,
          strength: Math.round(strength * 100) / 100,
          grubsEaten: grubs,
          plugs,
          surge: Math.max(0, Math.round(surge)),
          floodRate: Math.round((tune.flood + tune.accel * time) * 1000) / 1000,
        },
      };
    },
  };
  resetRun(7);
  pos.set(W / 2, H + 2, D / 2);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'BURROW',
  tagline: 'Dig your family up to the hill before the flood.',
  briefing: 'Floodwater is rising through the tunnels. Dig down to find the four moles of your family, then lead each one up into the hill before the water reaches them. Roots shore up weeping walls or plug a tunnel against the hunting badger; glowing grubs give back the strength digging takes.',
  theme: { accent: '#f2b766', ink: '#f4ead9', surface: '#17110c' },
  actions: { use: 'Shore or plug', dash: 'Scurry', jump: 'Dig up', secondary: 'Dig down', primary: 'Dig hard' },
  options: [
    { id: 'rain', label: 'Difficulty', choices: [{ id: 'steady', label: 'Normal' }, { id: 'drizzle', label: 'Easy' }, { id: 'storm', label: 'Hard' }] },
  ],
  setup,
};
