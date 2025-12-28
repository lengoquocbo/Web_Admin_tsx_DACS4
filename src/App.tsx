import { useAuth } from './hooks/useAuth';
import LoginPage from './pages/LoginPage';
import MainLayout from './components/layout/MainLayout';
import DashboardPage from './pages/DashboardPage';

function App() {
  const { user } = useAuth();

if (!user) return <LoginPage />;

  return (
    <MainLayout>
      <DashboardPage />
    </MainLayout>
  );
}

export default App;
