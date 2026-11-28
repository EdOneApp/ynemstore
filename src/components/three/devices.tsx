"use client";
/**
 * Appareils modélisés à la main en géométrie procédurale (aucun fichier 3D ni image d'Apple) :
 * iPhone (5 dispositions photo), MacBook, iPad, Apple Watch, AirPods, souris.
 * Chaque appareil sait se démonter : les pièces glissent via <Part> selon le contexte ExplodeCtx.
 */
import { useContext, useMemo, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { Visuel3D } from "@/lib/catalogue";
import { ExplodeCtx, MAT, Part, cornerRectShape, roundedRectShape, screenTexture, seg, useFinish, useRoundedPlane, useRoundedSlab } from "./kit";

/* ---------- petites briques ---------- */

function Hidden({ children, from = 0.03 }: { children: ReactNode; from?: number }) {
  const ref = useRef<THREE.Group>(null);
  const ex = useContext(ExplodeCtx);
  useFrame(() => {
    if (!ref.current) return;
    const e = ex?.current ?? 0;
    ref.current.visible = e > from;
    const s = 0.6 + 0.4 * seg(e, from, from + 0.25);
    ref.current.scale.setScalar(s);
  });
  return <group ref={ref}>{children}</group>;
}

export function Label({ children, at = [0, 0, 0], side = "right" }: { children: ReactNode; at?: [number, number, number]; side?: "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  const ex = useContext(ExplodeCtx);
  useFrame(() => {
    const el = ref.current;
    if (!el) return;
    const v = seg(ex?.current ?? 0, 0.62, 0.9);
    el.style.opacity = String(v);
    el.style.transform = `translate3d(${side === "right" ? 14 - 14 * v : -14 + 14 * v}px, -50%, 0)`;
  });
  return (
    <Html position={at} zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div ref={ref} className={`yn-label ${side === "left" ? "yn-label-left" : ""}`} style={{ opacity: 0 }}>
        {children}
      </div>
    </Html>
  );
}

function Lens({ r = 0.07, ring = MAT.lensRing, z = 0 }: { r?: number; ring?: THREE.Material; z?: number }) {
  return (
    <group position={[0, 0, z]} rotation={[Math.PI / 2, 0, 0]}>
      <mesh material={ring}>
        <cylinderGeometry args={[r, r * 1.02, 0.03, 40]} />
      </mesh>
      <mesh material={MAT.lensGlass} position={[0, -0.016, 0]}>
        <cylinderGeometry args={[r * 0.74, r * 0.74, 0.006, 40]} />
      </mesh>
      <mesh position={[0, -0.0195, 0]}>
        <cylinderGeometry args={[r * 0.3, r * 0.3, 0.002, 24]} />
        <meshPhysicalMaterial color="#141a4a" roughness={0.1} metalness={0.2} clearcoat={1} envMapIntensity={0.4} />
      </mesh>
    </group>
  );
}

function Flash({ r = 0.025 }: { r?: number }) {
  return (
    <mesh material={MAT.flash} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[r, r, 0.012, 24]} />
    </mesh>
  );
}

function Screen({ w, h, r, kind = "phone", z }: { w: number; h: number; r: number; kind?: "phone" | "wide" | "watch"; z: number }) {
  const geo = useRoundedPlane(w, h, r);
  const tex = screenTexture(kind);
  const mat = useMemo(() => {
    if (tex) {
      // UV de ShapeGeometry = coordonnées brutes : on recale la texture sur le rectangle
      tex.repeat.set(1 / w, 1 / h);
      tex.offset.set(0.5, 0.5);
    }
    return new THREE.MeshBasicMaterial({ map: tex, toneMapped: false });
  }, [tex, w, h]);
  return <mesh geometry={geo} material={mat} position={[0, 0, z]} />;
}

/* ---------- iPhone ---------- */

type IPhoneProps = { hex: string; camera: "trio" | "duo" | "solo" | "plateau" | "plateau-solo"; taille: "normal" | "max" | "air"; titanium?: boolean; labels?: boolean };

const PHONE = {
  normal: { w: 0.72, h: 1.48, d: 0.082, r: 0.12 },
  max: { w: 0.78, h: 1.62, d: 0.085, r: 0.13 },
  air: { w: 0.75, h: 1.56, d: 0.058, r: 0.125 },
};

export function IPhone({ hex, camera, taille, titanium, labels }: IPhoneProps) {
  const { w, h, d, r } = PHONE[taille];
  const f = useFinish(hex, titanium);
  const body = useRoundedSlab(w, h, r, d, 0.012);
  const backGeo = useRoundedPlane(w - 0.02, h - 0.02, r - 0.01);
  const bezel = useRoundedPlane(w - 0.012, h - 0.012, r - 0.008);
  const frontGlass = useRoundedPlane(w - 0.008, h - 0.008, r - 0.006);
  const island = useRoundedPlane(0.2, 0.052, 0.026);
  const notch = useMemo(() => new THREE.ShapeGeometry(roundedRectShape(0.32, 0.08, 0.035), 12), []);
  const zf = d / 2;
  const modern = camera !== "solo";

  return (
    <group>
      {/* Châssis (plaque centrale) */}
      <mesh geometry={body} material={f.frame} />
      {/* Boutons */}
      <mesh material={f.frame} position={[-w / 2 - 0.004, 0.42, 0]}>
        <boxGeometry args={[0.012, 0.07, 0.03]} />
      </mesh>
      <mesh material={f.frame} position={[-w / 2 - 0.004, 0.3, 0]}>
        <boxGeometry args={[0.012, 0.1, 0.03]} />
      </mesh>
      <mesh material={f.frame} position={[-w / 2 - 0.004, 0.17, 0]}>
        <boxGeometry args={[0.012, 0.1, 0.03]} />
      </mesh>
      <mesh material={f.frame} position={[w / 2 + 0.004, 0.25, 0]}>
        <boxGeometry args={[0.012, 0.16, 0.03]} />
      </mesh>

      {/* Avant : écran puis verre */}
      <Part to={[0.08, 0.04, 0.62]} delay={0.2}>
        <mesh geometry={bezel} material={MAT.screenOff} position={[0, 0, zf + 0.001]} />
        <Screen w={w - 0.05} h={h - 0.05} r={r - 0.03} z={zf + 0.002} />
        <mesh geometry={modern ? island : notch} material={MAT.screenOff} position={[0, modern ? h / 2 - 0.075 : h / 2 - 0.04, zf + 0.003]} />
        {labels && (
          <Label at={[w / 2, h / 2 - 0.2, zf]} side="right">
            Écran d&apos;origine<small>Super Retina, True Tone actif</small>
          </Label>
        )}
      </Part>
      <Part to={[0.16, 0.08, 1.05]} delay={0.05}>
        <mesh geometry={frontGlass} material={MAT.glass} position={[0, 0, zf + 0.006]} />
        {labels && (
          <Label at={[-w / 2, h / 2 - 0.1, zf]} side="left">
            Verre avant<small>sans rayure, contrôlé</small>
          </Label>
        )}
      </Part>

      {/* Intérieur : batterie, carte mère, bobine */}
      <Hidden>
        <Part to={[-0.06, -0.03, -0.42]} delay={0.4}>
          <group position={[0, -0.18, -zf + 0.02]}>
            <RoundedBox args={[w * 0.78, h * 0.5, 0.03]} radius={0.02} smoothness={3} material={MAT.battery} />
            <mesh material={MAT.batteryLabel} position={[0, 0, -0.016]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[w * 0.6, h * 0.22]} />
            </mesh>
            {labels && (
              <Label at={[-w * 0.4, 0, 0]} side="left">
                Batterie<small>santé mesurée et affichée</small>
              </Label>
            )}
          </group>
        </Part>
        <Part to={[-0.12, -0.06, -0.78]} delay={0.3}>
          <group position={[0, h * 0.27, -zf + 0.02]}>
            <RoundedBox args={[w * 0.86, h * 0.36, 0.012]} radius={0.01} smoothness={2} material={MAT.pcb} />
            <mesh material={MAT.chipLid} position={[0.08, 0.02, -0.012]}>
              <boxGeometry args={[0.2, 0.2, 0.012]} />
            </mesh>
            <mesh material={MAT.chip} position={[-0.17, 0.12, -0.01]}>
              <boxGeometry args={[0.12, 0.08, 0.01]} />
            </mesh>
            <mesh material={MAT.chip} position={[-0.17, -0.06, -0.01]}>
              <boxGeometry args={[0.1, 0.12, 0.01]} />
            </mesh>
            <mesh material={MAT.shield} position={[0.2, -0.16, -0.01]}>
              <boxGeometry args={[0.16, 0.08, 0.008]} />
            </mesh>
            {labels && (
              <Label at={[w * 0.43, 0.1, 0]} side="right">
                Carte mère<small>IMEI et numéro de série vérifiés</small>
              </Label>
            )}
          </group>
        </Part>
        <Part to={[-0.18, -0.09, -1.1]} delay={0.18}>
          <group position={[0, -0.12, -zf + 0.01]}>
            <mesh material={MAT.copper}>
              <torusGeometry args={[0.2, 0.024, 16, 64]} />
            </mesh>
            <mesh material={MAT.copper}>
              <torusGeometry args={[0.15, 0.02, 16, 64]} />
            </mesh>
            <mesh material={MAT.black}>
              <circleGeometry args={[0.13, 48]} />
            </mesh>
            {labels && (
              <Label at={[-0.22, 0, 0]} side="left">
                Bobine MagSafe<small>recharge sans fil testée</small>
              </Label>
            )}
          </group>
        </Part>
      </Hidden>

      {/* Dos en verre + module photo */}
      <Part to={[-0.24, -0.12, -1.45]} delay={0}>
        <mesh geometry={backGeo} material={f.back} position={[0, 0, -zf - 0.001]} rotation={[0, Math.PI, 0]} />
        {labels && (
          <Label at={[-w / 2, -0.3, -zf]} side="left">
            Dos en verre<small>finition d&apos;origine</small>
          </Label>
        )}
        <Part to={[-0.06, 0.16, -0.35]} delay={0.25}>
          <CameraBlock camera={camera} w={w} h={h} z={-zf} finish={f} />
          {labels && (
            <Label at={[w / 2, h / 2 - 0.18, -zf]} side="right">
              Module photo<small>capteurs d&apos;origine</small>
            </Label>
          )}
        </Part>
      </Part>
    </group>
  );
}

function CameraBlock({ camera, w, h, z, finish }: { camera: IPhoneProps["camera"]; w: number; h: number; z: number; finish: ReturnType<typeof useFinish> }) {
  const ring = finish.dark ? MAT.lensRing : MAT.lensRingLight;
  if (camera === "plateau" || camera === "plateau-solo") {
    const ph = camera === "plateau" ? 0.4 : 0.2;
    const solo = camera === "plateau-solo";
    return (
      <group position={[0, h / 2 - ph / 2 - 0.05, z]}>
        <RoundedBox args={[w - 0.05, ph, 0.04]} radius={0.018} smoothness={4} position={[0, 0, -0.02]} material={finish.plateau} />
        {solo ? (
          <>
            <group position={[w / 2 - 0.13, 0, -0.04]}>
              <Lens r={0.06} ring={ring} />
            </group>
            <group position={[0.02, 0, -0.04]}>
              <Flash r={0.018} />
            </group>
          </>
        ) : (
          <>
            <group position={[w / 2 - 0.12, 0.08, -0.04]}>
              <Lens r={0.066} ring={ring} />
            </group>
            <group position={[w / 2 - 0.12, -0.09, -0.04]}>
              <Lens r={0.066} ring={ring} />
            </group>
            <group position={[w / 2 - 0.27, 0, -0.04]}>
              <Lens r={0.066} ring={ring} />
            </group>
            <group position={[-w / 2 + 0.12, 0.07, -0.042]}>
              <Flash r={0.024} />
            </group>
            <mesh material={MAT.lensGlass} position={[-w / 2 + 0.12, -0.07, -0.042]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.022, 0.022, 0.006, 24]} />
            </mesh>
          </>
        )}
      </group>
    );
  }
  if (camera === "solo") {
    return (
      <group position={[w / 2 - 0.12, h / 2 - 0.12, z]}>
        <Lens r={0.058} ring={ring} z={-0.012} />
        <group position={[0, -0.12, -0.004]}>
          <Flash r={0.018} />
        </group>
      </group>
    );
  }
  const trio = camera === "trio";
  const s = trio ? 0.34 : 0.3;
  return (
    <group position={[w / 2 - s / 2 - 0.04, h / 2 - s / 2 - 0.04, z]}>
      <RoundedBox args={[s, s, 0.022]} radius={0.07} smoothness={5} position={[0, 0, -0.011]} material={finish.plateau} />
      {trio ? (
        <>
          <group position={[0.07, 0.075, -0.024]}>
            <Lens r={0.062} ring={ring} />
          </group>
          <group position={[0.07, -0.075, -0.024]}>
            <Lens r={0.062} ring={ring} />
          </group>
          <group position={[-0.075, 0, -0.024]}>
            <Lens r={0.062} ring={ring} />
          </group>
          <group position={[-0.085, 0.1, -0.024]}>
            <Flash r={0.02} />
          </group>
        </>
      ) : (
        <>
          <group position={[0.06, 0.065, -0.024]}>
            <Lens r={0.058} ring={ring} />
          </group>
          <group position={[-0.06, -0.065, -0.024]}>
            <Lens r={0.058} ring={ring} />
          </group>
          <group position={[-0.07, 0.08, -0.024]}>
            <Flash r={0.018} />
          </group>
        </>
      )}
    </group>
  );
}

