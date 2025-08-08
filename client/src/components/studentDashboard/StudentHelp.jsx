import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HelpCircle, Mail, BookOpen, BarChart2, Lightbulb, Settings } from 'lucide-react';

const StudentHelp = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.02,
      transition: { duration: 0.2 }
    }
  };

  const sections = [
    {
      icon: <BookOpen className="w-5 h-5 text-indigo-600" />,
      title: "Getting Started",
      content: "To begin using Fosoco, click the icon at the top left corner to navigate the pages using the sidebar."
    },
    {
      icon: <BarChart2 className="w-5 h-5 text-indigo-600" />,
      title: "Taking Quizzes",
      content: "Go to the 'Start Quiz' section. Enter a topic (e.g., Databases), and questions will be generated using AI. Submit answers and wait for your score."
    },
    {
      icon: <Settings className="w-5 h-5 text-indigo-600" />,
      title: "Viewing Results",
      content: "Click on the 'Results' page in the sidebar to view past quizzes and scores. Scores are auto-calculated after submission."
    },
    {
      icon: <Lightbulb className="w-5 h-5 text-indigo-600" />,
      title: "Course Recommendations",
      content: "Fosoco uses your quiz results to suggest IT specialization areas like Software Engineering or Cybersecurity. Visit the 'Recommendations' tab to explore them."
    },
    {
      icon: <HelpCircle className="w-5 h-5 text-indigo-600" />,
      title: "Troubleshooting",
      content: (
        <ul className="list-disc pl-5 space-y-1 mt-2">
          <li>Ensure you are connected to the internet</li>
          <li>Clear browser cache if pages don't load</li>
          <li>Contact support if results are missing</li>
        </ul>
      )
    },
    {
      icon: <Mail className="w-5 h-5 text-indigo-600" />,
      title: "Contact Support",
      content: (
        <p>
          Email us at:{" "}
          <a 
            href="mailto:support@fosoco.com" 
            className="text-indigo-600 hover:text-indigo-800 underline transition-colors"
          >
            support@fosoco.com
          </a>
        </p>
      )
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-6 max-w-4xl mx-auto"
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-lg shadow-md p-8"
      >
        <h1 className="text-3xl font-bold mb-8 text-center text-indigo-700 flex items-center justify-center gap-2">
          <HelpCircle className="w-8 h-8" />
          Fosoco Help Center
        </h1>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {sections.map((section, index) => (
            <motion.section
              key={index}
              variants={itemVariants}
              whileHover="hover"
              className="bg-gray-50 p-6 rounded-lg border border-gray-200"
            >
              <div className="flex items-start gap-4">
                <div className="p-2 bg-indigo-50 rounded-full">
                  {section.icon}
                </div>
                <div>
                  <h2 className="text-xl font-semibold mb-2 text-gray-800">
                    {section.title}
                  </h2>
                  <div className="text-gray-600">
                    {section.content}
                  </div>
                </div>
              </div>
            </motion.section>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-center text-gray-500 text-sm"
        >
          Need more help? Our team is available 24/7 to assist you.
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default StudentHelp;