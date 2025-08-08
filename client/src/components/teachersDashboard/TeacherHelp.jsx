import React from 'react';
import { Link } from 'react-router-dom';
import { FaQuestionCircle, FaBook, FaUsers, FaChartBar, FaPencilAlt, FaTools, FaPhone, FaEnvelope } from 'react-icons/fa';

const TeacherHelp = () => {
  return (
    <div className="p-6 max-w-4xl mx-auto bg-white rounded-lg shadow-md">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2 text-blue-700 flex items-center justify-center">
          <FaQuestionCircle className="mr-3" />
          Fosoco Teacher Help Center
        </h1>
        <p className="text-gray-600">Your comprehensive guide to using the Fosoco platform effectively</p>
      </header>

      <section className="mb-8 p-6 bg-gray-50 rounded-lg">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
          <FaBook className="mr-2 text-blue-600" />
          Creating Assessments
        </h2>
        <p className="text-gray-700 mb-3">
          Follow these steps to create and manage assessments:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Navigate to the <Link to="/lecturer/setQuestions" className="text-blue-600 hover:underline font-medium">Set Question</Link> section</li>
          <li>Select the subjects (you can choose one or two exams)</li>
          <li>Click "Generate exams" to view the generated assessments</li>
          <li>Review and scroll through the questions</li>
          <li>Publish the assessment when ready for student access</li>
          <li>Use the <FaPencilAlt className="inline mx-1 text-blue-600" /> icon to make edits before publishing</li>
        </ul>
      </section>

      <section className="mb-8 p-6 bg-gray-50 rounded-lg">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
          <FaUsers className="mr-2 text-blue-600" />
          Managing Students
        </h2>
        <p className="text-gray-700 mb-3">
          The student management section allows you to:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>View all enrolled students in your courses</li>
          <li>Track individual student progress and participation</li>
          <li>Monitor assessment completion rates</li>
          <li>Access student contact information when needed</li>
        </ul>
      </section>

      <section className="mb-8 p-6 bg-gray-50 rounded-lg">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
          <FaChartBar className="mr-2 text-blue-600" />
          Viewing and Analyzing Results
        </h2>
        <p className="text-gray-700 mb-3">
          Comprehensive analytics tools are available:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Visit the <Link to="/lecturer/studentsResults" className="text-blue-600 hover:underline font-medium">Student Results</Link> page for detailed performance metrics</li>
          <li>Generate class-wide or individual student reports</li>
          <li>View historical performance trends</li>
          <li>Access <span className="font-medium">Student Recommendations</span> to see suggested courses for underperforming students</li>
          <li>Export results for offline analysis</li>
        </ul>
      </section>

      <section className="mb-8 p-6 bg-gray-50 rounded-lg">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
          <FaTools className="mr-2 text-blue-600" />
          Troubleshooting
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li><strong>Connection Issues:</strong> Ensure you have a stable internet connection</li>
          <li><strong>Display Problems:</strong> Clear your browser's cache and cookies</li>
          <li><strong>Browser Compatibility:</strong> Use Chrome, Firefox, or Edge for best results</li>
          <li><strong>Assessment Errors:</strong> Verify all required fields are completed</li>
          <li><strong>Data Sync Issues:</strong> Refresh the page or log out and back in</li>
        </ul>
      </section>

      <section className="p-6 bg-blue-50 rounded-lg border border-blue-100">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
          <FaPhone className="mr-2 text-blue-600" />
          Contact Support
        </h2>
        <div className="grid md:grid-cols-2 gap-4 text-gray-700">
          <div>
            <h3 className="font-medium mb-2 flex items-center">
              <FaEnvelope className="mr-2 text-blue-600" />
              Email Support
            </h3>
            <p>teachersupport@fosoco.edu</p>
            <p className="text-sm text-gray-500">Typically responds within 24 hours</p>
          </div>
          <div>
            <h3 className="font-medium mb-2 flex items-center">
              <FaPhone className="mr-2 text-blue-600" />
              Phone Support
            </h3>
            <p>+254 759 679 372</p>
            <p className="text-sm text-gray-500">Mon-Fri, 8am-5pm EAT</p>
          </div>
        </div>
        <div className="mt-4 bg-red-50 p-3 rounded border border-red-100">
          <h3 className="font-medium mb-2 text-red-700">Emergency Technical Support</h3>
          <p className="text-sm text-gray-700">
            For urgent issues preventing assessment administration, call our 24/7 hotline: 
            <span className="font-bold block mt-1 text-red-700">+254 759 679 372</span>
          </p>
        </div>
      </section>

      <footer className="mt-8 text-center text-sm text-gray-500">
        <p>Fosoco Teacher Portal v2.4 • Last updated: {new Date().toLocaleDateString()}</p>
      </footer>
    </div>
  );
};

export default TeacherHelp;