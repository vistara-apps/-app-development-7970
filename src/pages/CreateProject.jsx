import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/Tabs';
import { ArrowLeft, Save, Rocket } from 'lucide-react';

const CreateProject = () => {
  const navigate = useNavigate();
  const [currentTab, setCurrentTab] = useState('basic');
  const [formData, setFormData] = useState({
    projectName: '',
    tokenName: '',
    tokenSymbol: '',
    description: '',
    goalAmount: '',
    startDate: '',
    endDate: '',
    tokenPrice: '',
    totalSupply: '',
    initialSupply: '',
    website: '',
    whitepaper: '',
    email: '',
    telegram: '',
    twitter: '',
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Creating project:', formData);
    alert('Project created successfully!');
    navigate('/projects');
  };

  const isBasicValid = formData.projectName && formData.tokenName && formData.tokenSymbol && formData.goalAmount;
  const isTokenomicsValid = formData.tokenPrice && formData.totalSupply;
  const isTimingValid = formData.startDate && formData.endDate;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => navigate('/projects')}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Create New Project</h1>
          <p className="text-text-secondary">
            Set up your ICO project with all the necessary details
          </p>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Tabs defaultValue="basic">
            <div className="border-b border-gray-200 px-6 pt-6">
              <TabsList>
                <TabsTrigger value="basic">Basic Information</TabsTrigger>
                <TabsTrigger value="tokenomics">Tokenomics</TabsTrigger>
                <TabsTrigger value="timing">Timing & Schedule</TabsTrigger>
                <TabsTrigger value="contact">Contact & Links</TabsTrigger>
              </TabsList>
            </div>

            <div className="p-6">
              <TabsContent value="basic">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Project Name *
                      </label>
                      <Input
                        placeholder="e.g., DeFi Protocol"
                        value={formData.projectName}
                        onChange={(e) => handleInputChange('projectName', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Token Name *
                      </label>
                      <Input
                        placeholder="e.g., DeFi Token"
                        value={formData.tokenName}
                        onChange={(e) => handleInputChange('tokenName', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Token Symbol *
                      </label>
                      <Input
                        placeholder="e.g., DFT"
                        value={formData.tokenSymbol}
                        onChange={(e) => handleInputChange('tokenSymbol', e.target.value.toUpperCase())}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Fundraising Goal (USD) *
                      </label>
                      <Input
                        type="number"
                        placeholder="e.g., 1000000"
                        value={formData.goalAmount}
                        onChange={(e) => handleInputChange('goalAmount', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Project Description
                    </label>
                    <textarea
                      className="input min-h-[100px] resize-none"
                      placeholder="Describe your project, its goals, and value proposition..."
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                    />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="tokenomics">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Token Price (USD) *
                      </label>
                      <Input
                        type="number"
                        step="0.001"
                        placeholder="e.g., 0.10"
                        value={formData.tokenPrice}
                        onChange={(e) => handleInputChange('tokenPrice', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Total Supply *
                      </label>
                      <Input
                        type="number"
                        placeholder="e.g., 100000000"
                        value={formData.totalSupply}
                        onChange={(e) => handleInputChange('totalSupply', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Initial Supply for ICO
                    </label>
                    <Input
                      type="number"
                      placeholder="e.g., 30000000"
                      value={formData.initialSupply}
                      onChange={(e) => handleInputChange('initialSupply', e.target.value)}
                    />
                    <p className="text-xs text-text-secondary mt-1">
                      Number of tokens available for the ICO sale
                    </p>
                  </div>

                  {formData.tokenPrice && formData.initialSupply && (
                    <div className="p-4 bg-primary/5 rounded-lg">
                      <h3 className="font-medium text-text-primary mb-2">Token Economics Summary</h3>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-text-secondary">Max Raise from ICO:</span>
                          <span className="ml-2 font-medium">
                            ${(formData.tokenPrice * formData.initialSupply).toLocaleString()}
                          </span>
                        </div>
                        <div>
                          <span className="text-text-secondary">ICO Supply %:</span>
                          <span className="ml-2 font-medium">
                            {formData.totalSupply ? ((formData.initialSupply / formData.totalSupply) * 100).toFixed(1) : 0}%
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="timing">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Start Date *
                      </label>
                      <Input
                        type="datetime-local"
                        value={formData.startDate}
                        onChange={(e) => handleInputChange('startDate', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        End Date *
                      </label>
                      <Input
                        type="datetime-local"
                        value={formData.endDate}
                        onChange={(e) => handleInputChange('endDate', e.target.value)}
                      />
                    </div>
                  </div>

                  {formData.startDate && formData.endDate && (
                    <div className="p-4 bg-success/5 rounded-lg">
                      <h3 className="font-medium text-text-primary mb-2">Schedule Summary</h3>
                      <div className="text-sm">
                        <p className="text-text-secondary">
                          ICO Duration: {Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24))} days
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="contact">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Website URL
                      </label>
                      <Input
                        type="url"
                        placeholder="https://your-project.com"
                        value={formData.website}
                        onChange={(e) => handleInputChange('website', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Whitepaper URL
                      </label>
                      <Input
                        type="url"
                        placeholder="https://your-project.com/whitepaper.pdf"
                        value={formData.whitepaper}
                        onChange={(e) => handleInputChange('whitepaper', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Contact Email
                      </label>
                      <Input
                        type="email"
                        placeholder="contact@your-project.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Telegram
                      </label>
                      <Input
                        placeholder="@your_project"
                        value={formData.telegram}
                        onChange={(e) => handleInputChange('telegram', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Twitter Handle
                    </label>
                    <Input
                      placeholder="@your_project"
                      value={formData.twitter}
                      onChange={(e) => handleInputChange('twitter', e.target.value)}
                    />
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </CardContent>

        <div className="flex justify-between items-center p-6 border-t border-gray-200">
          <div className="flex space-x-2 text-sm">
            <span className={`px-2 py-1 rounded ${isBasicValid ? 'bg-success/10 text-success' : 'bg-gray-100 text-gray-500'}`}>
              Basic ✓
            </span>
            <span className={`px-2 py-1 rounded ${isTokenomicsValid ? 'bg-success/10 text-success' : 'bg-gray-100 text-gray-500'}`}>
              Tokenomics {isTokenomicsValid ? '✓' : '○'}
            </span>
            <span className={`px-2 py-1 rounded ${isTimingValid ? 'bg-success/10 text-success' : 'bg-gray-100 text-gray-500'}`}>
              Timing {isTimingValid ? '✓' : '○'}
            </span>
          </div>
          
          <div className="flex space-x-3">
            <Button variant="outline" onClick={() => navigate('/projects')}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={!isBasicValid || !isTokenomicsValid || !isTimingValid}>
              <Rocket className="h-4 w-4 mr-2" />
              Create Project
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CreateProject;