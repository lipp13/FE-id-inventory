import React from 'react';
import { SearchX } from 'lucide-react';
import { Button } from './Button';

export const EmptyState = ({
  title = 'Tidak ada data ditemukan',
  description = 'Coba ubah kata kunci pencarian atau sesuaikan filter Anda.',
  icon: Icon = SearchX,
  actionLabel,
  onAction,
  className = '',
}) => {
  // PU Minimal Digital: Clean, unboxed, quiet institutional empty state
  return (
    <div className={`flex flex-col items-center justify-center py-10 px-4 text-center ${className}`}>
      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-[#64748B] mb-3">
        <Icon className="w-5 h-5 stroke-[1.75]" />
      </div>
      <h4 className="text-sm font-semibold text-[#202938]">{title}</h4>
      <p className="text-xs text-[#64748B] mt-1 max-w-sm leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction} className="mt-3.5">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
