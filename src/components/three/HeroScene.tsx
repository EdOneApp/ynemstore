"use client";
import { useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { StudioLights } from "./Stage";
import { ExplodeCtx, ease, seg } from "./kit";
import { IPhone, MacBook, AirPods, Watch } from "./devices";

export type HeroSlide = { device: "iphone" | "macbook" | "airpods" | "watch"; colors: string[] };

/** Un appareil qui entre en vrille et sort en s'élevant quand la bannière change. */
function Swap({ active, children, index }: { active: boolean; children: React.ReactNode; index: number }) {
  const g = useRef<THREE.Group>(null);
  const k = useRef(active ? 1 : 0);
  useFrame((_, dt) => {
    if (!g.current) return;
    k.current = THREE.MathUtils.damp(k.current, active ? 1 : 0, 3.2, dt);
    const v = k.current;
    g.current.visible = v > 0.01;
    const e = ease.outExpo(v);
    g.current.scale.setScalar(0.6 + 0.4 * e);
    g.current.position.y = (1 - e) * (active ? -1.6 : 1.6);
    g.current.rotation.y = (1 - e) * (index % 2 ? 2.4 : -2.4);
  });
  return <group ref={g}>{children}</group>;
}

function Rig({ scroll, children }: { scroll: MutableRefObject<number>; children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    if (!g.current) return;
    const s = scroll.current;
    const t = state.clock.elapsedTime;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, state.pointer.x * 0.45 + Math.sin(t * 0.4) * 0.12 + s * 1.4, 4, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -state.pointer.y * 0.2 + s * 0.3, 4, dt);
    g.current.position.y = -s * 1.2;
    const sc = 1 - seg(s, 0, 1) * 0.15;
    g.current.scale.setScalar(sc);
  });
  return <group ref={g}>{children}</group>;
}

export default function HeroScene({ slide, slides, scroll }: { slide: number; slides: HeroSlide[]; scroll: MutableRefObject<number> }) {
  const zero = useRef(0);
  const airpods = useRef(0.5);
  return (
    <Canvas camera={{ position: [0, 0, 6.2], fov: 30 }} dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }}>
      <StudioLights />
      <Rig scroll={scroll}>
        {slides.map((s, i) => (
          <Swap key={i} active={slide === i} index={i}>
            <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
              {s.device === "iphone" && (
                <ExplodeCtx.Provider value={zero}>
                  <group position={[0.55, 0, -0.9]} rotation={[0.08, Math.PI + 0.75, 0.12]} scale={1.15}>
                    <IPhone hex={s.colors[1]} camera="plateau" taille="max" />
                  </group>
                  <group position={[-0.75, -0.05, -0.6]} rotation={[0.05, -0.55, -0.1]} scale={1.15}>
                    <IPhone hex={s.colors[2]} camera="plateau" taille="max" />
                  </group>
                  <group position={[0, 0.05, 0.2]} rotation={[0.04, Math.PI + 0.35, 0.02]} scale={1.3}>
                    <IPhone hex={s.colors[0]} camera="plateau" taille="max" />
                  </group>
                </ExplodeCtx.Provider>
              )}
              {s.device === "macbook" && (
                <ExplodeCtx.Provider value={zero}>
                  <group rotation={[0.38, -0.45, 0]} scale={1.05} position={[0, -0.2, 0]}>
                    <MacBook hex={s.colors[0]} />
                  </group>
                </ExplodeCtx.Provider>
              )}
              {s.device === "airpods" && (
                <ExplodeCtx.Provider value={airpods}>
                  <group rotation={[0.15, -0.4, 0]} scale={2.3} position={[0, -0.25, 0]}>
                    <AirPods pro />
                  </group>
                </ExplodeCtx.Provider>
              )}
              {s.device === "watch" && (
                <ExplodeCtx.Provider value={zero}>
                  <group rotation={[0.15, -0.5, 0]} scale={2.2}>
                    <Watch hex={s.colors[0]} />
                  </group>
                </ExplodeCtx.Provider>
              )}
            </Float>
          </Swap>
        ))}
      </Rig>
    </Canvas>
  );
}
