import { Suspense, lazy } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Environment, ContactShadows, RoundedBox, Sphere, Torus, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';
import { usePrefersReducedMotion, useWebGLSupport } from '../components/useSceneCapability';

function FloatingShape({ position, color, speed = 1, size = 0.6, type = 'sphere' }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime() * speed;
    ref.current.rotation.x = t * 0.25;
    ref.current.rotation.y = t * 0.35;
    ref.current.position.y = position[1] + Math.sin(t + position[0]) * 0.15;
  });
  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={ref} position={position} castShadow>
        {type === 'box' && <boxGeometry args={[size, size, size]} />}
        {type === 'sphere' && <sphereGeometry args={[size, 32, 32]} />}
        {type === 'torus' && <torusGeometry args={[size, size * 0.35, 24, 48]} />}
        {type === 'icosa' && <icosahedronGeometry args={[size, 0]} />}
        <meshStandardMaterial color={color} roughness={0.25} metalness={0.35} transparent opacity={0.9} />
      </mesh>
    </Float>
  );
}

function HeroCore() {
  const group = useRef();
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.2) * 0.25;
    group.current.rotation.x = Math.cos(t * 0.15) * 0.08;
    group.current.position.y = Math.sin(t * 0.6) * 0.12;
  });
  return (
    <group ref={group}>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.6}>
        <RoundedBox args={[1.8, 1.8, 1.8]} radius={0.25} smoothness={4} castShadow>
          <MeshDistortMaterial color="#7aa7ff" roughness={0.15} metalness={0.2} distort={0.18} speed={1.8} transparent opacity={0.85} />
        </RoundedBox>
      </Float>
      <Float speed={2} rotationIntensity={0.8} floatIntensity={1}>
        <Torus args={[1.6, 0.08, 24, 80]} rotation={[1.1, 0.3, 0]}>
          <meshStandardMaterial color="#f6c7e6" roughness={0.2} metalness={0.5} />
        </Torus>
      </Float>
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1}>
        <Torus args={[1.25, 0.06, 24, 80]} rotation={[0.4, 1.2, 0.2]}>
          <meshStandardMaterial color="#b8efe2" roughness={0.2} metalness={0.5} />
        </Torus>
      </Float>
      <Sphere args={[0.35, 32, 32]} position={[1.8, 0.8, 0.6]}>
        <meshStandardMaterial color="#ffd8a8" emissive="#ffcc88" emissiveIntensity={0.4} roughness={0.2} />
      </Sphere>
      <Sphere args={[0.22, 32, 32]} position={[-1.7, -0.6, 0.8]}>
        <meshStandardMaterial color="#c4b5fd" emissive="#c4b5fd" emissiveIntensity={0.3} roughness={0.2} />
      </Sphere>
    </group>
  );
}

function SceneContent({ reduced }) {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 6, 5]} intensity={1.4} color="#fff6e6" castShadow />
      <pointLight position={[-4, 2, 3]} intensity={1.2} color="#9fd7ff" />
      <pointLight position={[4, -2, 2]} intensity={0.8} color="#f7c6ff" />
      {!reduced && <HeroCore />}
      {reduced && (
        <RoundedBox args={[1.8, 1.8, 1.8]} radius={0.25} smoothness={4}>
          <meshStandardMaterial color="#7aa7ff" roughness={0.2} metalness={0.2} />
        </RoundedBox>
      )}
      <FloatingShape position={[-3.2, 1.4, -1]} color="#a7f3d0" size={0.35} type="icosa" speed={1.2} />
      <FloatingShape position={[3.4, -1.1, -0.5]} color="#fbcfe8" size={0.45} type="sphere" speed={0.9} />
      <FloatingShape position={[-2.4, -1.6, 0.5]} color="#bfdbfe" size={0.32} type="box" speed={1.1} />
      <FloatingShape position={[2.8, 1.8, -1.5]} color="#fde68a" size={0.28} type="torus" speed={1.4} />
      <FloatingShape position={[0.2, 2.4, -1.2]} color="#c7d2fe" size={0.22} type="sphere" speed={0.8} />
      <ContactShadows position={[0, -2.2, 0]} opacity={0.35} scale={12} blur={2.4} far={4} />
      <Environment preset="city" />
    </>
  );
}

export default function LandingScene({ className = '' }) {
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGLSupport();
  if (!webgl) {
    return (
      <div className={`w-full h-full flex items-center justify-center ${className}`}>
        <div className="relative w-72 h-72">
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-brand-400/50 to-lavender-300/40 blur-2xl" />
          <div className="absolute inset-6 rounded-[2rem] bg-white/20 backdrop-blur border border-white/40 shadow-2xl rotate-6" />
          <div className="absolute inset-10 rounded-[2rem] bg-gradient-to-br from-sky-200/70 to-pink-200/70 border border-white/60 shadow-xl -rotate-3" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white/90">
              <div className="text-5xl font-bold">S</div>
              <div className="mt-2 text-sm tracking-[0.3em] uppercase">SmartWell</div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas camera={{ position: [0, 0, 7], fov: 50 }} dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <SceneContent reduced={reduced} />
          {!reduced && <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 1.8} minPolarAngle={Math.PI / 2.4} />}
        </Suspense>
      </Canvas>
    </div>
  );
}
