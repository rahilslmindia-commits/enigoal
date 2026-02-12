import React, { useState } from "react";
import "./Custom.css";
import { Send, MessageSquare, User, Building, Mail, Phone } from "lucide-react";

const CustomInputForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    mobile: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Thank you! Our team will contact you shortly.");

    // Reset form
    setFormData({
      fullName: "",
      companyName: "",
      email: "",
      mobile: "",
      message: "",
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const benefits = [
    "Free consultation & requirement analysis",
    "Expert guidance from industry professionals",
    "End-to-end support until completion",
    "24/7 customer support & assistance",
  ];

  return (
    <div className="contact-form-container">
      <div className="contact-form-wrapper">
        {/* Left Column - Content */}
        <div className="form-left">
          <div className="form-header">
            <h2 className="form-title">
              Ready to Transform Your Business Dreams?
            </h2>
            <p className="form-subtitle">
              Whether you need business setup, compliance, or digital marketing
              – our expert team is just a message away. Let's fuel your success
              journey together.
            </p>
          </div>

          <div className="benefits-section">
            <h3 className="benefits-title">Why Choose Us:</h3>
            <ul className="benefits-list">
              {benefits.map((benefit, index) => (
                <li key={index} className="benefit-item">
                  <div className="benefit-check">✓</div>
                  <span className="benefit-text">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="contact-info">
            <div className="contact-item">
              <MessageSquare size={20} />
              <span>Quick response within 24 hours</span>
            </div>
            <div className="contact-item">
              <User size={20} />
              <span>Personalized business solutions</span>
            </div>
            <div className="contact-item">
              <Building size={20} />
              <span>10+ years of industry experience</span>
            </div>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="form-right">
          <form onSubmit={handleSubmit} className="contact-form">
            {/* Full Name */}
            <div className="form-group">
              <label className="form-label">
                Full Name <span className="required">*</span>
              </label>
              <div className="input-with-icon">
                <User size={18} className="input-icon" />
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="form-input"
                  required
                />
              </div>
            </div>

            {/* Company Name */}
            <div className="form-group">
              <label className="form-label">Company Name</label>
              <div className="input-with-icon">
                <Building size={18} className="input-icon" />
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Your company name (if any)"
                  className="form-input"
                />
              </div>
            </div>

            {/* Email and Mobile in Row */}
            <div className="form-row">
              <div className="form-group half-width">
                <label className="form-label">
                  Email Address <span className="required">*</span>
                </label>
                <div className="input-with-icon">
                  <Mail size={18} className="input-icon" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="lmindiaservice@gmail.com"
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group half-width">
                <label className="form-label">
                  Mobile Number <span className="required">*</span>
                </label>
                <div className="input-with-icon">
                  <Phone size={18} className="input-icon" />
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="+91 7624035002"
                    className="form-input"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="form-group">
              <label className="form-label">Your Message</label>
              <div className="input-with-icon">
                <MessageSquare size={18} className="input-icon textarea-icon" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your requirements..."
                  className="form-input form-textarea"
                  rows="4"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button type="submit" className="submit-button">
              <Send size={18} />
              <span>Send Message</span>
            </button>

            {/* Note */}
            <div className="form-note">
              <p>
                By submitting this form, you agree to our Privacy Policy. We'll
                never share your information.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CustomInputForm;