/* ---------- MacBook ---------- */

export function MacBook({ hex, taille = "13", open = 1.95, labels }: { hex: string; taille?: "13" | "16"; open?: number; labels?: boolean }) {
  const W = taille === "16" ? 2.5 : 2.2;
  const D = taille === "16" ? 1.72 : 1.52;
  const f = useFinish(hex);
  const alu = f.frame;
  const keys = useMemo(() => {
    const out: [number, number, number, number][] = [];
    const cols = 14;
    const kw = (W * 0.82) / cols;
    for (let row = 0; row < 6; row++) {
      for (let c = 0; c < cols; c++) {
        if (row === 5 && c > 3 && c < 9) {
          if (c === 4) out.push([-W * 0.41 + kw * 4 + kw * 2.5, -0.02 - row * kw * 0.92, kw * 4.6, kw * 0.78]);
          continue;
        }
        out.push([-W * 0.41 + kw * (c + 0.5), -0.02 - row * kw * 0.92, kw * 0.82, row === 0 ? kw * 0.45 : kw * 0.78]);
      }
    }
    return out;
  }, [W]);
  const lid = useRef<THREE.Group>(null);
  const ex = useContext(ExplodeCtx);
  useFrame(() => {
    if (!lid.current) return;
    const e = seg(ex?.current ?? 0, 0, 0.6);
    lid.current.rotation.x = -(open + (2.4 - open) * e);
  });

  return (
    <group position={[0, -0.1, 0]}>
      {/* Coque inférieure */}
      <RoundedBox args={[W, 0.024, D]} radius={0.011} smoothness={3} position={[0, 0.012, 0]} material={alu} />
      <Hidden>
        <Part to={[0, 0.32, 0]} delay={0.35}>
          <group position={[0, 0.03, 0.12]}>
            {[-1, 0, 1].map((i) => (
              <group key={i}>
                <RoundedBox args={[W * 0.2, 0.018, D * 0.42]} radius={0.008} smoothness={2} position={[i * W * 0.22, 0, -0.02]} material={MAT.battery} />
                <mesh material={MAT.batteryLabel} position={[i * W * 0.22, 0.0095, -0.02]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[W * 0.14, D * 0.2]} />
                </mesh>
              </group>
            ))}
            {labels && (
              <Label at={[W * 0.36, 0, 0]} side="right">
                Batterie<small>nombre de cycles vérifié</small>
              </Label>
            )}
          </group>
        </Part>
        <Part to={[0, 0.6, 0]} delay={0.22}>
          <group position={[0, 0.03, -D * 0.3]}>
            <RoundedBox args={[W * 0.5, 0.012, D * 0.22]} radius={0.006} smoothness={2} material={MAT.pcb} />
            <mesh material={MAT.chipLid} position={[0, 0.012, 0]}>
              <boxGeometry args={[0.24, 0.012, 0.2]} />
            </mesh>
            <mesh material={MAT.steel} position={[W * 0.18, 0.012, 0]}>
              <cylinderGeometry args={[0.1, 0.1, 0.012, 32]} />
            </mesh>
            {labels && (
              <Label at={[-W * 0.25, 0, 0]} side="left">
                Puce Apple M<small>configuration contrôlée</small>
              </Label>
            )}
          </group>
        </Part>
      </Hidden>
      {/* Coque supérieure + clavier */}
      <Part to={[0, 0.95, 0.05]} delay={0.08}>
        <group position={[0, 0.036, 0]}>
          <RoundedBox args={[W, 0.024, D]} radius={0.011} smoothness={3} material={alu} />
          <group position={[0, 0.0125, -D * 0.08]}>
            <mesh material={MAT.keys} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -0.02]}>
              <planeGeometry args={[W * 0.86, D * 0.44]} />
            </mesh>
            {keys.map(([x, y, kw, kh], i) => (
              <mesh key={i} material={MAT.black} position={[x, 0.004, -y - D * 0.2]}>
                <boxGeometry args={[kw, 0.006, kh]} />
              </mesh>
            ))}
          </group>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.0126, D * 0.3]}>
            <planeGeometry args={[W * 0.36, D * 0.3]} />
            <meshPhysicalMaterial color={f.dark ? "#3a3d45" : "#d9dbe0"} roughness={0.35} metalness={0.4} clearcoat={0.6} />
          </mesh>
          {labels && (
            <Label at={[W / 2, 0, 0]} side="right">
              Clavier et trackpad<small>chaque touche testée</small>
            </Label>
          )}
        </group>
      </Part>
      {/* Écran sur charnière */}
      <Part to={[0, 1.25, -0.25]} delay={0}>
        <group position={[0, 0.048, -D / 2 + 0.01]}>
          <group ref={lid} rotation={[-open, 0, 0]}>
            <group position={[0, 0, D / 2 - 0.01]} rotation={[Math.PI / 2, 0, 0]}>
              <RoundedBox args={[W, D, 0.022]} radius={0.01} smoothness={3} position={[0, 0, -0.011]} material={alu} />
              <mesh position={[0, 0, 0.0006]}>
                <shapeGeometry args={[roundedRectShape(W - 0.04, D - 0.04, 0.03)]} />
                <meshStandardMaterial color="#060608" roughness={0.2} />
              </mesh>
              <Screen w={W - 0.12} h={D - 0.12} r={0.02} kind="wide" z={0.0012} />
              <mesh position={[0, D / 2 - 0.045, 0.0018]}>
                <shapeGeometry args={[roundedRectShape(0.26, 0.06, 0.02)]} />
                <meshStandardMaterial color="#060608" />
              </mesh>
            </group>
          </group>
          {labels && (
            <Label at={[-W / 2, 0.8, 0]} side="left">
              Écran Liquid Retina<small>pixels et luminosité testés</small>
            </Label>
          )}
        </group>
      </Part>
    </group>
  );
}

