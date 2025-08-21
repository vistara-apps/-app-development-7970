import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import { mockInvestors, mockProjects } from '../data/mockData';
import { 
  Users, 
  Search, 
  Filter, 
  Download, 
  Mail,
  UserCheck,
  UserX,
  AlertCircle
} from 'lucide-react';

const Investors = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInvestor, setSelectedInvestor] = useState(null);
  const [showKycModal, setShowKycModal] = useState(false);

  const filteredInvestors = mockInvestors.filter(investor =>
    investor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    investor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    investor.walletAddress.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getKycStatusIcon = (status) => {
    switch (status) {
      case 'verified':
        return <UserCheck className="h-4 w-4 text-success" />;
      case 'pending':
        return <AlertCircle className="h-4 w-4 text-warning" />;
      default:
        return <UserX className="h-4 w-4 text-danger" />;
    }
  };

  const investorColumns = [
    { 
      header: 'Investor', 
      cell: (row) => (
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center">
            <Users className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-medium text-text-primary">{row.name}</p>
            <p className="text-sm text-text-secondary">{row.email}</p>
          </div>
        </div>
      )
    },
    { 
      header: 'Project', 
      cell: (row) => {
        const project = mockProjects.find(p => p.projectId === row.projectId);
        return project ? project.projectName : 'Unknown';
      }
    },
    { 
      header: 'Wallet Address', 
      cell: (row) => (
        <code className="text-sm bg-gray-100 px-2 py-1 rounded">
          {`${row.walletAddress.slice(0, 6)}...${row.walletAddress.slice(-4)}`}
        </code>
      )
    },
    { 
      header: 'Contribution', 
      cell: (row) => `$${row.contributionAmount.toLocaleString()}`
    },
    { 
      header: 'KYC Status', 
      cell: (row) => (
        <div className="flex items-center space-x-2">
          {getKycStatusIcon(row.kycStatus)}
          <span className={`px-2 py-1 rounded-full text-xs ${
            row.kycStatus === 'verified' ? 'bg-success/10 text-success' :
            row.kycStatus === 'pending' ? 'bg-warning/10 text-warning' :
            'bg-danger/10 text-danger'
          }`}>
            {row.kycStatus}
          </span>
        </div>
      )
    },
    { 
      header: 'Actions', 
      cell: (row) => (
        <div className="flex space-x-2">
          <Button 
            size="sm" 
            variant="outline"
            onClick={() => setSelectedInvestor(row)}
          >
            View
          </Button>
          {row.kycStatus === 'pending' && (
            <Button 
              size="sm" 
              variant="primary"
              onClick={() => {
                setSelectedInvestor(row);
                setShowKycModal(true);
              }}
            >
              Review KYC
            </Button>
          )}
        </div>
      )
    },
  ];

  const totalContributions = mockInvestors.reduce((sum, investor) => sum + investor.contributionAmount, 0);
  const verifiedInvestors = mockInvestors.filter(i => i.kycStatus === 'verified').length;
  const pendingKyc = mockInvestors.filter(i => i.kycStatus === 'pending').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Investors</h1>
          <p className="text-text-secondary">
            Manage investor relationships and KYC compliance
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button>
            <Mail className="h-4 w-4 mr-2" />
            Send Update
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Total Investors</p>
                <p className="text-2xl font-bold text-text-primary">{mockInvestors.length}</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Total Contributions</p>
                <p className="text-2xl font-bold text-text-primary">
                  ${totalContributions.toLocaleString()}
                </p>
              </div>
              <UserCheck className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Verified</p>
                <p className="text-2xl font-bold text-text-primary">{verifiedInvestors}</p>
              </div>
              <UserCheck className="h-8 w-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-secondary">Pending KYC</p>
                <p className="text-2xl font-bold text-text-primary">{pendingKyc}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
              <Input
                placeholder="Search investors by name, email, or wallet address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Investors Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Investors ({filteredInvestors.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredInvestors.length > 0 ? (
            <DataTable 
              data={filteredInvestors} 
              columns={investorColumns}
              variant="striped"
            />
          ) : (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">No Investors Found</h3>
              <p className="text-text-secondary">
                {searchTerm ? 'Try adjusting your search terms.' : 'Investors will appear here once they start contributing to your projects.'}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Investor Detail Modal */}
      <Modal
        isOpen={selectedInvestor !== null && !showKycModal}
        onClose={() => setSelectedInvestor(null)}
        title="Investor Details"
      >
        {selectedInvestor && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-text-secondary">Name</label>
                <p className="font-medium">{selectedInvestor.name}</p>
              </div>
              <div>
                <label className="text-sm text-text-secondary">Email</label>
                <p className="font-medium">{selectedInvestor.email}</p>
              </div>
            </div>
            
            <div>
              <label className="text-sm text-text-secondary">Wallet Address</label>
              <p className="font-mono text-sm bg-gray-100 p-2 rounded">
                {selectedInvestor.walletAddress}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-text-secondary">Contribution</label>
                <p className="font-medium">${selectedInvestor.contributionAmount.toLocaleString()}</p>
              </div>
              <div>
                <label className="text-sm text-text-secondary">KYC Status</label>
                <div className="flex items-center space-x-2">
                  {getKycStatusIcon(selectedInvestor.kycStatus)}
                  <span className="font-medium">{selectedInvestor.kycStatus}</span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3 pt-4">
              <Button variant="outline" onClick={() => setSelectedInvestor(null)}>
                Close
              </Button>
              <Button>
                <Mail className="h-4 w-4 mr-2" />
                Contact Investor
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* KYC Review Modal */}
      <Modal
        isOpen={showKycModal}
        onClose={() => {
          setShowKycModal(false);
          setSelectedInvestor(null);
        }}
        title="KYC Review"
      >
        {selectedInvestor && (
          <div className="space-y-4">
            <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-warning" />
                <span className="font-medium text-warning">KYC Review Required</span>
              </div>
              <p className="text-sm text-text-secondary mt-1">
                Please review the investor's documentation and verify their identity.
              </p>
            </div>
            
            <div>
              <h4 className="font-medium text-text-primary mb-2">Investor Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Name:</span>
                  <span>{selectedInvestor.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Email:</span>
                  <span>{selectedInvestor.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Contribution:</span>
                  <span>${selectedInvestor.contributionAmount.toLocaleString()}</span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3 pt-4">
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowKycModal(false);
                  setSelectedInvestor(null);
                }}
              >
                Cancel
              </Button>
              <Button variant="danger">
                Reject KYC
              </Button>
              <Button variant="primary">
                Approve KYC
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Investors;