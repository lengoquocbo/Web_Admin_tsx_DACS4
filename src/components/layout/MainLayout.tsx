import Header from '../layout/Header';
import Sidebar from '../layout/Sidebar';
import { useState } from 'react';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex h-screen">
      <Sidebar {...{ activePage, setActivePage, isMobileOpen, setIsMobileOpen }} />
      <div className="flex-1 flex flex-col">
        <Header toggleSidebar={() => setIsMobileOpen(!isMobileOpen)} />
        <main className="p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};

export default MainLayout;
