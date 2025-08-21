import React from 'react';
import { cn } from '../utils/cn';

const Button = ({ 
  children, 
  className, 
  variant = 'primary', 
  size = 'default',
  disabled = false,
  ...props 
}) => {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    danger: 'btn-danger',
  };

  const sizes = {
    default: 'h-10 py-2 px-4',
    sm: 'h-8 py-1 px-3 text-xs',
    lg: 'h-12 py-3 px-6 text-base',
  };

  return (
    <button
      className={cn(
        'btn',
        variants[variant],
        sizes[size],
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;