/* ---------- iPad ---------- */

export function IPad({ hex, pro, labels }: { hex: string; pro?: boolean; labels?: boolean }) {
  const w = 1.5;
  const h = 2.08;
  const d = pro ? 0.04 : 0.055;
  const f = useFinish(hex);
  const body = useRoundedSlab(w, h, 0.11, d, 0.01);
  const back = useRoundedPlane(w - 0.012, h - 0.012, 0.1);
  const bezel = useRoundedPlane(w - 0.008, h - 0.008, 0.104);
  return (
    <group>
      <mesh geometry={body} material={f.frame} />
      <Part to={[0.08, 0.04, 0.7]}>
        <mesh geometry={bezel} material={MAT.screenOff} position={[0, 0, d / 2 + 0.001]} />
        <Screen w={w - 0.1} h={h - 0.1} r={0.06} kind="wide" z={d / 2 + 0.002} />
        {labels && (
          <Label at={[w / 2, 0.6, d / 2]} side="right">
            Écran<small>tactile testé sur toute la surface</small>
          </Label>
        )}
      </Part>
      <Hidden>
        <Part to={[-0.04, -0.02, -0.5]} delay={0.35}>
          <group position={[0, -0.1, -d / 2 + 0.01]}>
            {[-1, 1].map((i) => (
              <RoundedBox key={i} args={[w * 0.4, h * 0.6, 0.014]} radius={0.01} smoothness={2} position={[i * w * 0.22, 0, 0]} material={MAT.battery} />
            ))}
            {labels && (
              <Label at={[-w * 0.45, 0, 0]} side="left">
                Batterie<small>cycles contrôlés</small>
              </Label>
            )}
          </group>
        </Part>
        <Part to={[-0.08, -0.04, -0.85]} delay={0.22}>
          <group position={[0, h * 0.36, -d / 2 + 0.01]}>
            <RoundedBox args={[w * 0.85, h * 0.14, 0.01]} radius={0.008} smoothness={2} material={MAT.pcb} />
            <mesh material={MAT.chipLid} position={[0, 0, -0.01]}>
              <boxGeometry args={[0.2, 0.16, 0.01]} />
            </mesh>
          </group>
        </Part>
      </Hidden>
      <Part to={[-0.12, -0.06, -1.2]} delay={0}>
        <mesh geometry={back} material={f.frame} position={[0, 0, -d / 2 - 0.001]} rotation={[0, Math.PI, 0]} />
        <group position={[w / 2 - 0.14, h / 2 - 0.14, -d / 2]}>
          {pro ? (
            <>
              <RoundedBox args={[0.2, 0.32, 0.016]} radius={0.06} smoothness={4} position={[0, -0.06, -0.008]} material={MAT.lensRing} />
              <group position={[0, 0, -0.018]}>
                <Lens r={0.05} />
              </group>
              <group position={[0, -0.13, -0.018]}>
                <Flash r={0.016} />
              </group>
            </>
          ) : (
            <Lens r={0.05} ring={f.dark ? MAT.lensRing : MAT.lensRingLight} z={-0.01} />
          )}
        </group>
      </Part>
    </group>
  );
}

