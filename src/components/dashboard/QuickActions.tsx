import { Users, Calendar, MessageSquare } from 'lucide-react';

const QuickActions = () => {
  const actions = [
    { icon: Users, title: 'Manage Users', desc: 'User accounts' },
    { icon: Calendar, title: 'Meetings', desc: 'Active rooms' },
    { icon: MessageSquare, title: 'Chat Groups', desc: 'Group management' },
  ];

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
      <div className="grid md:grid-cols-3 gap-4">
        {actions.map((a, i) => (
          <div key={i} className="p-4 border rounded-lg hover:bg-gray-50">
            <a.icon className="w-6 h-6 text-blue-500 mb-2" />
            <p className="font-semibold">{a.title}</p>
            <p className="text-sm text-gray-500">{a.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
