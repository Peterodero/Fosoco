import React, { useState } from 'react';

const OnlineUnits = () => {
  // State for the list of topics
  const [topics, setTopics] = useState([
    { id: 1, title: 'Introduction to React', completed: false, favorite: false },
    { id: 2, title: 'State Management', completed: false, favorite: true },
    { id: 3, title: 'Hooks Deep Dive', completed: true, favorite: false },
  ]);

  // State for new topic input
  const [newTopic, setNewTopic] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Add a new topic
  const addTopic = () => {
    if (newTopic.trim()) {
      setTopics([
        ...topics,
        {
          id: Date.now(),
          title: newTopic,
          completed: false,
          favorite: false,
        },
      ]);
      setNewTopic('');
    }
  };

  // Toggle completion status
  const toggleComplete = (id) => {
    setTopics(
      topics.map((topic) =>
        topic.id === id ? { ...topic, completed: !topic.completed } : topic
      )
    );
  };

  // Toggle favorite status
  const toggleFavorite = (id) => {
    setTopics(
      topics.map((topic) =>
        topic.id === id ? { ...topic, favorite: !topic.favorite } : topic
      )
    );
  };

  // Delete a topic
  const deleteTopic = (id) => {
    setTopics(topics.filter((topic) => topic.id !== id));
  };

  // Filter topics based on search
  const filteredTopics = topics.filter((topic) =>
    topic.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="online-units-container">
      <h1>Online Learning Units</h1>
      
      {/* Search functionality */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search topics..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      {/* Add new topic */}
      <div className="add-topic">
        <input
          type="text"
          placeholder="Add new topic..."
          value={newTopic}
          onChange={(e) => setNewTopic(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTopic()}
        />
        <button onClick={addTopic}>Add</button>
      </div>
      
      {/* Topics list */}
      <div className="topics-list">
        {filteredTopics.length > 0 ? (
          filteredTopics.map((topic) => (
            <div
              key={topic.id}
              className={`topic-item ${topic.completed ? 'completed' : ''} ${
                topic.favorite ? 'favorite' : ''
              }`}
            >
              <div className="topic-content">
                <input
                  type="checkbox"
                  checked={topic.completed}
                  onChange={() => toggleComplete(topic.id)}
                />
                <span className="topic-title">{topic.title}</span>
              </div>
              <div className="topic-actions">
                <button
                  className="favorite-btn"
                  onClick={() => toggleFavorite(topic.id)}
                >
                  {topic.favorite ? '★' : '☆'}
                </button>
                <button
                  className="delete-btn"
                  onClick={() => deleteTopic(topic.id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No topics found. Add some!</p>
        )}
      </div>
      
      {/* Stats */}
      <div className="stats">
        <p>Total: {topics.length}</p>
        <p>Completed: {topics.filter((t) => t.completed).length}</p>
        <p>Favorites: {topics.filter((t) => t.favorite).length}</p>
      </div>
    </div>
  );
};

export default OnlineUnits;