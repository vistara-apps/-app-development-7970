import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import ProgressTracker from '../components/ProgressTracker';
import Button from '../components/Button';
import { mockProjects, mockInvestors } from '../data/mockData';
import { 
  TrendingUp, 
  Users, 
  Coins, 
  Activity,
  Plus,
  ArrowUpRight
} from 'lucide-react';

const Dashboard = () => {
  const totalRaised = mockProjects.reduce((sum, project) => sum + project.currentRaised, 0);
  const totalInvestors = mockInvestors.length;
  const activeProjects = mockProjects.filter(p => p.status === 'active').length;

  const stats = [
    {
      title: 'Total Raised',
      value: `$${totalRaised.toLocaleString()}`,
      icon: TrendingUp,
      change: '+12.5%',
      changeType: 'positive',
    },
    {
      title: 'Active Projects',
      value: activeProjects.toString(),
      icon: Activity,
      change: '+2',
      changeType: 'positive',
    },
    {
      title: 'Total Investors',
      value: totalInvestors.toString(),
      icon: Users,
      change: '+18.2%',
      changeType: 'positive',
    },
    {
      title: 'Token Holdings',
      value: '2.4M',
      icon: Coins,
      change: '+5.1%',
      changeType: 'positive',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary">
            Overview of your ICO projects and performance
          </p>
        </div>
        <Link to="/projects/create">
          <Button className="flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>New Project</span>
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon className="h-5 w-5 text-text-secondary" />
                    <span className="text-sm font-medium text-text-secondary">
                      {stat.title}
                    </span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    stat.changeType === 'positive' 
                      ? 'bg-success/10 text-success' 
                      : 'bg-danger/10 text-danger'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <div className="mt-2">
                  <span className="text-2xl font-bold text-text-primary">
                    {stat.value}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Projects Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Active Projects</CardTitle>
              <Link 
                to="/projects" 
                className="text-sm text-primary hover:text-primary/80 flex items-center space-x-1"
              >
                <span>View all</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockProjects.filter(p => p.status === 'active').map((project) => (
                <div key={project.projectId} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-text-primary">
                      {project.projectName}
                    </h3>
                    <span className="text-xs bg-success/10 text-success px-2 py-1 rounded-full">
                      {project.status}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <ProgressTracker 
                      value={project.currentRaised} 
                      max={project.goalAmount}
                    />
                    <div className="flex justify-between text-sm text-text-secondary">
                      <span>{project.investorCount} investors</span>
                      <span>{project.tokenSymbol}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockInvestors.slice(0, 3).map((investor) => {
                const project = mockProjects.find(p => p.projectId === investor.projectId);
                return (
                  <div key={investor.investorId} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                    <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <Users className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-text-primary">
                        New investment in {project?.projectName}
                      </p>
                      <p className="text-xs text-text-secondary">
                        ${investor.contributionAmount.toLocaleString()} • {investor.name}
                      </p>
                    </div>
                    <span className="text-xs text-text-secondary">
                      {new Date(investor.contributionTimestamp).toLocaleDateString()}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/projects/create">
              <div className="p-4 border border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer">
                <Plus className="h-8 w-8 text-primary mb-2" />
                <h3 className="font-medium text-text-primary">Create New ICO</h3>
                <p className="text-sm text-text-secondary">Launch a new token sale project</p>
              </div>
            </Link>
            
            <Link to="/investors">
              <div className="p-4 border border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer">
                <Users className="h-8 w-8 text-primary mb-2" />
                <h3 className="font-medium text-text-primary">Manage Investors</h3>
                <p className="text-sm text-text-secondary">View and manage investor relations</p>
              </div>
            </Link>
            
            <Link to="/staking">
              <div className="p-4 border border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer">
                <Coins className="h-8 w-8 text-primary mb-2" />
                <h3 className="font-medium text-text-primary">Setup Staking</h3>
                <p className="text-sm text-text-secondary">Configure staking rewards</p>
              </div>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;