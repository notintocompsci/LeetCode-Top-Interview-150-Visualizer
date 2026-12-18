"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Points } from "three";

function Stars({ animate }: { animate: boolean }) {
  const points = useRef<Points>(null);
  const positions = useMemo(() => {
    const coordinates = new Float32Array(6000 * 3);
    let seed = 42;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    for (let i = 0; i < coordinates.length; i += 3) {
      const angle = random() * Math.PI * 2;
      const z = random() * 2 - 1;
      const radius = 12 + random() * 30;
      const ring = Math.sqrt(1 - z * z);
      coordinates[i] = radius * ring * Math.cos(angle);
      coordinates[i + 1] = radius * ring * Math.sin(angle);
      coordinates[i + 2] = radius * z;
    }

    return coordinates;
  }, []);

  useFrame((_, delta) => {
    if (!animate || !points.current) return;
    points.current.rotation.y += Math.min(delta, 0.05) * 0.012;
    points.current.rotation.z += Math.min(delta, 0.05) * 0.006;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        vertexShader={`
          void main() {
            vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * viewPosition;
            gl_PointSize = clamp(70.0 / -viewPosition.z, 1.2, 3.2);
          }
        `}
        fragmentShader={`
          void main() {
            float distanceFromCenter = length(gl_PointCoord - vec2(0.5));
            float alpha = 1.0 - smoothstep(0.15, 0.5, distanceFromCenter);
            gl_FragColor = vec4(vec3(0.92), alpha * 0.85);
          }
        `}
      />
    </points>
  );
}

export default function StarfieldCanvas({ animate }: { animate: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 0.1], fov: 65, near: 0.1, far: 100 }}
      dpr={[1, 1.5]}
      frameloop={animate ? "always" : "demand"}
      gl={{ alpha: true, antialias: false }}
      fallback={<span />}
    >
      <Stars animate={animate} />
    </Canvas>
  );
}
