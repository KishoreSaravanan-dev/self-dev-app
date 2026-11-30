import React from 'react';

export const CyberPanel = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <div className={`cyber-panel ${className}`}>
    {children}
  </div>
);

export const CyberBtn = ({ 
  children, 
  variant = 'default', 
  className = '', 
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'primary' }) => (
  <button 
    className={`cyber-btn ${variant === 'primary' ? 'cyber-btn-primary' : ''} ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const CyberInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className = '', ...props }, ref) => (
    <input 
      ref={ref}
      className={`cyber-input ${className}`}
      {...props}
    />
  )
);
CyberInput.displayName = 'CyberInput';

export const CyberBadge = ({ children, color = 'cyan', className = '' }: { children: React.ReactNode, color?: 'cyan' | 'red' | 'green', className?: string }) => {
  const colorMap = {
    cyan: 'border-cp-cyan text-cp-cyan bg-cp-cyan/10',
    red: 'border-cp-red text-cp-red bg-cp-red/10',
    green: 'border-cp-green text-cp-green bg-cp-green/10'
  };
  
  return (
    <span className={`cyber-badge ${colorMap[color]} ${className}`}>
      {children}
    </span>
  );
};
