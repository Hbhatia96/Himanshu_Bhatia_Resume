import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  Float, 
  Stars, 
  ScrollControls, 
  Scroll, 
  Html,
  Text,
  Environment,
  useScroll
} from '@react-three/drei';
import * as THREE from 'three';
import { EXPERIENCES, SKILLS } from './constants';

const Milestone = ({ experience, index, theme }: any) => {
  const color = index % 2 === 0 ? "#06b6d4" : "#8b5cf6";
  const positionY = -index * 12; // Spread items vertically
  
  return (
    <group position={[0, positionY, 0]}>
      {/* Connection Line Upwards */}
      <mesh position={[-2, 6, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 12]} />
        <meshBasicMaterial color={theme === 'dark' ? '#334155' : '#cbd5e1'} transparent opacity={0.5} />
      </mesh>

      {/* Decorative Glow Sphere */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[-4, 0, 0]}>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial 
            color={color} 
            emissive={color} 
            emissiveIntensity={2} 
            toneMapped={false}
          />
        </mesh>
      </Float>

      {/* Main Billboard UI */}
      <Html 
        position={[2, 0, 0]} 
        transform 
        occlude="blending"
        distanceFactor={6}
        center
      >
        <div className={`w-[600px] p-12 glass-card border-2 rounded-[50px] shadow-2xl transition-all duration-300 ${
          theme === 'dark' 
          ? 'bg-slate-900/95 border-slate-700/50 text-white' 
          : 'bg-white/95 border-slate-200 text-slate-900 shadow-xl'
        }`}>
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-cyan-500 font-black text-xs uppercase tracking-[0.3em] mb-2">{experience.period}</p>
              <h3 className="text-4xl font-black tracking-tighter leading-none">{experience.company}</h3>
            </div>
            <span className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest ${
              theme === 'dark' ? 'bg-slate-800 text-cyan-400 border border-cyan-500/20' : 'bg-cyan-50 text-cyan-600 border border-cyan-100'
            }`}>
              {experience.role}
            </span>
          </div>
          
          <ul className="space-y-4">
            {experience.description.map((item: string, i: number) => (
              <li key={i} className="flex gap-4 text-lg leading-relaxed font-light opacity-90">
                <span className="shrink-0 w-2 h-2 bg-cyan-500 rounded-full mt-2.5 shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Html>
    </group>
  );
};

const SkillVortex = ({ theme, positionY }: { theme: string, positionY: number }) => {
  const allSkills = useMemo(() => SKILLS.flatMap(s => s.items), []);
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame(() => {
     if(!groupRef.current) return;
     groupRef.current.rotation.z += 0.002;
  });

  return (
    <group ref={groupRef} position={[0, positionY, -5]}>
      {allSkills.map((skill, i) => {
        const angle = (i / allSkills.length) * Math.PI * 2;
        const radius = 6;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        
        return (
          <mesh key={i} position={[x, y, 0]} rotation={[0, 0, angle - Math.PI/2]}>
             <Text
              fontSize={0.5}
              color={theme === 'dark' ? "#06b6d4" : "#0891b2"}
            >
              {skill}
            </Text>
          </mesh>
        );
      })}
      <Text
        position={[0, 0, 0]}
        fontSize={2}
        color={theme === 'dark' ? "white" : "black"}
        anchorX="center"
        anchorY="middle"
      >
        CORE STACK
      </Text>
    </group>
  );
};

const TimelineScene = ({ theme }: { theme: string }) => {
  const scroll = useScroll();
  const groupRef = useRef<THREE.Group>(null);
  
  // Height per item matches Milestone positionY spacing
  const itemHeight = 12;
  const totalItems = EXPERIENCES.length + 1; // +1 for Skills
  
  useFrame(() => {
    if (!groupRef.current) return;
    // Move the entire group UP as we scroll down
    // scroll.offset goes 0 -> 1
    // We want to move from y=0 to y = totalHeight
    groupRef.current.position.y = scroll.offset * (totalItems * itemHeight);
  });

  return (
    <group ref={groupRef}>
      {/* Career Milestones */}
      {EXPERIENCES.map((exp, i) => (
        <Milestone 
          key={i} 
          index={i} 
          theme={theme} 
          experience={exp} 
        />
      ))}

      {/* Skill Vortex at the end */}
      <SkillVortex theme={theme} positionY={-(EXPERIENCES.length * itemHeight)} />
    </group>
  );
};

export const ThreeDCanvas: React.FC<{ theme: string }> = ({ theme }) => {
  return (
    <div className={`fixed inset-0 z-0 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#010409]' : 'bg-[#fcfcfd]'}`}>
      <Canvas shadows camera={{ position: [0, 0, 20], fov: 45 }}>
        <color attach="background" args={[theme === 'dark' ? "#010409" : "#fcfcfd"]} />
        <fog attach="fog" args={[theme === 'dark' ? "#010409" : "#fcfcfd", 10, 40]} />
        
        <ambientLight intensity={theme === 'dark' ? 0.8 : 1.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <spotLight 
          position={[0, 20, 10]} 
          angle={0.3} 
          penumbra={1} 
          intensity={2} 
          castShadow 
          color="#06b6d4"
        />

        {/* Adjust pages to match the content length approximately */}
        <ScrollControls pages={EXPERIENCES.length + 1} damping={0.3}>
          <TimelineScene theme={theme} />
          
          <Scroll html>
            <div className="w-screen h-[100vh] flex flex-col items-center justify-end pb-20 pointer-events-none">
              <div className="bg-black/20 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
                 <p className="text-white/50 text-[10px] font-black uppercase tracking-[0.4em] animate-pulse">Scroll to explore journey</p>
              </div>
            </div>
          </Scroll>
        </ScrollControls>

        {theme === 'dark' && <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />}
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};