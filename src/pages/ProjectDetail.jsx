import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/Tabs';
import Button from '../components/Button';
import ProgressTracker from '../components/ProgressTracker';
import DataTable from '../components/DataTable';
import { mockProjects, mockInvestors, mockSmartContracts } from '../data/mockData';
import { 
  ArrowLeft, 
  Users, 
  Coins, 
  Calendar,
  ExternalLink,
  Download,
  Settings,
  Play,
  Pause,
  AlertCircle
} from 'lucide-react';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const project = mockProjects.find(p => p.projectId === id);
  const projectInvestors = mockInvestors.filter(i => i.projectId === id);
  const projectContracts = mockSmartContracts.filter(c => c.projectId === id);

  if (!project) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-text-primary">Project not found</h2>
          <Button onClick={() => navigate('/projects')} className="mt-4">
            Back to Projects
          </Button>
        </div>
      </div>
    );
  }

  const investorColumns = [
    { header: 'Investor', accessor: 'name' },
    { header: 'Wallet', cell: (row) => `${row.walletAddress.slice(0, 6)}...${row.walletAddress.slice(-4)}` },
    { header: 'Contribution', cell: (row) => `$${row.contributionAmount.toLocaleString()}` },
    { header: 'KYC Status', cell: (row) => (
      <span className={`px-2 py-1 rounded-full text-xs ${
        row.kycStatus === 'verified' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
      }`}>
        {row.kycStatus}
      </span>
    )},
    { header: 'Date', cell: (row) => new Date(row.contributionTimestamp).toLocaleDateString() },
  ];

  const contractColumns = [
    { header: 'Type', accessor: 'contractType' },
    { header: 'Address', cell: (row) => (
      <div className="flex items-center space-x-2">
        <span className="font-mono text-sm">{`${row.contractAddress.slice(0, 10)}...${row.contractAddress.slice(-6)}`}</span>
        <ExternalLink className="h-3 w-3 text-text-secondary cursor-pointer" />
      </div>
    )},
    { header: 'Status', cell: (row) => (
      <span className={`px-2 py-1 rounded-full text-xs ${
        row.status === 'deployed' ? 'bg-success/10 text-success' : 'bg-gray-100 text-gray-600'
      }`}>
        {row.status}
      </span>
    )},
    { header: 'Deployed', cell: (row) => new Date(row.deploymentTimestamp).toLocaleDateString() },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => navigate('/projects')}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-text-primary">{project.projectName}</h1>
            <p className="text-text-secondary">
              {project.tokenSymbol} • {project.description}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <span className={`px-3 py-1 rounded-full text-sm ${
            project.status === 'active' ? 'bg-success/10 text-success' :
            project.status === 'completed' ? 'bg-primary/10 text-primary' :
            'bg-gray-100 text-gray-600'
          }`}>
            {project.status}
          </span>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
          <Button variant={project.status === 'active' ? 'danger' : 'primary'}>
            {project.status === 'active' ? (
              <>
                <Pause className="h-4 w-4 mr-2" />
                Pause ICO
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Resume ICO
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Total Raised</p>
                <p className="text-2xl font-bold text-text-primary">
                  ${project.currentRaised.toLocaleString()}
                </p>
              </div>
              <Coins className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Investors</p>
                <p className="text-2xl font-bold text-text-primary">
                  {project.investorCount}
                </p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Progress</p>
                <p className="text-2xl font-bold text-text-primary">
                  {((project.currentRaised / project.goalAmount) * 100).toFixed(1)}%
                </p>
              </div>
              <div>
                <ProgressTracker 
                  value={project.currentRaised} 
                  max={project.goalAmount}
                  variant="circular"
                  size="sm"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Days Left</p>
                <p className="text-2xl font-bold text-text-primary">
                  {Math.max(0, Math.ceil((new Date(project.endDate) - new Date()) / (1000 * 60 * 60 * 24)))}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardContent className="p-0">
          <Tabs defaultValue="overview">
            <div className="border-b border-gray-200 px-6 pt-6">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="investors">Investors ({projectInvestors.length})</TabsTrigger>
                <TabsTrigger value="contracts">Smart Contracts</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>
            </div>

            <div className="p-6">
              <TabsContent value="overview">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary mb-4">Funding Progress</h3>
                      <ProgressTracker 
                        value={project.currentRaised} 
                        max={project.goalAmount}
                      />
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-text-primary mb-4">Project Details</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-text-secondary">Token Name:</span>
                          <span className="font-medium">{project.tokenName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-text-secondary">Symbol:</span>
                          <span className="font-medium">{project.tokenSymbol}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-text-secondary">Start Date:</span>
                          <span className="font-medium">{new Date(project.startDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-text-secondary">End Date:</span>
                          <span className="font-medium">{new Date(project.endDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
                      <div className="space-y-3">
                        {projectInvestors.slice(0, 5).map((investor) => (
                          <div key={investor.investorId} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                            <div>
                              <p className="font-medium text-text-primary">{investor.name}</p>
                              <p className="text-sm text-text-secondary">
                                ${investor.contributionAmount.toLocaleString()}
                              </p>
                            </div>
                            <span className="text-xs text-text-secondary">
                              {new Date(investor.contributionTimestamp).toLocaleDateString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
                      <div className="grid grid-cols-2 gap-3">
                        <Button variant="outline" className="justify-center">
                          <Download className="h-4 w-4 mr-2" />
                          Export Data
                        </Button>
                        <Button variant="outline" className="justify-center">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View Contract
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="investors">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-text-primary">Investor Management</h3>
                    <div className="flex space-x-3">
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export CSV
                      </Button>
                      <Button>
                        Send Update
                      </Button>
                    </div>
                  </div>

                  {projectInvestors.length > 0 ? (
                    <DataTable 
                      data={projectInvestors} 
                      columns={investorColumns}
                      variant="striped"
                    />
                  ) : (
                    <div className="text-center py-12">
                      <Users className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-text-primary mb-2">No Investors Yet</h3>
                      <p className="text-text-secondary">Investors will appear here once they start contributing to your ICO.</p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="contracts">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-text-primary">Smart Contracts</h3>
                    <Button>
                      Deploy New Contract
                    </Button>
                  </div>

                  {projectContracts.length > 0 ? (
                    <DataTable 
                      data={projectContracts} 
                      columns={contractColumns}
                    />
                  ) : (
                    <div className="text-center py-12">
                      <AlertCircle className="h-12 w-12 text-warning mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-text-primary mb-2">No Contracts Deployed</h3>
                      <p className="text-text-secondary mb-4">Deploy your ICO smart contract to start accepting contributions.</p>
                      <Button>Deploy ICO Contract</Button>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="analytics">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Contribution Timeline</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 flex items-center justify-center text-text-secondary">
                        Chart visualization would go here
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Investor Distribution</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 flex items-center justify-center text-text-secondary">
                        Pie chart would go here
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectDetail;