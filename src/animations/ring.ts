import * as THREE from "three";
import { ribbons } from "@/lib/ring";

const ringRadius = 1.7;
const halfWidth = 0.33,
  halfDepth = 0.075;

function surface(color: string, roughness = 0.5) {
  return new THREE.MeshPhysicalMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.14,
    roughness,
    metalness: 0,
    clearcoat: 0.35,
    clearcoatRoughness: 0.3,
    side: THREE.DoubleSide,
  });
}

/** One ribbon: a rounded band swept along its arc, lifted so its ends overlap. */
function ribbonGeometry(from: number, to: number) {
  const steps = 96,
    sides = 44,
    overlap = 0.075,
    start = (from * Math.PI) / 180 - overlap,
    end = (to * Math.PI) / 180 + overlap,
    length = (end - start) * ringRadius,
    corner = 0.1;
  const positions: number[] = [],
    indices: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const u = (1 - Math.cos((i / steps) * Math.PI)) / 2;
    const edge = Math.min(u, 1 - u) * length;
    const rounded = (size: number, limit: number) =>
      edge >= limit
        ? size
        : size -
          limit +
          Math.sqrt(Math.max(0, limit * limit - (limit - edge) ** 2));
    const width = rounded(halfWidth, corner);
    const depth = rounded(halfDepth, halfDepth);
    const lift = (u - 0.5) * 0.36;
    for (let j = 0; j < sides; j++) {
      const angle = (j / sides) * Math.PI * 2;
      const c = Math.cos(angle),
        s = Math.sin(angle);
      // A rounded bar: straight faces, half-round edges.
      const across = Math.sign(c) * (width - depth) + c * depth;
      const through = s * depth + across * 0.16;
      const theta = start + (end - start) * u - across * 0.42;
      const distance = ringRadius + across;
      positions.push(
        Math.cos(theta) * distance,
        Math.sin(theta) * distance,
        lift + through,
      );
    }
  }
  for (let i = 0; i < steps; i++)
    for (let j = 0; j < sides; j++) {
      const a = i * sides + j,
        b = i * sides + ((j + 1) % sides);
      indices.push(a, b, a + sides, b, b + sides, a + sides);
    }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/** The logo ring, one mesh for each ribbon. */
export function makeRing() {
  const group = new THREE.Group();
  const pieces = ribbons.map(({ id, from, to, color }) => {
    const mesh = new THREE.Mesh(ribbonGeometry(from, to), surface(color));
    group.add(mesh);
    return {
      id,
      mesh,
      middle: ((from + to) / 2) * (Math.PI / 180),
      out: 0,
    };
  });
  return { group, pieces };
}
