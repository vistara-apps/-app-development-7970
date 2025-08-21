import React, { useState } from 'react';
import FormField from '../components/FormField';
import Input from '../components/Input';
import Button from '../components/Button';
import { 
  Mail, 
  Lock, 
  User, 
  Search, 
  Calendar,
  CreditCard
} from 'lucide-react';

const FormExamples = () => {
  const [formState, setFormState] = useState({
    email: '',
    password: '',
    name: '',
    search: '',
    date: '',
    card: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple validation
    const newErrors = {};
    if (!formState.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formState.email)) newErrors.email = 'Email is invalid';
    
    if (!formState.password) newErrors.password = 'Password is required';
    else if (formState.password.length < 8) newErrors.password = 'Password must be at least 8 characters';
    
    if (!formState.name) newErrors.name = 'Name is required';
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      // Form is valid
      console.log('Form submitted:', formState);
      // Reset form
      setFormState({
        email: '',
        password: '',
        name: '',
        search: '',
        date: '',
        card: ''
      });
    }
  };

  return (
    <div className="space-y-8 p-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Form Fields</h2>
        <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
          <FormField 
            label="Email" 
            htmlFor="email" 
            required
            error={errors.email}
            hint="We'll never share your email with anyone else."
          >
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formState.email}
              onChange={handleChange}
              icon={<Mail className="h-4 w-4" />}
              error={errors.email}
            />
          </FormField>
          
          <FormField 
            label="Password" 
            htmlFor="password" 
            required
            error={errors.password}
            hint="Password must be at least 8 characters long."
          >
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formState.password}
              onChange={handleChange}
              icon={<Lock className="h-4 w-4" />}
              error={errors.password}
            />
          </FormField>
          
          <FormField 
            label="Full Name" 
            htmlFor="name" 
            required
            error={errors.name}
          >
            <Input
              id="name"
              name="name"
              placeholder="Enter your full name"
              value={formState.name}
              onChange={handleChange}
              icon={<User className="h-4 w-4" />}
              error={errors.name}
            />
          </FormField>
          
          <Button type="submit" className="mt-2">
            Submit
          </Button>
        </form>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Input Variants</h2>
        <div className="space-y-4 max-w-md">
          <FormField label="Search" htmlFor="search">
            <Input
              id="search"
              name="search"
              placeholder="Search..."
              value={formState.search}
              onChange={handleChange}
              icon={<Search className="h-4 w-4" />}
            />
          </FormField>
          
          <FormField label="Date" htmlFor="date">
            <Input
              id="date"
              name="date"
              type="date"
              value={formState.date}
              onChange={handleChange}
              icon={<Calendar className="h-4 w-4" />}
            />
          </FormField>
          
          <FormField 
            label="Credit Card" 
            htmlFor="card"
            hint="Enter your 16-digit card number"
          >
            <Input
              id="card"
              name="card"
              placeholder="1234 5678 9012 3456"
              value={formState.card}
              onChange={handleChange}
              icon={<CreditCard className="h-4 w-4" />}
              iconPosition="right"
            />
          </FormField>
          
          <FormField 
            label="With Error" 
            htmlFor="error-example"
            error="This field has an error"
          >
            <Input
              id="error-example"
              placeholder="Error example"
              error={true}
            />
          </FormField>
          
          <FormField label="Disabled" htmlFor="disabled-example">
            <Input
              id="disabled-example"
              placeholder="Disabled input"
              disabled
            />
          </FormField>
        </div>
      </div>
    </div>
  );
};

export default FormExamples;

