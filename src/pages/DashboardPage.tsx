import { useEffect, useState } from 'react';
import { Users, Calendar, MessageSquare, BarChart3 } from 'lucide-react';
import StatsCard from '../components/dashboard/StatsCard';
import QuickActions from '../components/dashboard/QuickActions';
import SystemStatus from '../components/dashboard/SystemStatus';
import { getAllUsers, GetAllGroupChats, getAllMeetings } from '../api/services/user.service';

const DashboardPage = () => {
  const [totalUsers, setTotalUsers] = useState<number>(0);
  const [totalGroups, setTotalGroups] = useState<number>(0);
  const [totalMeetings, setTotalMeetings] = useState<number>(0);
  //const [totalMessages, setTotalMessages] = useState<number>(0);

  useEffect(() => {
  const fetchDashboardData = async () => {
    try {
      const [usersRes, groupsRes] = await Promise.all([
        getAllUsers(),
        GetAllGroupChats(),
        getAllMeetings(),
      ]);

      setTotalUsers((usersRes.data as unknown[]).length);
      setTotalGroups((groupsRes.data as unknown[]).length);
      setTotalMeetings((groupsRes.data as unknown[]).length);
    } catch (error) {
      console.error('Failed to fetch dashboard data', error);
    }
  };

  fetchDashboardData();
}, []);


  const stats = [
    {
      label: 'Total Users',
      value: totalUsers.toString(),
      icon: Users,
      color: 'from-blue-500 to-blue-600',
    },
    { label: 'Active Meetings', value: totalMeetings.toString(), icon: Calendar, color: 'from-green-500 to-green-600' },
    { label: 'Chat Groups',
    value: totalGroups.toString(),
    icon: MessageSquare,
    color: 'from-purple-500 to-purple-600', },
    { label: 'Today Active', value: '567', icon: BarChart3, color: 'from-orange-500 to-orange-600' },
  ];

  return (
<div className="space-y-6 p-6 ml-8">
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
