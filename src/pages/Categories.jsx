import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ToolCard from '../components/ToolCard';
import CategoryFilter from '../components/CategoryFilter';
import Pagination from '../components/Pagination';

const ITEMS_PER_PAGE = 20;

const Categories = ({ tools }) => {
  const [filteredTools, setFilteredTools] = useState(tools);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();

  // Get unique categories that actually have tools, sorted alphabetically
  const availableCategories = useMemo(() => {
    const categoriesSet = new Set(tools.map(tool => tool.category));
    const categoriesArray = Array.from(categoriesSet);
    
    // Sort alphabetically
    const sortedCategories = categoriesArray.sort((a, b) => 
      a.localeCompare(b, 'en', { sensitivity: 'base' })
    );
    
    return ['All', ...sortedCategories];
  }, [tools]);

  // Parse URL parameters
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get('category');
    const search = params.get('search');
    const page = params.get('page');
    
    if (category) setSelectedCategory(category);
    if (search) setSearchQuery(search);
    if (page) setCurrentPage(parseInt(page));
  }, [location.search]);

  // Filter tools with debounce effect
  useEffect(() => {
    setIsLoading(true);
    
    const timeoutId = setTimeout(() => {
      let result = [...tools];
      
      // Filter by category
      if (selectedCategory !== 'All') {
        result = result.filter(tool => tool.category === selectedCategory);
      }
      
      // Filter by search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        result = result.filter(tool => 
          tool.name.toLowerCase().includes(query) ||
          tool.description.toLowerCase().includes(query) ||
          tool.category.toLowerCase().includes(query) ||
          (tool.tags && tool.tags.some(tag => tag.toLowerCase().includes(query)))
        );
      }
      
      setFilteredTools(result);
      setIsLoading(false);
      
      // Update URL
      const params = new URLSearchParams();
      if (selectedCategory !== 'All') params.set('category', selectedCategory);
      if (searchQuery) params.set('search', searchQuery);
      if (currentPage > 1) params.set('page', currentPage.toString());
      
      navigate({ search: params.toString() }, { replace: true });
    }, 300); // 300ms debounce
    
    return () => clearTimeout(timeoutId);
  }, [tools, selectedCategory, searchQuery, currentPage, navigate]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredTools.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedTools = filteredTools.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleCategoryChange = useCallback((category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSearch = useCallback((e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  }, []);

  const clearFilters = useCallback(() => {
    setSelectedCategory('All');
    setSearchQuery('');
    setCurrentPage(1);
  }, []);

  // Get tool count per category for stats
  const categoryCounts = useMemo(() => {
    const counts = {};
    tools.forEach(tool => {
      counts[tool.category] = (counts[tool.category] || 0) + 1;
    });
    return counts;
  }, [tools]);

  // Get popular categories for suggestions (sorted by count, then alphabetically)
  const popularCategories = useMemo(() => {
    return availableCategories
      .filter(cat => cat !== 'All')
      .sort((a, b) => {
        const countDiff = (categoryCounts[b] || 0) - (categoryCounts[a] || 0);
        if (countDiff !== 0) return countDiff;
        return a.localeCompare(b, 'en', { sensitivity: 'base' });
      })
      .slice(0, 6);
  }, [availableCategories, categoryCounts]);

  // Get alphabetically sorted categories (excluding "All" for display)
  const alphabeticallySortedCategories = useMemo(() => {
    return availableCategories
      .filter(cat => cat !== 'All')
      .sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
  }, [availableCategories]);

  return (
    <div className="categories-page">
      <div className="container">
        <div className="page-header">
          <h1>All AI Tools ({tools.length})</h1>
          <p className="page-subtitle">
            Discover {tools.length} AI tools across {availableCategories.length - 1} categories
          </p>
        </div>

        <div className="categories-layout">
          <aside className="sidebar">
            <CategoryFilter 
              categories={availableCategories}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
              categoryCounts={categoryCounts}
            />
            
            <div className="search-section">
              <h3>🔍 Search Tools</h3>
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search AI tools..."
                  value={searchQuery}
                  onChange={handleSearch}
                  className="search-input"
                />
                {searchQuery && (
                  <button 
                    className="clear-search"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    ×
                  </button>
                )}
              </div>
              
              {searchQuery && (
                <div className="search-results-info">
                  Found {filteredTools.length} tools for "{searchQuery}"
                </div>
              )}
            </div>
            
            <div className="alphabetical-categories">
              <h3>📚 All Categories A-Z</h3>
              <div className="alphabetical-grid">
                {alphabeticallySortedCategories.map((category, index) => {
                  // Get first letter of category
                  const firstLetter = category.charAt(0).toUpperCase();
                  const prevFirstLetter = index > 0 ? alphabeticallySortedCategories[index - 1].charAt(0).toUpperCase() : '';
                  
                  return (
                    <React.Fragment key={category}>
                      {/* Show letter header when first letter changes */}
                      {firstLetter !== prevFirstLetter && (
                        <div className="alphabet-header">
                          <span className="alphabet-letter">{firstLetter}</span>
                        </div>
                      )}
                      
                      <button
                        className={`alphabetical-category-btn ${selectedCategory === category ? 'active' : ''}`}
                        onClick={() => handleCategoryChange(category)}
                      >
                        <span className="alphabetical-category-name">{category}</span>
                        <span className="alphabetical-category-count">{categoryCounts[category] || 0}</span>
                      </button>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </aside>

          <main className="tools-content">
            <div className="tools-header">
              <div className="tools-stats">
                {isLoading ? (
                  <span className="loading-text">Loading tools...</span>
                ) : (
                  <>
                    Showing {filteredTools.length === 0 ? 0 : startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, filteredTools.length)} of {filteredTools.length} tools
                    {selectedCategory !== 'All' && (
                      <span className="category-filter-info">
                        {' '}in <strong>{selectedCategory}</strong>
                      </span>
                    )}
                  </>
                )}
              </div>
              
              {(selectedCategory !== 'All' || searchQuery) && (
                <button 
                  className="clear-filters-btn"
                  onClick={clearFilters}
                >
                  Clear Filters
                </button>
              )}
            </div>

            {isLoading ? (
              <div className="loading-tools">
                <div className="loading-spinner"></div>
                <p>Loading AI tools...</p>
              </div>
            ) : filteredTools.length > 0 ? (
              <>
                <div className="tools-grid">
                  {paginatedTools.map(tool => (
                    <ToolCard key={tool.id} tool={tool} showDetails={true} />
                  ))}
                </div>
                
                {totalPages > 1 && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                )}
              </>
            ) : (
              <div className="no-results">
                <div className="no-results-icon">🔍</div>
                <h3>No tools found</h3>
                <p>
                  {selectedCategory !== 'All' 
                    ? `No tools found in "${selectedCategory}" category. Try selecting "All" or a different category.`
                    : searchQuery 
                    ? `No tools found for "${searchQuery}". Try a different search term.`
                    : "No tools available. Please check back later."}
                </p>
                <div className="no-results-actions">
                  <button 
                    className="back-to-all-btn"
                    onClick={clearFilters}
                  >
                    Show All Tools
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Categories;