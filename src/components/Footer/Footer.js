import React from "react";
import "./Footer.css";
import { Phone, Mail, MapPin, Heart, ChevronRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Top Section */}
        <div className="footer-top">
          <div className="footer-brand">
            {/* <h2 className="footer-logo">ENIGOAL</h2> */}

            <img
              src={require("../../../src/assets/Image/logo.jpeg")}
              alt="Enigoal Logo"
              style={{
                width: "150px",
                height: "50px",
                objectFit: "contain",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                padding: "10px",
                backgroundColor: "#ffffff",
                border: "2px solid #e0e7ff",
              }}
            />
            <p className="footer-description">
              Your trusted partner for business funding, incorporation, and
              compliance solutions. We fuel your journey to success.
            </p>
            <div className="footer-icons">
              <span className="icon-item">📧</span>
              <span className="icon-item">📱</span>
              <span className="icon-item">📎</span>
            </div>
          </div>

          <div className="footer-links-grid">
            {/* Quick Links */}
            <div className="links-column">
              <h3 className="links-title">Quick Links</h3>
              <ul className="links-list">
                <li>
                  <a href="/" className="footer-link">
                    <ChevronRight size={14} /> Home
                  </a>
                </li>
                <li>
                  <a href="/about" className="footer-link">
                    <ChevronRight size={14} /> About Us
                  </a>
                </li>
                <li>
                  <a href="/business-funding" className="footer-link">
                    <ChevronRight size={14} /> Services
                  </a>
                </li>
                <li>
                  <a href="/success-stories" className="footer-link">
                    <ChevronRight size={14} /> Success Stories
                  </a>
                </li>
                <li>
                  <a href="/contact" className="footer-link">
                    <ChevronRight size={14} /> Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Important Links */}
            <div className="links-column">
              <h3 className="links-title">Important Links</h3>
              <ul className="links-list">
                <li>
                  <a href="/privacy" className="footer-link">
                    <ChevronRight size={14} /> Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" className="footer-link">
                    <ChevronRight size={14} /> Terms & Conditions
                  </a>
                </li>
                <li>
                  <a href="/blog" className="footer-link">
                    <ChevronRight size={14} /> Blog
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="links-column">
              <h3 className="links-title">Contact Info</h3>
              <ul className="contact-list">
                <li className="contact-item">
                  <Phone size={16} className="contact-icon" />
                  <div>
                    <span className="contact-text">+91 7624 035 002</span>
                    <span className="contact-subtext">
                      Mon - Sat, 10 AM - 6 PM
                    </span>
                  </div>
                </li>
                <li className="contact-item">
                  <Mail size={16} className="contact-icon" />
                  <div>
                    <span className="contact-text">contact@enigoal.co.in</span>
                    <span className="contact-subtext">
                      We'll respond within 24hrs
                    </span>
                  </div>
                </li>
                <li className="contact-item">
                  <MapPin size={16} className="contact-icon" />
                  <div>
                    <span className="contact-text">
                      108, H Block-159, VDS business park Near Ginger hotel
                    </span>
                    <span className="contact-subtext">
                      Noida Sector-63 Uttar Pradesh 201302
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>
              © 2026 Enigoal.co. All rights reserved. Built with{" "}
              <Heart size={14} className="heart-icon" /> for entrepreneurs.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
