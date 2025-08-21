import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppShell from './components/AppShell';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import CreateProject from './pages/CreateProject';
import ProjectDetail from './pages/ProjectDetail';
import Investors from './pages/Investors';
import Staking from './pages/Staking';
import Settings from './pages/Settings';
import ComponentExamples from './examples/ComponentExamples';

function App() {
  return (
    <Router>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/create" element={<CreateProject />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/investors" element={<Investors />} />
          <Route path="/staking" element={<Staking />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/examples" element={<ComponentExamples />} />
        </Routes>
      </AppShell>
    </Router>
  );
}

export default App;
