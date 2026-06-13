import React from 'react';

export function Button({ 
  children, 
  variant = 'primary', 
  className = '',
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' | 'ghost' }) {
  const baseStyle = "font-sans text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 active:scale-95 text-center";
  
  const variants = {
    primary: "bg-obsidian border border-metallic-gold text-metallic-gold py-3 px-6 gold-glow gold-glow-hover",
    outline: "border border-white/20 text-on-surface py-3 px-6 hover:bg-white/5",
    ghost: "text-metallic-gold hover:text-primary py-2 px-4"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function GlassCard({ children, className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`glass-panel rounded-xl overflow-hidden ${className}`} {...props}>
      {children}
    </div>
  );
}
