import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import { 
  FaTachometerAlt, 
  FaUsers, 
  FaBook, 
  FaChartBar, 
  FaQuestionCircle, 
  FaUserCog,
  FaSignOutAlt,
  FaChevronDown,
  FaChevronRight
} from 'react-icons/fa';

const Sider = ({ isOpen, toggleSidebar, user }) => {
  const [expandedMenus, setExpandedMenus] = useState({});
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname.includes(path);
  const hasSubmenu = (item) => item.submenu && item.submenu.length > 0;

  const toggleSubmenu = (menuName) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuName]: !prev[menuName]
    }));
  };

  // Get first name from user object
  const firstName = user?.name?.split(' ')[0] || 'Lecturer';
  const department = user?.department || 'Computer Science';

  const navItems = [
    { name: 'Dashboard', path: 'dashboard', icon: <FaTachometerAlt /> },
    { 
      name: 'Students', 
      icon: <FaUsers />,
      submenu: [
        { name: 'Registered', path: 'students' },
        { name: 'Results', path: 'studentsResults' }
      ]
    },
    { name: 'Recommendations', path: 'allRecommendations', icon: <FaBook /> },
    { name: 'Questions', path: 'setQuestions', icon: <FaQuestionCircle /> },
    { name: 'Profile', path: 'lecturerProfile', icon: <FaUserCog /> }
  ];

  return (
    <div className={`fixed top-0 left-0 h-full bg-gray-800 text-white z-50 transition-all duration-300 ease-in-out shadow-lg ${
      isOpen ? 'w-64' : 'w-20'
    } overflow-hidden`}>
      
      {/* Close Button */}
      <div
        onClick={toggleSidebar}
        className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-red-500 rounded-full text-white text-lg font-bold cursor-pointer hover:bg-red-600 transition"
      >
        {isOpen ? '×' : '≡'}
      </div>

      {/* User Profile */}
      <div className="flex items-center mb-10 p-4 bg-gray-700 rounded-lg">
        <div className="bg-purple-600 rounded-full w-12 h-12 flex items-center justify-center mr-3">
          <span className="text-white text-lg font-bold">{firstName.charAt(0)}</span>
        </div>
        {isOpen && (
          <div>
            <h2 className="text-sm font-semibold">Dr. {firstName}</h2>
            <p className="text-xs text-gray-400">{department}</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="space-y-1 px-2">
        {navItems.map((item) => (
          <div key={item.name}>
            <div
              onClick={() => hasSubmenu(item) ? toggleSubmenu(item.name) : navigate(item.path)}
              className={`flex items-center justify-between px-4 py-3 rounded-md cursor-pointer transition-colors ${
                isActive(item.path) 
                  ? 'bg-purple-600 text-white font-semibold' 
                  : 'hover:bg-gray-700 text-gray-300'
              }`}
            >
              <div className="flex items-center">
                <span className="mr-3">{item.icon}</span>
                {isOpen && <span>{item.name}</span>}
              </div>
              {hasSubmenu(item) && isOpen && (
                <span>
                  {expandedMenus[item.name] ? <FaChevronDown size={12} /> : <FaChevronRight size={12} />}
                </span>
              )}
            </div>

            {hasSubmenu(item) && expandedMenus[item.name] && isOpen && (
              <div className="ml-8 mt-1 space-y-1">
                {item.submenu.map((subItem) => (
                  <div
                    key={subItem.name}
                    onClick={() => navigate(subItem.path)}
                    className={`px-3 py-2 text-sm rounded-md cursor-pointer ${
                      isActive(subItem.path)
                        ? 'bg-purple-500 text-white'
                        : 'hover:bg-gray-700 text-gray-300'
                    }`}
                  >
                    {subItem.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Logout */}
      <div className="absolute bottom-4 left-0 right-0 px-4">
        <button
          onClick={() => {
            localStorage.removeItem('token');
            navigate('/signIn');
          }}
          className={`flex items-center justify-center w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-md transition ${
            !isOpen ? 'px-2' : ''
          }`}
        >
          <FaSignOutAlt />
          {isOpen && <span className="ml-2">Logout</span>}
        </button>
      </div>
    </div>
  );
};

Sider.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  toggleSidebar: PropTypes.func.isRequired,
  user: PropTypes.shape({
    name: PropTypes.string,
    department: PropTypes.string
  })
};

Sider.defaultProps = {
  user: {
    name: 'Lecturer Name',
    department: 'Computer Science'
  }
};

export default Sider;