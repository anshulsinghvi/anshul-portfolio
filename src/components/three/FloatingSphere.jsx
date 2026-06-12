import { Float, MeshDistortMaterial } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';

function FloatingShape({ children, position, scale = 1, color, emissive, speed = 1 }) {
  const meshRef = useRef(null);

  useFrame(({ mouse }, delta) => {
    if (!meshRef.current) {
      return;
    }

    meshRef.current.rotation.x += delta * 0.22 * speed;
    meshRef.current.rotation.y += delta * 0.3 * speed;
    meshRef.current.position.x = position[0] + mouse.x * 0.18;
    meshRef.current.position.y = position[1] + mouse.y * 0.12;
  });

  return (
    <Float speed={1.4 * speed} rotationIntensity={0.35} floatIntensity={0.7}>
      <mesh ref={meshRef} position={position} scale={scale}>
        {children}
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.38}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}

function CoreSphere() {
  const sphereRef = useRef(null);

  useFrame(({ mouse }, delta) => {
    if (!sphereRef.current) {
      return;
    }

    sphereRef.current.rotation.x += delta * 0.18;
    sphereRef.current.rotation.y += delta * 0.36;
    sphereRef.current.position.x = mouse.x * 0.18;
    sphereRef.current.position.y = mouse.y * 0.12;
  });

  return (
    <Float speed={1.7} rotationIntensity={0.7} floatIntensity={1}>
      <mesh ref={sphereRef} scale={1.42}>
        <sphereGeometry args={[1.2, 96, 96]} />
        <MeshDistortMaterial
          color="#7c3aed"
          distort={0.36}
          emissive="#18072f"
          emissiveIntensity={0.55}
          metalness={0.62}
          roughness={0.2}
          speed={1.65}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.7, 0, Math.PI / 7]} scale={1.95}>
        <torusGeometry args={[1.06, 0.01, 16, 160]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.72} />
      </mesh>
      <mesh rotation={[0.45, Math.PI / 3, 0]} scale={2.2}>
        <torusGeometry args={[1.02, 0.01, 16, 160]} />
        <meshBasicMaterial color="#c084fc" transparent opacity={0.56} />
      </mesh>
    </Float>
  );
}

export default function FloatingSphere() {
  return (
    <group>
      <CoreSphere />
      <FloatingShape position={[-2.15, 1.15, -0.6]} scale={0.34} color="#22d3ee" emissive="#083344">
        <boxGeometry args={[1, 1, 1]} />
      </FloatingShape>
      <FloatingShape position={[2.25, 0.95, -0.75]} scale={0.36} color="#a855f7" emissive="#3b0764" speed={0.8}>
        <torusGeometry args={[0.72, 0.16, 22, 80]} />
      </FloatingShape>
      <FloatingShape position={[1.55, -1.25, -0.4]} scale={0.5} color="#67e8f9" emissive="#164e63" speed={1.15}>
        <icosahedronGeometry args={[0.78, 1]} />
      </FloatingShape>
    </group>
  );
}
