import { Outlet, useNavigate } from "react-router-dom";
import Header from "../Header";
import Sider from "./Sidebar";
import { useState, useEffect } from "react";
import { Menu, LogOut } from 'lucide-react';
import profile from "../../assets/profile.png";

function AdminDashboard() {
    const [adminName, setAdminName] = useState("");
    const [firstName, setFirstName] = useState("");
    const [userRole, setUserRole] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [currentTime, setCurrentTime] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const name = localStorage.getItem("userName");
        const role = localStorage.getItem("role");
        if (name) {
            setAdminName(name);
            // Extract first name
            const first = name.split(' ')[0];
            setFirstName(first);
        }
        if (role) setUserRole(role);

        // Update time every minute
        const updateTime = () => {
            const now = new Date();
            setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        };
        updateTime();
        const interval = setInterval(updateTime, 60000);
        return () => clearInterval(interval);
    }, []);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    function handleLogout() {
        localStorage.removeItem("token");
        localStorage.removeItem("userName");
        localStorage.removeItem("role");
        navigate("/signIn"); 
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Header/>
            <Sider isOpen={isOpen} toggleSidebar={toggleSidebar} />
            
            {/* Main Content Area */}
            <div className={`transition-all duration-300 ${isOpen ? 'ml-64' : 'ml-0'}`}>
                {/* Top Navigation Bar */}
                <header className={`bg-white shadow-sm fixed top-0 right-0 ${isOpen ? 'left-64' : 'left-0'} transition-all duration-300 z-10 flex items-center justify-between p-4 border-b`}>
                    <div className="flex items-center space-x-4">
                        {!isOpen && (
                            <button
                                onClick={toggleSidebar}
                                className="text-gray-600 hover:bg-blue-50 p-2 rounded-full transition-colors duration-200"
                                aria-label="Toggle sidebar"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        )}
                        <div className="text-sm text-gray-500">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                            <span className="ml-2 font-medium">{currentTime}</span>
                        </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-full">
                            <img src={profile} alt="profile" className="w-8 h-8 rounded-full object-cover" />
                            <div>
                                <p className="text-sm font-medium text-gray-800">{adminName}</p>
                                <p className="text-xs text-gray-500 capitalize">{userRole}</p>
                            </div>
                        </div>
                        <button 
                            onClick={handleLogout}
                            className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors duration-200"
                            title="Logout"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </header>

                {/* Welcome Block */}
                <div className="pt-20 px-6">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-lg mb-6">
                        <h1 className="text-2xl font-bold mb-2">Welcome back, {firstName}!</h1>
                        <div className="mt-4 flex items-center space-x-2 text-sm">
                            <span className="bg-white/20 px-3 py-1 rounded-full">Today: {new Date().toLocaleDateString()}</span>
                            <span className="bg-white/20 px-3 py-1 rounded-full">{currentTime}</span>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                        <Outlet/>
                    </div>

                    {/* Footer */}
                    <div className="py-4 text-center text-sm text-gray-500 border-t">
                        © {new Date().getFullYear()} Admin Dashboard. All rights reserved.
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;