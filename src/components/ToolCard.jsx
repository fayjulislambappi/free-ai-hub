import React, { useState } from 'react';
import ToolModal from './ToolModal';

const ToolCard = ({ tool, showDetails = false }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleUseNow = () => {
    window.open(tool.url, '_blank', 'noopener noreferrer');
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    setIsModalOpen(true);
  };

  // Get AI tool logo based on name
  const getToolLogo = (toolName) => {
    const logoMap = {
      'ChatGPT': '🤖',
      'Midjourney': '🎨',
      'GitHub Copilot': '💻',
      'DALL-E': '🖼️',
      'Claude': '🧠',
      'Stable Diffusion': '🌈',
      'Grammarly': '✍️',
      'Notion': '📝',
      'ElevenLabs': '🎤',
      'Runway ML': '🎥',
      'Hugging Face': '🤗',
      'Canva': '🎨',
      'Jasper': '📝',
      'Copy.ai': '📋',
      'QuillBot': '🔄',
      'Descript': '🎬',
      'Synthesia': '👤',
      'Murf AI': '🔊',
      'Replicate': '⚡',
      'Bard': '🔍',
      'Character AI': '👥',
      'Perplexity': '❓',
      'Consensus': '📚',
      'Tabnine': '⌨️',
      'Codeium': '👨‍💻',
      'Beautiful AI': '✨',
      'Gamma': '📊',
      'Uizard': '🎯',
      'Otter AI': '🎙️',
      'Fireflies AI': '🔥',
      'ChatPDF': '📄',
      'Wordtune': '✏️',
      'Rytr': '⚡',
      'Writesonic': '📈',
      'SEO.ai': '🔎',
      'NightCafe': '🌌',
      'DreamStudio': '✨',
      'Fotor AI': '📸',
      'Remove.bg': '🧹',
      'InVideo': '🎞️',
      'Lumen5': '💡',
      'Play.ht': '🎵',
      'Speechify': '🗣️',
      'AIVA': '🎼',
      'Soundraw': '🎶',
      'Boomy': '🥁',
      'Krisp': '🔇',
      'Mem': '🧠',
      'Rewind AI': '⏪',
      'Humata AI': '📑'
    };

    // Try to match by exact name first
    if (logoMap[toolName]) return logoMap[toolName];
    
    // Try to match by partial name
    for (const [key, logo] of Object.entries(logoMap)) {
      if (toolName.toLowerCase().includes(key.toLowerCase().replace(' ', ''))) {
        return logo;
      }
    }
    
    // Default logos by category
    const categoryLogos = {
      'Writing & Content': '📝',
      'Image Generation': '🖼️',
      'Video & Audio': '🎬',
      'Code & Development': '💻',
      'Design & Creativity': '🎨',
      'Marketing & SEO': '📈',
      'Education & Learning': '🎓',
      'Productivity & Business': '⚡',
      'Voice & Music': '🎵',
      'Chatbots & Assistants': '🤖',
      'Research & Analytics': '🔬',
      'Data Science': '📊'
    };
    
    return categoryLogos[tool.category] || '🤖';
  };

  // Get tool tags if not provided
  const getToolTags = () => {
    if (tool.tags) return tool.tags;
    
    const tagMap = {
      'Writing & Content': ['writing', 'content', 'ai', 'copywriting'],
      'Image Generation': ['art', 'images', 'ai-art', 'design'],
      'Video & Audio': ['video', 'audio', 'editing', 'production'],
      'Code & Development': ['coding', 'development', 'programming', 'ai-code'],
      'Chatbots & Assistants': ['chat', 'assistant', 'conversation', 'ai-chat'],
      'Design & Creativity': ['design', 'creativity', 'ui-ux', 'graphic'],
      'Marketing & SEO': ['marketing', 'seo', 'analytics', 'advertising'],
      'Education & Learning': ['education', 'learning', 'tutoring', 'knowledge'],
      'Productivity & Business': ['productivity', 'business', 'automation'],
      'Voice & Music': ['voice', 'music', 'audio', 'synthesis'],
      'Research & Analytics': ['research', 'analytics', 'data', 'insights'],
      'Data Science': ['data', 'science', 'ml', 'ai-models']
    };
    
    return tagMap[tool.category] || ['ai', 'tool', 'productivity'];
  };

  return (
    <>
      <div className="tool-card">
        <div className="tool-card-header">
          <div className="tool-logo">
            <span className="tool-logo-icon">{getToolLogo(tool.name)}</span>
          </div>
          <div className="tool-meta">
            <span className="tool-category">{tool.category}</span>
            {tool.subcategory && (
              <span className="tool-subcategory">{tool.subcategory}</span>
            )}
          </div>
          <div className="tool-badges">
            {tool.featured && <span className="badge-featured">⭐ Featured</span>}
            {tool.free ? (
              <span className="badge-free">🆓 Free</span>
            ) : (
              <span className="badge-paid">💰 Paid</span>
            )}
            {tool.popularity >= 8 && <span className="badge-popular">🔥 Popular</span>}
          </div>
        </div>
        
        <div className="tool-card-body">
          <div className="tool-title-section">
            <h3 className="tool-name">{tool.name}</h3>
            <div className="tool-popularity">
              {'★'.repeat(Math.min(5, Math.floor(tool.popularity / 2)))}
              <span className="rating-text">({tool.popularity}/10)</span>
            </div>
          </div>
          
          <p className="tool-description">{tool.description}</p>
          
          {showDetails && (
            <div className="tool-tags">
              {getToolTags().slice(0, 3).map((tag, index) => (
                <span key={index} className="tool-tag">#{tag}</span>
              ))}
            </div>
          )}
        </div>
        
        <div className="tool-card-footer">
          <div className="tool-actions">
            <button 
              className="use-now-btn primary"
              onClick={handleUseNow}
              aria-label={`Use ${tool.name} now`}
            >
              Use Now
            </button>
            <button 
              className="quick-view-btn secondary"
              onClick={handleQuickView}
              aria-label={`Quick view of ${tool.name}`}
            >
              Quick View
            </button>
          </div>
          <div className="tool-access-info">
            <span className="access-badge">
              {tool.free ? 'No login required' : 'Premium tool'}
            </span>
            <span className="access-time">Instant access</span>
          </div>
        </div>
      </div>

      <ToolModal 
        tool={{ ...tool, tags: getToolTags() }}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default ToolCard;