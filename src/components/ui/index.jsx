import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs) => twMerge(clsx(inputs));

export const Button = React.forwardRef(({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 shadow-md shadow-primary/20',
    secondary: 'bg-white/10 text-white hover:bg-white/20 border border-white/10',
    outline: 'bg-transparent border border-primary text-primary hover:bg-primary/10',
    ghost: 'bg-transparent hover:bg-white/5 text-muted-foreground hover:text-white',
    destructive: 'bg-red-500 text-white hover:bg-red-500/90 shadow-md shadow-red-500/20',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
    icon: 'p-2.5 w-10 h-10 flex items-center justify-center',
  };

  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center rounded-xl font-bold transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});

export const Input = React.forwardRef(({ className, label, error, icon: Icon, type = 'text', ...props }, ref) => {
  return (
    <div className="w-full space-y-1.5 group">
      {label && <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground ml-1">{label}</label>}
      <div className={cn(
        'relative flex items-center rounded-xl border border-white/10 bg-white/5 px-4 transition-all duration-300',
        'focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10 group-hover:border-white/20',
        error && 'border-red-500/50 focus-within:border-red-500/50 focus-within:ring-red-500/10',
        className
      )}>
        {Icon && <Icon size={18} className="text-muted-foreground shrink-0" />}
        <input
          ref={ref}
          type={type}
          className="flex h-12 w-full bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground/50"
          {...props}
        />
      </div>
      {error && <p className="text-[10px] font-bold text-red-400 ml-1">{error}</p>}
    </div>
  );
});

export const Card = ({ children, className, hover = false }) => {
  return (
    <div className={cn(
      'glass-card rounded-2xl p-6 transition-all duration-300',
      hover && 'hover:scale-[1.01] hover:shadow-xl hover:border-white/20',
      className
    )}>
      {children}
    </div>
  );
};
