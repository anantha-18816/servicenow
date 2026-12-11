import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows, Environment, RoundedBox, Sphere, Torus, Cone, Cylinder, Box, MeshDistortMaterial } from '@react-three/drei';
import { usePrefersReducedMotion, useWebGLSupport } from '../components/useSceneCapability';

function Bob({ children, speed = 1, amount = 0.15, rot = 0.2 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime() * speed;
    ref.current.position.y += Math.sin(t) * 0.0008; // noop-ish for stability
    ref.current.rotation.y = Math.sin(t * 0.4) * rot;
    ref.current.rotation.x = Math.cos(t * 0.3) * (rot * 0.4);
  });
  return <group ref={ref}>{children}</group>;
}

function Academic() {
  return (
    <group>
      <ambientLight intensity={0.7} /><directionalLight position={[5, 5, 5]} intensity={1.3} /><pointLight position={[-4, 3, 2]} intensity={1} color="#a5b4fc" />
      <Float speed={1.4} floatIntensity={0.8}><group position={[0, 0.2, 0]} rotation={[0.2, -0.4, 0]}>
        <RoundedBox args={[2.2, 0.28, 1.6]} radius={0.05} smoothness={4} position={[0, 0, 0]}><meshStandardMaterial color="#818cf8" roughness={0.3} /></RoundedBox>
        <RoundedBox args={[2.15, 0.26, 1.55]} radius={0.05} smoothness={4} position={[0, 0.28, -0.05]} rotation={[-0.15, 0, 0]}><meshStandardMaterial color="#c7d2fe" roughness={0.35} /></RoundedBox>
        <RoundedBox args={[2.1, 0.24, 1.5]} radius={0.05} smoothness={4} position={[0, -0.28, -0.05]} rotation={[0.15, 0, 0]}><meshStandardMaterial color="#6366f1" roughness={0.3} /></RoundedBox>
      </group></Float>
      <Float speed={1.8} floatIntensity={1.2}><group position={[1.8, 1.2, 0.5]}>
        <Cylinder args={[0.02, 0.02, 0.8, 16]} position={[0, 0, 0]}><meshStandardMaterial color="#fcd34d" metalness={0.5} roughness={0.2} /></Cylinder>
        <Box args={[0.9, 0.06, 0.9]} position={[0, 0.4, 0]} rotation={[0, Math.PI/4, 0]}><meshStandardMaterial color="#4338ca" /></Box>
        <Sphere args={[0.08, 16, 16]} position={[0, 0.46, 0]}><meshStandardMaterial color="#fbbf24" /></Sphere>
      </group></Float>
      {[-1.2,-0.6,0,0.6,1.2].map((x,i)=>(<Float key={i} speed={1.2+i*0.1} floatIntensity={0.6}><RoundedBox args={[0.9,0.14,0.7]} radius={0.03} smoothness={2} position={[x-0.2,-1.1+i*0.28,-0.5-i*0.1]}><meshStandardMaterial color={['#a5b4fc','#818cf8','#93c5fd','#c4b5fd','#bfdbfe'][i]} /></RoundedBox></Float>))}
      <Float speed={2} floatIntensity={1}><Sphere args={[0.25,32,32]} position={[-1.9,0.8,0.8]}><meshStandardMaterial color="#fde68a" emissive="#fde68a" emissiveIntensity={0.4} /></Sphere></Float>
    </group>
  );
}

