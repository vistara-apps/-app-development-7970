import React from 'react';
import { cn } from '../utils/cn';

const ProgressTracker = ({ 
  value, 
  max = 100, 
  variant = 'linear',
  className,
  size = 'default'
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  if (variant === 'circular') {
    const radius = size === 'sm' ? 20 : size === 'lg' ? 40 : 30;
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className={cn("relative inline-flex items-center justify-center", className)}>
        <svg
          className="transform -rotate-90"
          width={radius * 2 + 10}
          height={radius * 2 + 10}
        >
          <circle
            cx={radius + 5}
            cy={radius + 5}
            r={radius}
            stroke="#e5e7eb"
            strokeWidth="3"
            fill="transparent"
          />
          <circle
            cx={radius + 5}
            cy={radius + 5}
            r={radius}
            stroke="hsl(220 80% 50%)"
            strokeWidth="3"
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-300 ease-in-out"
          />
        </svg>
        <span className="absolute text-sm font-medium text-text-primary">
          {Math.round(percentage)}%
        </span>
      </div>
    );
  }

  return (
    <div className={cn("w-full", className)}>
      <div className="flex justify-between text-sm text-text-secondary mb-1">
        <span>{value.toLocaleString()}</span>
        <span>{max.toLocaleString()}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-300 ease-in-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="text-xs text-text-secondary mt-1 text-center">
        {percentage.toFixed(1)}% Complete
      </div>
    </div>
  );
};

export default ProgressTracker;