import { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import { DropResult } from 'react-beautiful-dnd';

// Define types for our data
export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  assignee: string;
  priority: 'high' | 'medium' | 'low';
  dueDate: string;
  status: 'todo' | 'progress' | 'review' | 'done' | 'verified';
}

export interface Project {
  id: string;
  name: string;
  team: string[];
  tasks: string[]; // Store task IDs
  status: 'on-track' | 'off-track';
  progress: number;
}

interface DashboardContextType {
  projects: Project[];
  tasks: Task[];
  teamMembers: string[];
  stats: { [key: string]: number | string };
  handleCreateProject: (name: string) => void;
  handleAddTeamMember: (name: string) => void;
  handleAddTask: (task: Omit<Task, 'id' | 'dueDate'>) => void;
  handleVerifyTask: (taskId: string) => void;
  handleTaskDrag: (result: DropResult) => void;
  updateTaskStatus: (taskId: string, newStatus: Task["status"]) => void;
}

export const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used within a DashboardProvider");
  }
  return context;
};

export const DashboardProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "proj-1",
      name: "Initial Project",
      team: ["Alice", "Bob"],
      tasks: [],
      status: 'on-track',
      progress: 0,
    },
  ]);
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "task-1",
      projectId: "proj-1",
      title: "Setup development environment",
      description: "Install Node.js, npm, and other tools",
      assignee: "Alice",
      priority: "high",
      dueDate: "2024-09-20",
      status: "todo",
    },
    {
      id: "task-2",
      projectId: "proj-1",
      title: "Implement user authentication",
      description: "Develop login, signup, and password reset features",
      assignee: "Bob",
      priority: "high",
      dueDate: "2024-09-25",
      status: "progress",
    },
  ]);
  const [teamMembers, setTeamMembers] = useState<string[]>(['Alice', 'Bob', 'Charlie', 'Diana']);
  const [stats, setStats] = useState({});

  const calculateProjectProgress = (projectId: string, allTasks: Task[]): number => {
    const projectTasks = allTasks.filter(t => t.projectId === projectId);
    if (projectTasks.length === 0) return 0;

    const progressValues = {
      todo: 0,
      progress: 25,
      review: 50,
      done: 75,
      verified: 100,
    };

    const totalProgress = projectTasks.reduce((sum, task) => sum + progressValues[task.status], 0);
    return totalProgress / projectTasks.length;
  };

  useEffect(() => {
    const updatedProjects = projects.map(p => ({
      ...p,
      progress: calculateProjectProgress(p.id, tasks),
      status: calculateProjectProgress(p.id, tasks) >= 50 ? 'on-track' : 'off-track',
    }));
    setProjects(updatedProjects);
  }, [tasks]);

  useEffect(() => {
    const activeProjects = projects.length;
    const tasksCompleted = tasks.filter(t => t.status === 'verified').length;
    const onTrackProjects = projects.filter(p => p.status === 'on-track').length;

    setStats({
      'Active Projects': activeProjects,
      'Team Members': teamMembers.length,
      'Tasks Completed': tasksCompleted,
      'On Track Projects': onTrackProjects,
    });
  }, [projects, tasks, teamMembers]);

  const handleCreateProject = (name: string) => {
    const newProject: Project = {
      id: `proj-${projects.length + 1}`,
      name,
      team: [],
      tasks: [],
      status: 'on-track',
      progress: 0,
    };
    setProjects([...projects, newProject]);
  };

  const handleAddTeamMember = (name: string) => {
    setTeamMembers([...teamMembers, name]);
  };

  const handleAddTask = (task: Omit<Task, 'id' | 'dueDate'>) => {
    if (projects.length === 0) {
      alert("Please create a project first!");
      return;
    }
    const projectId = projects[0].id; // Associate with the first project for now
    const newTask: Task = {
      ...task,
      id: `task-${tasks.length + 1}`,
      dueDate: new Date().toISOString().split('T')[0],
      projectId,
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
    setProjects(prevProjects => prevProjects.map(p => p.id === projectId ? { ...p, tasks: [...p.tasks, newTask.id] } : p));
  };

  const handleVerifyTask = (taskId: string) => {
    setTasks(tasks.map(task => task.id === taskId ? { ...task, status: 'verified' } : task));
  };

  const handleTaskDrag = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) {
      return;
    }

    if (source.droppableId === destination.droppableId) {
      return;
    }

    setTasks(tasks.map(task =>
      task.id === draggableId
        ? { ...task, status: destination.droppableId as Task["status"] }
        : task
    ));
  };

  const updateTaskStatus = (taskId: string, newStatus: Task["status"]) => {
    setTasks(tasks.map(task => task.id === taskId ? { ...task, status: newStatus } : task));
  };

  const value = {
    projects,
    tasks,
    teamMembers,
    stats,
    handleCreateProject,
    handleAddTeamMember,
    handleAddTask,
    handleVerifyTask,
    handleTaskDrag,
    updateTaskStatus,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};