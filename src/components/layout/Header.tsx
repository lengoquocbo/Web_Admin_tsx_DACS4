import { Menu, LogOut, User } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const Header = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  const { user, logout } = useAuth();
  return (
    <header className="flex items-center justify-between p-4 bg-white shadow-md">
      <button onClick={toggleSidebar} className="text-gray-600">
        <Menu />
      </button>
      <div className="flex items-center">
        <span className="mr-4">Welcome, {user?.userName || 'Guest'}</span>
        <User className="mr-2" />
        <button onClick={logout} className="text-red-500">
          <LogOut />
        </button>
      </div>
    </header>
  );
};

export default Header;
