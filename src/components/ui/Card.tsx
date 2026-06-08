import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = '', hover = false, onClick }: CardProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hover ? { y: -4, scale: 1.01 } : {}}
      transition={{ duration: 0.3 }}
      className={cn(
        'bg-field-surface/80 backdrop-blur-sm border border-field-border rounded-[12px] p-6',
        'shadow-field',
        hover && 'cursor-pointer hover:shadow-fieldGlow hover:border-field-accent-blue/50',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
