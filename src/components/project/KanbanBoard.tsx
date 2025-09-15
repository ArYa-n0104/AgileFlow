import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, User, Calendar, Flag, Check } from "lucide-react";
import { DragDropContext, Droppable, Draggable, DropResult } from "react-beautiful-dnd";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDashboard } from '../../contexts/DashboardContext';

interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  assignee: string;
  priority: "high" | "medium" | "low";
  dueDate: string;
  status: "todo" | "progress" | "review" | "done" | "verified";
}

interface KanbanBoardProps {
  role: "team-lead" | "team-member";
  tasks: Task[];
  onAddTask: (task: Omit<Task, 'id' | 'dueDate' | 'projectId'>) => void;
  onVerifyTask: (taskId: string) => void;
  onTaskDrag: (result: DropResult) => void;
}

export const KanbanBoard = ({ role, tasks, onAddTask, onVerifyTask, onTaskDrag }: KanbanBoardProps) => {
  const { teamMembers } = useDashboard();
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskAssignee, setNewTaskAssignee] = useState("");

  const columns = [
    { id: "todo", title: "To Do", status: "todo" as const },
    { id: "progress", title: "In Progress", status: "progress" as const },
    { id: "review", title: "Review", status: "review" as const },
    { id: "done", title: "Done", status: "done" as const },
    { id: "verified", title: "Verified", status: "verified" as const },
  ];

  const handleAddTask = () => {
    if (!newTaskTitle || !newTaskAssignee) return;
    onAddTask({ title: newTaskTitle, description: "", assignee: newTaskAssignee, priority: "medium", status: "todo" });
    setNewTaskTitle("");
    setNewTaskAssignee("");
  };

  const getTasksByStatus = (status: Task["status"]) => {
    return tasks.filter(task => task.status === status);
  };

  const getPriorityColor = (priority: Task["priority"]) => {
    switch (priority) {
      case "high": return "text-destructive";
      case "medium": return "text-warning";
      case "low": return "text-success";
    }
  };

  const TaskCard = ({ task, index }: { task: Task, index: number }) => (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <Card className="card-shadow border-0 hover:card-elevated transition-smooth cursor-pointer mb-3">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <h4 className="font-medium text-sm leading-none">{task.title}</h4>
                <Flag className={`w-3 h-3 ${getPriorityColor(task.priority)}`} />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                {task.description}
              </p>
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-1">
                  <User className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{task.assignee}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{task.dueDate}</span>
                </div>
              </div>
              {role === 'team-lead' && task.status === 'done' && (
                <Button size="sm" className="mt-2 w-full" onClick={() => onVerifyTask(task.id)}>
                  <Check className="w-4 h-4 mr-2" />
                  Verify
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </Draggable>
  );

  return (
    <DragDropContext onDragEnd={onTaskDrag}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {columns.map((column) => (
          <Droppable key={column.id} droppableId={column.id}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="bg-accent/30 rounded-lg p-4"
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold text-sm">{column.title}</h3>
                    <Badge variant="secondary" className="text-xs">
                      {getTasksByStatus(column.status).length}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-3">
                  {getTasksByStatus(column.status).map((task, index) => (
                    <TaskCard key={task.id} task={task} index={index} />
                  ))}
                  {provided.placeholder}
                </div>

                {role === "team-lead" && column.id === 'todo' && (
                  <div className="mt-4 space-y-2">
                    <Input
                      placeholder="New Task Title"
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                    />
                    <Select onValueChange={(value) => setNewTaskAssignee(value)} value={newTaskAssignee}>
                      <SelectTrigger>
                        <SelectValue placeholder="Assignee" />
                      </SelectTrigger>
                      <SelectContent>
                        {teamMembers.map(member => (
                          <SelectItem key={member} value={member}>{member}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button onClick={handleAddTask} className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Task
                    </Button>
                  </div>
                )}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
};