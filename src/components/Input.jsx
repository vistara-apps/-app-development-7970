import React from 'react';
import { cn } from '../utils/cn';

const Input = ({ className, type = 'text', ...props }) => {
  return (
    <input
      type={type}
      className={cn('input', className)}
      {...props}
    />
  );
};

export default Input;