/* ---------- Apple Watch ---------- */

export function Watch({ hex, labels }: { hex: string; labels?: boolean }) {
  const f = useFinish(hex);
  const w = 0.44;
  const h = 0.52;
  const d = 0.1;
  const body = useRoundedSlab(w, h, 0.12, d, 0.03);
  const band = useMemo(() => new THREE.MeshStandardMaterial({ color: new THREE.Color(hex).offsetHSL(0, -0.05, -0.12), roughness: 0.85 }), [hex]);
  return (
    <group>
      <mesh geometry={body} material={f.frame} />
      <mesh material={f.frame} position={[w / 2 + 0.012, 0.08, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.038, 0.038, 0.035, 32]} />
      </mesh>
      <mesh material={f.frame} position={[w / 2 + 0.004, -0.09, 0]}>
        <boxGeometry args={[0.012, 0.13, 0.03]} />
      </mesh>
      <Part to={[0, 0, 0.45]}>
        <mesh material={MAT.screenOff} position={[0, 0, d / 2 + 0.001]}>
          <shapeGeometry args={[roundedRectShape(w - 0.03, h - 0.03, 0.1)]} />
        </mesh>
        <Screen w={w - 0.07} h={h - 0.07} r={0.08} kind="watch" z={d / 2 + 0.002} />
        {labels && (
          <Label at={[w / 2, 0.15, 0.05]} side="right">
            Écran toujours allumé<small>vérifié pixel par pixel</small>
          </Label>
        )}
      </Part>
      <Hidden>
        <Part to={[0, 0, -0.3]} delay={0.3}>
          <RoundedBox args={[w * 0.7, h * 0.6, 0.03]} radius={0.04} smoothness={3} material={MAT.battery} />
          {labels && (
            <Label at={[-w * 0.4, 0, 0]} side="left">
              Batterie<small>capacité maximale contrôlée</small>
            </Label>
          )}
        </Part>
      </Hidden>
      <Part to={[0, 0, -0.6]} delay={0.05}>
        <mesh material={MAT.black} position={[0, 0, -d / 2 - 0.005]} scale={[1, 1, 0.25]}>
          <sphereGeometry args={[0.17, 40, 20]} />
        </mesh>
        <mesh material={MAT.lensGlass} position={[0, 0, -d / 2 - 0.045]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.004, 32]} />
        </mesh>
        {labels && (
          <Label at={[w * 0.3, -0.1, -0.1]} side="right">
            Capteurs santé<small>ECG et fréquence cardiaque</small>
          </Label>
        )}
      </Part>
      <Part to={[0, 0.35, -0.1]} delay={0.2}>
        <group position={[0, h / 2 + 0.3, -0.03]} rotation={[0.25, 0, 0]}>
          <RoundedBox args={[0.34, 0.62, 0.035]} radius={0.016} smoothness={3} material={band} />
        </group>
      </Part>
      <Part to={[0, -0.35, -0.1]} delay={0.2}>
        <group position={[0, -h / 2 - 0.3, -0.03]} rotation={[-0.25, 0, 0]}>
          <RoundedBox args={[0.34, 0.62, 0.035]} radius={0.016} smoothness={3} material={band} />
        </group>
      </Part>
    </group>
  );
}

