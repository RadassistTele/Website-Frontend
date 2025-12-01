"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import ParticlesComponent from '../components/particles/particles';
import './ContactUs.scss';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      alert('Thank you for your message! We will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 2000);
  };

  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/radassist-teleradiology-services-23baa4390/',
      icon: '/icons/linkedin.svg',
      color: '#0077B5'
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/radassist',
      icon: '/icons/instagram.svg',
      color: '#E4405F'
    },
    {
      name: 'Email',
      url: 'mailto:contact@radassist.com',
      icon: '/icons/email.svg',
      color: '#462700'
    }
  ];

  const companyStats = [
    { number: '500+', label: 'Scans Analyzed Daily' },
    { number: '24/7', label: 'Expert Support' },
    { number: '98%', label: 'Accuracy Rate' },
    { number: '50+', label: 'Healthcare Partners' }
  ];

  return (
    <div className="contact-page">
      <div className="particles-bg">
        <ParticlesComponent id="contact-particles" />
      </div>
      <Navbar />
      
      {/* Hero Section */}
      <section className={`contact-hero ${isVisible ? 'fade-in' : ''}`}>
        <div className="hero-content">
          <h1 className="hero-title">
            Get in <span className="highlight">Touch</span>
          </h1>
          <p className="hero-subtitle">
            Ready to revolutionize your radiology workflow? Let&apos;s start a conversation.
          </p>
          <div className="scroll-indicator">
            <div className="scroll-arrow"></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-elements">
            <div className="floating-circle circle-1"></div>
            <div className="floating-circle circle-2"></div>
            <div className="floating-circle circle-3"></div>
          </div>
        </div>
      </section>

      {/* About Company Section */}
      <section className="about-company">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <h2 className="section-title">About RadAssist</h2>
              <p className="about-text">
                RadAssist Teleradiology is a leading provider of expert medical imaging interpretations, 
                specializing in CT, MRI, and X-ray reporting. Our team of board-certified radiologists 
                ensures consistent accuracy and provides round-the-clock availability to healthcare 
                facilities worldwide.
              </p>
              <p className="about-text">
                With cutting-edge technology and a commitment to excellence, we help healthcare providers 
                deliver faster, more accurate diagnoses, ultimately improving patient outcomes and 
                streamlining clinical workflows.
              </p>
              <div className="stats-grid">
                {companyStats.map((stat, index) => (
                  <div key={index} className="stat-item">
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="about-visual">
              <div className="medical-icon">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50" cy="50" r="45" stroke="#462700" strokeWidth="2" fill="none"/>
                  <path d="M30 50L45 65L70 35" stroke="#462700" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="50" cy="50" r="20" stroke="#462700" strokeWidth="1" fill="none" opacity="0.5"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form and Info Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-container">
              <h2 className="form-title">Send us a Message</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your Email"
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Subject"
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Your Message"
                    required
                    className="form-textarea"
                    rows={5}
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="spinner"></div>
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="contact-info">
              <h2 className="info-title">Connect With Us</h2>
              
              <div className="contact-methods">
                <div className="contact-item">
                  <div className="contact-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </div>
                  <div className="contact-details">
                    <h3>Office Location</h3>
                    <p>Coming Soon<br />Global Reach, Local Presence</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                  </div>
                  <div className="contact-details">
                    <h3>Email Us</h3>
                    <p>contact@radassist.com<br />support@radassist.com</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                    </svg>
                  </div>
                  <div className="contact-details">
                    <h3>Call Us</h3>
                    <p>24/7 Support Available<br />+1 (555) RADIOLOGY</p>
                  </div>
                </div>
              </div>

              <div className="social-section">
                <h3 className="social-title">Follow Us</h3>
                <div className="social-links">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      style={{ '--hover-color': link.color } as React.CSSProperties}
                    >
                      <div className="social-icon">
                        <Image 
                          src={link.icon} 
                          alt={link.name} 
                          width={24} 
                          height={24} 
                        />
                      </div>
                      <span>{link.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="working-hours">
                <h3>Working Hours</h3>
                <div className="hours-list">
                  <div className="hours-item">
                    <span>Radiology Reports</span>
                    <span>24/7</span>
                  </div>
                  <div className="hours-item">
                    <span>Customer Support</span>
                    <span>24/7</span>
                  </div>
                  <div className="hours-item">
                    <span>Business Inquiries</span>
                    <span>Mon - Fri, 9AM - 6PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Join hundreds of healthcare facilities worldwide who trust RadAssist for their teleradiology needs.</p>
            <Link href="/join-us" className="cta-button">
              Start Your Journey
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactUs;