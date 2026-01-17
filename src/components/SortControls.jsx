import React from 'react';

const SortControls = ({ sortBy, onSortChange }) => {
  const sortOptions = [
    { value: 'popularity', label: 'Most Popular', icon: '🔥' },
    { value: 'featured', label: 'Featured First', icon: '⭐' },
    { value: 'free', label: 'Free Tools First', icon: '🆓' },
    { value: 'name', label: 'A to Z', icon: '🔤' }
  ];

  return (
    <div className="sort-controls">
      <span className="sort-label">Sort by:</span>
      <div className="sort-buttons">
        {sortOptions.map(option => (
          <button
            key={option.value}
            className={`sort-btn ${sortBy === option.value ? 'active' : ''}`}
            onClick={() => onSortChange(option.value)}
            aria-label={`Sort by ${option.label}`}
          >
            {option.icon} {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SortControls;