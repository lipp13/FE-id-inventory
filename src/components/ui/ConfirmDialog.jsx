import React from 'react';
import { AlertTriangle, Info, CheckCircle2 } from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';

export const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Konfirmasi Tindakan',
  message = 'Apakah Anda yakin ingin melanjutkan tindakan ini?',
  confirmText = 'Ya, Lanjutkan',
  cancelText = 'Batal',
  variant = 'danger',
  isLoading = false,
}) => {
  const icons = {
    danger: <AlertTriangle className="w-5 h-5 text-[#DC4545]" />,
    warning: <AlertTriangle className="w-5 h-5 text-[#EAB630]" />,
    info: <Info className="w-5 h-5 text-[#374774]" />,
    success: <CheckCircle2 className="w-5 h-5 text-[#26966D]" />,
  };

  const bgIcons = {
    danger: 'bg-rose-50',
    warning: 'bg-amber-50',
    info: 'bg-[#f0f3f8]',
    success: 'bg-emerald-50',
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md" showClose={!isLoading}>
      <div className="flex items-start gap-3.5">
        <div className={`p-2 rounded-md shrink-0 ${bgIcons[variant] || bgIcons.danger}`}>
          {icons[variant] || icons.danger}
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-[#202938]">{title}</h4>
          <p className="text-xs text-[#64748B] mt-1 leading-relaxed">{message}</p>
        </div>
      </div>

      <div className="mt-5 flex justify-end gap-2 pt-3 border-t border-[#E2E8F0]">
        <Button variant="outline" size="sm" onClick={onClose} disabled={isLoading}>
          {cancelText}
        </Button>
        <Button
          variant={variant === 'danger' ? 'danger' : 'primary'}
          size="sm"
          onClick={onConfirm}
          isLoading={isLoading}
        >
          {confirmText}
        </Button>
      </div>
    </Modal>
  );
};
