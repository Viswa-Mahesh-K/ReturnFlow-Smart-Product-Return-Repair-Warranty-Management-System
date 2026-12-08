
import { NavLink } from 'react-router-dom';
import {
  BadgeCheck,
  ClipboardList,
  Hammer,
  LayoutDashboard,
  Plus,
  UsersRound,
} from 'lucide-react';
import useAuth from '../lib/useAuth';

const Sidebar = () => {
  const { user } = useAuth();
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Requests', path: '/requests', icon: ClipboardList },
    { name: 'New request', path: '/new-request', icon: Plus },
    { name: 'Repairs', path: '/repairs', icon: Hammer },
    { name: 'Warranty', path: '/warranty', icon: BadgeCheck },
  ];
  if (user?.role === 'admin') {
    menuItems.splice(1, 0, { name: 'Users', path: '/users', icon: UsersRound });
  }

  return (
    <aside className="shrink-0 border-b border-teal-950/10 bg-[#123b36] px-4 py-4 text-white lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r lg:px-5 lg:py-7">
      <div className="mb-5 flex items-center gap-3 lg:mb-10 lg:px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-300 text-teal-950 shadow-lg shadow-black/10">
          <BadgeCheck size={23} strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">ReturnFlow</h1>
          <p className="text-[11px] font-medium tracking-[0.16em] text-teal-100/65">SERVICE DESK</p>
        </div>
      </div>
      <p className="mb-2 hidden px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-teal-100/45 lg:block">
        Workspace
      </p>
      <nav aria-label="Main navigation" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/dashboard'}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors lg:w-full ${
                isActive
                  ? 'bg-teal-300 text-teal-950 shadow-md shadow-black/10'
                  : 'text-teal-50/75 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <item.icon size={18} strokeWidth={2} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
      <div className="mt-10 hidden rounded-2xl border border-white/10 bg-white/[0.06] p-4 lg:block">
        <p className="text-sm font-semibold">Everything in one flow</p>
        <p className="mt-1 text-xs leading-5 text-teal-50/60">
          Keep returns, repairs, and warranty work moving together.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
