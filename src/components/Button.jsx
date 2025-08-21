import React from 'react';
import { cn } from '../utils/cn';
import LoadingSpinner from './LoadingSpinner';

const Button = ({ 
  children, 
  className, 
  variant = 'primary', 
  size = 'default',
  disabled = false,
  isLoading = false,
  icon,
  iconPosition = 'left',
  iconOnly = false,
  ariaLabel,
  ...props 
}) => {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    danger: 'btn-danger',
    ghost: 'btn-ghost',
    link: 'btn-link',
  };

  const sizes = {
    default: 'h-10 py-2 px-4',
    sm: 'h-8 py-1 px-3 text-xs',
    lg: 'h-12 py-3 px-6 text-base',
  };

  // Adjust padding for icon-only buttons
  const iconOnlyClasses = iconOnly ? 
    size === 'sm' ? 'p-1 w-8' : 
    size === 'lg' ? 'p-3 w-12' : 
    'p-2 w-10' : '';

  // Determine content based on loading state and icon presence
  const renderContent = () => {
    if (isLoading) {
      return (
        <>
          <LoadingSpinner 
            size={size === 'lg' ? 'lg' : size === 'sm' ? 'sm' : 'default'} 
            className="mr-2"
          />
          {!iconOnly && <span>{children}</span>}
        </>
      );
    }

    if (iconOnly && icon) {
      return icon;
    }

    if (icon && iconPosition === 'left') {
      return (
        <>
          <span className="mr-2">{icon}</span>
          <span>{children}</span>
        </>
      );
    }

    if (icon && iconPosition === 'right') {
      return (
        <>
          <span>{children}</span>
          <span className="ml-2">{icon}</span>
        </>
      );
    }

    return children;
  };

  return (
    <button
      className={cn(
        'btn',
        variants[variant],
        sizes[size],
        iconOnlyClasses,
        (disabled || isLoading) && 'opacity-50 cursor-not-allowed',
        className
      )}
      disabled={disabled || isLoading}
      aria-label={iconOnly ? ariaLabel : undefined}
      aria-busy={isLoading}
      {...props}
    >
      {renderContent()}
    </button>
  );
};

export default Button;
