import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Wireframe / dotted holographic globe.
 * - Slow autonomous rotation
 * - Reacts to mouse position with subtle parallax tilt
 * - Emerald / cyan / amber palette to match the brand
 */
function GlobeMesh({ mouse }) {
  const groupRef = useRef();
  const coreRef = useRef();
  const ring1 = useRef();
  const ring2 = useRef();

  // Latitude/longitude wireframe sphere
  const wireGeo = useMemo(() => new THREE.SphereGeometry(1.6, 28, 20), []);

  // Scatter of points across the sphere surface -> "data nodes"
  const pointsGeo = useMemo(() => {
    const count = 260;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      const r = 1.62;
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
      groupRef.current.rotation.y += delta * 0.12;

      // mouse parallax - smoothly tilt toward pointer
      const targetX = mouse.current.y * 0.35;
      const targetY = mouse.current.x * 0.5;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.04;
      groupRef.current.rotation.z += (targetY * 0.15 - groupRef.current.rotation.z) * 0.04;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.2;
    }
    if (ring1.current) ring1.current.rotation.z += delta * 0.15;
    if (ring2.current) ring2.current.rotation.x += delta * 0.1;
  });

  return (
    <group ref={groupRef}>
      {/* Outer wireframe globe */}
      <mesh geometry={wireGeo}>
        <meshBasicMaterial
          color={"#10B981"}
          wireframe
          transparent
          opacity={0.28}
        />
      </mesh>

      {/* Inner glowing core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshBasicMaterial color={"#22D3EE"} wireframe transparent opacity={0.35} />
      </mesh>

      {/* Data node points */}
      <points geometry={pointsGeo}>
        <pointsMaterial
          color={"#F59E0B"}
          size={0.028}
          sizeAttenuation
          transparent
          opacity={0.9}
        />
      </points>

      {/* Orbit rings */}
      <mesh ref={ring1} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.05, 0.004, 8, 128]} />
        <meshBasicMaterial color={"#22D3EE"} transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[2.3, 0.003, 8, 128]} />
        <meshBasicMaterial color={"#10B981"} transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

function ParallaxCamera({ mouse }) {
  const { camera } = useThree();
  useFrame(() => {
    camera.position.x += (mouse.current.x * 0.6 - camera.position.x) * 0.03;
    camera.position.y += (-mouse.current.y * 0.4 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HolographicGlobe({ className = "" }) {
  const mouse = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;
    mouse.current = { x, y };
  };

  return (
    <div
      className={className}
      onPointerMove={handlePointerMove}
      style={{ touchAction: "none" }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <GlobeMesh mouse={mouse} />
        <ParallaxCamera mouse={mouse} />
      </Canvas>
    </div>
  );
}
