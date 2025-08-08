import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Sider = ({ isOpen, toggleSidebar }) => {
  const [activeItem, setActiveItem] = useState('Dashboard'); // Default to Dashboard
  const navigate = useNavigate();

  const handleItemClick = (itemName, path) => {
    setActiveItem(itemName);
    navigate(path);
    // Optional: Close sidebar on mobile after selection
    if (window.innerWidth < 768) {
      toggleSidebar();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/signIn");
  };

  const menuItems = [
    { name: 'Dashboard', path: 'adDashboard', icon: '🏠' },
    { name: 'Registered Students', path: 'students', icon: '👨‍🎓' },
    { name: 'Register Lecturers', path: 'registerLecturers', icon: '👨‍🏫' },
    { name: 'Add Admin', path: 'addAdmin', icon: '➕' },
    { name: 'Remove Users', path: 'removeUsers', icon: '❌' },
    { name: 'Profile Settings', path: 'adminProfile', icon: '⚙️' },
  ];

  return (
    <div
      className={`fixed top-0 left-0 h-full text-white transition-all duration-300 ease-in-out z-50 ${
        isOpen ? 'w-64' : 'w-0'
      } overflow-x-hidden bg-gray-800 shadow-lg`}
    >
      {/* Close Button */}
      <button 
        onClick={toggleSidebar} 
        className="bg-red-500 hover:bg-red-600 w-8 h-8 flex items-center justify-center absolute top-4 right-4 text-xl text-white font-bold rounded-full transition-colors duration-200 focus:outline-none"
        aria-label="Close sidebar"
      >
        &times;
      </button>

      {/* Sidebar Content */}
      <div className="p-4 pt-16 h-full flex flex-col">
        {/* User Profile */}
        <div className="flex items-center mb-8 p-2 rounded-lg hover:bg-gray-700 transition-colors duration-200">
          <div className="bg-purple-600 rounded-full w-10 h-10 flex items-center justify-center mr-3">
            <span className="text-sm">AD</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">Admin</span>
            <span className="text-xs text-gray-400">Admin Dashboard</span>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1">
          {menuItems.map((item) => (
            <div
              key={item.name}
              onClick={() => handleItemClick(item.name, item.path)}
              className={`flex items-center py-3 px-4 rounded-md cursor-pointer transition-colors duration-200 mb-1 ${
                activeItem === item.name
                  ? 'bg-purple-600 text-white'
                  : 'hover:bg-gray-700 text-gray-300'
              }`}
            >
              <span className="mr-3">{item.icon}</span>
              {item.name}
            </div>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-700">
          <button 
            onClick={handleLogout}
            className="w-full py-2 px-4 bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors duration-200 focus:outline-none"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sider;