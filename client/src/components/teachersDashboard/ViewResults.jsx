import { useEffect, useState } from "react";
import { FiSearch, FiRefreshCw, FiChevronUp, FiChevronDown, FiFilter } from "react-icons/fi";

export default function AllStudentResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [activeFilters, setActiveFilters] = useState({
    name: true,
    email: true,
    topic: true,
    score: true
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("http://localhost:3000/students/results", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Failed to fetch results");
      const data = await res.json();
      setResults(data);
    } catch (error) {
      setError(error.message);
      console.error("Error fetching results:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleFilterToggle = (filterKey) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterKey]: !prev[filterKey]
    }));
  };

  const filteredResults = results
    .flatMap(result => 
      Object.entries(result.scores).map(([topic, score]) => ({
        studentId: result.studentId,
        topic,
        score
      }))
    )
    .filter(item => {
      const searchLower = searchTerm.toLowerCase();
      return (
        item.studentId?.name?.toLowerCase().includes(searchLower) ||
        item.studentId?.email?.toLowerCase().includes(searchLower) ||
        item.topic.toLowerCase().includes(searchLower) ||
        item.score.toString().includes(searchTerm)
      );
    });

  if (sortConfig.key) {
    filteredResults.sort((a, b) => {
      let aValue, bValue;
      
      if (sortConfig.key === 'name') {
        aValue = a.studentId?.name || '';
        bValue = b.studentId?.name || '';
      } else if (sortConfig.key === 'email') {
        aValue = a.studentId?.email || '';
        bValue = b.studentId?.email || '';
      } else {
        aValue = a[sortConfig.key];
        bValue = b[sortConfig.key];
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600 font-bold';
    if (score >= 70) return 'text-blue-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="max-w-6xl mx-auto mt-6 p-4">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h2 className="text-3xl font-bold text-gray-800">Student Results Dashboard</h2>
          
          <div className="flex gap-3">
            <button 
              onClick={fetchResults}
              disabled={loading}
              className={`flex items-center gap-2 px-4 py-2 rounded-md ${loading ? 'bg-gray-300' : 'bg-blue-600 hover:bg-blue-700'} text-white transition-colors`}
            >
              <FiRefreshCw className={`${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search students, topics..."
                className="pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
            <p>Error: {error}</p>
            <button 
              onClick={fetchResults}
              className="mt-2 text-sm bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
              Retry
            </button>
          </div>
        )}

        <div className="mb-4 flex flex-wrap gap-2">
          <span className="font-medium text-gray-700 flex items-center gap-1">
            <FiFilter /> Filters:
          </span>
          {Object.entries(activeFilters).map(([key, value]) => (
            <button
              key={key}
              onClick={() => handleFilterToggle(key)}
              className={`px-3 py-1 rounded-full text-sm ${value ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-500'}`}
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-pulse flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-blue-200 rounded-full"></div>
              <p className="text-gray-600">Loading results...</p>
            </div>
          </div>
        ) : filteredResults.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-500 text-lg">No results found matching your criteria</p>
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="mt-2 text-blue-600 hover:underline"
              >
                Clear search
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {activeFilters.name && (
                    <th 
                      scope="col" 
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                      onClick={() => handleSort('name')}
                    >
                      <div className="flex items-center gap-1">
                        Student Name
                        {sortConfig.key === 'name' && (
                          sortConfig.direction === 'asc' ? <FiChevronUp /> : <FiChevronDown />
                        )}
                      </div>
                    </th>
                  )}
                  {activeFilters.email && (
                    <th 
                      scope="col" 
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                      onClick={() => handleSort('email')}
                    >
                      <div className="flex items-center gap-1">
                        Email
                        {sortConfig.key === 'email' && (
                          sortConfig.direction === 'asc' ? <FiChevronUp /> : <FiChevronDown />
                        )}
                      </div>
                    </th>
                  )}
                  {activeFilters.topic && (
                    <th 
                      scope="col" 
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                      onClick={() => handleSort('topic')}
                    >
                      <div className="flex items-center gap-1">
                        Topic
                        {sortConfig.key === 'topic' && (
                          sortConfig.direction === 'asc' ? <FiChevronUp /> : <FiChevronDown />
                        )}
                      </div>
                    </th>
                  )}
                  {activeFilters.score && (
                    <th 
                      scope="col" 
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                      onClick={() => handleSort('score')}
                    >
                      <div className="flex items-center gap-1">
                        Score (%)
                        {sortConfig.key === 'score' && (
                          sortConfig.direction === 'asc' ? <FiChevronUp /> : <FiChevronDown />
                        )}
                      </div>
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredResults.map((result, index) => (
                  <tr 
                    key={`${result.studentId?._id || index}-${result.topic}`} 
                    className="hover:bg-gray-50 transition-colors"
                  >
                    {activeFilters.name && (
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                            {result.studentId?.name?.charAt(0) || '?'}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {result.studentId?.name || "Unknown"}
                            </div>
                          </div>
                        </div>
                      </td>
                    )}
                    {activeFilters.email && (
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{result.studentId?.email || "Unknown"}</div>
                      </td>
                    )}
                    {activeFilters.topic && (
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          {result.topic}
                        </span>
                      </td>
                    )}
                    {activeFilters.score && (
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-200 rounded-full h-2.5 mr-2">
                            <div 
                              className={`h-2.5 rounded-full ${getScoreColor(result.score).replace('text-', 'bg-')}`} 
                              style={{ width: `${result.score}%` }}
                            ></div>
                          </div>
                          <span className={`text-sm ${getScoreColor(result.score)}`}>
                            {result.score}%
                          </span>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && filteredResults.length > 0 && (
          <div className="mt-4 text-sm text-gray-500">
            Showing {filteredResults.length} of {results.flatMap(r => Object.keys(r.scores)).length} records
          </div>
        )}
      </div>
    </div>
  );
}