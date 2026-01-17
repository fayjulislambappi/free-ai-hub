import React from 'react';

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange, categoryCounts }) => {
  const getCategoryIcon = (category) => {
    const icons = {
      'All': '🔍',
      'Writing & Content': '✍️',
      'Image Generation': '🎨',
      'Video & Audio': '🎥',
      'Code & Development': '💻',
      'Design & Creativity': '🎨',
      'Marketing & SEO': '📈',
      'Education & Learning': '🎓',
      'Productivity & Business': '⚡',
      'Voice & Music': '🎤',
      'Chatbots & Assistants': '🤖',
      'Research & Analytics': '🔬',
      'Data Science': '📊',
      'Gaming & Entertainment': '🎮',
      'Health & Wellness': '🏥',
      'Legal & Compliance': '⚖️',
      'Finance & Trading': '💰',
      'Social Media': '📱',
      'E-commerce': '🛒',
      '3D & Animation': '🎬',
      'Personal AI': '👤',
      'Accessibility': '♿',
      'Developer Tools': '🔧',
      'APIs & Platforms': '🌐',
      'Prompt Engineering': '⚡',
      'No-Code Tools': '🛠️'
    };
    return icons[category] || '🔧';
  };

  // Sort categories alphabetically (All first, then alphabetical)
  const sortedCategories = React.useMemo(() => {
    const allCategory = categories.find(cat => cat === 'All');
    const otherCategories = categories.filter(cat => cat !== 'All');
    
    // Sort alphabetically
    const alphabeticallySorted = otherCategories.sort((a, b) => 
      a.localeCompare(b, 'en', { sensitivity: 'base' })
    );
    
    return allCategory ? [allCategory, ...alphabeticallySorted] : alphabeticallySorted;
  }, [categories]);

  return (
    <div className="category-filter">
      <h3>Categories ({categories.length - 1})</h3>
      <div className="category-buttons">
        {sortedCategories.map((category) => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
            aria-pressed={selectedCategory === category}
          >
            <span className="category-icon">{getCategoryIcon(category)}</span>
            <span className="category-name">{category}</span>
            {category !== 'All' && categoryCounts[category] && (
              <span className="category-count">{categoryCounts[category]}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;