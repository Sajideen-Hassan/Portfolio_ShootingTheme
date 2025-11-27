import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Crosshair } from 'lucide-react';

interface Target {
  id: number;
  x: number;
  y: number;
  code: string;
  hit: boolean;
}

interface LandingPageProps {
  onComplete: () => void;
}

export function LandingPage({ onComplete }: LandingPageProps) {
  const [gameStarted, setGameStarted] = useState(false);
  const [targets, setTargets] = useState<Target[]>([]);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const codeSnippets = [
    'React', 'TypeScript', 'Node.js', 'MongoDB', 
    'Express', 'CSS', 'JavaScript', 'API'
  ];

  useEffect(() => {
    if (gameStarted && targets.length === 0) {
      // Generate 8 random targets
      const newTargets = codeSnippets.map((code, index) => ({
        id: index,
        x: Math.random() * 70 + 15,
        y: Math.random() * 60 + 20,
        code,
        hit: false
      }));
      setTargets(newTargets);
    }
  }, [gameStarted]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (targets.length > 0 && targets.every(t => t.hit)) {
      setTimeout(() => {
        onComplete();
      }, 1500);
    }
  }, [targets, onComplete]);

  const handleTargetClick = (targetId: number, x: number, y: number) => {
    setTargets(prev => prev.map(t => 
      t.id === targetId ? { ...t, hit: true } : t
    ));

    // Create particle effect
    const newParticles = Array.from({ length: 12 }, (_, i) => ({
      id: Date.now() + i,
      x,
      y
    }));
    setParticles(prev => [...prev, ...newParticles]);

    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 1000);
  };

  const targetsRemaining = targets.filter(t => !t.hit).length;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-black via-slate-900 to-black">
      {/* Animated grid floor */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, #00ffff 1px, transparent 1px),
            linear-gradient(to bottom, #00ffff 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          transform: 'perspective(500px) rotateX(60deg)',
          transformOrigin: 'center center'
        }} />
      </div>

      {/* Binary rain background */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-cyan-400"
            style={{ left: `${i * 5}%` }}
            animate={{ y: ['0vh', '100vh'] }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * 2
            }}
          >
            {Array.from({ length: 10 }).map((_, j) => (
              <div key={j}>{Math.random() > 0.5 ? '1' : '0'}</div>
            ))}
          </motion.div>
        ))}
      </div>

      {/* HUD Elements */}
      {gameStarted && (
        <div className="absolute top-8 left-8 z-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-black/70 border border-cyan-400 p-6 backdrop-blur-sm"
            style={{ boxShadow: '0 0 20px rgba(0, 255, 255, 0.3)' }}
          >
            <div className="text-cyan-400 mb-2">MISSION STATUS</div>
            <div className="text-white">Targets Remaining: <span className="text-cyan-400">{targetsRemaining}</span></div>
            <div className="mt-2 h-2 bg-slate-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
                initial={{ width: '0%' }}
                animate={{ width: `${((8 - targetsRemaining) / 8) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        </div>
      )}

      {/* Particles */}
      <AnimatePresence>
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full pointer-events-none"
            style={{ left: particle.x, top: particle.y }}
            initial={{ scale: 1, opacity: 1 }}
            animate={{
              x: (Math.random() - 0.5) * 100,
              y: (Math.random() - 0.5) * 100,
              scale: 0,
              opacity: 0
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          />
        ))}
      </AnimatePresence>

      {/* Start screen */}
      {!gameStarted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex flex-col items-center justify-center z-10"
        >
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-12"
          >
            <h1 className="text-white mb-4" style={{ textShadow: '0 0 20px rgba(0, 255, 255, 0.8)' }}>
              MISSION PORTFOLIO
            </h1>
            <p className="text-cyan-400 max-w-lg mx-auto">
              Welcome to the digital arena. Complete the mission to unlock the developer profile.
            </p>
          </motion.div>

          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.6, type: 'spring' }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setGameStarted(true)}
            className="px-12 py-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-white relative overflow-hidden group"
          >
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.5 }}
              style={{ opacity: 0.2 }}
            />
            <span className="relative z-10 flex items-center gap-3">
              <Target className="w-6 h-6" />
              START MISSION
            </span>
          </motion.button>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12 text-slate-500 text-sm"
          >
            Click the targets to proceed
          </motion.div>
        </motion.div>
      )}

      {/* Game targets */}
      {gameStarted && (
        <>
          <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-30" />
          
          {targets.map(target => (
            <AnimatePresence key={target.id}>
              {!target.hit && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    position: 'absolute',
                    left: `${target.x}%`,
                    top: `${target.y}%`,
                    cursor: 'crosshair'
                  }}
                  className="z-10"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    handleTargetClick(target.id, rect.left + rect.width / 2, rect.top + rect.height / 2);
                  }}
                >
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.2 }}
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      y: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                    }}
                  >
                    <div className="w-24 h-24 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 backdrop-blur-sm border-2 border-cyan-400 flex items-center justify-center relative overflow-hidden group">
                      <motion.div
                        className="absolute inset-0 bg-cyan-400"
                        animate={{ opacity: [0.1, 0.3, 0.1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                      <span className="text-white relative z-10 text-sm text-center px-2">{target.code}</span>
                      <Crosshair className="absolute inset-0 m-auto w-12 h-12 text-cyan-400/50 group-hover:text-cyan-400" />
                    </div>
                    <div className="absolute -inset-1 bg-cyan-400 blur-xl opacity-30" />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          ))}

          {/* Custom cursor */}
          <motion.div
            className="fixed pointer-events-none z-50"
            style={{ left: cursorPos.x - 16, top: cursorPos.y - 16 }}
          >
            <Crosshair className="w-8 h-8 text-cyan-400" strokeWidth={2} />
          </motion.div>
        </>
      )}

      {/* Completion message */}
      {gameStarted && targetsRemaining === 0 && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center z-40 bg-black/50 backdrop-blur-sm"
        >
          <div className="text-center">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="text-cyan-400 mb-4"
            >
              MISSION COMPLETE
            </motion.div>
            <div className="text-white">Accessing developer profile...</div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
