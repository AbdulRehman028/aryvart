"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import type { RibbonId } from "@/lib/ring";
import { makeRing } from "./ring";

export default function RingScene({ active }: { active?: RibbonId }) {
  const host = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);
  useEffect(() => {
    if (host.current) return run(host.current, activeRef);
  }, []);
  return <div className="ring3d-canvas" ref={host} />;
}

function run(element: HTMLDivElement, active: { current?: RibbonId }) {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
      // Without a graphics card the scene would slow the whole page.
      failIfMajorPerformanceCaveat: true,
    });
  } catch {
    return; // The still image underneath stays visible.
  }
  renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio, 1.5), 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.NeutralToneMapping;
  element.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const room = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.42;
  room.dispose();
  pmrem.dispose();
  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(-4, 6, 4);
  const fill = new THREE.DirectionalLight(0xffffff, 0.5);
  fill.position.set(4, -2, 5);
  scene.add(key, fill);

  const ring = makeRing();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 40);
  camera.position.set(0, 0, 10);
  const tilt = new THREE.Group();
  tilt.add(ring.group);
  scene.add(tilt);

  let time = 0,
    spin = 0,
    previous = 0,
    frameId = 0,
    visible = false,
    slowFrames = 0,
    shown = 0,
    ease = 0,
    targetX = 0,
    targetY = 0,
    leanX = 0,
    leanY = 0;
  const draw = (delta: number) => {
    const follow = (rate: number) => 1 - Math.exp(-rate * delta * ease);
    leanX += (targetX - leanX) * follow(3);
    leanY += (targetY - leanY) * follow(3);
    tilt.rotation.y = -0.3 + Math.sin(time * 0.5) * 0.08 + leanX * 0.22;
    tilt.rotation.x = -0.2 + Math.sin(time * 0.4) * 0.05 + leanY * 0.16;
    tilt.position.y = Math.sin(time * 0.7) * 0.04;
    const chosen = ring.pieces.find((piece) => piece.id === active.current);
    if (chosen) {
      // Turn the chosen ribbon to the top right by the shortest way round.
      const goal = 0.9 - chosen.middle;
      const turn = Math.atan2(Math.sin(goal - spin), Math.cos(goal - spin));
      spin += turn * follow(2.4);
    }
    ring.group.rotation.z = spin;
    for (const piece of ring.pieces) {
      piece.out += ((piece === chosen ? 0.26 : 0) - piece.out) * follow(3.4);
      const { mesh, middle, out } = piece;
      mesh.position.set(
        Math.cos(middle) * out,
        Math.sin(middle) * out,
        out * 0.7,
      );
    }
    renderer.render(scene, camera);
  };
  const resize = () => {
    const { clientWidth: width, clientHeight: height } = element;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    // Fit the narrower side, exactly as the still image does.
    const half = Math.tan((14 * Math.PI) / 180) / Math.min(1, camera.aspect);
    camera.fov = (2 * Math.atan(half) * 180) / Math.PI;
    camera.updateProjectionMatrix();
    draw(0);
  };
  const loop = (stamp: number) => {
    frameId = requestAnimationFrame(loop);
    const elapsed = stamp - previous;
    const delta = Math.min(elapsed / 1000, 0.04);
    previous = stamp;
    if (!visible || document.hidden) return;
    // Hold the still image's pose while the scene fades in, then set off gently.
    shown += delta;
    ease = Math.min(1, Math.max(0, (shown - 0.7) / 1.4));
    time += delta * ease;
    draw(delta);
    // Hold the scene still on devices that cannot keep up with it.
    slowFrames = elapsed > 45 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames > 45) cancelAnimationFrame(frameId);
  };
  const lean = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    targetX = (event.clientX / innerWidth) * 2 - 1;
    targetY = (event.clientY / innerHeight) * 2 - 1;
  };
  const lost = (event: Event) => {
    event.preventDefault();
    element.parentElement?.classList.remove("is-live");
  };
  const sizes = new ResizeObserver(resize);
  sizes.observe(element);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  sight.observe(element);
  addEventListener("pointermove", lean, { passive: true });
  renderer.domElement.addEventListener("webglcontextlost", lost);
  resize();
  element.parentElement?.classList.add("is-live");
  frameId = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(frameId);
    sizes.disconnect();
    sight.disconnect();
    removeEventListener("pointermove", lean);
    renderer.domElement.removeEventListener("webglcontextlost", lost);
    scene.traverse((item) => {
      if (!(item instanceof THREE.Mesh)) return;
      item.geometry.dispose();
      (item.material as THREE.Material).dispose();
    });
    environment.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
