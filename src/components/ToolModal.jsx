import React, { useEffect } from 'react';

const ToolModal = ({ tool, isOpen, onClose }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleUseNow = () => {
    window.open(tool.url, '_blank', 'noopener noreferrer');
    onClose();
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal" role="dialog" aria-labelledby="modal-title" aria-modal="true">
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">{tool.name}</h2>
          <button 
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-tool-info">
            <div className="modal-badges">
              <span className={`badge-category ${tool.category.replace(/\s+/g, '-').toLowerCase()}`}>
                {tool.category}
              </span>
              {tool.subcategory && (
                <span className="badge-subcategory">{tool.subcategory}</span>
              )}
              {tool.featured && <span className="badge-featured">⭐ Featured</span>}
              {tool.free ? (
                <span className="badge-free">🆓 100% Free</span>
              ) : (
                <span className="badge-paid">💰 Premium</span>
              )}
            </div>

            <div className="modal-description">
              <h3>Description</h3>
              <p>{tool.description}</p>
            </div>

            <div className="modal-details">
              <div className="detail-item">
                <span className="detail-label">🌐 Website:</span>
                <a 
                  href={tool.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="detail-value link"
                >
                  {tool.url.replace('https://', '')}
                </a>
              </div>
              
              <div className="detail-item">
                <span className="detail-label">🎯 Best For:</span>
                <span className="detail-value">{tool.subcategory || 'General Use'}</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">⭐ Popularity:</span>
                <span className="detail-value">
                  {'★'.repeat(Math.min(5, Math.floor(tool.popularity / 2)))}
                  <span className="rating-text">({tool.popularity}/10)</span>
                </span>
              </div>

              <div className="detail-item">
                <span className="detail-label">🚀 Access:</span>
                <span className="detail-value">
                  {tool.free ? 'Instant & Free' : 'Premium (Paid)'}
                </span>
              </div>

              <div className="detail-item">
                <span className="detail-label">✅ No Sign-up:</span>
                <span className="detail-value">
                  {tool.free ? 'Yes - Use instantly' : 'Registration required'}
                </span>
              </div>
            </div>

            {tool.tags && tool.tags.length > 0 && (
              <div className="modal-tags">
                <h3>Tags</h3>
                <div className="tags-container">
                  {tool.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            )}

            <div className="modal-features">
              <h3>Key Features</h3>
              <ul className="features-list">
                <li>✨ No registration required</li>
                <li>⚡ Instant access</li>
                <li>📱 Mobile-friendly</li>
                <li>🌐 Works in browser</li>
                {tool.free && <li>💸 Completely free</li>}
              </ul>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button 
            className="modal-secondary-btn"
            onClick={onClose}
          >
            Cancel
          </button>
          <button 
            className="modal-primary-btn"
            onClick={handleUseNow}
          >
            Use Now →
          </button>
        </div>
      </div>
    </div>
  );
};

export default ToolModal;