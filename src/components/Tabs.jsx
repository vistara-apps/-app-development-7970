import React, { useState } from 'react';
import { cn } from '../utils/cn';

const Tabs = ({ children, defaultValue, variant = 'default', className }) => {
  const [activeTab, setActiveTab] = useState(defaultValue);

  return (
    <div className={cn("w-full", className)}>
      {React.Children.map(children, child => 
        React.cloneElement(child, { activeTab, setActiveTab, variant })
      )}
    </div>
  );
};

const TabsList = ({ children, activeTab, setActiveTab, variant, className }) => {
  const variants = {
    default: 'border-b border-gray-200',
    underline: 'border-b border-gray-200',
  };

  return (
    <div className={cn("flex space-x-8", variants[variant], className)}>
      {React.Children.map(children, child =>
        React.cloneElement(child, { activeTab, setActiveTab, variant })
      )}
    </div>
  );
};

const TabsTrigger = ({ children, value, activeTab, setActiveTab, variant }) => {
  const isActive = activeTab === value;
  
  const variants = {
    default: isActive 
      ? 'border-primary text-primary border-b-2' 
      : 'text-text-secondary hover:text-text-primary',
    underline: isActive 
      ? 'border-primary text-primary border-b-2' 
      : 'text-text-secondary hover:text-text-primary',
  };

  return (
    <button
      onClick={() => setActiveTab(value)}
      className={cn(
        "py-2 px-1 border-b-2 border-transparent font-medium text-sm transition-colors",
        variants[variant]
      )}
    >
      {children}
    </button>
  );
};

const TabsContent = ({ children, value, activeTab, className }) => {
  if (activeTab !== value) return null;

  return (
    <div className={cn("mt-6", className)}>
      {children}
    </div>
  );
};

export { Tabs, TabsList, TabsTrigger, TabsContent };