function Wellbeing() {
  return (
    <group>
      <ambientLight intensity={0.8} /><directionalLight position={[4, 6, 4]} intensity={1.1} color="#f0fffb" /><pointLight position={[-3, 2, 3]} intensity={1.2} color="#a7f3d0" /><pointLight position={[3, -1, 2]} intensity={0.6} color="#ddd6fe" />
      <Float speed={1.2} floatIntensity={0.7}><Sphere args={[1.1, 64, 64]} position={[0,0.1,0]}><MeshDistortMaterial color="#99e6d4" roughness={0.2} metalness={0.1} distort={0.35} speed={1.5} transparent opacity={0.85} /></Sphere></Float>
      <Float speed={1.6} floatIntensity={1}><Torus args={[1.7,0.05,24,80]} rotation={[1.2,0.2,0]}><meshStandardMaterial color="#d8ccff" roughness={0.3} /></Torus></Float>
      <Float speed={1.1} floatIntensity={0.9}><Sphere args={[0.45,32,32]} position={[-1.8,1,0.6]}><meshStandardMaterial color="#bfdbfe" roughness={0.15} transparent opacity={0.8} /></Sphere></Float>
      <Float speed={1.5} floatIntensity={1.1}><Sphere args={[0.3,32,32]} position={[1.9,-0.8,0.4]}><meshStandardMaterial color="#fbcfe8" roughness={0.15} transparent opacity={0.8} /></Sphere></Float>
      <Float speed={0.9} floatIntensity={0.7}><Sphere args={[0.22,32,32]} position={[1.5,1.3,-0.4]}><meshStandardMaterial color="#fde68a" roughness={0.2} transparent opacity={0.75} /></Sphere></Float>
      {[[-0.8,-1.1,0.8],[0.9,-1.3,0.5],[0,-1.5,-0.2]].map((p,i)=>(<Float key={i} speed={1+i*0.2} floatIntensity={0.5}><Cone args={[0.18,0.7,6]} position={p}><meshStandardMaterial color={['#86efac','#a7f3d0','#93c5fd'][i]} roughness={0.5} /></Cone></Float>))}
    </group>
  );
}

function Financial() {
  return (
    <group>
      <ambientLight intensity={0.7} /><directionalLight position={[5,6,4]} intensity={1.4} color="#fff6d6" /><pointLight position={[-3,2,3]} intensity={1} color="#fde68a" />
      <Float speed={1.4} floatIntensity={0.8}><group position={[0,-0.2,0]}>
        <Cylinder args={[0.9,0.9,0.18,40]} position={[0,0,0]}><meshStandardMaterial color="#f2c879" metalness={0.6} roughness={0.2} /></Cylinder>
        <Cylinder args={[0.9,0.9,0.18,40]} position={[0.15,0.22,0.1]}><meshStandardMaterial color="#f7dca3" metalness={0.6} roughness={0.2} /></Cylinder>
        <Cylinder args={[0.9,0.9,0.18,40]} position={[-0.1,0.44,-0.05]}><meshStandardMaterial color="#eabf63" metalness={0.6} roughness={0.2} /></Cylinder>
      </group></Float>
      <Float speed={1.8} floatIntensity={1.1}><group position={[1.7,1.1,0.4]} rotation={[0.4,0.4,0]}><Torus args={[0.45,0.1,20,50]}><meshStandardMaterial color="#93c5fd" metalness={0.4} roughness={0.25} /></Torus></group></Float>
      <Float speed={1.2} floatIntensity={0.9}><RoundedBox args={[0.9,0.9,0.9]} radius={0.12} smoothness={3} position={[-1.8,0.8,0.2]} rotation={[0.5,0.5,0]}><meshStandardMaterial color="#fde9b8" roughness={0.3} /></RoundedBox></Float>
      <Float speed={1.6} floatIntensity={1}><Sphere args={[0.35,32,32]} position={[-1.2,-1.1,0.8]}><meshStandardMaterial color="#fcd34d" metalness={0.5} roughness={0.25} /></Sphere></Float>
      <Float speed={1} floatIntensity={0.8}><Box args={[0.18,1.8,0.18]} position={[2.1,-0.4,-0.2]}><meshStandardMaterial color="#f5deb3" /></Box></Float>
      <Float speed={1.3} floatIntensity={0.7}><Sphere args={[0.22,32,32]} position={[2.1,0.7,-0.2]}><meshStandardMaterial color="#86efac" emissive="#86efac" emissiveIntensity={0.25} /></Sphere></Float>
    </group>
  );
}

