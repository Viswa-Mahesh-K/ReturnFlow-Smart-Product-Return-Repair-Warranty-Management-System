
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Requests from './pages/Requests';
import NewRequest from './pages/NewRequest';
import Repairs from './pages/Repairs';
import Warranty from './pages/Warranty';

const WorkspaceLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <main className="p-6">
          <Outlet />
        </main>
      </div>

    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<WorkspaceLayout />}>

          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/requests" element={<Requests />} />

          <Route path="/new-request" element={<NewRequest />} />

          <Route path="/repairs" element={<Repairs />} />

          <Route path="/warranty" element={<Warranty />} />

          <Route path="/login" element={<Login />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
