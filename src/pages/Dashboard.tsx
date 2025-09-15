import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Target, Plus, Users, Clock, CheckCircle, AlertCircle, BarChart3, Settings, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { KanbanBoard } from "@/components/project/KanbanBoard";
import { ProjectStats } from "@/components/project/ProjectStats";

const Dashboard = () => {
  const [currentRole, setCurrentRole] = useState<"team-lead" | "team-member">("team-lead");

  const projects = [
    {
      id: 1,
      name: "E-commerce Platform",
      description: "New online shopping platform with advanced features",
      status: "In Progress",
      progress: 75,
      team: ["Alice", "Bob", "Charlie"],
      dueDate: "2024-01-15"
    },
    {
      id: 2,
      name: "Mobile App Redesign",
      description: "Complete UI/UX overhaul for better user experience",
      status: "Planning",
      progress: 25,
      team: ["Diana", "Eve"],
      dueDate: "2024-02-28"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  AgileFlow
                </span>
              </Link>
              <div className="text-sm text-muted-foreground">
                Welcome back, John!
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Role Switcher for Demo */}
              <Select value={currentRole} onValueChange={(value: "team-lead" | "team-member") => setCurrentRole(value)}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="team-lead">Team Lead</SelectItem>
                  <SelectItem value="team-member">Team Member</SelectItem>
                </SelectContent>
              </Select>
              
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <ProjectStats role={currentRole} />

        {/* Projects Overview */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Active Projects</h2>
              {currentRole === "team-lead" && (
                <Button className="gradient-primary">
                  <Plus className="w-4 h-4 mr-2" />
                  New Project
                </Button>
              )}
            </div>
            
            <div className="space-y-4">
              {projects.map((project) => (
                <Card key={project.id} className="card-shadow border-0 hover:card-elevated transition-smooth">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{project.name}</CardTitle>
                        <CardDescription className="mt-1">{project.description}</CardDescription>
                      </div>
                      <Badge 
                        className={
                          project.status === "In Progress" ? "status-progress" :
                          project.status === "Planning" ? "status-todo" :
                          "status-done"
                        }
                      >
                        {project.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {project.team.join(", ")}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          Due {project.dueDate}
                        </span>
                      </div>
                    </div>
                    
                    <div className="w-full bg-muted rounded-full h-2 mb-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <div className="text-sm text-muted-foreground text-right">
                      {project.progress}% complete
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              {currentRole === "team-lead" ? (
                <>
                  <Button variant="outline" className="w-full justify-start">
                    <Plus className="w-4 h-4 mr-2" />
                    Create New Task
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="w-4 h-4 mr-2" />
                    Invite Team Member
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Reports
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" className="w-full justify-start">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    View My Tasks
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Clock className="w-4 h-4 mr-2" />
                    Track Time
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    Report Issue
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Project Board</h2>
          <KanbanBoard role={currentRole} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;