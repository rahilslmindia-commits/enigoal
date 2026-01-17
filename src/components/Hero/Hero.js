import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero-section">
      <div className="hero-container">
        <h1 className="hero-title">India's #1 Business Funding Platform</h1>
        <p className="hero-subtitle">
          Join thousands of successful entrepreneurs who transformed their
          businesses with Enigoal funding solutions
        </p>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">5000+</span>
            <span className="stat-label">Businesses Funded</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">₹2500 Cr+</span>
            <span className="stat-label">Total Funding</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">98%</span>
            <span className="stat-label">Success Rate</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
