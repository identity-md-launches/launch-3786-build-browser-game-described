// The moles and the badger, built from primitives. Each model faces -z.
import * as THREE from 'three';

export interface Body {
  group: THREE.Group;
  /** Paws or legs that swing while moving. */
  limbs: THREE.Object3D[];
  /** Bobs with breathing. */
  body: THREE.Object3D;
}

export function buildMole(fur: number, scale: number): Body {
  const group = new THREE.Group();
  const furMaterial = new THREE.MeshStandardMaterial({ color: fur, roughness: 0.85 });
  const pink = new THREE.MeshStandardMaterial({ color: 0xf2a3a8, roughness: 0.5 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x0a0a0c, roughness: 0.2 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.3, 20, 14), furMaterial);
  body.scale.set(1, 0.82, 1.35);
  body.castShadow = true;
  group.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), furMaterial);
  head.position.set(0, 0.03, -0.36);
  head.scale.set(1, 0.9, 1.1);
  body.add(head);
  const snout = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.2, 10).rotateX(-Math.PI / 2), pink);
  snout.position.set(0, -0.02, -0.56);
  group.add(snout);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), pink);
  nose.position.set(0, -0.01, -0.66);
  group.add(nose);
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), dark);
    eye.position.set(side * 0.09, 0.08, -0.47);
    group.add(eye);
  }
  const limbs: THREE.Object3D[] = [];
  // Big digging hands at the front, small feet behind.
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.24, -0.12, -0.2);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), pink);
    hand.scale.set(1.1, 0.4, 1);
    hand.position.set(side * 0.06, -0.04, -0.08);
    hand.rotation.z = side * 0.6;
    pivot.add(hand);
    for (let c = -1; c <= 1; c += 1) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.08, 5).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xeadfc8 }));
      claw.position.set(side * 0.06 + c * 0.04, -0.05, -0.2);
      pivot.add(claw);
    }
    group.add(pivot);
    limbs.push(pivot);
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), pink);
    foot.scale.set(1, 0.5, 1.4);
    foot.position.set(side * 0.16, -0.22, 0.25);
    group.add(foot);
    limbs.push(foot);
  }
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.012, 0.16, 6).rotateX(Math.PI / 2 - 0.4), pink);
  tail.position.set(0, 0.0, 0.45);
  group.add(tail);
  group.scale.setScalar(scale);
  return { group, limbs, body };
}

export function buildBadger(): Body {
  const group = new THREE.Group();
  const grey = new THREE.MeshStandardMaterial({ color: 0x5b5a58, roughness: 0.9 });
  const black = new THREE.MeshStandardMaterial({ color: 0x161616, roughness: 0.8 });
  const white = new THREE.MeshStandardMaterial({ color: 0xe8e4dc, roughness: 0.7 });
  const eyeMaterial = new THREE.MeshStandardMaterial({ color: 0xff5a2a, emissive: 0xff3a10, emissiveIntensity: 2.5 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 12), grey);
  body.scale.set(1, 0.72, 1.5);
  body.castShadow = true;
  group.add(body);
  const head = new THREE.Group();
  head.position.set(0, 0.05, -0.62);
  group.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), white);
  skull.scale.set(1, 0.85, 1.2);
  head.add(skull);
  for (const side of [-1, 1]) {
    const stripe = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), black);
    stripe.scale.set(0.6, 0.9, 2.2);
    stripe.position.set(side * 0.1, 0.06, -0.02);
    head.add(stripe);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), eyeMaterial);
    eye.position.set(side * 0.1, 0.08, -0.2);
    head.add(eye);
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), black);
    ear.position.set(side * 0.15, 0.17, 0.08);
    head.add(ear);
  }
  const snout = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.24, 10).rotateX(-Math.PI / 2), white);
  snout.position.set(0, -0.04, -0.3);
  head.add(snout);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), black);
  nose.position.set(0, -0.03, -0.42);
  head.add(nose);
  const limbs: THREE.Object3D[] = [];
  for (const [x, z] of [[-0.24, -0.35], [0.24, -0.35], [-0.24, 0.35], [0.24, 0.35]]) {
    const pivot = new THREE.Group();
    pivot.position.set(x, -0.15, z);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.24, 8).translate(0, -0.12, 0), black);
    pivot.add(leg);
    group.add(pivot);
    limbs.push(pivot);
  }
  return { group, limbs, body };
}

/** Swing the limbs and breathe. `stride` 0..1 is how fast it is going. */
export function animateBody(b: Body, time: number, stride: number, rate: number): void {
  b.limbs.forEach((limb, i) => {
    limb.rotation.x = Math.sin(time * rate + (i % 2 === 0 ? 0 : Math.PI) + (i > 1 ? Math.PI / 2 : 0)) * 0.7 * stride;
  });
  const breathe = 1 + Math.sin(time * 3) * 0.025;
  b.body.position.y = (breathe - 1) * 0.4;
}
