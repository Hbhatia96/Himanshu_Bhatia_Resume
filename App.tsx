import React, { useState, useEffect, useRef, Suspense } from 'react';
import { motion, useScroll, useSpring, useTransform, AnimatePresence, useMotionValueEvent } from 'framer-motion';
import {
  EXPERIENCES,
  ACHIEVEMENTS,
  SKILLS,
  PROJECTS
} from './constants';
import {
  ChevronDown,
  Briefcase,
  GraduationCap,
  Mail,
  Phone,
  Linkedin,
  Github,
  Codesandbox,
  MapPin,
  Award,
  Box,
  Layout,
  Sun,
  Moon,
  Code,
  Folder,
  ExternalLink
} from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, Float } from '@react-three/drei';
import { ThreeDCanvas } from './ThreeDCanvas';

// --- CLAY BUST AVATAR (Updated: Snug Hat, Fitting Headphones, Realistic Laptop) ---
const ClayBust = ({ scale = 2.5, ...props }) => {
  const group = useRef<any>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t / 2) * 0.2;
    group.current.rotation.z = Math.sin(t / 3) * 0.02;
  });

  return (
    <group ref={group} scale={scale} {...props}>
      {/* --- BODY --- */}
      <mesh position={[0, -0.8, 0]}>
        {/* Simple rounded shoulders */}
        <sphereGeometry args={[0.7, 32, 32, 0, Math.PI * 2, 0, Math.PI / 1.8]} />
        <meshStandardMaterial color="#1f2937" roughness={0.7} />
      </mesh>

      {/* --- HEAD GROUP --- */}
      <group position={[0, 0.1, 0]}>
        {/* Face */}
        <mesh>
          <sphereGeometry args={[0.55, 64, 64]} />
          <meshStandardMaterial color="#eecab5" roughness={0.4} />
        </mesh>

        {/* Nose - Big & Reddish */}
        <mesh position={[0, 0, 0.55]}>
          <capsuleGeometry args={[0.1, 0.09, 4, 16]} />
          <meshStandardMaterial color="#e68d7c" roughness={0.3} />
        </mesh>

        {/* Ears - Positioned at y=0, x=0.55 */}
        <mesh position={[0.55, 0, 0]} rotation={[0, 0, -0.2]}>
          <sphereGeometry args={[0.18, 32, 32]} />
          <meshStandardMaterial color="#eecab5" roughness={0.4} />
        </mesh>
        <mesh position={[-0.55, 0, 0]} rotation={[0, 0, 0.2]}>
          <sphereGeometry args={[0.18, 32, 32]} />
          <meshStandardMaterial color="#eecab5" roughness={0.4} />
        </mesh>

        {/* Eyes - Small vertical ovals */}
        <mesh position={[0.18, 0.15, 0.45]}>
          <capsuleGeometry args={[0.04, 0.08, 4, 8]} />
          <meshStandardMaterial color="#111" />
        </mesh>
        <mesh position={[-0.18, 0.15, 0.45]}>
          <capsuleGeometry args={[0.04, 0.08, 4, 8]} />
          <meshStandardMaterial color="#111" />
        </mesh>

        {/* Eyebrows */}
        <mesh position={[0.18, 0.35, 0.42]} rotation={[0, 0, (Math.PI / 2) - 0.1]}>
          <capsuleGeometry args={[0.035, 0.2, 4, 8]} />
          <meshStandardMaterial color="#111" />
        </mesh>
        <mesh position={[-0.18, 0.35, 0.42]} rotation={[0, 0, (Math.PI / 2) + 0.1]}>
          <capsuleGeometry args={[0.035, 0.2, 4, 8]} />
          <meshStandardMaterial color="#111" />
        </mesh>

        {/* Glasses */}
        <group position={[0, 0.15, 0.48]}>
          {/* Rims */}
          <mesh position={[0.18, 0, 0.07]}>
            <torusGeometry args={[0.14, 0.015, 16, 48]} />
            <meshStandardMaterial color="#99bcca" />
          </mesh>
          <mesh position={[-0.18, 0, 0.07]}>
            <torusGeometry args={[0.14, 0.015, 16, 48]} />
            <meshStandardMaterial color="#99bcca" />
          </mesh>
          {/* Bridge */}
          <mesh position={[0, 0.03, 0]}>
            <boxGeometry args={[0.1, 0.015, 0.3]} />
            <meshStandardMaterial color="#99bcca" />
          </mesh>
          {/* Temple Pieces */}
          <mesh position={[0.3, 0, -0.2]} rotation={[0, 0.2, 0]}>
            <boxGeometry args={[0.015, 0.015, 0.4]} />
            <meshStandardMaterial color="#99bcca" />
          </mesh>
          <mesh position={[-0.3, 0, -0.2]} rotation={[0, -0.2, 0]}>
            <boxGeometry args={[0.015, 0.015, 0.4]} />
            <meshStandardMaterial color="#99bcca" />
          </mesh>
        </group>

        {/* --- TRUCKER HAT (Lower Profile, Snug Fit) --- */}
        {/* Moved Group down to 0.1 (center of head) to align better */}
        <group position={[0, 0.1, 0]}>
          {/* Dome (Back) - Squashed Y scale for snug fit */}
          <mesh position={[0, 0.25, -0.1]} scale={[1, 0.8, 1]}>
            <sphereGeometry args={[0.57, 32, 32, 0, Math.PI * 2, 0, Math.PI / 1.7]} />
            <meshStandardMaterial color="#ef4444" roughness={0.4} />
          </mesh>

          {/* Front Panel - Adjusted position for lower profile */}
          <mesh position={[0, 0.4, 0.38]} rotation={[-0.25, 0, 0]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.9} />
          </mesh>

          {/* Brim - Lowered */}
          <mesh position={[0, 0.22, 0.42]} rotation={[-0.15, 0, 0]} scale={[1.3, 1, 1.5]}>
            <cylinderGeometry args={[0.45, 0.45, 0.02, 32]} />
            <meshStandardMaterial color="#ef4444" roughness={0.4} />
          </mesh>

          {/* Top Button - Lowered */}
          <mesh position={[0, 0.68, -0.1]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial color="#ef4444" />
          </mesh>
        </group>

        {/* --- HEADPHONES (Fitted Arch) --- */}
        <group position={[0, 0, 0]}>
          {/* Band - Reduced Y scale (1.15) to fit snug over the lower hat */}
          <mesh rotation={[0, 0, 0]} position={[0, 0.05, 0]} scale={[1.02, 1.15, 1.02]}>
            <torusGeometry args={[0.68, 0.045, 16, 48, Math.PI]} />
            <meshStandardMaterial color="#6366f1" roughness={0.3} />
          </mesh>
          {/* Cups */}
          <mesh position={[0.72, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.18, 0.18, 0.15, 32]} />
            <meshStandardMaterial color="#6366f1" />
          </mesh>
          <mesh position={[-0.72, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.18, 0.18, 0.15, 32]} />
            <meshStandardMaterial color="#6366f1" />
          </mesh>
          {/* Ear Cushions */}
          <mesh position={[0.64, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.14, 0.05, 16, 32]} />
            <meshStandardMaterial color="#111" roughness={0.9} />
          </mesh>
          <mesh position={[-0.64, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.14, 0.05, 16, 32]} />
            <meshStandardMaterial color="#111" roughness={0.9} />
          </mesh>
        </group>
      </group>

      {/* --- LAPTOP (Realistic Hinge & Angle) --- */}
      {/* Positioned at desk height relative to avatar, slight tilt for view */}
      <group position={[0, -0.7, 1.1]} rotation={[0.5, 0, 0]}>
        {/* Base (Chassis) */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.9, 0.03, 0.6]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.2} />
        </mesh>

        {/* Keyboard Well */}
        <mesh position={[0, 0.016, -0.05]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.82, 0.38]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>

        {/* Keys */}
        <group position={[0, 0.02, -0.05]}>
          <mesh position={[0, 0, -0.12]}>
            <boxGeometry args={[0.78, 0.01, 0.04]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0, 0, -0.06]}>
            <boxGeometry args={[0.78, 0.01, 0.04]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.78, 0.01, 0.04]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0, 0, 0.06]}>
            <boxGeometry args={[0.78, 0.01, 0.04]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0, 0, 0.12]}>
            <boxGeometry args={[0.3, 0.01, 0.04]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
        </group>

        {/* Trackpad */}
        <mesh position={[0, 0.016, 0.2]}>
          <boxGeometry args={[0.3, 0.01, 0.14]} />
          <meshStandardMaterial color="#94a3b8" />
        </mesh>

        {/* Cylinder Hinge */}
        <mesh position={[0, 0.015, -0.3]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.015, 0.015, 0.8, 32]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>

        {/* Screen Group - Open ~110 degrees */}
        {/* Pivot at back edge */}
        <group position={[0, 0.02, -0.3]} rotation={[-0.4, 0, 0]}>
          {/* Screen Frame */}
          <mesh position={[0, 0.28, 0]}>
            <boxGeometry args={[0.9, 0.56, 0.02]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.2} />
          </mesh>
          {/* Bezel */}
          <mesh position={[0, 0.28, 0.011]}>
            <planeGeometry args={[0.88, 0.54]} />
            <meshStandardMaterial color="#000" />
          </mesh>
          {/* Display (Emissive) */}
          <mesh position={[0, 0.28, 0.012]}>
            <planeGeometry args={[0.85, 0.5]} />
            <meshStandardMaterial color="#000" emissive="#4f46e5" emissiveIntensity={0.6} />
          </mesh>
          {/* Content on Screen */}
          <mesh position={[-0.2, 0.38, 0.013]}>
            <planeGeometry args={[0.3, 0.02]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
          <mesh position={[-0.2, 0.33, 0.013]}>
            <planeGeometry args={[0.2, 0.02]} />
            <meshBasicMaterial color="#c084fc" />
          </mesh>
          <mesh position={[-0.2, 0.28, 0.013]}>
            <planeGeometry args={[0.25, 0.02]} />
            <meshBasicMaterial color="#4ade80" />
          </mesh>
        </group>
      </group>
    </group>
  );
};

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [showTopBtn, setShowTopBtn] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const yBg = useTransform(scrollYProgress, [0, 1], [0, -300]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setShowTopBtn(latest > 0.1);
  });

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  useEffect(() => {
    if (viewMode === '3d') return;
    const handleScroll = () => {
      const sections = ['hero', 'journey', 'skills', 'projects', 'awards', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= -300 && rect.top <= 300) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [viewMode]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const cardBase = theme === 'dark'
    ? 'bg-slate-900/40 border-slate-800/50 hover:border-cyan-500/30'
    : 'bg-white/80 border-slate-200/80 hover:border-cyan-500/50 shadow-sm';

  const textDim = theme === 'dark' ? 'text-slate-400' : 'text-slate-600';
  const textHeading = theme === 'dark' ? 'text-slate-100' : 'text-slate-900';

  return (
    <div className={`relative min-h-screen ${viewMode === '3d' ? 'overflow-hidden' : ''} transition-colors duration-500`}>
      {/* Fixed UI Controls */}
      <div className="fixed top-6 right-6 z-[110] flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className={`p-3 rounded-full border backdrop-blur-xl transition-all shadow-xl ${theme === 'dark' ? 'bg-slate-900 border-slate-800 text-yellow-400' : 'bg-white border-slate-200 text-orange-500'
            }`}
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setViewMode(viewMode === '2d' ? '3d' : '2d')}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm backdrop-blur-xl border transition-all shadow-2xl relative overflow-hidden group ${viewMode === '3d'
            ? 'bg-white text-slate-950 border-white'
            : theme === 'dark'
              ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/50'
              : 'bg-cyan-600 text-white border-cyan-600'
            }`}
        >
          <div className="absolute inset-0 shimmer-bg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className="relative flex items-center gap-2">
            {viewMode === '2d' ? <>
              <Box className="w-4 h-4" />
              3D View
              <span className="ml-1 px-1.5 py-0.5 rounded bg-yellow-400 text-slate-900 text-[8px] font-black uppercase tracking-wider">Beta</span>
            </> : <><Layout className="w-4 h-4" /> 2D View</>}
          </span>
        </motion.button>
      </div>

      <AnimatePresence mode="wait">
        {viewMode === '3d' ? (
          <motion.div key="3d" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-0">
            <Suspense fallback={
              <div className="h-screen w-screen bg-slate-950 flex flex-col items-center justify-center font-mono text-cyan-500 uppercase tracking-widest gap-4">
                <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                Synchronizing Time Interface...
              </div>
            }>
              <ThreeDCanvas theme={theme} />
            </Suspense>
          </motion.div>
        ) : (
          <motion.div key="2d" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Scroll Progress */}
            <motion.div
              className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 z-[100] origin-left"
              style={{ scaleX }}
            />

            {/* Nav */}
            <nav className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 px-8 py-4 backdrop-blur-2xl border rounded-full shadow-2xl hidden md:flex items-center gap-10 transition-all ${theme === 'dark' ? 'bg-slate-900/60 border-slate-800/50' : 'bg-white/70 border-slate-200/50'
              }`}>
              {['Hero', 'Journey', 'Skills', 'Projects', 'Awards'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item.toLowerCase())}
                  className={`text-sm font-bold transition-all duration-300 hover:text-cyan-500 ${activeSection === item.toLowerCase() ? 'text-cyan-500 underline underline-offset-8' : theme === 'dark' ? 'text-slate-400' : 'text-slate-500'
                    }`}
                >
                  {item}
                </button>
              ))}
            </nav>

            {/* Background Blobs */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
              <motion.div className="absolute inset-0 opacity-20" style={{ y: yBg }}>
                <div className={`absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full filter blur-[120px] animate-blob ${theme === 'dark' ? 'bg-cyan-600' : 'bg-cyan-300'}`} />
                <div className={`absolute top-1/2 right-1/4 w-[500px] h-[500px] rounded-full filter blur-[120px] animate-blob animation-delay-2000 ${theme === 'dark' ? 'bg-violet-600' : 'bg-violet-300'}`} />
              </motion.div>
            </div>

            <main className="relative z-10">
              {/* Hero */}
              <section id="hero" className="min-h-screen flex flex-col items-center justify-center px-6 pt-24">
                <div className="w-full max-w-6xl mx-auto flex flex-col gap-10">

                  {/* Row 1: Name and Avatar */}
                  <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-20">
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex-1 text-center lg:text-left"
                    >
                      <div className={`flex items-center self-baseline justify-self-center lg:justify-self-start mb-6 px-6 py-2 rounded-full border backdrop-blur-md ${theme === 'dark' ? 'bg-slate-800/50 border-slate-700/50' : 'bg-white/80 border-slate-200 shadow-sm'}`}>
                        <span className="text-cyan-500 text-xs font-black tracking-[0.3em] uppercase ">Senior Web Developer </span> <span className="text-xl pl-1">✨</span>
                      </div>
                      <h1 className="text-7xl md:text-9xl font-black font-display tracking-tighter leading-[0.9]">
                        Himanshu <br />
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent">Bhatia</span>
                      </h1>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-[320px] h-[400px] lg:w-[500px] lg:h-[600px] relative shrink-0 -top-[40px]"
                    >
                      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 8.5], fov: 35 }}>
                        <ambientLight intensity={1.5} />
                        <spotLight position={[5, 10, 5]} angle={0.5} penumbra={1} intensity={2} castShadow color="#ffffff" />
                        <pointLight position={[-5, 5, -5]} intensity={1.5} color="#4f46e5" />
                        {/* Back light for hair rim */}
                        <spotLight position={[0, 5, -5]} intensity={1} color="#e0e7ff" />

                        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5} floatingRange={[-0.1, 0.1]}>
                          <ClayBust position={[0, -0.6, 0]} scale={1.6} />
                        </Float>
                        <Environment preset="city" />
                        <ContactShadows opacity={0.3} scale={10} blur={2.5} far={4} color="#000000" />
                      </Canvas>
                    </motion.div>
                  </div>

                  {/* Row 2: Description */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="w-full"
                  >
                    <p className={`text-2xl md:text-3xl font-light leading-snug text-center lg:text-left ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                      Leading edge web systems at scale. Former <span className="font-bold text-cyan-500">IBM</span> Senior Dev. Currently building the future of digital publishing.
                    </p>
                  </motion.div>

                  {/* Row 3: Buttons */}
                  <div className="flex justify-center lg:justify-start pt-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => scrollTo('journey')}
                      className="px-12 py-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-black rounded-3xl shadow-2xl shadow-cyan-500/20 flex items-center gap-4 relative overflow-hidden group"
                    >
                      <div className="absolute inset-0 shimmer-bg opacity-30" />
                      <span className="relative flex items-center gap-3">EXPLORE JOURNEY <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" /></span>
                    </motion.button>
                  </div>

                </div>
              </section>

              {/* Journey */}
              <section id="journey" className="py-40 px-4">
                <div className="max-w-4xl mx-auto">
                  <div className="mb-32 text-center">
                    <h2 className={`text-6xl font-black font-display mb-4 ${textHeading}`}>Career <span className="text-cyan-500">Log</span></h2>
                    <p className={`${textDim} text-lg font-light`}>The evolution of a craft spanning over 7 years in the digital space.</p>
                  </div>

                  <div className={`relative border-l-2 ml-4 md:ml-12 pl-12 md:pl-20 space-y-40 ${theme === 'dark' ? 'border-slate-800' : 'border-slate-200'}`}>
                    {EXPERIENCES.map((exp, idx) => (
                      <motion.div key={idx} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative group">
                        <div className={`absolute -left-[82px] md:-left-[115px] top-0 w-16 h-16 rounded-3xl flex items-center justify-center shadow-2xl z-20 border-2 transition-all duration-500 ${theme === 'dark' ? 'bg-slate-900 border-slate-700 text-cyan-400 group-hover:border-cyan-500' : 'bg-white border-slate-100 text-cyan-600 group-hover:border-cyan-500'
                          }`}>
                          <Briefcase className="w-7 h-7" />
                        </div>
                        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-4 mb-8">
                          <h3 className={`text-4xl font-black tracking-tight ${textHeading}`}>{exp.company}</h3>
                          <span className={`text-sm font-mono tracking-widest px-4 py-2 rounded-xl border ${theme === 'dark' ? 'bg-slate-900/50 border-slate-800 text-slate-500' : 'bg-slate-100 border-slate-200 text-slate-600'}`}>
                            {exp.period}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 mb-10">
                          <span className="px-5 py-2 bg-cyan-500/10 text-cyan-500 text-xs font-black rounded-xl border border-cyan-500/20 uppercase tracking-widest">{exp.role}</span>
                          <span className={`flex items-center gap-1.5 text-xs uppercase font-bold tracking-widest ${textDim}`}><MapPin className="w-4 h-4" />{exp.location}</span>
                        </div>
                        <ul className={`space-y-8 ${textDim} text-lg font-light leading-relaxed`}>
                          {exp.description.map((desc, i) => (
                            <li key={i} className="flex gap-5">
                              <span className="shrink-0 w-2 h-2 bg-cyan-500 rounded-full mt-3 shadow-[0_0_15px_rgba(6,182,212,0.8)]" />
                              {desc}
                            </li>
                          ))}
                        </ul>
                        {exp.highlights && (
                          <div className="mt-12 flex flex-wrap gap-4">
                            {exp.highlights.map((h, i) => (
                              <div key={i} className={`flex items-center gap-3 px-6 py-3 rounded-2xl border transition-all hover:scale-105 ${theme === 'dark' ? 'bg-yellow-500/5 border-yellow-500/20 text-yellow-500' : 'bg-yellow-50 border-yellow-200 text-yellow-700'
                                }`}>
                                <Award className="w-5 h-5" />
                                <span className="font-black text-xs uppercase tracking-widest">{h}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    ))}

                    {/* VIPS Education */}
                    <div className="relative group">
                      <div className={`absolute -left-[82px] md:-left-[115px] top-0 w-16 h-16 rounded-3xl flex items-center justify-center shadow-2xl z-20 border-2 transition-all duration-500 ${theme === 'dark' ? 'bg-slate-900 border-slate-700 text-violet-400 group-hover:border-violet-500' : 'bg-white border-slate-100 text-violet-600 group-hover:border-violet-500'
                        }`}>
                        <GraduationCap className="w-7 h-7" />
                      </div>
                      <h3 className={`text-4xl font-black mb-4 ${textHeading}`}>VIPS (GGSIPU)</h3>
                      <p className={`text-xl font-bold mb-4 ${theme === 'dark' ? 'text-violet-400' : 'text-violet-600'}`}>BCA - Bachelor of Computer Applications</p>
                      <p className={`text-lg font-light leading-relaxed ${textDim}`}>
                        Vivekananda Institute of Professional Studies, affiliated with Guru Gobind Singh Indraprastha University - 2018 Pass Out
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Skills Section */}
              <section id="skills" className={`py-40 px-4 transition-colors duration-500 ${theme === 'dark' ? 'bg-slate-900/20' : 'bg-slate-50'}`}>
                <div className="max-w-6xl mx-auto">
                  <div className="text-center mb-24">
                    <h2 className={`text-6xl font-black font-display mb-4 ${textHeading}`}>Tech <span className="text-cyan-500">Arsenal</span></h2>
                    <div className="w-24 h-2 bg-cyan-500 mx-auto rounded-full" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {SKILLS.map((skillGroup, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ y: -5 }}
                        className={`p-10 rounded-[40px] border backdrop-blur-md transition-all ${cardBase}`}
                      >
                        <div className="flex items-center gap-4 mb-8">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${theme === 'dark' ? 'bg-cyan-500/10 text-cyan-400' : 'bg-cyan-50 text-cyan-600'}`}>
                            <Code className="w-7 h-7" />
                          </div>
                          <h3 className={`text-2xl font-bold ${textHeading}`}>{skillGroup.category}</h3>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          {skillGroup.items.map((item, i) => (
                            <span key={i} className={`px-4 py-2 rounded-xl text-sm font-medium border ${theme === 'dark'
                              ? 'bg-slate-800/50 border-slate-700 text-slate-300'
                              : 'bg-white border-slate-200 text-slate-600'
                              }`}>
                              {item}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Projects Section */}
              <section id="projects" className="py-40 px-4">
                <div className="max-w-6xl mx-auto">
                  <div className="text-center mb-24">
                    <h2 className={`text-6xl font-black font-display mb-4 ${textHeading}`}>Selected <span className="text-violet-500">Works</span></h2>
                    <p className={`${textDim} text-lg font-light`}>A showcase of personal and professional endeavors.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {PROJECTS.map((project, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ scale: 1.02 }}
                        className={`group p-10 rounded-[40px] border flex flex-col h-full relative overflow-hidden ${cardBase}`}
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        <div className="flex justify-between items-start mb-8 relative z-10">
                          <div className={`w-16 h-16 rounded-3xl flex items-center justify-center border transition-colors ${theme === 'dark' ? 'bg-slate-900 border-slate-800 text-violet-400' : 'bg-white border-slate-100 text-violet-600'
                            }`}>
                            <Folder className="w-8 h-8" />
                          </div>
                          <span className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border ${theme === 'dark' ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-500'
                            }`}>
                            {project.type}
                          </span>
                        </div>

                        <h3 className={`text-3xl font-black mb-4 group-hover:text-violet-500 transition-colors ${textHeading}`}>{project.title}</h3>
                        <p className={`text-lg font-light leading-relaxed mb-8 flex-grow ${textDim}`}>{project.description}</p>

                        {/* --- PROJECT LINKS --- */}
                        <div className="flex flex-wrap gap-3 mb-6 relative z-10">
                          {project.link && (
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${theme === 'dark' ? 'bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20' : 'bg-cyan-50 text-cyan-600 hover:bg-cyan-100'
                              }`}>
                              Live Demo <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {project.links?.map((link, i) => (
                            <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${theme === 'dark' ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                              }`}>
                              {link.label} <ExternalLink className="w-3 h-3" />
                            </a>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-2 pt-8 border-t border-slate-800/10 relative z-10">
                          {project.techStack.map((tech, i) => (
                            <span key={i} className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg ${theme === 'dark' ? 'bg-violet-500/10 text-violet-300' : 'bg-violet-50 text-violet-600'
                              }`}>
                              {tech}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Awards/Achievements */}
              <section id="awards" className="py-40 px-4 bg-slate-950/20 transition-colors duration-500">
                <div className="max-w-6xl mx-auto">
                  <div className="text-center mb-24">
                    <h2 className={`text-6xl font-black font-display mb-4 ${textHeading}`}>Milestones</h2>
                    <div className="w-24 h-2 bg-yellow-500 mx-auto rounded-full" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {ACHIEVEMENTS.map((award, idx) => (
                      <motion.div key={idx} whileHover={{ y: -10 }} className={`p-12 rounded-[50px] border flex flex-col items-center text-center backdrop-blur-3xl group shadow-2xl relative overflow-hidden ${cardBase}`}>
                        <div className="absolute inset-0 shimmer-bg opacity-0 group-hover:opacity-5 transition-opacity" />
                        <div className="w-24 h-24 bg-yellow-500/10 rounded-[35px] flex items-center justify-center text-yellow-500 mb-10 border border-yellow-500/20 group-hover:scale-110 transition-transform">
                          <Award className="w-12 h-12" />
                        </div>
                        <h4 className={`text-2xl font-black mb-6 ${textHeading}`}>{award.title}</h4>
                        <p className={`text-lg font-light leading-relaxed mb-8 ${textDim}`}>{award.description}</p>
                        <div className="mt-auto pt-8 border-t border-slate-800/50 w-full text-[10px] font-black text-yellow-500 uppercase tracking-[0.4em]">{award.award}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Contact Footer */}
              <footer id="contact" className={`py-40 px-4 border-t transition-all duration-500 ${theme === 'dark' ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-100'}`}>
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24">
                  <div>
                    <h2 className={`text-7xl font-black font-display mb-12 tracking-tighter leading-none ${textHeading}`}>Let's Build <br /><span className="text-cyan-500">Together</span></h2>
                    <div className="space-y-12">
                      {[
                        { icon: Mail, label: 'Email', value: 'himanshubhatia1996@gmail.com', isLink: true },
                        { icon: Phone, label: 'Call', value: '+91 7011131575', isLink: true },
                        { icon: MapPin, label: 'Based In', value: 'New Delhi, India', isLink: false }
                      ].map((link, i) => (
                        <div key={i} className="flex items-center gap-10 group">
                          <div className={`w-20 h-20 rounded-[30px] flex items-center justify-center shrink-0 border-2 transition-all ${theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-100 shadow-sm'
                            } group-hover:scale-110 group-hover:border-cyan-500`}>
                            <link.icon className={`w-8 h-8 ${theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}`} />
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em] mb-1">{link.label}</p>
                            {link.isLink ? <a href={`${link.label === "Email" ? "mailto" : "tel"}:${link.value}`} className={`text-2xl font-bold break-all ${textHeading}`}>{link.value}</a> : <p className={`text-2xl font-bold ${textHeading}`}>{link.value}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={`p-16 rounded-[60px] border flex flex-col gap-12 ${theme === 'dark' ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="grid grid-cols-2 gap-8">
                      <a href="https://www.linkedin.com/in/himanshu-bhatia-a71a27116" target="_blank" className="flex flex-col items-center gap-6 group">
                        <div className="w-24 h-24 bg-cyan-500/10 rounded-[35px] flex items-center justify-center border-2 border-transparent group-hover:border-cyan-500 transition-all">
                          <Linkedin className="w-10 h-10 text-cyan-500" />
                        </div>
                        <span className={`font-black text-[10px] uppercase tracking-widest ${textHeading}`}>LinkedIn</span>
                      </a>
                      <a href="https://github.com/Hbhatia96" target="_blank" className="flex flex-col items-center gap-6 group">
                        <div className="w-24 h-24 bg-slate-500/10 rounded-[35px] flex items-center justify-center border-2 border-transparent group-hover:border-slate-400 transition-all">
                          <Github className={`w-10 h-10 ${theme === 'dark' ? 'text-white' : 'text-black'}`} />
                        </div>
                        <span className={`font-black text-[10px] uppercase tracking-widest ${textHeading}`}>GitHub</span>
                      </a>
                      <a href="https://codesandbox.io/u/hbhatia96" target="_blank" className="flex flex-col items-center gap-6 group">
                        <div className="w-24 h-24 bg-slate-500/10 rounded-[35px] flex items-center justify-center border-2 border-transparent group-hover:border-slate-400 transition-all">
                          <Codesandbox className={`w-10 h-10 ${theme === 'dark' ? 'text-white' : 'text-black'}`} />
                        </div>
                        <span className={`font-black text-[10px] uppercase tracking-widest ${textHeading}`}>Codesandbox</span>
                      </a>
                    </div>
                    <div className="text-center mt-auto">
                      <h4 className={`text-3xl font-black font-display mb-2 ${textHeading}`}>HIMANSHU BHATIA</h4>
                      <p className="text-slate-500 text-[10px] font-black tracking-[0.6em] uppercase">© 2026 Digital Portfolio</p>
                    </div>
                  </div>
                </div>
              </footer>
            </main>

            {/* Back to Top */}
            <AnimatePresence>
              {showTopBtn && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="fixed bottom-12 right-12 z-[60] w-16 h-16 bg-white text-slate-950 rounded-[25px] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
                >
                  <ChevronDown className="w-8 h-8 rotate-180" />
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};