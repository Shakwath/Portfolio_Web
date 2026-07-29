import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Stars() {
  const ref = useRef();

  const positions = useMemo(() => {
    const pos = [];

    for (let i = 0; i < 12000; i++) {
      const radius = Math.random() * 45;

      const theta = Math.random() * Math.PI * 2;

      const phi = Math.acos(2 * Math.random() - 1);

      pos.push(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      );
    }

    return new Float32Array(pos);
  }, []);

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.rotation.y = state.clock.elapsedTime * 0.015;

    ref.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.15) * 0.03;
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#10B981"
        size={0.06}
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

function InnerStars() {
  const ref = useRef();

  const positions = useMemo(() => {
    const pos = [];

    for (let i = 0; i < 5000; i++) {
      const radius = Math.random() * 18;

      const theta = Math.random() * Math.PI * 2;

      const phi = Math.acos(2 * Math.random() - 1);

      pos.push(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      );
    }

    return new Float32Array(pos);
  }, []);

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.rotation.y = -state.clock.elapsedTime * 0.03;
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial
        transparent
        color="#22D3EE"
        size={0.08}
        opacity={0.8}
        depthWrite={false}
      />
    </Points>
  );
}
function HolographicGlobe() {
  const globe = useRef();

  useFrame((state) => {
    if (!globe.current) return;

    globe.current.rotation.y += 0.002;
    globe.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
  });

  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={0.8}
    >
      <mesh ref={globe}>
        <icosahedronGeometry args={[4.5, 4]} />

        <meshPhysicalMaterial
          color="#22D3EE"
          transmission={1}
          roughness={0}
          thickness={1.2}
          transparent
          opacity={0.15}
          clearcoat={1}
          clearcoatRoughness={0}
          metalness={0.2}
          emissive="#10B981"
          emissiveIntensity={0.25}
          wireframe
        />
      </mesh>
    </Float>
  );
}

function FloatingCrystal({
  position,
  color,
  scale = 0.5,
}) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.rotation.x += 0.01;
    ref.current.rotation.y += 0.01;

    ref.current.position.y =
      position[1] +
      Math.sin(state.clock.elapsedTime + position[0]) * 0.25;
  });

  return (
    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={2}
    >
      <mesh
        ref={ref}
        position={position}
        scale={scale}
      >
        <octahedronGeometry args={[1]} />

        <meshPhysicalMaterial
          color={color}
          transmission={1}
          roughness={0}
          thickness={1}
          transparent
          opacity={0.45}
          clearcoat={1}
          emissive={color}
          emissiveIntensity={0.4}
        />
      </mesh>
    </Float>
  );
}

function CrystalGroup() {
  return (
    <>
      <FloatingCrystal
        position={[8, 3, -2]}
        color="#10B981"
        scale={0.55}
      />

      <FloatingCrystal
        position={[-7, 2, 1]}
        color="#22D3EE"
        scale={0.45}
      />

      <FloatingCrystal
        position={[6, -5, 3]}
        color="#F59E0B"
        scale={0.4}
      />

      <FloatingCrystal
        position={[-6, -4, -3]}
        color="#10B981"
        scale={0.35}
      />
    </>
  );
}

function MouseParallax() {
  const group = useRef();

  useFrame((state) => {
    if (!group.current) return;

    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      state.pointer.x * 0.25,
      0.05
    );

    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -state.pointer.y * 0.2,
      0.05
    );
  });

  return (
    <group ref={group}>
      <HolographicGlobe />
      <CrystalGroup />
    </group>
  );
}
export default function GalaxyBackground() {
  return (
    <div
      className="fixed inset-0 -z-10"
      style={{
        background: `
          radial-gradient(circle at top, #0B1220 0%, #050816 45%, #02030A 100%)
        `,
      }}
    >
      <Canvas
        camera={{
          position: [0, 0, 18],
          fov: 60,
        }}
        gl={{
          antialias: true,
          alpha: true,
        }}
        dpr={[1, 2]}
      >
        {/* Lights */}

        <ambientLight intensity={0.35} />

        <directionalLight
          position={[8, 6, 5]}
          intensity={1.2}
          color="#10B981"
        />

        <pointLight
          position={[-8, -4, 8]}
          intensity={2}
          color="#22D3EE"
        />

        <pointLight
          position={[0, 8, -8]}
          intensity={1}
          color="#F59E0B"
        />

        {/* Scene */}

        <fog
          attach="fog"
          args={["#050816", 18, 55]}
        />

        <Stars />

        <InnerStars />

        <MouseParallax />
      </Canvas>

      {/* Background Glow */}

      <div className="fixed inset-0 z-0 pointer-events-none">

        <div
          className="
          absolute
          left-1/2
          top-1/2
          h-[700px]
          w-[700px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          blur-[170px]
          opacity-20
          "
          style={{
            background:
              "radial-gradient(circle,#10B981 0%,#22D3EE 45%,transparent 75%)",
          }}
        />

        <div
          className="
          absolute
          left-[15%]
          top-[20%]
          h-80
          w-80
          rounded-full
          blur-[120px]
          opacity-10
          "
          style={{
            background: "#10B981",
          }}
        />

        <div
          className="
          absolute
          right-[12%]
          bottom-[12%]
          h-80
          w-80
          rounded-full
          blur-[120px]
          opacity-10
          "
          style={{
            background: "#22D3EE",
          }}
        />
      </div>
    </div>
  );
}