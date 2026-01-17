import React from 'react';
import { useNavigate } from 'react-router-dom';
import ToolCard from '../components/ToolCard';

const Home = ({ tools, featuredTools, availableCategories }) => {
  const navigate = useNavigate();
  
  // Get categories to show on home page (excluding "All")
  const categoriesToShow = availableCategories
    .filter(cat => cat !== 'All')
    .slice(0, 12); // Show only first 12 categories on home page

  // Get tool count per category
  const getCategoryToolCount = (category) => {
    return tools.filter(tool => tool.category === category).length;
  };

  const handleCategoryClick = (category) => {
    navigate(`/categories?category=${encodeURIComponent(category)}`);
  };

  // Get icon for category
  const getCategoryIcon = (category) => {
    const icons = {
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
      'Accessibility': '♿'
    };
    return icons[category] || '🔧';
  };

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">Discover Free AI Tools</h1>
          <p className="hero-subtitle">
            Explore hundreds of AI tools without signing up, registering, or paying anything.
            Everything is free and accessible instantly.
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-number">{tools.length}+</span>
              <span className="stat-label">AI Tools</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">{availableCategories.length - 1}</span>
              <span className="stat-label">Categories</span>
            </div>
            <div className="hero-stat">
              <span className="stat-number">{tools.filter(t => t.free).length}+</span>
              <span className="stat-label">Free Tools</span>
            </div>
          </div>
          <button 
            className="cta-button"
            onClick={() => navigate('/categories')}
          >
            Explore All Tools →
          </button>
        </div>
      </section>

      <section className="featured-tools">
        <div className="container">
          <h2>🔥 Featured AI Tools</h2>
          <p className="section-subtitle">Most popular and powerful tools available for free</p>
          
          <div className="tools-grid">
            {featuredTools.map(tool => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
          
          <div className="section-footer">
            <button 
              className="view-all-btn"
              onClick={() => navigate('/categories?sort=featured')}
            >
              View All Featured Tools →
            </button>
          </div>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <h2>📁 Browse by Category</h2>
          <p className="section-subtitle">Find the perfect AI tool for your needs</p>
          
          <div className="categories-grid">
            {categoriesToShow.map(category => (
              <div
                key={category}
                className="category-card"
                onClick={() => handleCategoryClick(category)}
              >
                <div className="category-icon-wrapper">
                  <span className="category-icon">
                    {getCategoryIcon(category)}
                  </span>
                </div>
                <div className="category-info">
                  <h3>{category}</h3>
                  <p>{getCategoryToolCount(category)} tools</p>
                </div>
                <div className="category-arrow">→</div>
              </div>
            ))}
          </div>
          
          <div className="section-footer">
            <button 
              className="view-all-btn"
              onClick={() => navigate('/categories')}
            >
              View All Categories →
            </button>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="container">
          <h2>✨ Why Free AI Hub?</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🚫</div>
              <h3>No Sign-up Required</h3>
              <p>Use any tool instantly without creating accounts or providing emails</p>
            </div>
            <div className="feature">
              <div className="feature-icon">💸</div>
              <h3>Completely Free</h3>
              <p>All tools are free to use with no hidden costs or subscriptions</p>
            </div>
            <div className="feature">
              <div className="feature-icon">⚡</div>
              <h3>Instant Access</h3>
              <p>Click "Use Now" and start using AI tools immediately</p>
            </div>
            <div className="feature">
              <div className="feature-icon">📱</div>
              <h3>Mobile Friendly</h3>
              <p>Access from any device, anywhere, anytime</p>
            </div>
          </div>
        </div>
      </section>

      <section className="popular-tools-section">
        <div className="container">
          <h2>🔥 Most Popular AI Tools</h2>
          <p className="section-subtitle">Top-rated tools based on user popularity</p>
          
          <div className="tools-grid">
            {tools
              .sort((a, b) => b.popularity - a.popularity)
              .slice(0, 8)
              .map(tool => (
                <ToolCard key={tool.id} tool={tool} />
              ))
            }
          </div>
          
          <div className="section-footer">
            <button 
              className="view-all-btn"
              onClick={() => navigate('/categories?sort=popularity')}
            >
              View All Popular Tools →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;