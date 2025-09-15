import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import TeamLeadDashboard from "./pages/TeamLeadDashboard";
import TeamMemberDashboard from "./pages/TeamMemberDashboard";
import PrivateRoute from "./components/PrivateRoute";
import ActiveProjects from "./pages/ActiveProjects";
import TeamMembers from "./pages/TeamMembers";
import TasksCompleted from "./pages/TasksCompleted";
import OnTrackProjects from "./pages/OnTrackProjects";
import { DashboardProvider } from "./contexts/DashboardContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <DashboardProvider>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route element={<PrivateRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/team-lead-dashboard" element={<TeamLeadDashboard />} />
              <Route path="/team-member-dashboard" element={<TeamMemberDashboard />} />
              <Route path="/team-lead/active-projects" element={<ActiveProjects />} />
              <Route path="/team-lead/team-members" element={<TeamMembers />} />
              <Route path="/team-lead/tasks-completed" element={<TasksCompleted />} />
              <Route path="/team-lead/on-track-projects" element={<OnTrackProjects />} />
            </Route>
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </DashboardProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
