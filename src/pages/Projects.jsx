import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import Button from '../components/Button';
import ProgressTracker from '../components/ProgressTracker';
import Modal from '../components/Modal';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { mockProjects } from '../data/mockData';
import { 
  Plus, 
  Calendar, 
  Users, 
  TrendingUp, 
  MoreVertical,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handleViewProject = async (project) => {
    if (!paid) {
      try {
        await createSession('$5'); // $5 fee to access detailed project analytics
        setPaid(true);
        setSelectedProject(project);
      } catch (error) {
        console.error('Payment failed:', error);
        alert('Payment required to access detailed project analytics');
      }
    } else {
      setSelectedProject(project);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success/10 text-success';
      case 'completed':
        return 'bg-primary/10 text-primary';
      case 'draft':
        return 'bg-warning/10 text-warning';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Projects</h1>
          <p className="text-text-secondary">
            Manage your ICO projects and track their progress
          </p>
        </div>
        <Link to="/projects/create">
          <Button className="flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Create Project</span>
          </Button>
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProjects.map((project) => (
          <Card key={project.projectId} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{project.projectName}</CardTitle>
                  <p className="text-sm text-text-secondary mt-1">
                    {project.tokenSymbol} • {project.description}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                  <button className="p-1 hover:bg-gray-100 rounded">
                    <MoreVertical className="h-4 w-4 text-text-secondary" />
                  </button>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                {/* Progress */}
                <ProgressTracker 
                  value={project.currentRaised} 
                  max={project.goalAmount}
                />

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-text-secondary" />
                    <span className="text-text-secondary">Investors</span>
                    <span className="font-medium">{project.investorCount}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-text-secondary" />
                    <span className="text-text-secondary">End Date</span>
                    <span className="font-medium">
                      {new Date(project.endDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2 pt-4 border-t border-gray-200">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 flex items-center justify-center space-x-1"
                    onClick={() => handleViewProject(project)}
                  >
                    <Eye className="h-3 w-3" />
                    <span>View</span>
                  </Button>
                  <Link to={`/projects/${project.projectId}`} className="flex-1">
                    <Button 
                      variant="primary" 
                      size="sm" 
                      className="w-full flex items-center justify-center space-x-1"
                    >
                      <Edit className="h-3 w-3" />
                      <span>Manage</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {mockProjects.length === 0 && (
        <Card>
          <CardContent className="py-16 text-center">
            <TrendingUp className="h-12 w-12 text-text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text-primary mb-2">
              No Projects Yet
            </h3>
            <p className="text-text-secondary mb-6">
              Create your first ICO project to get started with fundraising.
            </p>
            <Link to="/projects/create">
              <Button>Create Your First Project</Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Project Details Modal */}
      <Modal
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.projectName}
        variant="fullscreen"
      >
        {selectedProject && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium mb-4">Project Overview</h3>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-text-secondary">Token Symbol:</span>
                    <span className="ml-2 font-medium">{selectedProject.tokenSymbol}</span>
                  </div>
                  <div>
                    <span className="text-sm text-text-secondary">Goal Amount:</span>
                    <span className="ml-2 font-medium">${selectedProject.goalAmount.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-sm text-text-secondary">Current Raised:</span>
                    <span className="ml-2 font-medium">${selectedProject.currentRaised.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-sm text-text-secondary">Investors:</span>
                    <span className="ml-2 font-medium">{selectedProject.investorCount}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium mb-4">Funding Progress</h3>
                <ProgressTracker 
                  value={selectedProject.currentRaised} 
                  max={selectedProject.goalAmount}
                  variant="circular"
                  size="lg"
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-3">
              <Button 
                variant="outline" 
                onClick={() => setSelectedProject(null)}
              >
                Close
              </Button>
              <Link to={`/projects/${selectedProject.projectId}`}>
                <Button>Manage Project</Button>
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Projects;