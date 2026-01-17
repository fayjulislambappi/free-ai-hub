import React from 'react';

const About = () => {
  return (
    <div className="about-page">
      <div className="container">
        <div className="about-header">
          <h1>About Free AI Hub</h1>
          <p className="tagline">Democratizing AI Access for Everyone</p>
        </div>

        <div className="about-content">
          <section className="mission-section">
            <h2>Our Mission</h2>
            <p>
              Free AI Hub was born from a simple idea: <strong>AI should be accessible to everyone</strong>, 
              regardless of technical expertise, financial resources, or geographical location.
            </p>
            <p>
              We believe that artificial intelligence has the potential to revolutionize how we work, 
              learn, and create. However, many AI tools are hidden behind paywalls, complex sign-up 
              processes, or are simply difficult to discover.
            </p>
          </section>

          <section className="principles-section">
            <h2>Our Core Principles</h2>
            <div className="principles-grid">
              <div className="principle-card">
                <h3>🆓 Free Access</h3>
                <p>Every tool we feature is completely free to use. No hidden costs, no trials, no subscriptions.</p>
              </div>
              <div className="principle-card">
                <h3>🚫 No Barriers</h3>
                <p>No sign-ups, no registrations, no email collections. Instant access to all tools.</p>
              </div>
              <div className="principle-card">
                <h3>🌍 Open Discovery</h3>
                <p>Curating the best free AI tools from across the web in one easily searchable platform.</p>
              </div>
              <div className="principle-card">
                <h3>⚡ Instant Use</h3>
                <p>Click "Use Now" and you're immediately using the AI tool. No waiting, no setup.</p>
              </div>
            </div>
          </section>

          <section className="team-section">
            <h2>Who We Are</h2>
            <p>
              We're a team of AI enthusiasts, developers, and designers who believe in the power 
              of technology to create positive change. Our backgrounds range from machine learning 
              research to web development and user experience design.
            </p>
            <p>
              Our diverse expertise allows us to carefully evaluate and curate AI tools that are 
              not only powerful but also user-friendly and genuinely useful for real-world applications.
            </p>
          </section>

          <section className="community-section">
            <h2>Join Our Community</h2>
            <p>
              While Free AI Hub doesn't require accounts to use tools, we're building a community 
              of AI enthusiasts who share discoveries, tips, and feedback.
            </p>
            <div className="community-links">
              <button className="community-btn" onClick={() => window.open('https://github.com', '_blank')}>
                GitHub
              </button>
              <button className="community-btn" onClick={() => window.open('https://twitter.com', '_blank')}>
                Twitter
              </button>
              <button className="community-btn" onClick={() => window.open('https://discord.com', '_blank')}>
                Discord
              </button>
            </div>
          </section>

          <section className="disclaimer-section">
            <h3>Important Disclaimer</h3>
            <p>
              Free AI Hub is a discovery platform. We do not create or host any of the AI tools 
              listed on our site. All tools are third-party services, and we encourage users to 
              review each tool's privacy policy and terms of service before use.
            </p>
            <p>
              We strive to keep our listings accurate and up-to-date, but tool availability and 
              features may change without notice.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;