"use client";
import { type MutableRefObject, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { ExplodeCtx } from "./kit";

/** Éclairage studio commun : softbox blanches + touche bleue Ynem, sans HDR externe. */
export function StudioLights({ accent = "#2f3fc4" }: { accent?: string }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} />
      <directionalLight position={[-4, 2, -3]} intensity={0.6} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={4} position={[0, 5, 2]} scale={[10, 3, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={2.4} position={[-5, 1, 3]} scale={[3, 8, 1]} rotation-y={Math.PI / 2.5} />
        <Lightformer form="rect" intensity={2.4} position={[5, 1, 3]} scale={[3, 8, 1]} rotation-y={-Math.PI / 2.5} />
        <Lightformer form="rect" intensity={1.2} color={accent} position={[0, -2, -5]} scale={[10, 4, 1]} />
        <Lightformer form="ring" intensity={3} position={[2, 3, -4]} scale={2} />
      </Environment>
    </>
  );
}

export default function Stage({
  children,
  explode,
  camera = [0, 0, 5],
  fov = 32,
  shadow = true,
  className,
  dpr = [1, 1.8],
  preserve = false,
  frameloop = "always",
}: {
  children: ReactNode;
  explode?: MutableRefObject<number>;
  camera?: [number, number, number];
  fov?: number;
  shadow?: boolean;
  className?: string;
  dpr?: number | [number, number];
  preserve?: boolean;
  frameloop?: "always" | "demand";
}) {
  return (
    <Canvas
      className={className}
      camera={{ position: camera, fov }}
      dpr={dpr}
      frameloop={frameloop}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: preserve }}
    >
      <StudioLights />
      <ExplodeCtx.Provider value={explode ?? null}>{children}</ExplodeCtx.Provider>
      {shadow && <ContactShadows position={[0, -1.15, 0]} opacity={0.35} scale={6} blur={2.6} far={2.5} />}
    </Canvas>
  );
}
