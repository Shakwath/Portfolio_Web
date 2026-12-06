import React, { useMemo, useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";

function NeuralParticles({ mouse, scroll }) {
  const pointsRef = useRef();
  const count = 200;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.5 + Math.random() * 5.5;
      const angle = Math.random() * Math.PI * 2;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y += delta * 0.018;
    pointsRef.current.position.y = Math.sin(t * 0.35) * 0.18 - scroll.current * 1.8;
    pointsRef.current.position.x +=
      (mouse.current.x * 0.25 - pointsRef.current.position.x) * 0.015;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#38BDF8"
        size={0.032}
        transparent
        opacity={0.35}
      />
    </points>
  );
}

function GeometricCore({ scroll, mouse }) {
  const core = useRef();
  const ring = useRef();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (core.current) {
      core.current.rotation.y += delta * 0.18;
      core.current.rotation.x = Math.sin(t * 0.4) * 0.25;
      core.current.position.y +=
        (-scroll.current * 3.5 - core.current.position.y) * 0.02;
      core.current.rotation.z += mouse.current.x * 0.0015;
    }
    if (ring.current) {
      ring.current.rotation.z += delta * 0.12;
    }
  });

  return (
    <group position={[4.2, 0.2, -5.5]}>
      <mesh ref={core}>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshBasicMaterial
          color="#6366F1"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>
      <mesh ref={ring}>
        <torusGeometry args={[2.1, 0.007, 16, 140]} />
        <meshBasicMaterial
          color="#38BDF8"
          transparent
          opacity={0.2}
        />
      </mesh>
    </group>
  );
}

function SoftGrid() {
  return (
    <gridHelper
      args={[18, 32, "#312E81", "#1E293B"]}
      position={[0, -4.2, -8]}
      scale={[1, 0.35, 1]}
      material-opacity={0.09}
      material-transparent={true}
    />
  );
}

function CameraMove({ mouse }) {
  const { camera } = useThree();

  useFrame(() => {
    camera.position.x += (mouse.current.x * 0.35 - camera.position.x) * 0.02;
    camera.position.y += (-mouse.current.y * 0.2 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function SiteBackground() {
  const mouse = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);

  useEffect(() => {
    const move = (e) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };

    const scrolling = () => {
      const maxScroll = Math.max(
        1,
        document.body.scrollHeight - window.innerHeight
      );
      scroll.current = window.scrollY / maxScroll;
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scrolling, { passive: true });

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scrolling);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-base-bg">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <fog attach="fog" args={["#0B0F19", 7, 24]} />
        <ambientLight intensity={0.35} />
        <SoftGrid />
        <NeuralParticles mouse={mouse} scroll={scroll} />
        <GeometricCore mouse={mouse} scroll={scroll} />
        <CameraMove mouse={mouse} />
      </Canvas>

      {/* Subtle architectural atmosphere */}
      <div className="absolute inset-0 bg-grid-subtle opacity-60" />
      <div
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full blur-[160px] opacity-[0.14]"
        style={{ background: "radial-gradient(circle, #6366F1, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 right-1/4 h-[460px] w-[460px] rounded-full blur-[160px] opacity-[0.11]"
        style={{ background: "radial-gradient(circle, #38BDF8, transparent 70%)" }}
      />
    </div>
  );
}
