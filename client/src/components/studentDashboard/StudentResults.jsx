import { useState, useEffect } from "react";
import { FiAward, FiAlertTriangle, FiLoader } from "react-icons/fi";

export default function StudentResults() {
  const [scores, setScores] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const studentId = localStorage.getItem("userId"); 

  useEffect(() => {
    const fetchScores = async () => {
      try {
        const response = await fetch(`http://localhost:3000/student-scores/${studentId}`);
        if (!response.ok) {
          throw new Error("Failed to fetch scores");
        }
        const data = await response.json();
        setScores(data.scores);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchScores();
  }, [studentId]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[200px]">
      <FiLoader className="animate-spin text-3xl text-blue-500 mb-3" />
      <p className="text-gray-600">Loading your results...</p>
    </div>
  );

  if (error) return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl shadow-sm border border-blue-100">
      <div className="flex items-center gap-3 mb-3">
        <FiAlertTriangle className="text-yellow-500 text-2xl" />
        <h3 className="text-lg font-medium text-gray-800">No Results Available</h3>
      </div>
      <p className="text-gray-600">
        You haven't attempted any quizzes yet. Complete a quiz to see your results here.
      </p>
      <button 
        className="mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors"
        onClick={() => window.location.href = '/quizzes'}
      >
        Browse Quizzes
      </button>
    </div>
  );

  return (
    <div className="mx-auto mt-6 p-6 bg-white rounded-xl shadow-sm border border-gray-100 max-w-4xl">
      <div className="flex items-center gap-3 mb-6">
        <FiAward className="text-blue-500 text-2xl" />
        <h2 className="text-2xl font-bold text-gray-800">Your Quiz Results</h2>
      </div>
      
      {Object.keys(scores).length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No scores available yet
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
                <th className="px-6 py-3 text-left rounded-tl-lg">Topic</th>
                <th className="px-6 py-3 text-left">Score</th>
                <th className="px-6 py-3 text-left rounded-tr-lg">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {Object.entries(scores).map(([topic, score]) => {
                const percentage = parseInt(score);
                let performanceColor = "text-red-500";
                let performanceText = "Needs Improvement";
                
                if (percentage >= 75) {
                  performanceColor = "text-green-500";
                  performanceText = "Excellent";
                } else if (percentage >= 50) {
                  performanceColor = "text-yellow-500";
                  performanceText = "Good";
                }

                return (
                  <tr key={topic} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-800">{topic}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2.5">
                          <div 
                            className={`h-2.5 rounded-full ${percentage >= 75 ? 'bg-green-500' : percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span>{percentage}%</span>
                      </div>
                    </td>
                    <td className={`px-6 py-4 font-medium ${performanceColor}`}>
                      {performanceText}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
        <h4 className="font-medium text-blue-800 mb-2">How to improve?</h4>
        <p className="text-sm text-blue-600">
          Review topics where you scored below 75% and try the quiz again. 
          Practice makes perfect!
        </p>
      </div>
    </div>
  );
}