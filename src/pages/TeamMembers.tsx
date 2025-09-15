import React from 'react';
import { useDashboard } from '../contexts/DashboardContext';

const TeamMembers = () => {
  const { teamMembers } = useDashboard();

  return (
    <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">Team Members</h1>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {teamMembers.length === 0 ? (
          <p className="text-muted-foreground">No team members found.</p>
        ) : (
          teamMembers.map((member, index) => (
            <div key={index} className="bg-white overflow-hidden shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">{member}</h3>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TeamMembers;
