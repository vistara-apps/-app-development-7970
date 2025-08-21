import React, { useState } from 'react';
import Button from '../components/Button';
import { 
  Plus, 
  Trash, 
  Download, 
  Send, 
  Settings, 
  ChevronRight,
  Search
} from 'lucide-react';

const ButtonExamples = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLoadingClick = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="space-y-8 p-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Button Variants</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Button Sizes</h2>
        <div className="flex flex-wrap items-center gap-4">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Button with Icons</h2>
        <div className="flex flex-wrap gap-4">
          <Button icon={<Plus className="h-4 w-4" />}>Add New</Button>
          <Button 
            icon={<ChevronRight className="h-4 w-4" />} 
            iconPosition="right"
          >
            Next
          </Button>
          <Button 
            variant="danger" 
            icon={<Trash className="h-4 w-4" />}
          >
            Delete
          </Button>
          <Button 
            variant="outline" 
            icon={<Download className="h-4 w-4" />}
          >
            Download
          </Button>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Icon-only Buttons</h2>
        <div className="flex flex-wrap gap-4">
          <Button 
            iconOnly 
            icon={<Settings className="h-4 w-4" />} 
            ariaLabel="Settings"
          />
          <Button 
            iconOnly 
            variant="primary" 
            icon={<Plus className="h-4 w-4" />} 
            ariaLabel="Add item"
          />
          <Button 
            iconOnly 
            variant="outline" 
            icon={<Search className="h-4 w-4" />} 
            ariaLabel="Search"
          />
          <Button 
            iconOnly 
            variant="ghost" 
            icon={<Send className="h-4 w-4" />} 
            ariaLabel="Send message"
          />
          <Button 
            iconOnly 
            size="sm" 
            icon={<Plus className="h-3 w-3" />} 
            ariaLabel="Add item (small)"
          />
          <Button 
            iconOnly 
            size="lg" 
            icon={<Plus className="h-5 w-5" />} 
            ariaLabel="Add item (large)"
          />
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Loading State</h2>
        <div className="flex flex-wrap gap-4">
          <Button isLoading>Loading</Button>
          <Button 
            variant="primary" 
            isLoading={isLoading} 
            onClick={handleLoadingClick}
          >
            {isLoading ? 'Saving...' : 'Save Changes'}
          </Button>
          <Button 
            variant="outline" 
            isLoading 
            icon={<Download className="h-4 w-4" />}
          >
            Downloading
          </Button>
          <Button 
            iconOnly 
            isLoading 
            ariaLabel="Loading"
          />
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Disabled State</h2>
        <div className="flex flex-wrap gap-4">
          <Button disabled>Disabled</Button>
          <Button 
            variant="primary" 
            disabled 
            icon={<Plus className="h-4 w-4" />}
          >
            Disabled with Icon
          </Button>
          <Button 
            iconOnly 
            disabled 
            icon={<Settings className="h-4 w-4" />} 
            ariaLabel="Settings (disabled)"
          />
        </div>
      </div>
    </div>
  );
};

export default ButtonExamples;

