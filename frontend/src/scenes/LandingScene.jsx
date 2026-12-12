
import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Float,
  OrbitControls,
  Environment,
  ContactShadows,
  RoundedBox,
  Sphere,
  Torus,
  MeshDistortMaterial,
  Sparkles,
  Stars
} from '@react-three/drei';

import {
  usePrefersReducedMotion,
  useWebGLSupport
} from '../components/useSceneCapability';

// Floating 3D objects
function FloatingShape({
  position,
  color,
  speed = 1,
  size = 0.35,
  type = 'sphere'
}) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;

    const t = state.clock.getElapsedTime() * speed;

    ref.current.rotation.x = t * 0.3;
    ref.current.rotation.y = t * 0.45;
    ref.current.position.y =
      position[1] + Math.sin(t + position[0]) * 0.2;
  });

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.7}>
      <mesh ref={ref} position={position} castShadow>
        {type === 'box' && <boxGeometry args={[size, size, size]} />}
        {type === 'sphere' && <sphereGeometry args={[size, 32, 32]} />}
        {type === 'torus' && (
          <torusGeometry args={[size, size * 0.22, 24, 64]} />
        )}
        {type === 'icosa' && <icosahedronGeometry args={[size, 1]} />}

        <meshPhysicalMaterial
          color={color}
          roughness={0.16}
          metalness={0.65}
          clearcoat={1}
          clearcoatRoughness={0.1}
          emissive={color}
          emissiveIntensity={0.12}
        />
      </mesh>
    </Float>
  );
}

// Central futuristic energy core
function HeroCore() {
  const group = useRef();

  useFrame((state) => {
    if (!group.current) return;

    const t = state.clock.getElapsedTime();

    group.current.rotation.y =
      Math.sin(t * 0.2) * 0.2 + state.pointer.x * 0.12;

    group.current.rotation.x =
      Math.cos(t * 0.18) * 0.08 - state.pointer.y * 0.08;

    group.current.position.y = Math.sin(t * 0.65) * 0.12;
  });

  return (
    <group ref={group}>
      {/* Glowing central energy sphere */}
      <Float speed={1.3} rotationIntensity={0.25} floatIntensity={0.3}>
        <Sphere args={[1.05, 64, 64]}>
          <MeshDistortMaterial
            color="#8b5cf6"
            roughness={0.12}
            metalness={0.45}
            distort={0.28}
            speed={2}
            emissive="#5425c9"
            emissiveIntensity={0.7}
          />
        </Sphere>
      </Float>

      {/* Inner wireframe structure */}
      <mesh scale={1.28} rotation={[0.4, 0.3, 0]}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial
          color="#c4b5fd"
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Main orbital rings */}
      <Float speed={0.8} rotationIntensity={0.3} floatIntensity={0.2}>
        <Torus args={[1.65, 0.055, 24, 120]} rotation={[1.1, 0.2, 0]}>
          <meshPhysicalMaterial
            color="#67e8f9"
            metalness={0.8}
            roughness={0.12}
            emissive="#0891b2"
            emissiveIntensity={0.8}
          />
        </Torus>
      </Float>

      <Float speed={1.1} rotationIntensity={0.4} floatIntensity={0.2}>
        <Torus args={[1.9, 0.035, 20, 120]} rotation={[0.3, 1.1, 0.5]}>
          <meshPhysicalMaterial
            color="#c4b5fd"
            metalness={0.9}
            roughness={0.15}
            emissive="#7c3aed"
            emissiveIntensity={0.8}
          />
        </Torus>
      </Float>

      <Float speed={0.9} rotationIntensity={0.4} floatIntensity={0.2}>
        <Torus args={[1.35, 0.025, 16, 100]} rotation={[1.5, 0.5, 0.2]}>
          <meshStandardMaterial
            color="#f0abfc"
            metalness={0.8}
            roughness={0.2}
            emissive="#c026d3"
            emissiveIntensity={0.7}
          />
        </Torus>
      </Float>

      {/* Small energy satellites */}
      <Sphere args={[0.13, 32, 32]} position={[1.8, 0.8, 0.6]}>
        <meshStandardMaterial
          color="#67e8f9"
          emissive="#22d3ee"
          emissiveIntensity={2}
        />
      </Sphere>

      <Sphere args={[0.11, 32, 32]} position={[-1.7, -0.6, 0.8]}>
        <meshStandardMaterial
          color="#c4b5fd"
          emissive="#8b5cf6"
          emissiveIntensity={2}
        />
      </Sphere>

      <Sphere args={[0.09, 32, 32]} position={[0.4, 1.8, -0.3]}>
        <meshStandardMaterial
          color="#f0abfc"
          emissive="#d946ef"
          emissiveIntensity={2}
        />
      </Sphere>
    </group>
  );
}

