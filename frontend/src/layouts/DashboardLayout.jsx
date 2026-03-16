import React from 'react';
import { Menu, LogOut, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Navbar = ({ onMenuClick }) => {
  const { restaurant, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-green-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <button
              onClick={onMenuClick}
              className="md:hidden"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="text-2xl font-bold">📱 OrderBot</div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="hidden md:block">
              <p className="font-semibold">{restaurant?.name}</p>
              <p className="text-sm text-green-100">{restaurant?.plan}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 hover:bg-green-700 px-3 py-2 rounded-lg transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export const Sidebar = ({ items, active, onItemClick, isOpen }) => {
  const baseClasses =
    'fixed md:static inset-y-0 left-0 z-40 w-64 bg-gray-800 text-white transform md:transform-none transition-transform duration-300';
  const openClasses = isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0';

  return (
    <div className={`${baseClasses} ${openClasses}`}>
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-4">Menu</h3>
        <nav className="space-y-2">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onItemClick(item.id)}
              className={`w-full text-left px-4 py-2 rounded-lg transition ${
                active === item.id
                  ? 'bg-green-600 text-white'
                  : 'hover:bg-gray-700'
              }`}
            >
              <span className="mr-2">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export const DashboardLayout = ({ children, active, onMenuItemClick, menuItems }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar
        items={menuItems}
        active={active}
        onItemClick={(id) => {
          onMenuItemClick(id);
          setSidebarOpen(false);
        }}
        isOpen={sidebarOpen}
      />

      <div className="flex-1 flex flex-col">
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto p-4 md:p-8">
          {children}
        </main>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};
