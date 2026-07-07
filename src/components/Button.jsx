import { motion } from 'framer-motion';
import { cn } from '../utils/cn';
import { forwardRef, memo } from 'react';
import MagneticWrapper from './MagneticWrapper';

const Button = memo(forwardRef(({ 
  children, 
  className, 
  variant = 'primary', 
  size = 'md', 
  ...props 
}, ref) => {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-[20px] transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary/90",
    secondary: "bg-secondary text-white hover:bg-secondary/80",
    outline: "border border-border hover:bg-black/5 text-foreground",
    ghost: "hover:bg-black/5 text-foreground",
  };
  
  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-6 text-base",
    lg: "h-14 px-8 text-lg",
    icon: "h-10 w-10",
  };

  const Component = props.href ? motion.a : motion.button;

  return (
    <MagneticWrapper className="inline-block">
      <Component
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </Component>
    </MagneticWrapper>
  );
}));

Button.displayName = "Button";
export default Button;
