import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedSphere = () => {
  const mesh = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const { clock, mouse } = state;
    if (mesh.current) {
      mesh.current.rotation.x = clock.getElapsedTime() * 0.15;
      mesh.current.rotation.y = clock.getElapsedTime() * 0.2;
      
      // Follow mouse very subtly and keep it in the background
      mesh.current.position.x = THREE.MathUtils.lerp(mesh.current.position.x, mouse.x * 0.3, 0.05);
      mesh.current.position.y = THREE.MathUtils.lerp(mesh.current.position.y, mouse.y * 0.3, 0.05);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <Sphere ref={mesh} args={[1.4, 64, 64]}>
        <MeshDistortMaterial
          color="#FFEEAA"
          speed={3}
          distort={0.3}
          radius={1}
          emissive="#F3DBC7"
          emissiveIntensity={0.15}
          roughness={0.4}
          metalness={0.6}
          transparent
          opacity={0.6}
        />
      </Sphere>
    </Float>
  );
};

const Scene = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.6} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={0.8} />
        
        <AnimatedSphere />
      </Canvas>
    </div>
  );
};

export default Scene;
