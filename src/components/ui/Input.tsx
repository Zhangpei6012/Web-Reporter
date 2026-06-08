import { cn } from '@/lib/utils';

interface InputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'password' | 'email';
  className?: string;
  disabled?: boolean;
}

export function Input({
  value,
  onChange,
  placeholder = '',
  type = 'text',
  className = '',
  disabled = false,
}: InputProps) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      disabled={disabled}
      className={cn(
        'w-full bg-field-surface border border-field-border rounded-[12px] px-4 py-2.5',
        'text-field-text placeholder:text-field-text-muted',
        'focus:outline-none focus:border-field-accent-blue focus:ring-2 focus:ring-field-accent-blue/30',
        'transition-all duration-300',
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    />
  );
}
