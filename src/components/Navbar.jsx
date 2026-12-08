
import { useState } from 'react';
import { LogOut } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../lib/api';
import useAuth from '../lib/useAuth';

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user, setUser } = useAuth();
  const [error, setError] = useState('');
  const pageTitle = {
    '/dashboard': 'Overview',
    '/requests': 'Requests',
    '/new-request': 'New request',
    '/repairs': 'Repairs',
    '/warranty': 'Warranty',
    '/users': 'Team members',
  }[pathname] || 'Workspace';

  const logout = async () => {
    setError('');
    try {
      await api.post('/api/auth/logout');
      setUser(null);
      navigate('/login', { replace: true });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || 'Unable to log out. Please try again.'
      );
    }
  };

  return (
    <header className="sticky top-0 z-10 flex min-h-[4.5rem] items-center justify-between border-b border-teal-950/5 bg-white/85 px-4 backdrop-blur-md sm:px-6 lg:px-9">
      <div>
        <p className="text-xs font-medium text-slate-500">ReturnFlow workspace</p>
        <h2 className="text-lg font-bold tracking-tight text-slate-800">{pageTitle}</h2>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        {error && <span role="alert" className="text-sm text-red-600">{error}</span>}
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-slate-800">{user?.name}</p>
          <p className="text-[11px] font-medium capitalize text-slate-500">{user?.role}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Log out</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
