import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Full-page holographic backdrop.
 * Sits fixed behind every section so it stays visible while scrolling.
 * - Large wireframe globe, off-center, slowly rotating
 * - Drifting starfield / data-point particles across the whole viewport
 * - Subtle mouse parallax on both layers
 */

function DriftingParticles({ mouse }) {
  const ref = useRef();
  const count = 700;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 26;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14 - 4;
    }
    return arr;
  }, []);

  const colors = useMemo(() => {
    const palette = [
      new THREE.Color("#10B981"),
      new THREE.Color("#22D3EE"),
      new THREE.Color("#F59E0B"),
    ];
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const c = palette[i % palette.length];
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.015;
    ref.current.position.x += (mouse.current.x * 0.4 - ref.current.position.x) * 0.01;
    ref.current.position.y += (-mouse.current.y * 0.3 - ref.current.position.y) * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.045} vertexColors transparent opacity={0.65} sizeAttenuation />
    </points>
  );
}

function GlobeMesh({ mouse }) {
  const groupRef = useRef();
  const coreRef = useRef();
  const ring1 = useRef();
  const ring2 = useRef();

  const wireGeo = useMemo(() => new THREE.SphereGeometry(2.4, 30, 22), []);

  const pointsGeo = useMemo(() => {
    const count = 300;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      const r = 2.45;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
      const targetX = mouse.current.y * 0.25;
      const targetZ = mouse.current.x * 0.12;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.03;
      groupRef.current.rotation.z += (targetZ - groupRef.current.rotation.z) * 0.03;
    }
    if (coreRef.current) coreRef.current.rotation.y -= delta * 0.15;
    if (ring1.current) ring1.current.rotation.z += delta * 0.1;
    if (ring2.current) ring2.current.rotation.x += delta * 0.07;
  });

  return (
    <group ref={groupRef} position={[5.2, 0.6, -3]}>
      <mesh geometry={wireGeo}>
        <meshBasicMaterial color={"#10B981"} wireframe transparent opacity={0.22} />
      </mesh>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color={"#22D3EE"} wireframe transparent opacity={0.25} />
      </mesh>
      <points geometry={pointsGeo}>
        <pointsMaterial color={"#F59E0B"} size={0.035} sizeAttenuation transparent opacity={0.75} />
      </points>
      <mesh ref={ring1} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[3.05, 0.005, 8, 128]} />
        <meshBasicMaterial color={"#22D3EE"} transparent opacity={0.3} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[3.4, 0.004, 8, 128]} />
        <meshBasicMaterial color={"#10B981"} transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

function ParallaxCamera({ mouse }) {
  const { camera } = useThree();
  useFrame(() => {
    camera.position.x += (mouse.current.x * 0.5 - camera.position.x) * 0.02;
    camera.position.y += (-mouse.current.y * 0.35 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function SiteBackground() {
  const mouse = useRef({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMove = (e) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-40 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.5} />
        <DriftingParticles mouse={mouse} />
        <GlobeMesh mouse={mouse} />
        <ParallaxCamera mouse={mouse} />
      </Canvas>
      {/* Fades the canvas softly into the page bg at the edges */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base-bg" />
    </div>
  );
}
