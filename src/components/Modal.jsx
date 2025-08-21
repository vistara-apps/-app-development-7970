import React from 'react';
import { X } from 'lucide-react';
import { cn } from '../utils/cn';

const Modal = ({ 
  isOpen, 
  onClose, 
  children, 
  title,
  variant = 'default',
  className 
}) => {
  if (!isOpen) return null;

  const variants = {
    default: 'modal-content',
    fullscreen: 'modal-content max-w-4xl w-full h-full max-h-[90vh] overflow-auto',
  };

  return (
    <div className="modal" onClick={onClose}>
      <div 
        className={cn(variants[variant], className)}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          {title && (
            <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
          )}
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Modal;