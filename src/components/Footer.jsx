import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa6';
import { cn } from '../utils/cn';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background pt-16 pb-8 overflow-hidden">
      {/* Gradient Divider */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-30" />
      
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-t-[100%] blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Brand & Description */}
          <div className="md:col-span-5 flex flex-col items-start">
            <a 
              href="#home" 
              onClick={(e) => { e.preventDefault(); scrollToTop(); }}
              className="text-2xl font-bold tracking-tighter text-foreground mb-4"
            >
              Tarun<span className="text-primary">.</span>
            </a>
            <p className="text-muted leading-relaxed font-light max-w-sm mb-6">
              A passionate Frontend Developer specializing in React.js and creating premium, scalable web applications with intuitive user experiences.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {[
                { icon: FaGithub, href: "https://github.com/Tarundhote", label: "GitHub Profile" },
                { icon: FaLinkedin, href: "https://linkedin.com/in/tarun-dhote", label: "LinkedIn Profile" },
                { icon: FaEnvelope, href: "mailto:tarundhote05@gmail.com", label: "Send an Email" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-white border border-border/50 flex items-center justify-center text-muted hover:text-primary hover:border-primary/30 transition-colors shadow-sm"
                >
                  <social.icon size={16} aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 md:col-start-8 flex flex-col">
            <h4 className="text-sm font-bold text-foreground mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {['Home', 'About', 'Skills', 'Experience', 'Projects'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase()}`}
                    className="text-muted hover:text-primary transition-colors font-medium text-sm inline-block w-fit relative group"
                  >
                    {link}
                    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Details */}
          <div className="md:col-span-2 flex flex-col">
            <h4 className="text-sm font-bold text-foreground mb-6 uppercase tracking-wider">Say Hello</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a href="mailto:tarundhote05@gmail.com" className="text-muted hover:text-primary transition-colors font-medium text-sm">
                  tarundhote05@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+917898921512" className="text-muted hover:text-primary transition-colors font-medium text-sm">
                  +91 7898921512
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium text-muted">
            © {currentYear} Tarun Dhote. All rights reserved.
          </p>
          
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border/60 text-sm font-medium text-foreground hover:text-primary hover:border-primary/30 transition-colors shadow-sm"
          >
            Back to top <FaArrowUp size={12} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
