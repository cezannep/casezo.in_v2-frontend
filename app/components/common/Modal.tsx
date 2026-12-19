'use client';

import type { ReactNode } from 'react';
import { X } from 'lucide-react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabel?: string;
  title?: ReactNode;
  showCloseButton?: boolean;
  closeButtonLabel?: string;
  className?: string;
  titleClassName?: string;
  children: ReactNode;
}

export default function Modal({
  isOpen,
  onClose,
  ariaLabel,
  title,
  showCloseButton = true,
  closeButtonLabel = 'Close',
  className = 'w-full max-w-md rounded-lg bg-white p-6',
  titleClassName = 'text-xl font-semibold',
  children,
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className={className}
        onClick={(e) => e.stopPropagation()}
      >
        {showCloseButton && (
          <button
            type="button"
            aria-label={closeButtonLabel}
            className="float-right cursor-pointer rounded-md p-1 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        )}
        {title && <h2 className={titleClassName}>{title}</h2>}
        {children}
      </div>
    </div>
  );
}
