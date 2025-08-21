import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Modal from '../components/Modal';
import DataTable from '../components/DataTable';
import { mockProjects, mockStakingRewards } from '../data/mockData';
import { 
  Coins, 
  Plus, 
  Settings, 
  TrendingUp,
  Users,
  Calendar,
  Gift
} from 'lucide-react';

const Staking = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [stakingParams, setStakingParams] = useState({
    projectId: '',
    rewardRate: '',
    lockupPeriod: '',
    minStake: '',
    maxStake: ''
  });

  const rewardColumns = [
    { 
      header: 'Project', 
      cell: (row) => {
        const project = mockProjects.find(p => p.projectId === row.projectId);
        return project ? project.projectName : 'Unknown';
      }
    },
    { header: 'Amount', cell: (row) => `${row.amount.toLocaleString()} tokens` },
    { header: 'Status', cell: (row) => (
      <span className={`px-2 py-1 rounded-full text-xs ${
        row.status === 'distributed' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
      }`}>
        {row.status}
      </span>
    )},
    { header: 'Date', cell: (row) => new Date(row.timestamp).toLocaleDateString() },
  ];

  const handleCreateStaking = (e) => {
    e.preventDefault();
    console.log('Creating staking pool:', stakingParams);
    setShowCreateModal(false);
    setStakingParams({
      projectId: '',
      rewardRate: '',
      lockupPeriod: '',
      minStake: '',
      maxStake: ''
    });
  };

  const totalRewards = mockStakingRewards.reduce((sum, reward) => sum + reward.amount, 0);
  const activeStakers = 156; // Mock data
  const totalStaked = 2450000; // Mock data
  const apr = 15.5; // Mock data

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Staking & Rewards</h1>
          <p className="text-text-secondary">
            Manage staking pools and reward distribution for your tokens
          </p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Staking Pool
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Total Staked</p>
                <p className="text-2xl font-bold text-text-primary">
                  {totalStaked.toLocaleString()}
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
                <p className="text-sm text-text-secondary">Active Stakers</p>
                <p className="text-2xl font-bold text-text-primary">{activeStakers}</p>
              </div>
              <Users className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Rewards Distributed</p>
                <p className="text-2xl font-bold text-text-primary">
                  {totalRewards.toLocaleString()}
                </p>
              </div>
              <Gift className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Average APR</p>
                <p className="text-2xl font-bold text-text-primary">{apr}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-accent" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Staking Pools */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Active Staking Pools</CardTitle>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Manage
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockProjects.filter(p => p.status === 'active').map((project) => (
                <div key={project.projectId} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-text-primary">{project.projectName}</h3>
                    <span className="text-sm bg-success/10 text-success px-2 py-1 rounded-full">
                      Active
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-text-secondary">APR:</span>
                      <span className="ml-2 font-medium">15.5%</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Stakers:</span>
                      <span className="ml-2 font-medium">52</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Total Staked:</span>
                      <span className="ml-2 font-medium">850K {project.tokenSymbol}</span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Lockup:</span>
                      <span className="ml-2 font-medium">30 days</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 mt-4">
                    <Button size="sm" variant="outline" className="flex-1">
                      View Details
                    </Button>
                    <Button size="sm" className="flex-1">
                      Distribute Rewards
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Reward Distributions</CardTitle>
          </CardHeader>
          <CardContent>
            {mockStakingRewards.length > 0 ? (
              <DataTable 
                data={mockStakingRewards} 
                columns={rewardColumns}
                variant="compact"
              />
            ) : (
              <div className="text-center py-8">
                <Gift className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">No Rewards Yet</h3>
                <p className="text-text-secondary">Reward distributions will appear here.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Staking Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>Staking Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 border border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer">
              <Calendar className="h-8 w-8 text-primary mb-2" />
              <h3 className="font-medium text-text-primary">Schedule Rewards</h3>
              <p className="text-sm text-text-secondary">Set up automated reward distributions</p>
            </div>
            
            <div className="p-4 border border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer">
              <Settings className="h-8 w-8 text-primary mb-2" />
              <h3 className="font-medium text-text-primary">Pool Settings</h3>
              <p className="text-sm text-text-secondary">Configure staking parameters</p>
            </div>
            
            <div className="p-4 border border-dashed border-gray-300 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer">
              <TrendingUp className="h-8 w-8 text-primary mb-2" />
              <h3 className="font-medium text-text-primary">Analytics</h3>
              <p className="text-sm text-text-secondary">View staking performance metrics</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Create Staking Pool Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create Staking Pool"
      >
        <form onSubmit={handleCreateStaking} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Project
            </label>
            <select 
              className="input"
              value={stakingParams.projectId}
              onChange={(e) => setStakingParams(prev => ({ ...prev, projectId: e.target.value }))}
              required
            >
              <option value="">Select a project</option>
              {mockProjects.map(project => (
                <option key={project.projectId} value={project.projectId}>
                  {project.projectName} ({project.tokenSymbol})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                APR (%)
              </label>
              <Input
                type="number"
                step="0.1"
                placeholder="15.5"
                value={stakingParams.rewardRate}
                onChange={(e) => setStakingParams(prev => ({ ...prev, rewardRate: e.target.value }))}
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Lockup Period (days)
              </label>
              <Input
                type="number"
                placeholder="30"
                value={stakingParams.lockupPeriod}
                onChange={(e) => setStakingParams(prev => ({ ...prev, lockupPeriod: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Minimum Stake
              </label>
              <Input
                type="number"
                placeholder="1000"
                value={stakingParams.minStake}
                onChange={(e) => setStakingParams(prev => ({ ...prev, minStake: e.target.value }))}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Maximum Stake
              </label>
              <Input
                type="number"
                placeholder="100000"
                value={stakingParams.maxStake}
                onChange={(e) => setStakingParams(prev => ({ ...prev, maxStake: e.target.value }))}
              />
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Create Staking Pool
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Staking;