function Accessibility() {
  return (
    <group>
      <ambientLight intensity={0.75} /><directionalLight position={[4,5,5]} intensity={1.2} color="#fff2ea" /><pointLight position={[-4,2,2]} intensity={1} color="#fdba74" />
      <Float speed={1.2} floatIntensity={0.7}><group>
        <Torus args={[1.1,0.16,24,60]} rotation={[Math.PI/2,0,0]} position={[0,0,0]}><meshStandardMaterial color="#f2a68a" roughness={0.25} metalness={0.2} /></Torus>
        <Torus args={[1.1,0.16,24,60]} rotation={[0,0,0]} position={[0,0,0]}><meshStandardMaterial color="#93c5fd" roughness={0.25} metalness={0.2} /></Torus>
        <Torus args={[1.1,0.16,24,60]} rotation={[0,Math.PI/2,0]} position={[0,0,0]}><meshStandardMaterial color="#fde68a" roughness={0.25} metalness={0.2} /></Torus>
        <Sphere args={[0.45,32,32]}><meshStandardMaterial color="#fff7ed" roughness={0.2} /></Sphere>
      </group></Float>
      {[[-2,0.8,0],[2,-0.6,0.2],[-1.6,-1.1,0.6],[1.8,1.1,-0.2]].map((p,i)=>(<Float key={i} speed={1+i*0.15} floatIntensity={0.9}><RoundedBox args={[0.55,0.55,0.55]} radius={0.1} smoothness={3} position={p}><meshStandardMaterial color={['#fed7aa','#bfdbfe','#bbf7d0','#fecaca'][i]} /></RoundedBox></Float>))}
      <Float speed={0.8} floatIntensity={0.5}><Box args={[3.2,0.12,0.7]} position={[0,-1.6,0]}><meshStandardMaterial color="#fcdcc8" /></Box></Float>
    </group>
  );
}

function Accommodation() {
  return (
    <group>
      <ambientLight intensity={0.75} /><directionalLight position={[5,6,4]} intensity={1.2} color="#fff1e8" /><pointLight position={[-3,2,3]} intensity={1} color="#fbcfe8" />
      <Float speed={1.1} floatIntensity={0.6}><group position={[0,-0.4,0]}>
        <RoundedBox args={[2.2,1.4,1.8]} radius={0.08} smoothness={3} position={[0,0,0]}><meshStandardMaterial color="#f7d7c8" roughness={0.45} /></RoundedBox>
        <Cone args={[1.7,1.1,4]} position={[0,1.2,0]} rotation={[0,Math.PI/4,0]}><meshStandardMaterial color="#c98b8f" roughness={0.5} /></Cone>
        <RoundedBox args={[0.5,0.8,0.1]} radius={0.04} smoothness={2} position={[0,-0.3,0.91]}><meshStandardMaterial color="#8b5e5e" /></RoundedBox>
        <Box args={[0.45,0.45,0.1]} position={[-0.65,0.15,0.91]}><meshStandardMaterial color="#bfdbfe" emissive="#bfdbfe" emissiveIntensity={0.3} /></Box>
        <Box args={[0.45,0.45,0.1]} position={[0.65,0.15,0.91]}><meshStandardMaterial color="#bfdbfe" emissive="#bfdbfe" emissiveIntensity={0.3} /></Box>
      </group></Float>
      <Float speed={1.6} floatIntensity={1}><Sphere args={[0.28,32,32]} position={[-1.9,1.2,0.6]}><meshStandardMaterial color="#fde68a" emissive="#fde68a" emissiveIntensity={0.4} /></Sphere></Float>
      <Float speed={1.3} floatIntensity={0.8}><RoundedBox args={[0.7,0.25,0.5]} radius={0.08} smoothness={2} position={[1.9,-0.9,0.6]}><meshStandardMaterial color="#e9d5ff" /></RoundedBox></Float>
      <Float speed={1} floatIntensity={0.7}><Cylinder args={[0.08,0.08,1.2,16]} position={[2.1,0.1,-0.4]}><meshStandardMaterial color="#bbf7d0" /></Cylinder></Float>
      <Float speed={1} floatIntensity={0.7}><Sphere args={[0.35,24,24]} position={[2.1,0.85,-0.4]}><meshStandardMaterial color="#86efac" /></Sphere></Float>
    </group>
  );
}

