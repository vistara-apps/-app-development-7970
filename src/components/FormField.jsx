import React from 'react';
import { cn } from '../utils/cn';

const FormField = ({
  children,
  className,
  label,
  htmlFor,
  error,
  hint,
  required,
  ...props
}) => {
  return (
    <div className={cn('space-y-2', className)} {...props}>
      {label && (
        <label 
          htmlFor={htmlFor} 
          className="block text-sm font-medium text-text-primary"
        >
          {label}
          {required && <span className="text-danger ml-1">*</span>}
        </label>
      )}
      {children}
      {hint && !error && (
        <p className="text-xs text-text-secondary">{hint}</p>
      )}
      {error && (
        <p className="text-xs text-danger">{error}</p>
      )}
    </div>
  );
};

export default FormField;

