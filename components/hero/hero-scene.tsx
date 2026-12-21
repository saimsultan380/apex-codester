"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function hash(index: number, salt: number) {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function makeField(count: number, radius: number, accentBias: number) {
  const base = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const colors = new Float32Array(count * 3);
  const accent = new THREE.Color("#6D5EF8");
  const paper = new THREE.Color("#F4F5F7");
  for (let i = 0; i < count; i += 1) {
    const theta = hash(i, 1) * Math.PI * 2;
    const phi = Math.acos(2 * hash(i, 2) - 1);
    const shell = radius + (hash(i, 3) - 0.5) * 0.12;
    base[i * 3] = shell * Math.sin(phi) * Math.cos(theta);
    base[i * 3 + 1] = shell * Math.sin(phi) * Math.sin(theta);
    base[i * 3 + 2] = shell * Math.cos(phi);
    phases[i] = hash(i, 5);
    const color = hash(i, 4) > accentBias ? accent : paper;
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(base.slice(), 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return { base, phases, geometry };
}

function Dust({
  count,
  radius,
  size,
  opacity,
  speed,
  accentBias,
}: {
  count: number;
  radius: number;
  size: number;
  opacity: number;
  speed: number;
  accentBias: number;
}) {
  const points = useRef<THREE.Points>(null);
  const field = useMemo(
    () => makeField(count, radius, accentBias),
    [count, radius, accentBias],
  );

  useEffect(() => {
    return () => field.geometry.dispose();
  }, [field]);

  useFrame(({ clock }) => {
    const mesh = points.current;
    if (!mesh) return;
    const time = clock.elapsedTime;
    mesh.rotation.y = time * 0.045;
    mesh.rotation.z = Math.sin(time * 0.25) * 0.04;
    const breathe = 1 + Math.sin(time * speed) * 0.025;
    mesh.scale.setScalar(breathe);
  });

  return (
    <points ref={points} geometry={field.geometry}>
      <pointsMaterial
        size={size}
        vertexColors
        transparent
        opacity={opacity}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

function Rings() {
  const group = useRef<THREE.Group>(null);
  const geometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const steps = 160;
    for (let i = 0; i <= steps; i += 1) {
      const angle = (i / steps) * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(angle) * 1.7, Math.sin(angle) * 1.7, 0));
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const time = clock.elapsedTime;
    group.current.rotation.x = 0.7 + Math.sin(time * 0.25) * 0.08;
    group.current.rotation.y = time * 0.12;
  });

  return (
    <group ref={group}>
      <lineLoop geometry={geometry}>
        <lineBasicMaterial color="#F4F5F7" transparent opacity={0.28} />
      </lineLoop>
      <lineLoop geometry={geometry} rotation={[Math.PI / 2.4, 0.4, 0.2]} scale={0.72}>
        <lineBasicMaterial color="#6D5EF8" transparent opacity={0.55} />
      </lineLoop>
    </group>
  );
}

function Orb({ count, mobile }: { count: number; mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const intro = useRef(0);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, delta) => {
    const mesh = group.current;
    if (!mesh || document.hidden) return;
    const step = Math.min(delta, 0.05);
    intro.current = Math.min(1, intro.current + step * 0.85);
    const reveal = 1 - (1 - intro.current) ** 3;
    const scale = 0.86 + reveal * 0.14;
    mesh.scale.setScalar(scale);
    const restX = mobile ? 0 : 1.55;
    mesh.position.x = THREE.MathUtils.damp(mesh.position.x, restX + pointer.current.x * 0.22, 2.4, step);
    mesh.position.y = THREE.MathUtils.damp(
      mesh.position.y,
      (mobile ? 0.45 : 0.02) + pointer.current.y * 0.16,
      2.4,
      step,
    );
    mesh.rotation.y = THREE.MathUtils.damp(mesh.rotation.y, pointer.current.x * 0.35, 2.2, step);
    mesh.rotation.x = THREE.MathUtils.damp(mesh.rotation.x, pointer.current.y * 0.22, 2.2, step);
  });

  const core = mobile ? Math.round(count * 0.45) : Math.round(count * 0.55);

  return (
    <group ref={group} position={[mobile ? 0 : 1.55, mobile ? 0.45 : 0.02, 0]}>
      <Dust count={count} radius={1.72} size={mobile ? 0.03 : 0.02} opacity={0.9} speed={0.55} accentBias={0.86} />
      <Dust count={core} radius={0.95} size={mobile ? 0.026 : 0.016} opacity={0.55} speed={0.85} accentBias={0.7} />
      {mobile ? null : <Rings />}
    </group>
  );
}

export default function HeroScene({
  count,
  mobile,
  active = true,
}: {
  count: number;
  mobile: boolean;
  active?: boolean;
}) {
  return (
    <Canvas
      className="hero-scene absolute inset-0"
      dpr={[1, 1.25]}
      camera={{ position: [0, 0, mobile ? 6.5 : 5.15], fov: 36 }}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      }}
      frameloop={active ? "always" : "never"}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.NoToneMapping;
      }}
    >
      <Orb count={count} mobile={mobile} />
    </Canvas>
  );
}
