import { useEffect, useState } from "react";

export default function AllStudentRecommendations() {
  const [recommendations, setRecommendations] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const res = await fetch("http://localhost:3000/allRecommendations", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        setRecommendations(data);
      } catch (error) {
        console.error("Error fetching recommendations:", error);
      }
    };

    fetchRecommendations();
  }, []);

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      <h2 className="text-3xl font-semibold text-center mb-6 text-gray-800">
        📚 All Student Recommendations
      </h2>

      {recommendations.length === 0 ? (
        <div className="flex justify-center items-center text-gray-500 mt-20">
          <svg className="animate-spin h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
          Loading recommendations...
        </div>
      ) : (
        <div className="overflow-x-auto shadow-lg rounded-xl bg-white">
          <table className="min-w-full table-auto border-collapse text-sm">
            <thead className="bg-blue-100 text-gray-700">
              <tr>
                <th className="p-4 text-left font-medium">Student Name</th>
                <th className="p-4 text-left font-medium">Email</th>
                <th className="p-4 text-left font-medium">Recommended Course</th>
              </tr>
            </thead>
            <tbody>
              {recommendations.map((rec) => (
                <tr
                  key={rec._id}
                  className="hover:bg-blue-50 transition duration-200 border-t"
                >
                  <td className="p-4">
                    {rec.studentId?.name || <span className="text-gray-400">Unknown</span>}
                  </td>
                  <td className="p-4">
                    {rec.studentId?.email || <span className="text-gray-400">Unknown</span>}
                  </td>
                  <td className="p-4">
                    {rec.recommendation || <span className="text-gray-400">No recommendation</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
