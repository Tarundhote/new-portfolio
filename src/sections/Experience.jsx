import { motion } from 'framer-motion';
import { FaBriefcase, FaCode, FaPaintbrush, FaBolt } from 'react-icons/fa6';
import Card from '../components/Card';

const experiences = [
  {
    company: "Cloud1 Web Solution",
    role: "Frontend Developer Intern",
    date: "Feb 2026 – May 2026",
    responsibilities: [
      { text: "Developed responsive websites focusing on mobile-first approaches and optimal user experiences.", icon: FaBriefcase },
      { text: "Built layouts and interactivity utilizing HTML, CSS, and JavaScript.", icon: FaCode },
      { text: "Implemented and customized WordPress themes for various client projects.", icon: FaPaintbrush },
      { text: "Led UI development and executed performance optimizations to improve load times.", icon: FaBolt },
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-background relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
          >
            My Journey
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-foreground"
          >
            Experience
          </motion.h2>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-border/60 ml-4 md:ml-0 md:border-l-0 md:flex md:flex-col md:items-center">
          
          {/* Central Line for Desktop */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-border/60" />

          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-8 md:pl-0 w-full mb-12 last:mb-0">
              
              {/* Timeline Dot */}
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="absolute top-0 -left-[9px] md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center z-20"
              >
                <div className="w-2 h-2 rounded-full bg-primary" />
              </motion.div>

              <div className={`md:w-[calc(50%-2.5rem)] ${index % 2 === 0 ? 'md:ml-auto md:pl-0' : 'md:mr-auto md:pr-0'}`}>
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <Card glass hover className="p-8 group">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-border/50">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-lg font-medium text-muted">
                          {exp.company}
                        </p>
                      </div>
                      <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-semibold whitespace-nowrap self-start md:self-auto">
                        {exp.date}
                      </span>
                    </div>

                    <ul className="flex flex-col gap-4">
                      {exp.responsibilities.map((task, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted">
                          <span className="mt-1 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                            <task.icon size={12} />
                          </span>
                          <span className="leading-relaxed font-light">{task.text}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
