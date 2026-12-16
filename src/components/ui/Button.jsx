import React from 'react';
import { Loader2 } from 'lucide-react';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  className = '',
  icon: Icon,
  type = 'button',
  ...props
}) => {
  // PU Minimal Digital: crisp 6px radius, calm transitions, institutional weights
  const base = 'inline-flex items-center justify-center font-medium rounded-md transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 select-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-[0.99]';

  const variants = {
    // Primary: PU Navy (#374774)
    primary: 'bg-[#374774] text-white hover:bg-[#2d3a5f] active:bg-[#242f4c] focus:ring-[#374774]/40 border border-transparent shadow-2xs',
    // Secondary: Institutional Slate
    secondary: 'bg-slate-800 text-white hover:bg-slate-900 focus:ring-slate-700 border border-transparent shadow-2xs',
    // Outline: Minimal white surface with delicate border
    outline: 'bg-white text-[#202938] border border-[#E2E8F0] hover:bg-slate-50 hover:border-slate-300 focus:ring-[#374774]/20 shadow-2xs',
    // Subtle: Gentle tint
    subtle: 'bg-[#f0f3f8] text-[#374774] hover:bg-[#e4e9f2] focus:ring-[#374774]/20 border border-transparent',
    // Danger: PU Danger (#DC4545)
    danger: 'bg-[#DC4545] text-white hover:bg-[#c93b3b] focus:ring-[#DC4545]/30 border border-transparent shadow-2xs',
    // Ghost: Zero border, quiet text
    ghost: 'text-[#64748B] hover:bg-slate-100 hover:text-[#202938] focus:ring-slate-200',
    // Accent: PU Yellow (#EAB630)
    accent: 'bg-[#EAB630] text-[#202938] hover:bg-[#d6a220] focus:ring-[#EAB630]/40 font-semibold border border-transparent shadow-2xs',
  };

  const sizes = {
    sm: 'text-xs px-2.5 py-1.5 gap-1.5 h-8',
    md: 'text-sm px-3.5 py-2 gap-2 h-9',
    lg: 'text-sm px-4 py-2.5 gap-2 h-10',
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}
      <span>{children}</span>
    </button>
  );
};
