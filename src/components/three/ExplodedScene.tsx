"use client";
import { useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { StudioLights } from "./Stage";
import { ExplodeCtx, seg } from "./kit";
import { Device } from "./devices";
import type { Visuel3D } from "@/lib/catalogue";

export type ExplodeTarget = { v: Visuel3D; hex: string; couleur?: string };

/** Pose de démontage par type : l'appareil pivote pour que les couches se lisent bien. */
function pose(v: Visuel3D, e: number): { rot: [number, number, number]; scale: number; y: number } {
  const k = seg(e, 0, 0.7);
  switch (v.type) {
    case "iphone":
      return { rot: [0.12 + 0.18 * k, Math.PI + 0.5 - 1.55 * k, 0.04], scale: 1.25 - 0.2 * k, y: 0.05 };
    case "macbook":
      return { rot: [0.32 + 0.12 * k, -0.55, 0], scale: 0.95 - 0.12 * k, y: -0.35 - 0.4 * k };
    case "ipad":
      return { rot: [0.1 + 0.15 * k, Math.PI + 0.45 - 1.4 * k, 0], scale: 0.95 - 0.12 * k, y: 0 };
    case "watch":
      return { rot: [0.15, -0.55 - 0.9 * k, 0], scale: 2 - 0.4 * k, y: 0 };
    case "airpods":
      return { rot: [0.15, -0.45, 0], scale: 2.1 - 0.3 * k, y: -0.4 };
    case "souris":
      return { rot: [0, -0.5, 0], scale: 2, y: -0.4 };
  }
}

function Rig({ target, explode, interactive }: { target: ExplodeTarget; explode: MutableRefObject<number>; interactive: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    if (!g.current) return;
    const p = pose(target.v, explode.current);
    const idle = interactive ? 0 : Math.sin(state.clock.elapsedTime * 0.5) * 0.06;
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, p.rot[0], 5, dt);
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, p.rot[1] + idle + (interactive ? 0 : state.pointer.x * 0.2), 5, dt);
    g.current.rotation.z = THREE.MathUtils.damp(g.current.rotation.z, p.rot[2], 5, dt);
    g.current.scale.setScalar(THREE.MathUtils.damp(g.current.scale.x, p.scale, 5, dt));
    g.current.position.y = THREE.MathUtils.damp(g.current.position.y, p.y, 5, dt);
  });
  return (
    <group ref={g}>
      <Device key={`${target.v.type}-${target.hex}`} v={target.v} hex={target.hex} couleur={target.couleur} labels />
    </group>
  );
}

export default function ExplodedScene({ target, explode, interactive = false }: { target: ExplodeTarget; explode: MutableRefObject<number>; interactive?: boolean }) {
  return (
    <Canvas camera={{ position: [0, 0.4, 7], fov: 32 }} dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }}>
      <StudioLights />
      <ExplodeCtx.Provider value={explode}>
        <Rig target={target} explode={explode} interactive={interactive} />
      </ExplodeCtx.Provider>
      <ContactShadows position={[0, -1.9, 0]} opacity={0.28} scale={9} blur={2.8} far={3.5} />
      {interactive && <OrbitControls enablePan={false} enableZoom={false} rotateSpeed={0.7} minPolarAngle={Math.PI * 0.2} maxPolarAngle={Math.PI * 0.75} />}
    </Canvas>
  );
}
