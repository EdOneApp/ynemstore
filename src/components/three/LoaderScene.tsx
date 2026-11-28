"use client";
import { useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { MARK_RADIUS, MARK_SHAPES } from "@/components/brand/mark";
import { ease, seg } from "./kit";

/** Les 6 pièces du symbole Ynem extrudées : elles arrivent de l'espace et s'emboîtent comme un connecteur. */
function useMarkPieces() {
  return useMemo(
    () =>
      MARK_SHAPES.map((poly) => {
        const s = new THREE.Shape(poly.map(([x, y]) => new THREE.Vector2(x / MARK_RADIUS, y / MARK_RADIUS)));
        const g = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.022, bevelSegments: 5, curveSegments: 8 });
        g.translate(0, 0, -0.08);
        g.computeBoundingBox();
        const c = new THREE.Vector3();
        g.boundingBox!.getCenter(c);
        g.translate(-c.x, -c.y, 0);
        return { g, c };
      }),
    [],
  );
}

function Mark({ progress }: { progress: MutableRefObject<number> }) {
  const pieces = useMarkPieces();
  const { viewport } = useThree();
  const all = useRef<THREE.Group>(null);
  const refs = useRef<(THREE.Group | null)[]>([]);
  const halo = useRef<THREE.Mesh>(null);
  const mat = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.12, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.05, iridescence: 0.25 }), []);
  const blue = useMemo(() => new THREE.MeshPhysicalMaterial({ color: "#2f3fc4", roughness: 0.2, metalness: 0.6, clearcoat: 1, clearcoatRoughness: 0.08, emissive: "#1e2a8a", emissiveIntensity: 0.25 }), []);
  const starts = useMemo(
    () =>
      pieces.map((_, i) => {
        const a = (i / pieces.length) * Math.PI * 2 + 0.6;
        return { pos: new THREE.Vector3(Math.cos(a) * 5, Math.sin(a) * 3.4, 3 - (i % 2) * 5), rot: new THREE.Euler(Math.PI * (1 + i * 0.4), Math.PI * (i % 2 ? 2 : -2), Math.PI * 0.5 * i) };
      }),
    [pieces],
  );

  useFrame((state) => {
    const p = progress.current;
    const t = state.clock.elapsedTime;
    pieces.forEach((pc, i) => {
      const g = refs.current[i];
      if (!g) return;
      const k = ease.outExpo(seg(p, 0.04 + i * 0.07, 0.42 + i * 0.07));
      const st = starts[i];
      g.position.set(THREE.MathUtils.lerp(st.pos.x, pc.c.x, k), THREE.MathUtils.lerp(st.pos.y, pc.c.y, k), THREE.MathUtils.lerp(st.pos.z, 0, k));
      g.rotation.set(st.rot.x * (1 - k), st.rot.y * (1 - k), st.rot.z * (1 - k));
    });
    if (all.current) {
      const lock = seg(p, 0.78, 0.92);
      // tour complet au moment où le connecteur se verrouille, puis suivi souris
      all.current.rotation.y = ease.inOutCubic(lock) * Math.PI * 2 + state.pointer.x * 0.35 * seg(p, 0.9, 1) + Math.sin(t * 0.8) * 0.06;
      all.current.rotation.x = -state.pointer.y * 0.25 * seg(p, 0.9, 1) + Math.sin(t * 0.6) * 0.04;
      const pulse = 1 + Math.sin(seg(p, 0.9, 1) * Math.PI) * 0.06;
      all.current.scale.setScalar(pulse * Math.min(1, viewport.width / 3.3));
    }
    if (halo.current) {
      const m = halo.current.material as THREE.MeshBasicMaterial;
      const h = seg(p, 0.82, 1);
      m.opacity = h * 0.55;
      halo.current.scale.setScalar(1 + h * 0.5);
    }
  });

  return (
    <group>
      <mesh ref={halo} position={[0, 0, -0.6]}>
        <ringGeometry args={[1.18, 1.24, 96]} />
        <meshBasicMaterial color="#8fa2ff" transparent opacity={0} />
      </mesh>
      <group ref={all} scale={1}>
        {pieces.map((pc, i) => (
          <group key={i} ref={(el) => void (refs.current[i] = el)}>
            <mesh geometry={pc.g} material={i % 2 ? blue : mat} position={[0, 0, i % 2 ? 0.025 : 0]} />
          </group>
        ))}
      </group>
    </group>
  );
}

export default function LoaderScene({ progress }: { progress: MutableRefObject<number> }) {
  return (
    <Canvas camera={{ position: [0, -0.5, 6.6], fov: 38 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={2} />
      <pointLight position={[-3, -2, 3]} intensity={25} color="#4a63ff" />
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={4} position={[0, 4, 4]} scale={[8, 2, 1]} />
        <Lightformer intensity={2} position={[-5, 0, 2]} scale={[2, 6, 1]} color="#8fa2ff" />
        <Lightformer intensity={2} position={[5, -1, 2]} scale={[2, 6, 1]} color="#ffffff" />
        <Lightformer intensity={1.5} position={[0, -4, -2]} scale={[8, 2, 1]} color="#2f3fc4" />
      </Environment>
      <Mark progress={progress} />
    </Canvas>
  );
}
