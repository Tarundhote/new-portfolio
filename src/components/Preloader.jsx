import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Lock scroll
    document.body.style.overflow = 'hidden';

    // Simulate progress
    const duration = 2500; // 2.5 seconds total
    const intervalTime = 20;
    const increment = 100 / (duration / intervalTime);
    
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            // Unlock scroll and notify parent
            document.body.style.overflow = 'unset';
            onComplete();
          }, 500); // Wait a half second at 100% before fading out
          return 100;
        }
        return prev + increment;
      });
    }, intervalTime);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = 'unset';
    };
  }, [onComplete]);

  // Floating particles data
  const particles = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 1
  }));

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background overflow-hidden"
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-primary/5 to-secondary/10 opacity-70" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary/20 pointer-events-none"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: ["0%", "-50%", "0%"],
            x: ["0%", "20%", "0%"],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
        />
      ))}

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Animated Logo & Progress Circle */}
        <div className="relative w-32 h-32 flex items-center justify-center mb-8">
          
          {/* SVG Progress Circle */}
          <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background Track */}
            <circle
              cx="50" cy="50" r="46"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-border/40"
            />
            {/* Progress Stroke */}
            <motion.circle
              cx="50" cy="50" r="46"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-primary"
              strokeLinecap="round"
              strokeDasharray="289.02" // 2 * pi * 46
              strokeDashoffset={289.02 - (289.02 * progress) / 100}
            />
          </svg>

          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-4xl font-black tracking-tighter text-foreground"
          >
            T<span className="text-primary">D</span>
          </motion.div>
          
          {/* Glow Behind Logo */}
          <motion.div 
            className="absolute inset-0 bg-primary/20 rounded-full blur-xl -z-10"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Text and Percentage */}
        <div className="flex flex-col items-center gap-2">
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg font-medium text-foreground tracking-wide uppercase"
          >
            Building Experience<motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >...</motion.span>
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-sm font-semibold text-primary font-mono"
          >
            {Math.round(progress)}%
          </motion.p>
        </div>

      </div>
    </motion.div>
  );
}
