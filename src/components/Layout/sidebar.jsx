import React from 'react';
import { Home, Users, Calendar, Syringe, FileText, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Users, label: 'Family Profile', path: '/family-profile' },
    { icon: Calendar, label: 'Appointments', path: '/appointments' },
    { icon: Syringe, label: 'Immunizations', path: '/immunizations' },
    { icon: FileText, label: 'Insurance Plans', path: '/insurance' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="w-64 bg-white h-screen shadow-lg flex flex-col">
      <div className="flex-1 py-6">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-6 py-4 transition ${
              isActive(item.path)
                ? 'bg-indigo-50 text-indigo-600 border-r-4 border-indigo-600'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </div>

      <div className="p-6 border-t">
        <button className="flex items-center gap-3 text-gray-700 hover:text-red-600 transition w-full">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Log Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;