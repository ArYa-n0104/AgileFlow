
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ProjectStats } from '@/components/project/ProjectStats';
import { KanbanBoard } from '@/components/project/KanbanBoard';
import { CreateProjectDialog } from '@/components/project/CreateProjectDialog';
import { AddMemberDialog } from '@/components/project/AddMemberDialog';
import { useDashboard } from '../contexts/DashboardContext';

const TeamLeadDashboard = () => {
  const navigate = useNavigate();
  const { projects, tasks, teamMembers, stats, handleCreateProject, handleAddTeamMember, handleAddTask, handleVerifyTask, handleTaskDrag } = useDashboard();
  const [isCreateProjectOpen, setCreateProjectOpen] = useState(false);
  const [isAddMemberOpen, setAddMemberOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100">
        <div className="bg-white shadow">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">Team Lead Dashboard</h1>
            <div className="flex items-center space-x-4">
              <Button onClick={() => setCreateProjectOpen(true)}>New Project</Button>
              <Button onClick={() => setAddMemberOpen(true)}>Add Member</Button>
              <Button onClick={handleLogout}>Logout</Button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <ProjectStats role="team-lead" stats={stats} />
          <KanbanBoard role="team-lead" tasks={tasks} onAddTask={handleAddTask} onVerifyTask={handleVerifyTask} onTaskDrag={handleTaskDrag} />
        </div>
      </div>
      <CreateProjectDialog open={isCreateProjectOpen} onOpenChange={setCreateProjectOpen} onSubmit={handleCreateProject} />
      <AddMemberDialog open={isAddMemberOpen} onOpenChange={setAddMemberOpen} onSubmit={handleAddTeamMember} />
    </>
  );
};

export default TeamLeadDashboard;
