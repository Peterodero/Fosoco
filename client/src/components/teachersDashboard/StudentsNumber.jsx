import React, { useState, useEffect } from 'react';

const StudentCount = () => {
  const [studentCount, setStudentCount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // Optional: for error handling

  useEffect(() => {
    const fetchStudentCount = async () => {
      try {
        const response = await fetch('http://localhost:3000/students/count');
        if (!response.ok) throw new Error('Failed to fetch student count');

        const data = await response.json();
        setStudentCount(data.count);
      } catch (err) {
        console.error(err);
        setError('Unable to load student count.');
      } finally {
        setLoading(false);
      }
    };

    fetchStudentCount();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 text-red-700 p-4 rounded-md text-center w-full max-w-md mx-auto mt-10">
        {error}
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl shadow-lg p-6 text-center w-full max-w-md mx-auto mt-10">
      <h3 className="text-xl font-semibold mb-2">Total Registered Students</h3>
      <p className="text-4xl font-bold">{studentCount}</p>
    </div>
  );
};

export default StudentCount;
