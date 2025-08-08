import { useNavigate, Link, useLocation } from 'react-router-dom';
import { FaHome, FaSignOutAlt, FaBook, FaChartBar, FaUserCog, FaQuestionCircle } from 'react-icons/fa';

function Sidebar({sidebarOpen, toggleSidebar, handleDirectQuiz}) {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname.includes(path);
  
  const sideButtonClass = (path) => 
    `flex items-center gap-2 hover:bg-gray-500 hover:text-black transition duration-300 rounded p-2 ${
      isActive(path) ? 'bg-gray-600 text-white' : ''
    }`;

  return (
    <div className={`flex flex-col gap-4 fixed top-0 left-0 h-full text-white transition-all duration-300 ease-in-out z-50 ${
      sidebarOpen ? 'w-64' : 'w-0'
    } overflow-x-hidden bg-gray-700`}>
      
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-gray-600">
        <div>
          <span className="text-sm font-semibold">Student</span>
          <span className="block text-xs text-gray-400">Student Dashboard</span>  
        </div>
        <button 
          onClick={toggleSidebar} 
          aria-label="Close sidebar"
          className="bg-red-500 hover:bg-red-600 w-8 h-8 text-white text-center font-bold rounded transition-colors"
        >
          &times;
        </button>
      </div>
      
      {/* Menu Items */}
      <div className="flex flex-col gap-1 p-2">
        <button 
          onClick={handleDirectQuiz} 
          className={sideButtonClass('quiz')}
        >
          <FaQuestionCircle /> Start Quiz
        </button>
        
        <button 
          onClick={() => navigate('viewResults')} 
          className={sideButtonClass('viewResults')}
        >
          <FaChartBar /> View Results
        </button>
        
        <button 
          onClick={() => navigate('courseRecommendations')} 
          className={sideButtonClass('courseRecommendations')}
        >
          <FaBook /> Recommended Courses
        </button>
        
        <button 
          onClick={() => navigate('viewProfile')} 
          className={sideButtonClass('viewProfile')}
        >
          <FaUserCog /> Profile Settings
        </button>
      </div>
      
      {/* Footer */}
      <div className="mt-auto p-4 border-t border-gray-600">
        <Link 
          to="/student" 
          className="flex items-center gap-2 text-green-400 hover:text-green-300"
        >
          <FaHome /> Back to start page
        </Link>
        
        <button 
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/signIn");
          }}
          className="flex items-center gap-2 mt-4 text-red-400 hover:text-red-300 w-full"
        >
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;