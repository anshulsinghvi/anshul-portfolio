import { Preload } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense } from 'react';
import FloatingSphere from './FloatingSphere';
import ParticleField from './ParticleField';

function CameraRig() {
  const { camera, mouse, viewport } = useThree();

  useFrame(() => {
    const isMobile = viewport.width < 6;
    const targetX = mouse.x * (isMobile ? 0.22 : 0.42);
    const targetY = mouse.y * (isMobile ? 0.14 : 0.28);

    camera.position.x += (targetX - camera.position.x) * 0.035;
    camera.position.y += (targetY - camera.position.y) * 0.035;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[3.8, 3.2, 4]} intensity={4.2} color="#22d3ee" />
      <pointLight position={[-4, -2, 3]} intensity={3.1} color="#a855f7" />
      <pointLight position={[0, 2, -3]} intensity={1.6} color="#ffffff" />
    </>
  );
}

export default function ThreeScene() {
  return (
    <div className="relative h-[22rem] w-full sm:h-[27rem] lg:h-[35rem]">
      <Canvas
        camera={{ position: [0, 0, 5.6], fov: 45 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        performance={{ min: 0.55 }}
      >
        <Suspense fallback={null}>
          <SceneLights />
          <ParticleField count={190} />
          <FloatingSphere />
          <CameraRig />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
