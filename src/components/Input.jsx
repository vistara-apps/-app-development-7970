import React, { forwardRef } from 'react';
import { cn } from '../utils/cn';

const Input = forwardRef(({ 
  className, 
  type = 'text', 
  error,
  icon,
  iconPosition = 'left',
  ...props 
}, ref) => {
  // Determine if we need to add padding for the icon
  const iconPadding = icon ? (
    iconPosition === 'left' ? 'pl-10' : 'pr-10'
  ) : '';

  return (
    <div className="relative">
      {icon && iconPosition === 'left' && (
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-secondary">
          {icon}
        </div>
      )}
      <input
        ref={ref}
        type={type}
        className={cn(
          'input',
          iconPadding,
          error && 'border-danger focus-visible:ring-danger',
          className
        )}
        aria-invalid={error ? 'true' : 'false'}
        {...props}
      />
      {icon && iconPosition === 'right' && (
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-text-secondary">
          {icon}
        </div>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
