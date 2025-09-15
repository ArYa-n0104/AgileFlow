import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Users, CheckCircle, TrendingUp, BarChart3, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ProjectStatsProps {
  role: "team-lead" | "team-member";
  stats: { [key: string]: number | string };
}

const icons: { [key: string]: React.ElementType } = {
  "Active Projects": Target,
  "Team Members": Users,
  "Tasks Completed": CheckCircle,
  "On Track Projects": TrendingUp,
  "My Tasks": CheckCircle,
  "Completed Today": Target,
  "Hours Logged": Clock,
  "Projects": BarChart3,
};

export const ProjectStats = ({ role, stats }: ProjectStatsProps) => {
  const navigate = useNavigate();

  const handleStatClick = (title: string) => {
    const path = `/${role}/${title.toLowerCase().replace(/\s+/g, "-")}`;
    navigate(path);
  };

  const statItems = Object.entries(stats).map(([title, value]) => ({
    title,
    value,
    icon: icons[title],
    color: "text-primary", // You can customize this based on the stat
  }));

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {statItems.map((stat, index) => (
        <Card
          key={index}
          className="card-shadow border-0 cursor-pointer hover:bg-gray-50 transition-colors"
          onClick={() => handleStatClick(stat.title)}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            {stat.icon && <stat.icon className={`h-4 w-4 ${stat.color}`} />}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};