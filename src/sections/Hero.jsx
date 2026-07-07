import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa6';
import Button from '../components/Button';
import Card from '../components/Card';

const roles = ['Frontend Developer', 'React Developer', 'MERN Stack Developer'];

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  
  // Typing effect state
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Mouse Parallax effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);
  const reverseParallaxX = useTransform(smoothX, [-0.5, 0.5], [20, -20]);
  const reverseParallaxY = useTransform(smoothY, [-0.5, 0.5], [20, -20]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize mouse coordinates between -0.5 and 0.5
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Typing animation effect
  useEffect(() => {
    const role = roles[currentRoleIndex];
    let timeout;

    if (isDeleting) {
      if (text === '') {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        timeout = setTimeout(() => {}, 500); // pause before typing next
      } else {
        timeout = setTimeout(() => {
          setText(text.slice(0, -1));
        }, 50); // deleting speed
      }
    } else {
      if (text === role) {
        timeout = setTimeout(() => setIsDeleting(true), 2000); // pause at end of word
      } else {
        timeout = setTimeout(() => {
          setText(role.slice(0, text.length + 1));
        }, 100); // typing speed
      }
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, currentRoleIndex]);

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center pt-24 overflow-hidden bg-background">
      {/* Animated Background & Gradient Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-secondary/10 blur-[120px]" />
      </div>

      {/* Floating Shapes */}
      <motion.div 
        style={{ x: parallaxX, y: parallaxY }}
        className="absolute top-[20%] left-[10%] w-24 h-24 rounded-3xl border border-primary/20 bg-white/50 backdrop-blur-md rotate-12 hidden lg:block"
      />
      <motion.div 
        style={{ x: reverseParallaxX, y: reverseParallaxY }}
        className="absolute bottom-[20%] right-[10%] w-32 h-32 rounded-full border border-secondary/20 bg-white/50 backdrop-blur-md hidden lg:block"
      />

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start text-left"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-border/60 text-sm font-medium text-primary mb-6"
          >
            👋 Hello, I am
          </motion.div>

          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-foreground mb-4">
            Tarun Dhote
          </h1>
          
          <div className="h-12 lg:h-16 flex items-center mb-6">
            <h2 className="text-3xl lg:text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              {text}
              <span className="inline-block w-[3px] h-[32px] lg:h-[40px] ml-1 bg-primary animate-pulse align-middle" />
            </h2>
          </div>

          <p className="text-lg text-muted max-w-lg mb-10 leading-relaxed font-light">
            Frontend-focused MERN developer with expertise in React.js, responsive design, JavaScript, and backend fundamentals including Node.js, Express.js, and MongoDB.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <Button href="#contact" size="lg" className="rounded-[20px] shadow-[0_8px_20px_rgba(37,99,235,0.2)]">
              Hire Me
            </Button>
            <Button href="#projects" variant="outline" size="lg" className="rounded-[20px] bg-white">
              View Projects
            </Button>
            <Button href="/resume.pdf" target="_blank" variant="ghost" size="lg" className="rounded-[20px]">
              Download Resume
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5">
            {[
              { icon: FaGithub, href: "https://github.com/tarundhote" },
              { icon: FaLinkedin, href: "https://linkedin.com/in/tarundhote" },
              { icon: FaEnvelope, href: "mailto:tarundhote@example.com" },
              { icon: FaPhone, href: "tel:+1234567890" }
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-border/50 text-muted hover:text-primary hover:border-primary/30 transition-colors shadow-sm"
              >
                <social.icon size={20} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Code Window & Illustration Parallax */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          style={{ x: reverseParallaxX, y: reverseParallaxY }}
          className="relative hidden lg:block"
        >
          {/* Main Visual: Glass Card representing an IDE/Code Window */}
          <Card glass className="relative z-10 w-full aspect-[4/3] p-0 overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border-white/60">
            {/* Mac OS window controls */}
            <div className="h-12 bg-white/50 border-b border-white/20 flex items-center px-4 gap-2 backdrop-blur-md">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            {/* Mock Code Content */}
            <div className="p-6 font-mono text-sm leading-relaxed text-muted bg-white/30 h-full">
              <div className="flex">
                <span className="text-primary/40 mr-4 select-none">1</span>
                <p><span className="text-secondary">const</span> <span className="text-primary">developer</span> = {'{'}</p>
              </div>
              <div className="flex">
                <span className="text-primary/40 mr-4 select-none">2</span>
                <p className="ml-4">name: <span className="text-green-500">'Tarun Dhote'</span>,</p>
              </div>
              <div className="flex">
                <span className="text-primary/40 mr-4 select-none">3</span>
                <p className="ml-4">skills: [<span className="text-green-500">'React'</span>, <span className="text-green-500">'Node.js'</span>, <span className="text-green-500">'MongoDB'</span>],</p>
              </div>
              <div className="flex">
                <span className="text-primary/40 mr-4 select-none">4</span>
                <p className="ml-4">passionate: <span className="text-secondary">true</span>,</p>
              </div>
              <div className="flex">
                <span className="text-primary/40 mr-4 select-none">5</span>
                <p className="ml-4">buildExperience: <span className="text-secondary">() =&gt;</span> {'{'}</p>
              </div>
              <div className="flex">
                <span className="text-primary/40 mr-4 select-none">6</span>
                <p className="ml-8"><span className="text-primary">return</span> <span className="text-green-500">"Premium Web Apps"</span>;</p>
              </div>
              <div className="flex">
                <span className="text-primary/40 mr-4 select-none">7</span>
                <p className="ml-4">{'}'}</p>
              </div>
              <div className="flex">
                <span className="text-primary/40 mr-4 select-none">8</span>
                <p>{'};'}</p>
              </div>
            </div>
          </Card>
          
          {/* Overlapping small element to add depth */}
          <motion.div 
            style={{ x: parallaxX, y: parallaxY }}
            className="absolute -bottom-8 -left-8 z-20"
          >
            <Card className="p-4 flex items-center gap-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border-white">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">Available</p>
                <p className="text-xs text-muted">for new projects</p>
              </div>
            </Card>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
