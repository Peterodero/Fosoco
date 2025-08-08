import React from 'react';
import { Link } from "react-router-dom";
import { FaChalkboardTeacher, FaBookOpen, FaChartBar, FaHome } from 'react-icons/fa';

const Dashboard = () => {
  return (
    <main className="flex flex-col items-center px-6 py-12 bg-gray-50 min-h-screen">
      <div className="text-center mb-12 max-w-4xl">
        <h1 className="text-4xl font-bold text-blue-600 mb-4 flex justify-center items-center">
          <FaChalkboardTeacher className="mr-2" /> Empowering Educators, Inspiring Futures!
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Welcome to your dedicated dashboard — your hub for shaping future minds. Guide, assess, and inspire with the tools provided.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
        <DashboardCard
          icon={<FaBookOpen className="text-blue-600 text-4xl mb-3" />}
          title="Create Assessment"
          description="Design and deploy new exams and quizzes to evaluate student understanding."
          buttonText="Get Started"
          to="/lecturer/setQuestions"
          color="blue"
        />
        <DashboardCard
          icon={<FaChartBar className="text-green-600 text-4xl mb-3" />}
          title="Review Results"
          description="Access and analyze student performance data to gain insights and tailor your teaching."
          buttonText="View Now"
          to="/lecturer/studentsResults"
          color="green"
        />
        <DashboardCard
          icon={<FaHome className="text-gray-700 text-4xl mb-3" />}
          title="Back to Homepage"
          description="Return to the main platform interface."
          buttonText="Go Back"
          to="/"
          color="gray"
        />
      </div>

      <p className="mt-10 text-sm text-gray-600">
        Need help? Visit the <Link to="/lecturer/teacherHelp" className="text-blue-500 underline">Help Center</Link>.
      </p>
    </main>
  );
};

const DashboardCard = ({ icon, title, description, buttonText, to, color }) => {
  const colorMap = {
    blue: 'bg-blue-600 hover:bg-blue-700',
    green: 'bg-green-600 hover:bg-green-700',
    gray: 'bg-gray-700 hover:bg-gray-800',
  };

  return (
    <Link to={to} className="text-inherit no-underline">
      <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition-shadow duration-300 h-full flex flex-col justify-between">
        <div>
          {icon}
          <h3 className={`text-xl font-semibold text-${color}-600 mb-2`}>{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
        <button className={`${colorMap[color]} text-white mt-6 py-2 px-4 rounded-lg text-sm transition-colors duration-200`}>
          {buttonText}
        </button>
      </div>
    </Link>
  );
};

export default Dashboard;
