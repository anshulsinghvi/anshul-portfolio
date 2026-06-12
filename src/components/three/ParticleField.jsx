import { Points, PointMaterial } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';

export default function ParticleField({ count = 180 }) {
  const pointsRef = useRef(null);

  const positions = useMemo(() => {
    const particleCount =
      typeof window !== 'undefined' && window.innerWidth < 768 ? Math.max(100, count * 0.6) : count;
    const values = new Float32Array(particleCount * 3);

    for (let index = 0; index < particleCount; index += 1) {
      values[index * 3] = (Math.random() - 0.5) * 9;
      values[index * 3 + 1] = (Math.random() - 0.5) * 6;
      values[index * 3 + 2] = (Math.random() - 0.5) * 7;
    }

    return values;
  }, [count]);

  useFrame(({ clock, mouse }, delta) => {
    if (!pointsRef.current) {
      return;
    }

    pointsRef.current.rotation.y += delta * 0.035;
    pointsRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.16) * 0.045 + mouse.y * 0.035;
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#8be9ff"
        size={0.028}
        sizeAttenuation
        depthWrite={false}
        opacity={0.72}
      />
    </Points>
  );
}
