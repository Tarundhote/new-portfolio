import { motion } from 'framer-motion';
import { FaGithub, FaLink, FaFolder } from 'react-icons/fa6';
import Card from '../components/Card';
import Button from '../components/Button';

const projects = [
  {
    title: "HireHub - MERN-Based Job Portal",
    tech: ["React.js", "Node.js", "Express", "MongoDB", "Firebase"],
    github: "#", // Replace with real links later if provided
    live: null,
    points: [
      "Designed and developed a MERN Stack Job Portal enabling job seekers to search and apply for jobs while allowing recruiters to post, update, and manage job listings through a role-based dashboard.",
      "Implemented secure authentication and protected routes using Firebase Authentication, ensuring role-based access control for recruiters and applicants."
    ]
  },
  {
    title: "Personal Portfolio",
    tech: ["HTML", "CSS", "JavaScript", "React.js", "Bootstrap"],
    github: "#",
    live: "#",
    points: [
      "Designed and developed a modern, responsive personal portfolio website to showcase projects, skills, and contact information with a clean and professional UI.",
      "Implemented mobile-first responsive design ensuring seamless performance across mobile, tablet, and desktop devices.",
      "Built interactive UI components with smooth animations, hover effects, and structured layouts to enhance user experience."
    ]
  },
  {
    title: "Factory Pro - Industrial Website",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    github: "#",
    live: "#",
    points: [
      "Designed and developed a modern and professional industrial business website using HTML, CSS, JavaScript, and Bootstrap.",
      "Built fully responsive layouts ensuring seamless user experience across mobile, tablet, and desktop devices.",
      "Utilized Bootstrap framework for efficient grid system, faster development, and consistent styling."
    ]
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
          >
            My Work
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-foreground"
          >
            Featured Projects
          </motion.h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full flex flex-col"
            >
              <Card glass hover className="p-8 flex flex-col h-full group relative overflow-hidden">
                {/* Header: Folder Icon and Links */}
                <div className="flex justify-between items-center mb-8">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                    <FaFolder size={20} />
                  </div>
                  <div className="flex gap-4 items-center">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer" className="text-muted hover:text-primary transition-colors" aria-label="GitHub Repository">
                        <FaGithub size={20} />
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" className="text-muted hover:text-primary transition-colors" aria-label="Live Demo">
                        <FaLink size={18} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title and Description */}
                <div className="mb-6 flex-grow">
                  <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {project.points.map((point, i) => (
                      <li key={i} className="text-sm text-muted font-light leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-primary/50 before:rounded-full">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-border/50">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs font-semibold px-3 py-1 rounded-full bg-secondary/10 text-secondary">
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
