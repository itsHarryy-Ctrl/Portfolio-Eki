import { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Image as ImageImpl, Environment, useCursor } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const images = [
  '/photos/formal.png', // Foto profil formal
];

function CarouselItem({ url, position, rotation, active, onClick, index }: any) {
  const ref = useRef<any>(null);
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  useFrame((_state, delta) => {
    if (!ref.current) return;
    
    // Smooth animate towards target position
    ref.current.position.x = THREE.MathUtils.damp(ref.current.position.x, position[0], 4, delta);
    ref.current.position.y = THREE.MathUtils.damp(ref.current.position.y, position[1], 4, delta);
    ref.current.position.z = THREE.MathUtils.damp(ref.current.position.z, position[2], 4, delta);
    
    // Smooth animate towards target rotation
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, rotation[1], 4, delta);

    // Scale effect on hover/active
    const scale = active ? 1.2 : hovered ? 1.05 : 1;
    ref.current.scale.x = THREE.MathUtils.damp(ref.current.scale.x, scale, 4, delta);
    ref.current.scale.y = THREE.MathUtils.damp(ref.current.scale.y, scale, 4, delta);
    
    // Grayscale effect (1 is full grayscale, 0 is color)
    const targetGrayscale = active || hovered ? 0 : 0.8;
    ref.current.material.grayscale = THREE.MathUtils.damp(ref.current.material.grayscale, targetGrayscale, 4, delta);
  });

  return (
    <ImageImpl
      ref={ref}
      url={url}
      transparent
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={() => onClick(index)}
      scale={[1.5, 2]}
    />
  );
}

function Carousel({ activeIndex, setActiveIndex }: { activeIndex: number, setActiveIndex: (i: number) => void }) {
  const radius = 2.5;
  const count = images.length;
  
  return (
    <group position={[0, 0, -1]}>
      {images.map((url, i) => {
        // Calculate position in a circle
        const angle = (i - activeIndex) * (Math.PI * 2 / count);
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius - radius; // Offset to keep active item at z=0
        
        return (
          <CarouselItem
            key={url}
            url={url}
            index={i}
            active={activeIndex === i}
            onClick={setActiveIndex}
            position={[x, 0, z]}
            rotation={[0, -angle * 0.5, 0]} // Subtle rotation facing center
          />
        );
      })}
    </group>
  );
}

export default function PhotoSlider3D() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full min-h-[400px] relative rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] group">
      {/* Fallback/Background */}
      <div className="absolute inset-0 bg-charcoal/5 pointer-events-none" />
      
      <Canvas camera={{ position: [0, 0, 5], fov: 40 }}>
        <fog attach="fog" args={['#F5EEE6', 3, 10]} />
        <ambientLight intensity={0.5} />
        <Environment preset="city" />
        <Carousel activeIndex={activeIndex} setActiveIndex={setActiveIndex} />
      </Canvas>
      
      {/* Overlay Text */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-charcoal/80 to-transparent pointer-events-none" />
      <div className="absolute bottom-8 left-8 right-8 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="font-display text-cream text-3xl tracking-tight mb-1">EKI HARI PRAYITNA</p>
          <p className="font-serif italic text-gold/90 text-sm">Junior Web Developer</p>
        </motion.div>
      </div>

      {/* Manual Controls */}
      <div className="absolute top-4 right-4 flex gap-2">
        <button 
          onClick={() => setActiveIndex((prev) => (prev - 1 + images.length) % images.length)}
          className="w-8 h-8 rounded-full bg-cream/10 backdrop-blur-md flex items-center justify-center text-cream hover:bg-cream/20 transition-colors"
        >
          ←
        </button>
        <button 
          onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
          className="w-8 h-8 rounded-full bg-cream/10 backdrop-blur-md flex items-center justify-center text-cream hover:bg-cream/20 transition-colors"
        >
          →
        </button>
      </div>
    </div>
  );
}
