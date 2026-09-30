"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { heroInput } from "./hero-input";

// Logo artwork is drawn on a 1024px canvas; map it to world units around its visual center.
const S = 1 / 190;
const p = (x: number, y: number): [number, number] => [(x - 510) * S, -(y - 512) * S];

function leftLeafShape() {
  const s = new THREE.Shape();
  s.moveTo(...p(173, 232));
  s.lineTo(...p(268, 233));
  s.bezierCurveTo(...p(400, 240), ...p(490, 330), ...p(497, 470));
  s.lineTo(...p(497, 600));
  s.bezierCurveTo(...p(488, 575), ...p(460, 568), ...p(410, 566));
  s.bezierCurveTo(...p(310, 555), ...p(255, 480), ...p(245, 390));
  s.bezierCurveTo(...p(238, 320), ...p(215, 270), ...p(173, 232));
  return s;
}

function rightLeafShape() {
  const s = new THREE.Shape();
  s.moveTo(...p(483, 793));
  s.lineTo(...p(483, 640));
  s.bezierCurveTo(...p(483, 560), ...p(560, 478), ...p(665, 477));
  s.lineTo(...p(845, 477));
  s.bezierCurveTo(...p(790, 510), ...p(760, 570), ...p(735, 625));
  s.bezierCurveTo(...p(690, 730), ...p(610, 793), ...p(483, 793));
  return s;
}

// Bakes the logo's blue → violet → pink gradient into vertex colors.
function useLeafGeometry(shape: THREE.Shape, from: string, to: string, tilt: number) {
  return useMemo(() => {
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.05,
      bevelSegments: 8,
      curveSegments: 48,
    });
    geo.center();
    geo.computeBoundingBox();
    const box = geo.boundingBox!;
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const a = new THREE.Color(from);
    const b = new THREE.Color(to);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const tx = (pos.getX(i) - box.min.x) / (box.max.x - box.min.x);
      const ty = (pos.getY(i) - box.min.y) / (box.max.y - box.min.y);
      const t = THREE.MathUtils.clamp(tx * (1 - tilt) + ty * tilt, 0, 1);
      c.copy(a).lerp(b, t);
      colors.set([c.r, c.g, c.b], i * 3);
    }
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [shape, from, to, tilt]);
}

function Logo({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const left = useRef<THREE.Mesh>(null);
  const right = useRef<THREE.Mesh>(null);
  const spinAngle = useRef(0);

  const leftShape = useMemo(() => leftLeafShape(), []);
  const rightShape = useMemo(() => rightLeafShape(), []);
  const leftGeo = useLeafGeometry(leftShape, "#3b7bff", "#7c4dff", 0.25);
  const rightGeo = useLeafGeometry(rightShape, "#4a9dff", "#f472f6", 0.45);

  // The centered geometries lose their relative offset; restore it from the artwork.
  const leftOffset = useMemo(() => {
    const box = new THREE.Box2().setFromPoints(leftShape.getPoints(64));
    return box.getCenter(new THREE.Vector2());
  }, [leftShape]);
  const rightOffset = useMemo(() => {
    const box = new THREE.Box2().setFromPoints(rightShape.getPoints(64));
    return box.getCenter(new THREE.Vector2());
  }, [rightShape]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g || !left.current || !right.current) return;
    const t = state.clock.elapsedTime;
    const scroll = heroInput.scroll;

    // Drag spin with inertia; once released it settles back to the nearest full turn
    // so the mark always comes to rest facing the viewer.
    spinAngle.current += heroInput.spin;
    if (!heroInput.dragging) {
      heroInput.spin *= 0.94;
      if (Math.abs(heroInput.spin) < 0.01) {
        const rest = Math.round(spinAngle.current / (Math.PI * 2)) * Math.PI * 2;
        spinAngle.current = THREE.MathUtils.damp(spinAngle.current, rest, 2.5, delta);
      }
    }
    const sway = reduced ? 0 : Math.sin(t * 0.45) * 0.32;

    const targetY = spinAngle.current - 0.25 + sway + heroInput.x * 0.45 + scroll * Math.PI * 0.9;
    const targetX = -heroInput.y * 0.35 + scroll * 0.6;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 6, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 6, delta);
    g.position.y = THREE.MathUtils.damp(g.position.y, scroll * 1.6, 5, delta);
    const scale = 1 - scroll * 0.25;
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, scale, 5, delta));

    // Leaves drift apart as the hero scrolls away, and breathe slightly at rest
    const spread = scroll * 1.1 + (reduced ? 0 : Math.sin(t * 0.8) * 0.03);
    left.current.position.set(leftOffset.x - spread * 0.7, leftOffset.y + spread * 0.5, spread * 0.6);
    right.current.position.set(rightOffset.x + spread * 0.7, rightOffset.y - spread * 0.5, -spread * 0.6);
    left.current.rotation.z = spread * 0.35;
    right.current.rotation.z = -spread * 0.35;
  });

  const material = (
    <meshPhysicalMaterial
      vertexColors
      roughness={0.18}
      metalness={0.15}
      clearcoat={1}
      clearcoatRoughness={0.08}
      iridescence={0.7}
      iridescenceIOR={1.4}
      envMapIntensity={1.4}
    />
  );

  return (
    <group ref={group}>
      <mesh ref={left} geometry={leftGeo}>
        {material}
      </mesh>
      <mesh ref={right} geometry={rightGeo}>
        {material}
      </mesh>
    </group>
  );
}

// Deterministic PRNG so the dust field is pure and identical between renders
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Dust({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const random = mulberry32(7);
    const palette = ["#3b7bff", "#7c4dff", "#a855f7", "#f472f6"].map((c) => new THREE.Color(c));
    for (let i = 0; i < count; i++) {
      // Spherical shell, denser toward the middle radius
      const r = 3.2 + Math.pow(random(), 0.6) * 6;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      pos.set([r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi) - 2], i * 3);
      const c = palette[i % palette.length];
      col.set([c.r, c.g, c.b], i * 3);
    }
    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    const pts = points.current;
    if (!pts) return;
    pts.rotation.y += delta * 0.02;
    pts.rotation.x = THREE.MathUtils.damp(pts.rotation.x, heroInput.y * 0.12, 3, delta);
    pts.position.x = THREE.MathUtils.damp(pts.position.x, heroInput.x * 0.4, 3, delta);
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} vertexColors transparent opacity={0.8} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function HeroScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // This module only ever loads client-side (dynamic import with ssr: false)
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [small] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapper} className="absolute inset-0">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, small ? 1.5 : 1.75]}
        camera={{ position: [0, 0, small ? 10 : 8.2], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[3, 4, 5]} intensity={1.2} />
        <Float speed={reduced ? 0 : 1.4} rotationIntensity={0.25} floatIntensity={0.6}>
          <group position={[small ? 0.15 : 2.6, small ? 1.75 : 0.05, 0]} scale={small ? 0.6 : 0.76}>
            <Logo reduced={reduced} />
          </group>
        </Float>
        <Dust count={small ? 500 : 1200} />
        <Environment resolution={512}>
          <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 5, -4]} scale={[10, 2, 1]} />
          <Lightformer form="rect" intensity={4} color="#6d7cff" position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} />
          <Lightformer form="rect" intensity={4} color="#f472f6" position={[5, -1, 2]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} />
          <Lightformer form="ring" intensity={2} color="#a855f7" position={[0, 0, 6]} scale={3} />
        </Environment>
      </Canvas>
    </div>
  );
}
