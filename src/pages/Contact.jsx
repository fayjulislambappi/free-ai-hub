import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 3000);
  };

  const faqs = [
    {
      question: "Can I submit a tool to be listed?",
      answer: "Yes! We welcome submissions of free AI tools. Please contact us with the tool's details and URL."
    },
    {
      question: "Do you store user data?",
      answer: "No. Free AI Hub doesn't require accounts, and we don't store any personal data from visitors."
    },
    {
      question: "How often is the tool list updated?",
      answer: "We update our listings weekly to add new tools and remove ones that are no longer free or available."
    },
    {
      question: "Can I use Free AI Hub on mobile?",
      answer: "Absolutely! Our website is fully responsive and works perfectly on all devices."
    }
  ];

  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="contact-page">
      <div className="container">
        <div className="contact-header">
          <h1>Contact Us</h1>
          <p>Have questions, suggestions, or found a bug? We'd love to hear from you.</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <section className="contact-methods">
              <h2>Get in Touch</h2>
              <div className="method-cards">
                <div className="method-card">
                  <div className="method-icon">📧</div>
                  <h3>Email</h3>
                  <p>contact@freeaihub.com</p>
                  <small>Response within 24 hours</small>
                </div>
                <div className="method-card">
                  <div className="method-icon">🐙</div>
                  <h3>GitHub</h3>
                  <p>github.com/freeaihub</p>
                  <small>Report issues or contribute</small>
                </div>
                <div className="method-card">
                  <div className="method-icon">🐦</div>
                  <h3>Twitter</h3>
                  <p>@freeaihub</p>
                  <small>Latest updates and announcements</small>
                </div>
              </div>
            </section>

            <section className="faq-section">
              <h2>Frequently Asked Questions</h2>
              <div className="faq-list">
                {faqs.map((faq, index) => (
                  <div key={index} className="faq-item">
                    <button 
                      className="faq-question"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={openFaq === index}
                    >
                      {faq.question}
                      <span className="faq-toggle">{openFaq === index ? '−' : '+'}</span>
                    </button>
                    {openFaq === index && (
                      <div className="faq-answer">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="contact-form-section">
            <h2>Send us a Message</h2>
            
            {submitted ? (
              <div className="success-message">
                <h3>🎉 Thank You!</h3>
                <p>Your message has been sent successfully. We'll get back to you soon.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name (Optional)</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email (Optional)</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email (if you'd like a reply)"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a topic</option>
                    <option value="tool-suggestion">Suggest a Tool</option>
                    <option value="bug-report">Report a Bug</option>
                    <option value="feature-request">Feature Request</option>
                    <option value="partnership">Partnership Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your message..."
                    rows="6"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  Send Message
                </button>
                
                <p className="form-note">
                  * Required fields. Note: We never share your information with third parties.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;