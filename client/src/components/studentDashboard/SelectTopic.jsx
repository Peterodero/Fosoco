import { useState, useEffect, useRef, useCallback } from "react";

const allTopics = [
  { name: 'Calculus', icon: '🧮', description: 'Differential and integral calculus problems' },
  { name: 'Programming', icon: '💻', description: 'Coding concepts and problem solving' },
  { name: 'Networking', icon: '🌐', description: 'Network protocols and infrastructure' },
  { name: 'Computer Hardware', icon: '🖥️', description: 'PC components and architecture' },
  { name: 'Database', icon: '🗄️', description: 'SQL and database management systems' },
  { name: 'Algorithms', icon: '⚙️', description: 'Sorting, searching, and optimization' },
  { name: 'Data Structures', icon: '📊', description: 'Arrays, trees, graphs and more' },
  { name: 'Linear Algebra', icon: '📐', description: 'Vectors, matrices and transformations' },
  { name: 'Statistics', icon: '📈', description: 'Probability and data analysis' },
  { name: 'Machine Learning', icon: '🤖', description: 'AI models and neural networks' }
];

const SelectedTopic = ({ handleStartQuiz }) => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredTopics, setFilteredTopics] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [shuffledTopics, setShuffledTopics] = useState([]);
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);

  // Shuffle topics on component mount and when reset is clicked
  const shuffleTopics = useCallback(() => {
    const shuffled = [...allTopics].sort(() => Math.random() - 0.5);
    setShuffledTopics(shuffled);
    setFilteredTopics(shuffled);
  }, []);

  useEffect(() => {
    shuffleTopics();
  }, [shuffleTopics]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsExpanded(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter topics based on search query
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredTopics(shuffledTopics);
    } else {
      const filtered = shuffledTopics.filter(topic =>
        topic.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredTopics(filtered);
    }
  }, [searchQuery, shuffledTopics]);

  const toggleExpand = useCallback(() => {
    setIsExpanded(prev => !prev);
    if (!isExpanded) {
      inputRef.current?.focus();
    }
  }, [isExpanded]);

  const handleTopicSelect = useCallback((topic) => {
    setSelectedTopic(topic);
    setIsExpanded(false);
    setSearchQuery(topic.name);
  }, []);

  const handleReset = useCallback(() => {
    setSelectedTopic(null);
    setSearchQuery("");
    shuffleTopics();
    inputRef.current?.focus();
  }, [shuffleTopics]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') {
      setIsExpanded(false);
    } else if (e.key === 'Enter' && filteredTopics.length === 1) {
      handleTopicSelect(filteredTopics[0]);
    }
  }, [filteredTopics, handleTopicSelect]);

  const simulateLoading = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      handleStartQuiz(selectedTopic);
      setIsLoading(false);
    }, 1500);
  }, [selectedTopic, handleStartQuiz]);

  // Split topics into 3 columns
  const splitIntoColumns = (topics, columns = 3) => {
    const result = [];
    const itemsPerColumn = Math.ceil(topics.length / columns);
    
    for (let i = 0; i < columns; i++) {
      result.push(topics.slice(i * itemsPerColumn, (i + 1) * itemsPerColumn));
    }
    
    return result;
  };

  const topicColumns = splitIntoColumns(filteredTopics);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Select a Quiz Topic
      </h2>

      <div className="relative mb-6" ref={dropdownRef}>
        <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden focus-within:border-blue-500 transition-all duration-200">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            onKeyDown={handleKeyDown}
            className="flex-grow px-4 py-3 outline-none text-gray-700"
            aria-label="Search quiz topics"
          />
          <button 
            onClick={toggleExpand}
            className="px-4 py-3 bg-gray-100 hover:bg-gray-200 transition-colors text-gray-600"
            aria-label={isExpanded ? "Collapse topics" : "Expand topics"}
          >
            {isExpanded ? '▲' : '▼'}
          </button>
        </div>

        {isExpanded && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto">
            {filteredTopics.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
                {topicColumns.map((column, colIndex) => (
                  <div key={colIndex} className="flex flex-col">
                    {column.map((topic) => (
                      <button
                        key={topic.name}
                        onClick={() => handleTopicSelect(topic)}
                        className={`text-left px-4 py-3 cursor-pointer hover:bg-blue-50 transition-colors flex items-center ${
                          selectedTopic?.name === topic.name ? 'bg-blue-100 font-medium' : ''
                        }`}
                        onMouseEnter={(e) => e.currentTarget.classList.add('bg-blue-50')}
                        onMouseLeave={(e) => e.currentTarget.classList.remove('bg-blue-50')}
                      >
                        <span className="text-xl mr-3">{topic.icon}</span>
                        <div>
                          <p className="font-medium">{topic.name}</p>
                          <p className="text-xs text-gray-500">{topic.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <div className="px-4 py-3 text-gray-500">No matching topics found</div>
            )}
          </div>
        )}
      </div>

      {selectedTopic && (
        <div className="text-center animate-fadeIn">
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100 relative">
            <p className="text-lg font-medium text-gray-700 flex items-center justify-center">
              <span className="text-xl mr-2">{selectedTopic.icon}</span>
              Selected: <span className="text-blue-600 font-semibold ml-1">{selectedTopic.name}</span>
            </p>
            <p className="text-sm text-gray-500 mt-1">{selectedTopic.description}</p>
            <button
              onClick={handleReset}
              className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Reset selection"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex justify-center gap-4">
            <button
              onClick={handleReset}
              className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-lg shadow hover:shadow-md transition-all duration-200"
            >
              Change Topic
            </button>
            <button
              onClick={simulateLoading}
              disabled={isLoading}
              className={`px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
                isLoading ? 'opacity-75 cursor-not-allowed' : ''
              }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Loading...
                </span>
              ) : (
                'Start Quiz Now →'
              )}
            </button>
          </div>
        </div>
      )}

      {!selectedTopic && (
        <div className="text-center">
          <button
            onClick={shuffleTopics}
            className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 flex items-center mx-auto"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Shuffle Topics
          </button>
        </div>
      )}
    </div>
  );
};

export default SelectedTopic;