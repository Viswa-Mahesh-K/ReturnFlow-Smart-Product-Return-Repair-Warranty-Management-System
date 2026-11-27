
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Requests', path: '/requests' },
    { name: 'New Request', path: '/new-request' },
    { name: 'Repairs', path: '/repairs' },
    { name: 'Warranty', path: '/warranty' },
  ];

  return (
    <div className="w-64 min-h-screen bg-white border-r p-5">

      <h2 className="text-2xl font-bold text-blue-600 mb-8">
        ReturnFlow
      </h2>

      <nav className="space-y-2">

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block p-3 rounded-lg ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}

      </nav>

    </div>
  );
};

export default Sidebar;
