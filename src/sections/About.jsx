import { useRef, useEffect, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import Card from '../components/Card';
import { cn } from '../utils/cn';

// Simple animated counter component
function AnimatedCounter({ from = 0, to, duration = 2 }) {
  const nodeRef = useRef(null);
  const inView = useInView(nodeRef, { once: true, margin: "-100px" });
  
  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration,
        ease: "easeOut",
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(value);
          }
        }
      });
      return () => controls.stop();
    }
  }, [from, to, duration, inView]);

  return <span ref={nodeRef}>{from}</span>;
}

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4"
          >
            My Background
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-foreground"
          >
            About Me
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Photo */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            {/* Photo Placeholder */}
            <Card glass className="w-full aspect-[4/5] p-3 overflow-hidden flex items-center justify-center bg-white/50">
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 rounded-[18px] flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/0 transition-colors duration-500 z-10" />
                <svg className="w-32 h-32 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </Card>
          </motion.div>

          {/* Right Column: Story & Stats */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* Story Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card glass className="p-8 md:p-12">
                <h3 className="text-3xl font-bold text-foreground mb-6">My Story</h3>
                <p className="text-muted leading-relaxed font-light text-lg mb-8">
                  I am a passionate <span className="font-semibold text-primary">React Developer</span> and <span className="font-semibold text-secondary">MERN Stack Developer</span> focused on crafting exceptional digital experiences. Currently working as a Frontend Developer Intern at Cloud1 Web Solution, I specialize in responsive design, modern UI architecture, and creating seamless, high-performance web applications.
                </p>
                <div className="flex flex-wrap gap-3">
                  {['React.js', 'Node.js', 'Express', 'MongoDB', 'JavaScript', 'Tailwind CSS', 'Redux'].map((skill, i) => (
                    <span key={i} className="px-5 py-2.5 bg-white/60 border border-border/50 rounded-full text-sm font-medium text-foreground shadow-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Card hover className="p-8 md:p-10 flex flex-col sm:flex-row items-center justify-around gap-8 text-center sm:text-left">
                <div className="flex flex-col items-center sm:items-start">
                  <h4 className="text-5xl font-black text-primary mb-2 tracking-tighter">
                    <AnimatedCounter to={4} />+
                  </h4>
                  <p className="text-base font-semibold text-muted uppercase tracking-wider">Projects Built</p>
                </div>
                <div className="hidden sm:block w-px h-16 bg-border/60" />
                <div className="flex flex-col items-center sm:items-start">
                  <h4 className="text-5xl font-black text-secondary mb-2 tracking-tighter">
                    <AnimatedCounter to={1} />
                  </h4>
                  <p className="text-base font-semibold text-muted uppercase tracking-wider">Internship</p>
                </div>
              </Card>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
