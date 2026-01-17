import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Free AI Hub</h3>
            <p>Your gateway to free AI tools. No barriers, no subscriptions, no sign-ups required.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/categories">All Tools</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Categories</h4>
            <ul>
              <li><Link to="/categories?category=Writing">Writing Tools</Link></li>
              <li><Link to="/categories?category=Image%20Generation">Image AI</Link></li>
              <li><Link to="/categories?category=Coding">Coding Assistants</Link></li>
              <li><Link to="/categories?category=Productivity">Productivity</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Our Mission</h4>
            <p>Democratizing AI access for everyone. Free, open, and barrier-free.</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© {currentYear} Free AI Hub. All rights reserved.</p>
          <p>All tools are third-party services. We just help you discover them.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;