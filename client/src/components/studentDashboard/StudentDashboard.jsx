import { useState, useEffect } from 'react';
import axios from 'axios';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import StudentHeader from './StudentHeader';
import { 
  AlertTriangle, 
  Loader2, 
  Clock,
  BookOpen,
  Award,
  BarChart2,
  Calendar,
  CheckCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function StudentDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate();

  // Stats data that could come from backend or sidebar
  const stats = [
    { icon: Clock, title: "Study Time", value: "8h 22m", color: "text-blue-500", bgColor: "bg-blue-50" },
    { icon: BookOpen, title: "Active Courses", value: "2 Courses", color: "text-purple-500", bgColor: "bg-purple-50" },
    { icon: Award, title: "Achievements", value: "3 Badges", color: "text-yellow-500", bgColor: "bg-yellow-50" },
    { icon: BarChart2, title: "Progress", value: "65%", color: "text-green-500", bgColor: "bg-green-50" },
    { icon: Calendar, title: "Upcoming", value: "1 Exam", color: "text-red-500", bgColor: "bg-red-50" },
    { icon: CheckCircle, title: "Completed", value: "12 Lessons", color: "text-indigo-500", bgColor: "bg-indigo-50" }
  ];

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/signIn");
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => {
      axios.get("http://localhost:3000/student", {
        headers: { Authorization: `Bearer ${token}` },
        signal: controller.signal
      })
        .then((res) => {
          setData(res.data);
          setLoading(false);
        })
        .catch((err) => {
          if (axios.isCancel(err)) return;
          console.error("Error fetching student data", err);
          setError("Couldn't load data. Please try again.");
          setLoading(false);
        });
    }, 1000);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [navigate]);

  const handleStartLearn = () => {
    navigate('learn');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    localStorage.removeItem("token");
    navigate("/signIn");
  };

  const getInitials = (name = '') => {
    if (!name.trim()) return 'S';
    return name
      .trim()
      .split(' ')
      .filter(Boolean)
      .map(part => part[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar
        sidebarOpen={sidebarOpen}
        toggleSidebar={toggleSidebar}
        handleDirectQuiz={() => navigate('newExam')}
        handleStartLearn={handleStartLearn}
      />

      <div className="relative flex flex-col flex-1 transition-all duration-300">
        <StudentHeader sidebarOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-100">
          {loading ? (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-300 animate-pulse"></div>
                <div className="space-y-2">
                  <div className="h-4 w-32 bg-gray-300 rounded animate-pulse"></div>
                  <div className="h-3 w-48 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[...Array(6)].map((_, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white p-3 rounded-lg shadow-sm h-28 flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-4 w-3/4 bg-gray-200 rounded mb-2 animate-pulse"></div>
                      <div className="h-3 w-full bg-gray-100 rounded animate-pulse"></div>
                    </div>
                    <div className="h-6 w-16 bg-gray-200 rounded self-end animate-pulse"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : error ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-100 text-red-700 p-4 rounded-md flex items-center gap-3 shadow-sm"
            >
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
              <button 
                onClick={() => window.location.reload()}
                className="ml-auto px-3 py-1 text-sm bg-red-200 hover:bg-red-300 rounded transition-colors"
              >
                Retry
              </button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {/* Hero Welcome Section */}
              <motion.div
                className="rounded-xl p-6 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-4">
                  {data?.avatar ? (
                    <img src={data.avatar} alt="Avatar" className="w-14 h-14 rounded-full border-2 border-white" />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-white/30 text-white text-xl flex items-center justify-center font-bold">
                      {getInitials(data?.name)}
                    </div>
                  )}
                  <div>
                    <h2 className="text-2xl font-semibold">
                      Welcome back, <span className="underline">{data?.name || 'Student'}</span>
                    </h2>
                    <p className="text-sm opacity-90">Let's continue your learning journey.</p>
                  </div>
                </div>
              </motion.div>

              {/* Stats Cards - Compact Version */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3"
              >
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={index}
                      whileHover={{ y: -2 }}
                      className={`bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center text-center ${stat.bgColor}`}
                    >
                      <div className={`p-2 rounded-full ${stat.color} bg-opacity-20 mb-1`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-xs font-medium text-gray-700 mb-1">{stat.title}</h3>
                      <p className="text-sm font-semibold">{stat.value}</p>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Main Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white shadow-md rounded-lg p-5"
              >
                <Outlet />
              </motion.div>

              {/* Motivational Quote - Moved to bottom */}
              <motion.div
                className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-purple-500 mt-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <p className="text-sm text-gray-700 italic">
                  "Education is the most powerful weapon which you can use to change the world." – Nelson Mandela
                </p>
              </motion.div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t p-4 shadow-sm">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600 gap-2">
            <p>© {new Date().getFullYear()} Fosoco</p>
            <motion.button
              onClick={handleLogout}
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-lg hover:from-purple-700 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-purple-400 text-sm font-medium flex items-center gap-2"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              disabled={isLoggingOut}
            >
              {isLoggingOut ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing Out...
                </>
              ) : (
                'Log Out'
              )}
            </motion.button>
          </div>
        </footer>
      </div>
    </div>
  );
}