/* ---------- AirPods ---------- */

function Earbud({ pro, flip = 1 }: { pro?: boolean; flip?: number }) {
  return (
    <group scale={[flip, 1, 1]}>
      <mesh material={MAT.white} position={[0, 0.03, 0]} scale={[1, 1.05, 0.95]}>
        <sphereGeometry args={[0.1, 40, 24]} />
      </mesh>
      {pro && (
        <mesh position={[-0.06, 0.05, 0.05]} scale={[0.8, 0.8, 0.9]}>
          <sphereGeometry args={[0.07, 32, 20]} />
          <meshStandardMaterial color="#e9e9e6" roughness={0.9} />
        </mesh>
      )}
      <mesh material={MAT.white} position={[0.02, pro ? -0.12 : -0.17, 0]}>
        <capsuleGeometry args={[0.034, pro ? 0.16 : 0.26, 8, 20]} />
      </mesh>
      <mesh material={MAT.mesh} position={[0.065, 0.05, 0.03]} rotation={[0, Math.PI / 2, 0]}>
        <circleGeometry args={[0.025, 20]} />
      </mesh>
    </group>
  );
}

function useCaseHalf(w: number, h: number, d: number, top: boolean) {
  return useMemo(() => {
    const r = Math.min(0.16, h * 0.9);
    const b = 0.045;
    const shape = cornerRectShape(w - b * 2, h - b, top ? [r, r, 0.004, 0.004] : [0.004, 0.004, r, r]);
    const g = new THREE.ExtrudeGeometry(shape, { depth: d - b * 2, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 8, curveSegments: 24 });
    g.translate(0, top ? b / 2 : -b / 2, -(d - b * 2) / 2);
    return g;
  }, [w, h, d, top]);
}

