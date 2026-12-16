import React from 'react';

export const Input = ({
  label,
  error,
  helperText,
  required = false,
  icon: Icon,
  rightElement,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full text-left">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-medium text-[#202938] mb-1.5">
          {label} {required && <span className="text-[#DC4545]">*</span>}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3 text-[#64748B] pointer-events-none flex items-center justify-center">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          id={inputId}
          className={`w-full bg-white text-[#202938] border rounded-md px-3 py-2 text-sm placeholder:text-[#94A3B8] focus:outline-none transition-colors duration-150 ${
            Icon ? 'pl-9' : ''
          } ${rightElement ? 'pr-10' : ''} ${
            error
              ? 'border-[#DC4545] focus:border-[#DC4545] focus:ring-1 focus:ring-[#DC4545]'
              : 'border-[#E2E8F0] focus:border-[#374774] focus:ring-1 focus:ring-[#374774]'
          } ${className}`}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-2.5 flex items-center">
            {rightElement}
          </div>
        )}
      </div>
      {error ? (
        <p className="text-xs text-[#DC4545] mt-1 font-medium">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-[#64748B] mt-1">{helperText}</p>
      ) : null}
    </div>
  );
};
