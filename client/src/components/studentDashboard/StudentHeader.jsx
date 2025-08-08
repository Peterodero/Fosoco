import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import menuIcon from "../studentDashboard/Icons/menu-icon.gif";
import profileLogo from '../../assets/profile.png';

const StudentHeader = ({ sidebarOpen, toggleSidebar }) => {
  const [studentName, setStudentName] = useState("Guest");
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    const name = localStorage.getItem("userName");
    const role = localStorage.getItem("role");
    if (name) setStudentName(name);
    if (role) setUserRole(role);
  }, []);

  return (
    <header 
      className={`flex items-center justify-between bg-white fixed top-0 right-0 transition-all duration-300 ${
        sidebarOpen ? 'left-64' : 'left-0'
      } z-10 shadow-sm py-2 px-3 h-12`} // Changed bg-gray-300 to bg-white
    >
      {/* Sidebar toggle button */}
      {!sidebarOpen && (
        <button
          onClick={toggleSidebar}
          className="bg-gray-400 hover:bg-blue-600 text-white p-1 rounded flex items-center justify-center transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          style={{ width: '24px', height: '24px' }}
          aria-label="Toggle sidebar"
        >
          <img 
            src={menuIcon} 
            alt="Menu" 
            className="w-4 h-4"
            aria-hidden="true"
          />
        </button>
      )}
      
      {sidebarOpen && <div style={{ width: '24px' }} />}
     
      {/* Compact user profile section */}
      <div className='flex items-center gap-2'>
        <div className='text-right'>
          <h1 className="text-xs font-semibold text-gray-700 leading-tight">Welcome</h1>  
          <h2 className="text-sm font-bold text-gray-900 truncate max-w-[160px] leading-tight">
            {studentName}
          </h2>
          {userRole && (
            <p className="text-[10px] text-gray-600 capitalize leading-tight">
              {userRole.toLowerCase()}
            </p>
          )}
        </div>  
        <div className="relative">
          <img 
            src={profileLogo} 
            alt="Profile" 
            className="w-8 h-8 rounded-full border border-white object-cover shadow"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = 'https://via.placeholder.com/32';
            }}
          />    
        </div>
      </div>
    </header>
  );
};

StudentHeader.propTypes = {
  sidebarOpen: PropTypes.bool.isRequired,
  toggleSidebar: PropTypes.func.isRequired
};

export default StudentHeader;