export function AirPods({ pro, labels }: { pro?: boolean; labels?: boolean }) {
  const w = pro ? 0.62 : 0.56;
  const h = pro ? 0.48 : 0.5;
  const dd = 0.24;
  const hb = h * 0.7;
  const ht = h - hb;
  const bottom = useCaseHalf(w, hb, dd, false);
  const topGeo = useCaseHalf(w, ht, dd, true);
  const lid = useRef<THREE.Group>(null);
  const ex = useContext(ExplodeCtx);
  useFrame(() => {
    if (lid.current) lid.current.rotation.x = -1.95 * seg(ex?.current ?? 0, 0, 0.45);
  });
  const seam = -h / 2 + hb;
  return (
    <group position={[0, -0.12, 0]}>
      <mesh geometry={bottom} material={MAT.white} position={[0, -h / 2 + hb / 2, 0]} />
      <mesh position={[0, -h / 2 + hb * 0.45, dd / 2 + 0.001]}>
        <circleGeometry args={[0.011, 20]} />
        <meshBasicMaterial color="#9be89b" />
      </mesh>
      {/* couvercle sur charnière arrière */}
      <group position={[0, seam, -dd / 2]}>
        <group ref={lid}>
          <mesh geometry={topGeo} material={MAT.white} position={[0, ht / 2, dd / 2]} />
        </group>
      </group>
      <Hidden from={0.15}>
        <Part to={[-0.42, 0.75, 0.15]} rot={[0.2, 0.6, 0.35]} delay={0.3}>
          <group position={[-0.1, 0.05, 0]}>
            <Earbud pro={pro} flip={-1} />
          </group>
        </Part>
        <Part to={[0.42, 0.75, 0.15]} rot={[0.2, -0.6, -0.35]} delay={0.35}>
          <group position={[0.1, 0.05, 0]}>
            <Earbud pro={pro} />
          </group>
          {labels && (
            <Label at={[0.25, 0.1, 0]} side="right">
              {pro ? "Réduction de bruit active" : "Son spatial"}
              <small>micros et capteurs testés</small>
            </Label>
          )}
        </Part>
      </Hidden>
      {labels && (
        <Label at={[-w / 2, -0.15, 0]} side="left">
          Boîtier de charge<small>USB-C, numéro de série vérifié</small>
        </Label>
      )}
    </group>
  );
}

