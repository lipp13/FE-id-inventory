import React from 'react';

export const Badge = ({ children, variant = 'neutral', className = '' }) => {
  // PU Minimal Digital: 4px radius, clear functional color mapping, no oversized pills
  const variants = {
    neutral: 'bg-slate-100 text-[#475569] border-[#E2E8F0]',
    active: 'bg-emerald-50 text-[#26966D] border-emerald-200',
    revoked: 'bg-rose-50 text-[#DC4545] border-rose-200',
    warning: 'bg-amber-50 text-[#B45309] border-amber-200',
    admin: 'bg-[#eef1f6] text-[#374774] border-[#cbd5e1]',
    superadmin: 'bg-purple-50 text-purple-700 border-purple-200',
    puAccent: 'bg-[#fdf9eb] text-[#8a6810] border-[#EAB630]/40 font-semibold',
  };

  let chosen = variants[variant] || variants.neutral;

  if (typeof children === 'string') {
    const s = children.toUpperCase();
    if (s === 'ACTIVE' || s === 'AKTIF') chosen = variants.active;
    else if (s === 'REVOKED' || s === 'NONAKTIF' || s === 'INACTIVE') chosen = variants.revoked;
    else if (s === 'ADMIN') chosen = variants.admin;
    else if (s === 'SUPERADMIN') chosen = variants.superadmin;
  }

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border ${chosen} ${className}`}
    >
      {children}
    </span>
  );
};
