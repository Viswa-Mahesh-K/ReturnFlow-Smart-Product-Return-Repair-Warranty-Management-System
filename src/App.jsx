
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Users from './pages/Users';
import Requests from './pages/Requests';
import NewRequest from './pages/NewRequest';
import Repairs from './pages/Repairs';
import Warranty from './pages/Warranty';
import AuthProvider from './lib/AuthProvider';
import useAuth from './lib/useAuth';

const RequireAuth = () => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="rounded-full border border-teal-100 bg-white px-5 py-3 text-sm font-medium text-teal-800 shadow-sm">
          Checking your session…
        </p>
      </div>
    );
  }

  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />;
};

const RequireAdmin = () => {
  const { user } = useAuth();
  return user?.role === 'admin'
    ? <Outlet />
    : <Navigate to="/dashboard" replace />;
};

const WorkspaceLayout = () => {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Navbar />
        <main className="px-4 py-6 sm:px-6 lg:px-9 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<RequireAuth />}>
            <Route element={<WorkspaceLayout />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />

              <Route path="/dashboard" element={<Dashboard />} />

              <Route element={<RequireAdmin />}>
                <Route path="/users" element={<Users />} />
              </Route>

              <Route path="/requests" element={<Requests />} />

              <Route path="/new-request" element={<NewRequest />} />

              <Route path="/repairs" element={<Repairs />} />

              <Route path="/warranty" element={<Warranty />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
