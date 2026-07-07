import { motion } from 'framer-motion';
import { FaGraduationCap, FaSchool, FaBook } from 'react-icons/fa6';
import Card from '../components/Card';

const education = [
  {
    degree: "B.Tech in Computer Science",
    institution: "Sushila Devi Bansal College of Technology, Indore",
    score: "CGPA: 7.20",
    icon: FaGraduationCap,
    color: "text-primary",
    bgColor: "bg-primary/10",
    date: "August 2022 – June 2026"
  },
  {
    degree: "Higher Secondary (Class 12)",
    institution: "Excellence Higher Secondary School, Athner",
    score: "76.4%",
    icon: FaSchool,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    date: "2022"
  },
  {
    degree: "Secondary School (Class 10)",
    institution: "Govt High School Sawangi, Athner",
    score: "89.4%",
    icon: FaBook,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    date: "2020"
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 bg-background relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4"
          >
            Academic Background
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-foreground"
          >
            Education
          </motion.h2>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-border/60 ml-4 md:ml-0 md:border-l-0 md:flex md:flex-col md:items-center">
          
          {/* Central Line for Desktop */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-border/60" />

          {education.map((edu, index) => (
            <div key={index} className="relative pl-8 md:pl-0 w-full mb-12 last:mb-0">
              
              {/* Timeline Dot */}
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="absolute top-0 -left-[9px] md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-white border-2 border-border flex items-center justify-center z-20 shadow-sm"
              >
                <div className={`w-2.5 h-2.5 rounded-full ${edu.bgColor.replace('/10', '')}`} />
              </motion.div>

              <div className={`md:w-[calc(50%-2.5rem)] ${index % 2 === 0 ? 'md:mr-auto md:pr-0' : 'md:ml-auto md:pl-0'}`}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card glass hover className="p-8 group relative overflow-hidden">
                    {/* Subtle gradient background based on icon color */}
                    <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] opacity-20 -z-10 ${edu.bgColor.replace('/10', '')}`} />
                    
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${edu.bgColor} ${edu.color}`}>
                        <edu.icon size={24} />
                      </div>
                      
                      <div className="flex-grow">
                        <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                          {edu.degree}
                        </h3>
                        <p className="text-sm font-medium text-muted mb-1">
                          {edu.institution}
                        </p>
                        <p className="text-xs font-semibold text-muted/70 mb-4">
                          {edu.date}
                        </p>
                        
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-border/50 shadow-sm">
                          <span className="text-xs font-bold text-foreground">Score:</span>
                          <span className={`text-sm font-bold ${edu.color}`}>{edu.score}</span>
                        </div>
                      </div>
                    </div>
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
