import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Tab {
  id: number;
  label: string;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: number;
  onChange: (id: number) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className = '' }: TabsProps) {
  return (
    <div className={cn('flex gap-2 flex-wrap', className)}>
      {tabs.map((tab) => (
        <motion.button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={cn(
            'px-5 py-2 text-base font-medium transition-all duration-300 rounded-[12px]',
            activeTab === tab.id
              ? 'bg-gradient-to-r from-field-accent-blue to-field-accent-purple text-white shadow-fieldGlowPurple'
              : 'bg-field-surface/50 text-field-text-muted hover:text-field-text hover:bg-field-surface border border-field-border'
          )}
        >
          {tab.label}
        </motion.button>
      ))}
    </div>
  );
}