function General() {
  return (
    <group>
      <ambientLight intensity={0.75} /><directionalLight position={[5,5,5]} intensity={1.2} /><pointLight position={[-3,2,3]} intensity={1.1} color="#93c5fd" />
      <Float speed={1.3} floatIntensity={0.8}><group>
        {[[-1.2,0.8,0],[1.2,0.7,0.2],[0,-1,0.5],[-0.2,0.1,-0.2],[1.6,-0.8,-0.2],[-1.7,-0.7,0.4]].map((p,i)=>(
          <Sphere key={i} args={[0.2,24,24]} position={p}><meshStandardMaterial color={['#7dd3fc','#a5b4fc','#86efac','#fbcfe8','#fde68a','#c4b5fd'][i]} /></Sphere>
        ))}
        {[ [[-1.2,0.8,0],[-0.2,0.1,-0.2]], [[1.2,0.7,0.2],[-0.2,0.1,-0.2]], [[0,-1,0.5],[-0.2,0.1,-0.2]], [[1.6,-0.8,-0.2],[1.2,0.7,0.2]], [[-1.7,-0.7,0.4],[-0.2,0.1,-0.2]], [[-1.2,0.8,0],[1.2,0.7,0.2]] ].map((pair,i)=>{
          const a=pair[0], b=pair[1]; const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2]; const len=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
          return <mesh key={i} position={mid} rotation={[0,0, Math.atan2(b[1]-a[1], b[0]-a[0])]}><boxGeometry args={[len,0.03,0.03]} /><meshStandardMaterial color="#bfdbfe" transparent opacity={0.8} /></mesh>;
        })}
      </group></Float>
      <Float speed={1.8} floatIntensity={1}><RoundedBox args={[1.2,0.8,0.15]} radius={0.15} smoothness={3} position={[0.2,1.6,0.4]}><meshStandardMaterial color="#ffffff" transparent opacity={0.85} /></RoundedBox></Float>
      <Float speed={1.5} floatIntensity={0.9}><Torus args={[0.55,0.08,20,50]} position={[1.8,-0.1,0.7]} rotation={[0.5,0.5,0]}><meshStandardMaterial color="#f9a8d4" /></Torus></Float>
    </group>
  );
}

const SCENES = { academic: Academic, wellbeing: Wellbeing, financial: Financial, accessibility: Accessibility, accommodation: Accommodation, general: General };

export default function DepartmentScene({ type, className = '' }) {
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGLSupport();
  const Scene = SCENES[type] || General;
  if (!webgl) {
    return (
      <div className={`w-full h-full flex items-center justify-center ${className}`}>
        <div className="relative w-64 h-64">
          <div className="absolute inset-0 rounded-full bg-white/20 blur-2xl" />
          <div className="absolute inset-8 rounded-[2rem] bg-white/20 border border-white/40 backdrop-blur-xl rotate-6" />
          <div className="absolute inset-14 rounded-[1.5rem] bg-white/30 border border-white/50 -rotate-6" />
        </div>
      </div>
    );
  }
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas camera={{ position: [0, 0, 6.5], fov: 50 }} dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          {!reduced ? <Scene /> : <group><ambientLight intensity={0.8} /><directionalLight position={[4,5,4]} intensity={1.2} /><Scene /></group>}
          <ContactShadows position={[0, -2.1, 0]} opacity={0.28} scale={12} blur={2.5} far={4} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