// Rotating orbital satellites
function OrbitalSystem() {
  const orbit = useRef();

  useFrame((state) => {
    if (!orbit.current) return;

    orbit.current.rotation.y = state.clock.getElapsedTime() * 0.18;
    orbit.current.rotation.x = Math.sin(
      state.clock.getElapsedTime() * 0.15
    ) * 0.12;
  });

  return (
    <group ref={orbit}>
      <mesh position={[2.55, 0, 0]}>
        <icosahedronGeometry args={[0.23, 1]} />
        <meshStandardMaterial
          color="#22d3ee"
          metalness={0.8}
          roughness={0.2}
          emissive="#0891b2"
          emissiveIntensity={0.7}
        />
      </mesh>

      <mesh position={[-2.55, 0, 0]}>
        <octahedronGeometry args={[0.2, 1]} />
        <meshStandardMaterial
          color="#a78bfa"
          metalness={0.8}
          roughness={0.2}
          emissive="#7c3aed"
          emissiveIntensity={0.8}
        />
      </mesh>

      <mesh position={[0, 2.35, 0]}>
        <dodecahedronGeometry args={[0.16, 0]} />
        <meshStandardMaterial
          color="#f0abfc"
          metalness={0.8}
          roughness={0.2}
          emissive="#c026d3"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

// Complete 3D environment
function SceneContent({ reduced }) {
  return (
    <>
      <color attach="background" args={['#080817']} />

      <ambientLight intensity={0.55} />

      <directionalLight
        position={[5, 6, 5]}
        intensity={2}
        color="#ffffff"
      />

      <pointLight
        position={[-4, 2, 3]}
        intensity={2.5}
        color="#8b5cf6"
      />

      <pointLight
        position={[4, -2, 2]}
        intensity={2}
        color="#22d3ee"
      />

      <pointLight
        position={[0, 4, -3]}
        intensity={1.5}
        color="#d946ef"
      />

      {!reduced ? (
        <>
          <HeroCore />
          <OrbitalSystem />

          <FloatingShape
            position={[-3.2, 1.4, -1]}
            color="#a78bfa"
            size={0.34}
            type="icosa"
            speed={1.2}
          />

          <FloatingShape
            position={[3.3, -1.1, -0.5]}
            color="#67e8f9"
            size={0.4}
            type="sphere"
            speed={0.9}
          />

          <FloatingShape
            position={[-2.6, -1.6, 0.5]}
            color="#c4b5fd"
            size={0.3}
            type="box"
            speed={1.1}
          />

          <FloatingShape
            position={[2.8, 1.8, -1.5]}
            color="#f0abfc"
            size={0.3}
            type="torus"
            speed={1.4}
          />

          <FloatingShape
            position={[0.2, 2.6, -1.2]}
            color="#67e8f9"
            size={0.2}
            type="sphere"
            speed={0.8}
          />

          <Sparkles
            count={100}
            scale={9}
            size={2.5}
            speed={0.35}
            opacity={0.75}
            color="#c4b5fd"
          />

          <Stars
            radius={60}
            depth={40}
            count={700}
            factor={3}
            saturation={0.5}
            fade
            speed={0.5}
          />
        </>
      ) : (
        <RoundedBox args={[1.8, 1.8, 1.8]} radius={0.25}>
          <meshStandardMaterial
            color="#8b5cf6"
            metalness={0.4}
            roughness={0.2}
          />
        </RoundedBox>
      )}

      <ContactShadows
        position={[0, -2.5, 0]}
        opacity={0.3}
        scale={12}
        blur={2.5}
        far={4}
      />

      <Environment preset="city" />
    </>
  );
}

// Main scene
export default function LandingScene({ className = '' }) {
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGLSupport();

  if (!webgl) {
    return (
      <div className={`w-full h-full flex items-center justify-center ${className}`}>
        <div className="relative w-72 h-72">
          <div className="absolute inset-0 rounded-full bg-violet-500/40 blur-3xl" />
          <div className="absolute inset-6 rounded-full bg-cyan-400/20 blur-2xl" />
          <div className="absolute inset-10 rounded-[2rem] bg-gradient-to-br from-violet-500/70 to-cyan-400/60 border border-white/30 shadow-2xl rotate-12" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-6xl font-bold">S</div>
              <div className="mt-2 text-xs tracking-[0.3em] uppercase">
                SmartWell
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={[1, 1.6]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        }}
      >
        <Suspense fallback={null}>
          <SceneContent reduced={reduced} />

          {!reduced && (
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              enableRotate
              autoRotate
              autoRotateSpeed={0.35}
              rotateSpeed={0.6}
              maxPolarAngle={Math.PI / 1.65}
              minPolarAngle={Math.PI / 2.35}
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
