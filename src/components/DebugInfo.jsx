import React from 'react';

const DebugInfo = ({ tools }) => {
  const categoryCounts = {};
  tools.forEach(tool => {
    categoryCounts[tool.category] = (categoryCounts[tool.category] || 0) + 1;
  });

  return (
    <div className="debug-info" style={{ 
      background: '#f0f0f0', 
      padding: '20px', 
      margin: '20px 0',
      borderRadius: '8px',
      fontSize: '14px'
    }}>
      <h3>Debug Info - Tool Categories</h3>
      <p>Total Tools: {tools.length}</p>
      <div>
        <strong>Categories with tools:</strong>
        <ul>
          {Object.entries(categoryCounts).map(([category, count]) => (
            <li key={category}>
              {category}: {count} tools
            </li>
          ))}
        </ul>
      </div>
      <div>
        <strong>Sample of tools:</strong>
        <ul>
          {tools.slice(0, 10).map(tool => (
            <li key={tool.id}>
              {tool.name} - {tool.category}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DebugInfo;