/* ---------- Souris ---------- */

export function Souris({ hex, labels }: { hex: string; labels?: boolean }) {
  const f = useFinish(hex);
  return (
    <group rotation={[0.5, 0, 0]}>
      <mesh material={MAT.steel} position={[0, -0.01, 0]} scale={[0.32, 0.025, 0.6]}>
        <sphereGeometry args={[1, 48, 24]} />
      </mesh>
      <Hidden>
        <Part to={[0, 0.25, 0]} delay={0.3}>
          <RoundedBox args={[0.3, 0.03, 0.5]} radius={0.012} smoothness={2} material={MAT.pcb} />
          <RoundedBox args={[0.12, 0.04, 0.3]} radius={0.012} smoothness={2} position={[0, 0.035, 0.02]} material={MAT.battery} />
        </Part>
      </Hidden>
      <Part to={[0, 0.6, 0]} delay={0}>
        <mesh position={[0, 0.0, 0]} scale={[0.33, 0.17, 0.61]}>
          <sphereGeometry args={[1, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial color={f.back.color} roughness={0.15} clearcoat={1} clearcoatRoughness={0.05} />
        </mesh>
        {labels && (
          <Label at={[0.33, 0, 0]} side="right">
            Surface Multi-Touch<small>gestes testés</small>
          </Label>
        )}
      </Part>
    </group>
  );
}

/* ---------- aiguillage ---------- */

export function Device({ v, hex, couleur, labels }: { v: Visuel3D; hex: string; couleur?: string; labels?: boolean }) {
  const titanium = !!couleur && /titane/i.test(couleur);
  switch (v.type) {
    case "iphone":
      return <IPhone hex={hex} camera={v.camera} taille={v.taille} titanium={titanium} labels={labels} />;
    case "macbook":
      return <MacBook hex={hex} taille={v.taille} labels={labels} />;
    case "ipad":
      return <IPad hex={hex} pro={v.pro} labels={labels} />;
    case "watch":
      return <Watch hex={hex} labels={labels} />;
    case "airpods":
      return <AirPods pro={v.pro} labels={labels} />;
    case "souris":
      return <Souris hex={hex} labels={labels} />;
  }
}
