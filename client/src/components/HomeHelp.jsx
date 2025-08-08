import React from 'react';
import { Link } from 'react-router-dom';

const HomeHelp = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 py-10">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-3xl w-full">
        <h1 className="text-3xl font-bold text-center mb-6 text-stone-950">Help & Support</h1>

        <p className="text-gray-700 mb-4">
          Welcome to the help page! Below are common questions and support options for users:
        </p>

        <div className="space-y-4 text-gray-800">
          <div>
            <h2 className="text-xl font-semibold text-blue-600">📚 For Students</h2>
            <ul className="list-disc list-inside ml-4 mt-2">
              <li>Search and learn topics using the search bar.</li>
              <li>Take quizzes by clicking the "Start Quiz" button on your dashboard.</li>
              <li>View your results under the "View Results" tab.</li>
              <li>Check personalized course recommendations.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-green-600">👨‍🏫 For Lecturers</h2>
            <ul className="list-disc list-inside ml-4 mt-2">
              <li>Monitor student performance.</li>
              <li>View student course recommendations.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-red-600">🛠 For Admins</h2>
            <ul className="list-disc list-inside ml-4 mt-2">
              <li>View all registered users.</li>
              <li>Delete or register lecturers.</li>
              <li>View total number of lecturers and students.</li>
            </ul>
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-medium text-gray-700 mb-4">Need more help?</h2>
            
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Email Support Button */}
              <a 
                href="mailto:omondidickens2001@gmail.com?subject=FOSOCO Support Request" 
                className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded inline-flex items-center justify-center transition-colors flex-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Support
              </a>
              
              {/* Website Support Link */}
              <a 
                href="https://fosoco.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded inline-flex items-center justify-center transition-colors flex-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                Visit fosoco.com
              </a>
            </div>

            <p className="mt-4 text-sm text-gray-500">
              Our support team typically responds within 24 hours.
            </p>
          </div>
          
          <div className="mt-6 text-center">
            <Link to="/" className="text-blue-500 hover:text-blue-700 underline">Back to Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeHelp;