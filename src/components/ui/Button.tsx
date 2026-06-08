import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
}

export function Button({
  children,
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-[12px] focus:outline-none focus-visible:ring-2 focus-visible:ring-field-accent-blue focus-visible:ring-offset-2 focus-visible:ring-offset-field-bg';
  
  const variants = {
    primary: 'bg-gradient-to-r from-field-accent-blue to-field-accent-purple text-white hover:shadow-fieldGlowPurple active:scale-[0.98]',
    secondary: 'bg-field-surface border border-field-border text-field-text hover:bg-field-surface/80 hover:border-field-accent-blue',
    ghost: 'bg-transparent text-field-text-muted hover:text-field-text hover:bg-field-surface/50',
    danger: 'bg-gradient-to-r from-field-accent-pink to-field-accent-purple text-white hover:shadow-fieldGlowPink active:scale-[0.98]',
  };

  const sizes = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-5 py-2 text-base',
    lg: 'px-6 py-2.5 text-lg',
  };

  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed active:scale-100' : '';

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      className={cn(baseStyles, variants[variant], sizes[size], disabledStyles, className)}
    >
      {children}
    </motion.button>
  );
}
