import { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { 
  FaJs, FaHtml5, FaCss3Alt, FaBootstrap, FaReact, 
  FaNodeJs, FaGitAlt, FaGithub, FaWordpress 
} from 'react-icons/fa6';
import { SiExpress, SiMongodb, SiRedux } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { cn } from '../utils/cn';
import Card from '../components/Card';

const skillsData = [
  { name: 'JavaScript', category: 'Languages', icon: FaJs, level: 90, color: '#F7DF1E' },
  { name: 'HTML', category: 'Frontend', icon: FaHtml5, level: 95, color: '#E34F26' },
  { name: 'CSS', category: 'Frontend', icon: FaCss3Alt, level: 90, color: '#1572B6' },
  { name: 'Bootstrap', category: 'Frontend', icon: FaBootstrap, level: 85, color: '#7952B3' },
  { name: 'React', category: 'Frontend', icon: FaReact, level: 92, color: '#61DAFB' },
  { name: 'Redux', category: 'Frontend', icon: SiRedux, level: 80, color: '#764ABC' },
  { name: 'Node.js', category: 'Backend', icon: FaNodeJs, level: 85, color: '#339933' },
  { name: 'Express.js', category: 'Backend', icon: SiExpress, level: 82, color: '#000000' },
  { name: 'MongoDB', category: 'Backend', icon: SiMongodb, level: 88, color: '#47A248' },
  { name: 'Git', category: 'Tools', icon: FaGitAlt, level: 90, color: '#F05032' },
  { name: 'GitHub', category: 'Tools', icon: FaGithub, level: 90, color: '#181717' },
  { name: 'VS Code', category: 'Tools', icon: VscVscode, level: 95, color: '#007ACC' },
  { name: 'WordPress', category: 'Tools', icon: FaWordpress, level: 75, color: '#21759B' },
];

const categories = ['All', 'Languages', 'Frontend', 'Backend', 'Tools'];

// Animated Progress Circle Component
function ProgressCircle({ level, color }) {
  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
        {/* Background Circle */}
        <circle
          cx="18" cy="18" r="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="text-border/40"
        />
        {/* Progress Circle */}
        <motion.circle
          cx="18" cy="18" r="16"
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeDasharray="100"
          initial={{ strokeDashoffset: 100 }}
          whileInView={{ strokeDashoffset: 100 - level }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-[10px] font-bold text-foreground">{level}%</span>
    </div>
  );
}

// Tilt Card Component
function TiltSkillCard({ skill }) {
  const ref = useRef(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = skill.icon;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group cursor-pointer"
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
    >
      <Card 
        glass
        className="h-full p-6 flex items-center gap-4 border border-border/50 group-hover:border-primary/30 transition-colors bg-white/60"
      >
        {/* Hover Glow Effect */}
        <div 
          className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10 pointer-events-none"
          style={{ backgroundColor: `${skill.color}20` }}
        />
        
        <div 
          className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl shrink-0 shadow-sm"
          style={{ backgroundColor: `${skill.color}15`, color: skill.color }}
        >
          <Icon />
        </div>
        
        <div className="flex-grow">
          <h4 className="text-lg font-bold text-foreground">{skill.name}</h4>
          <p className="text-xs font-medium text-muted">{skill.category}</p>
        </div>
        
        <div className="shrink-0">
          <ProgressCircle level={skill.level} color={skill.color} />
        </div>
      </Card>
    </motion.div>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = skillsData.filter(skill => 
    activeCategory === 'All' ? true : skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-6 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
          >
            My Arsenal
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-10"
          >
            Technical Skills
          </motion.h2>

          {/* Category Filters */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-2 md:gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 relative border",
                  activeCategory === category 
                    ? "text-primary border-primary/20 bg-primary/5" 
                    : "text-muted border-border hover:border-foreground/20 hover:text-foreground bg-white/50"
                )}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 perspective-[1000px]">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <TiltSkillCard key={skill.name} skill={skill} />
            ))}
          </AnimatePresence>
        </motion.div>
        
      </div>
    </section>
  );
}
