import React from 'react';

export const GlassCard = ({ children, className = '', accent = 'none' }: { children: React.ReactNode, className?: string, accent?: 'none' | 'red' | 'gold' }) => {
  const accentClass = 
    accent === 'red' ? 'border-[var(--glass-border-accent)] shadow-[var(--shadow-level-2),var(--shadow-glow-red)]' :
    accent === 'gold' ? 'border-[var(--glass-border-gold)] shadow-[var(--shadow-level-2),var(--shadow-glow-gold)]' : '';

  return (
    <div className={`glass-card ${accentClass} ${className}`}>
      {children}
    </div>
  );
};

export const GlassButton = ({ children, variant = 'primary', className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' }) => {
  const btnClass = variant === 'primary' ? 'glass-btn-primary' :
                   variant === 'danger' ? 'bg-[rgba(184,32,44,0.15)] text-[#ef4444] border border-[rgba(239,68,68,0.3)] hover:bg-[rgba(239,68,68,0.25)] hover:border-[#ef4444]' :
                   'glass-btn-secondary';
                   
  return (
    <button className={`${btnClass} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const GlassChip = ({ children, color = 'muted', className = '' }: { children: React.ReactNode, color?: 'red' | 'gold' | 'green' | 'muted', className?: string }) => {
  const colorClasses = {
    red: 'bg-[rgba(184,32,44,0.18)] text-red-400 border-[rgba(184,32,44,0.4)]',
    gold: 'bg-[rgba(197,163,90,0.18)] text-gold-bright border-[rgba(197,163,90,0.4)]',
    green: 'bg-[rgba(16,185,129,0.18)] text-emerald-400 border-[rgba(16,185,129,0.4)]',
    muted: 'bg-[rgba(255,255,255,0.05)] text-text-2 border-[rgba(255,255,255,0.08)]'
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-[0.8px] uppercase backdrop-blur-md border ${colorClasses[color]} ${className}`}>
      {children}
    </span>
  );
};

export const GlassInput = ({ className = '', ...props }: React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input 
      className={`glass-input ${className}`}
      {...props}
    />
  );
};
