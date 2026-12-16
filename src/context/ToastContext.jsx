import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(({ message, type = 'info', duration = 4000, title }) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast = { id, message, type, title };
    setToasts((prev) => [...prev, newToast]);

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, [removeToast]);

  const toast = {
    success: (message, title = 'Berhasil') => addToast({ message, title, type: 'success' }),
    error: (message, title = 'Terjadi Kesalahan') => addToast({ message, title, type: 'error', duration: 5000 }),
    info: (message, title = 'Informasi') => addToast({ message, title, type: 'info' }),
    warning: (message, title = 'Perhatian') => addToast({ message, title, type: 'warning' }),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {/* Toast Render Container: Modern Institutional Notifications */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((item) => {
          // Modern, crisp styling without dated classic yellow pastel boxes
          let accentBorder = 'border-l-[#1E2B4C]';
          let iconBadge = 'bg-[#f0f3f8] text-[#1E2B4C] border border-[#d2dbe8]';
          let icon = <Info className="w-4.5 h-4.5" />;

          if (item.type === 'success') {
            accentBorder = 'border-l-[#26966D]';
            iconBadge = 'bg-emerald-50 text-emerald-700 border border-emerald-200';
            icon = <CheckCircle2 className="w-4.5 h-4.5" />;
          } else if (item.type === 'error') {
            accentBorder = 'border-l-[#DC4545]';
            iconBadge = 'bg-rose-50 text-[#DC4545] border border-rose-200';
            icon = <AlertCircle className="w-4.5 h-4.5" />;
          } else if (item.type === 'warning') {
            // Elegant PU Slate / Navy with alert symbol (never classic yellow pastel)
            accentBorder = 'border-l-[#EAB630]';
            iconBadge = 'bg-slate-100 text-[#1E2B4C] border border-slate-300';
            icon = <AlertCircle className="w-4.5 h-4.5 text-[#B45309]" />;
          }

          return (
            <div
              key={item.id}
              className={`pointer-events-auto relative p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 border-l-4 shadow-xl shadow-slate-900/10 flex items-start gap-3 transition-all animate-in slide-in-from-bottom-2 duration-200 ${accentBorder}`}
              role="alert"
            >
              <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${iconBadge}`}>
                {icon}
              </div>
              <div className="flex-1 min-w-0 pr-2">
                {item.title && (
                  <h4 className="font-bold text-xs sm:text-sm text-[#1E2B4C] leading-snug tracking-tight">
                    {item.title}
                  </h4>
                )}
                <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed break-words">
                  {item.message}
                </p>
              </div>
              <button
                onClick={() => removeToast(item.id)}
                className="text-slate-400 hover:text-[#202938] p-1 -mr-1 -mt-1 rounded-md transition-colors cursor-pointer"
                aria-label="Tutup notifikasi"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
