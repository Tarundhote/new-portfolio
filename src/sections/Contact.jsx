import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaLocationDot, FaPaperPlane, FaCheck } from 'react-icons/fa6';
import Card from '../components/Card';
import Button from '../components/Button';
import { cn } from '../utils/cn';

const contactInfo = [
  { icon: FaEnvelope, title: "Email", value: "tarundhote05@gmail.com", href: "mailto:tarundhote05@gmail.com" },
  { icon: FaPhone, title: "Phone", value: "+91 7898921512", href: "tel:+917898921512" },
  { icon: FaLocationDot, title: "Location", value: "India", href: "#" },
  { icon: FaLinkedin, title: "LinkedIn", value: "tarundhote", href: "https://linkedin.com/in/tarun-dhote" },
  { icon: FaGithub, title: "GitHub", value: "tarundhote", href: "https://github.com/Tarundhote" }
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    // Clear error when typing
    if (errors[e.target.name]) {
      setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
          },
          body: JSON.stringify({
              access_key: "0ef4d3b5-25a2-42e6-808c-fbb984f0e197",
              ...formData
          }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        setIsSuccess(true);
        setFormData({ name: '', email: '', message: '' });
        
        // Reset success message after 5 seconds
        setTimeout(() => {
          setIsSuccess(false);
        }, 5000);
      } else {
        console.error("Form submission failed", result);
        alert("Failed to send message. Please try again later.");
      }
    } catch (error) {
      console.error("Error submitting form", error);
      alert("An error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 bg-background relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-1/4 left-0 -translate-x-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
          >
            Get In Touch
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4"
          >
            Let's Work Together
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted max-w-2xl mx-auto font-light"
          >
            I'm currently available for a full-time role or freelance projects. 
            Send me a message and let's discuss how I can help.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {contactInfo.map((info, i) => (
              <motion.a 
                key={i}
                href={info.href}
                target={info.href.startsWith('http') ? '_blank' : undefined}
                rel={info.href.startsWith('http') ? 'noreferrer' : undefined}
                whileHover={{ scale: 1.02, x: 5 }}
                className="group block"
              >
                <Card glass className="p-6 flex items-center gap-5 border border-border/50 group-hover:border-primary/30 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    <info.icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted mb-1">{info.title}</p>
                    <p className="text-foreground font-semibold group-hover:text-primary transition-colors">
                      {info.value}
                    </p>
                  </div>
                </Card>
              </motion.a>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <Card glass className="p-8 md:p-10 relative overflow-hidden">
              <AnimatePresence>
                {isSuccess && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute inset-0 z-20 bg-white/95 backdrop-blur-md flex flex-col items-center justify-center text-center p-8 rounded-[20px]"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6">
                      <FaCheck size={32} />
                    </div>
                    <h3 className="text-3xl font-bold text-foreground mb-2">Message Sent!</h3>
                    <p className="text-muted">Thank you for reaching out. I will get back to you as soon as possible.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground ml-1">Your Name</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={cn(
                      "w-full h-14 px-6 rounded-2xl bg-white/50 border outline-none transition-all focus:bg-white focus:shadow-sm",
                      errors.name ? "border-red-400 focus:border-red-500" : "border-border/60 focus:border-primary"
                    )}
                  />
                  {errors.name && <span className="text-xs text-red-500 ml-2">{errors.name}</span>}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-foreground ml-1">Email Address</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={cn(
                      "w-full h-14 px-6 rounded-2xl bg-white/50 border outline-none transition-all focus:bg-white focus:shadow-sm",
                      errors.email ? "border-red-400 focus:border-red-500" : "border-border/60 focus:border-primary"
                    )}
                  />
                  {errors.email && <span className="text-xs text-red-500 ml-2">{errors.email}</span>}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground ml-1">Your Message</label>
                  <textarea 
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    rows={5}
                    className={cn(
                      "w-full p-6 rounded-2xl bg-white/50 border outline-none transition-all focus:bg-white focus:shadow-sm resize-none",
                      errors.message ? "border-red-400 focus:border-red-500" : "border-border/60 focus:border-primary"
                    )}
                  />
                  {errors.message && <span className="text-xs text-red-500 ml-2">{errors.message}</span>}
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  disabled={isSubmitting}
                  className="rounded-2xl h-14 w-full shadow-[0_8px_20px_rgba(37,99,235,0.2)] mt-2 relative overflow-hidden group"
                >
                  <span className={cn("flex items-center gap-2 transition-transform duration-300", isSubmitting ? "-translate-y-12" : "translate-y-0")}>
                    Send Message <FaPaperPlane />
                  </span>
                  <span className={cn("absolute flex items-center gap-2 transition-transform duration-300", isSubmitting ? "translate-y-0" : "translate-y-12")}>
                    Sending...
                  </span>
                </Button>

              </form>
            </Card>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
