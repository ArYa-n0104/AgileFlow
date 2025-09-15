import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { KanbanBoard } from '@/components/project/KanbanBoard';
import { DropResult } from 'react-beautiful-dnd';
import { useDashboard, Task } from '../contexts/DashboardContext';

const TeamMemberDashboard = () => {
  const navigate = useNavigate();
  const { tasks, updateTaskStatus } = useDashboard();
  // This would typically come from a global state or context
  const currentUser = "Alice";

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/login');
  };

  const handleTaskDrag = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) {
      return;
    }

    if (source.droppableId === destination.droppableId) {
      return;
    }

    // Team members can only move tasks to todo, progress, or review
    if (['done', 'verified'].includes(destination.droppableId)) {
      return;
    }

    updateTaskStatus(draggableId, destination.droppableId as Task["status"]);
  };

  const teamMemberTasks = tasks.filter(task => task.assignee === currentUser);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">My Tasks</h1>
          <Button onClick={handleLogout}>Logout</Button>
        </div>
      </div>
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <KanbanBoard role="team-member" tasks={teamMemberTasks} onAddTask={() => {}} onVerifyTask={() => {}} onTaskDrag={handleTaskDrag} />
      </div>
    </div>
  );
};

export default TeamMemberDashboard;
