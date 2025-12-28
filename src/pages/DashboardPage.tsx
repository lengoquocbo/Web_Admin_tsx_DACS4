import { Users, Calendar, MessageSquare, BarChart3 } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import QuickActions from '../components/dashboard/QuickActions';
import SystemStatus from '../components/dashboard/SystemStatus';

const DashboardPage = () => {
  const stats = [
    { label: 'Total Users', value: '1,234', icon: Users, color: 'from-blue-500 to-blue-600' },
    { label: 'Active Meetings', value: '45', icon: Calendar, color: 'from-green-500 to-green-600' },
    { label: 'Chat Groups', value: '89', icon: MessageSquare, color: 'from-purple-500 to-purple-600' },
    { label: 'Today Active', value: '567', icon: BarChart3, color: 'from-orange-500 to-orange-600' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Dashboard Overview</h2>
        <p className="text-gray-500">Welcome back!</p>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <StatsCard key={i} {...s} />
        ))}
      </div>

      <QuickActions />
      <SystemStatus />
    </div>
  );
};

export default DashboardPage;
