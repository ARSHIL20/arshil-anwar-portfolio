'use client';

import { useMemo, useRef } from 'react';
import type { RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr } from '@react-three/drei/core/AdaptiveDpr';
import { AdditiveBlending, Color, Points, Vector2 } from 'three';
import vertexShader from '@/shaders/ocean.vert';
import fragmentSource from '@/shaders/ocean.frag';
import rippleShader from '@/shaders/ripple.frag';

export interface WaterInput {
  x: number;
  y: number;
  time: number;
  strength: number;
  tiltX?: number;
  tiltY?: number;
}

const fragmentShader = fragmentSource.replace('#include <portfolio_ripple>', rippleShader);

function OceanLights({ input }: { input: RefObject<WaterInput> }) {
  const pointsRef = useRef<Points>(null);
  const count = 96;

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const seedA = Math.sin(i * 12.9898) * 43758.5453;
      const seedB = Math.sin(i * 78.233) * 24634.6345;
      const seedC = Math.sin(i * 39.425) * 19283.4123;
      const rx = seedA - Math.floor(seedA);
      const ry = seedB - Math.floor(seedB);
      const rz = seedC - Math.floor(seedC);
      array[i * 3] = (rx - 0.5) * 6.4;
      array[i * 3 + 1] = (ry - 0.5) * 3.4;
      array[i * 3 + 2] = -rz * 2.5 - 0.2;
    }
    return array;
  }, []);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const t = state.clock.elapsedTime;
    const tx = input.current.tiltX ?? 0;
    const ty = input.current.tiltY ?? 0;
    pts.rotation.y += (tx * 0.08 - pts.rotation.y) * Math.min(1, delta * 3);
    pts.rotation.x += (-ty * 0.05 - pts.rotation.x) * Math.min(1, delta * 3);
    pts.position.y = Math.sin(t * 0.55) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.036}
        color={new Color('#dff3ff')}
        transparent
        opacity={0.58}
        depthWrite={false}
        blending={AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

function Waves({ input }: { input: RefObject<WaterInput> }) {
  const size = useThree((state) => state.size);
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uAspect: { value: 1 },
    uRipple: { value: new Vector2(0, 0) },
    uRippleTime: { value: 20 },
    uStrength: { value: 0 },
  }), []);

  useFrame((_, interval) => {
    const click = input.current;
    uniforms.uTime.value += Math.min(interval, .05);
    uniforms.uAspect.value = size.width / Math.max(1, size.height);
    uniforms.uRipple.value.set(click.x, click.y);
    uniforms.uRippleTime.value = Math.min((performance.now() - click.time) / 1000, 20);
    uniforms.uStrength.value = click.strength;
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function WaterSurface({ input, active }: { input: RefObject<WaterInput>; active: boolean }) {
  return (
    <Canvas aria-hidden="true" frameloop={active ? 'always' : 'demand'} dpr={[.75, 1.35]}
      camera={{ position: [0, 0, 2.4], fov: 50 }}
      gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}>
      <AdaptiveDpr />
      <Waves input={input} />
      <OceanLights input={input} />
    </Canvas>
  );
}
