import React from 'react';
import { useDashboard } from '../contexts/DashboardContext';

const ActiveProjects = () => {
  const { projects } = useDashboard();

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">Active Projects</h1>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.length === 0 ? (
          <p className="text-muted-foreground">No active projects found.</p>
        ) : (
          projects.map(project => (
            <div key={project.id} className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">{project.name}</h3>
                <p className="mt-2 text-sm text-gray-500">Status: {project.status}</p>
                <p className="mt-1 text-sm text-gray-500">Progress: {project.progress.toFixed(2)}%</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActiveProjects;
