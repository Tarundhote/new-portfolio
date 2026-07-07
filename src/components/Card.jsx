import { motion } from 'framer-motion';
import { cn } from '../utils/cn';
import { forwardRef, memo } from 'react';

const Card = memo(forwardRef(({ 
  children, 
  className, 
  glass = false,
  hover = false,
  ...props 
}, ref) => {
  return (
    <motion.div
      ref={ref}
      whileHover={hover ? { y: -5 } : undefined}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
      className={cn(
        "rounded-[20px] p-8",
        glass ? "glass" : "bg-card soft-shadow border border-border/40",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}));

Card.displayName = "Card";
export default Card;
