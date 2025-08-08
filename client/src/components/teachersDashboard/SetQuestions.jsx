import React, { useState, useEffect } from "react";
import axios from "axios";

const SetQuestions = () => {
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [questions, setQuestions] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [originalQuestions, setOriginalQuestions] = useState({});
  const [shuffledSubjects, setShuffledSubjects] = useState([]);

  const computerScienceSubjects = [
    "Algorithms",
    "Data Structures",
    "Operating Systems",
    "Computer Networks",
    "Database Systems",
    "Software Engineering",
    "Computer Architecture",
    "Artificial Intelligence",
    "Machine Learning",
    "Web Development",
    "Cybersecurity",
    "Cloud Computing"
  ];

  useEffect(() => {
    // Shuffle subjects when component mounts
    const shuffled = [...computerScienceSubjects];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setShuffledSubjects(shuffled);
  }, []);

  const handleSubjectToggle = (subject) => {
    setSelectedSubjects(prev =>
      prev.includes(subject)
        ? prev.filter(s => s !== subject)
        : [...prev, subject]
    );
  };

  const handleGenerate = async () => {
    if (selectedSubjects.length === 0) {
      setError("Please select at least one subject");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get("http://localhost:3000/api/questions", {
        params: { subjects: selectedSubjects },
        paramsSerializer: params =>
          params.subjects.map(subject => `subjects=${encodeURIComponent(subject)}`).join("&")
      });

      setQuestions(response.data.questions);
      setOriginalQuestions(response.data.questions);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to fetch questions");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedSubjects([]);
    setQuestions({});
    setOriginalQuestions({});
    setError(null);
  };

  const reshuffleQuestions = () => {
    if (Object.keys(originalQuestions).length === 0) return;

    const shuffledQuestions = {};
    
    Object.keys(originalQuestions).forEach(subject => {
      const questionsCopy = [...originalQuestions[subject]];
      for (let i = questionsCopy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questionsCopy[i], questionsCopy[j]] = [questionsCopy[j], questionsCopy[i]];
      }
      shuffledQuestions[subject] = questionsCopy;
    });

    setQuestions(shuffledQuestions);
  };

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-center mb-6 text-indigo-700 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
        Computing Exam Generator
      </h1>

      <div className="bg-white rounded-xl shadow-sm p-4 mb-6 border border-gray-100">
        <h2 className="text-lg font-semibold mb-3 text-gray-700">Select Subjects</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
          {shuffledSubjects.map(subject => (
            <button
              key={subject}
              onClick={() => handleSubjectToggle(subject)}
              className={`text-sm p-2 rounded-lg border transition-all duration-200 ${
                selectedSubjects.includes(subject)
                  ? "bg-indigo-50 border-indigo-300 text-indigo-700 font-medium"
                  : "bg-gray-50 border-gray-200 hover:border-gray-300 text-gray-700"
              }`}
            >
              {subject}
            </button>
          ))}
        </div>

        <div className="flex justify-between items-center">
          <p className="text-xs text-gray-500">
            {selectedSubjects.length} subject(s) selected
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleReset}
              className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-md text-gray-600"
            >
              Reset
            </button>
            <button
              onClick={handleGenerate}
              disabled={loading || selectedSubjects.length === 0}
              className={`text-xs px-4 py-1.5 rounded-md font-medium ${
                loading || selectedSubjects.length === 0
                  ? "bg-indigo-300 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white"
              }`}
            >
              {loading ? "Generating..." : "Generate Exam"}
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-3 text-xs flex items-center gap-1 p-2 bg-red-50 border border-red-100 text-red-600 rounded-md">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-5V7H9v6h2zm0 2v2H9v-2h2z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>
        )}
      </div>

      {Object.keys(questions).length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-green-600">Generated Exam Paper</h2>
            <button
              onClick={reshuffleQuestions}
              className="text-xs px-3 py-1.5 bg-blue-100 hover:bg-blue-200 rounded-md text-blue-600 font-medium"
            >
              Reshuffle Questions
            </button>
          </div>
          
          <div className="mb-4 flex justify-between items-center text-xs text-gray-500">
            <p>Subjects: {selectedSubjects.join(", ")}</p>
            <p>Generated: {new Date().toLocaleTimeString()}</p>
          </div>

          {selectedSubjects.map(subject => (
            <div key={subject} className="mb-5">
              <h3 className="text-base font-semibold mb-2 border-b pb-1 text-indigo-600">{subject}</h3>
              <div className="space-y-2 text-sm">
                {questions[subject]?.map((question, index) => (
                  <div key={index} className="flex">
                    <span className="font-medium mr-1 text-gray-600">{index + 1}.</span>
                    <p className="text-gray-700">{question}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SetQuestions;