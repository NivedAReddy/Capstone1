import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DashboardStats as DashboardStatsType } from '../counselor-dashboard.types';

interface DashboardStatsProps {
  stats: DashboardStatsType;
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="border-l-4 border-l-blue-500">
        <CardHeader className="pb-2">
          <CardDescription>Total Students</CardDescription>
          <CardTitle className="text-3xl">{stats.totalStudents}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-gray-600">
            {stats.juniors} Juniors • {stats.seniors} Seniors
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-green-500">
        <CardHeader className="pb-2">
          <CardDescription>Application Status</CardDescription>
          <CardTitle className="text-3xl">{stats.submitted}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-gray-600">
            {stats.inProgress} In Progress • {stats.notStarted} Not Started
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-purple-500">
        <CardHeader className="pb-2">
          <CardDescription>Avg Essays Completed</CardDescription>
          <CardTitle className="text-3xl">{stats.avgEssays}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-gray-600">Per student</div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-orange-500">
        <CardHeader className="pb-2">
          <CardDescription>Avg Colleges Saved</CardDescription>
          <CardTitle className="text-3xl">{stats.avgColleges}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-gray-600">Per student</div>
        </CardContent>
      </Card>
    </div>
  );
}
