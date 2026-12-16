import React from 'react';

export const Select = ({
  label,
  options = [],
  error,
  helperText,
  required = false,
  className = '',
  id,
  placeholder = 'Pilih salah satu...',
  ...props
}) => {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full text-left">
      {label && (
        <label htmlFor={selectId} className="block text-xs font-medium text-[#202938] mb-1.5">
          {label} {required && <span className="text-[#DC4545]">*</span>}
        </label>
      )}
      <select
        id={selectId}
        className={`w-full bg-white text-[#202938] border rounded-md px-3 py-2 text-sm focus:outline-none transition-colors duration-150 cursor-pointer ${
          error
            ? 'border-[#DC4545] focus:border-[#DC4545] focus:ring-1 focus:ring-[#DC4545]'
            : 'border-[#E2E8F0] focus:border-[#374774] focus:ring-1 focus:ring-[#374774]'
        } ${className}`}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => {
          const val = typeof opt === 'object' ? opt.value : opt;
          const text = typeof opt === 'object' ? opt.label : opt;
          return (
            <option key={val} value={val}>
              {text}
            </option>
          );
        })}
      </select>
      {error ? (
        <p className="text-xs text-[#DC4545] mt-1 font-medium">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-[#64748B] mt-1">{helperText}</p>
      ) : null}
    </div>
  );
};
