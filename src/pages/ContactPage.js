import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import "./ContactPage.css";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  Users,
  Award,
  Calendar,
  MessageSquare,
  Send,
  ArrowRight,
  Shield,
  Zap,
  Target,
  Headphones,
  MessageCircle,  
  Star,
  TrendingUp,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Footer from "../components/Footer/Footer";

const ContactPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    companyName: "",
    registrationStatus: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Our team will contact you within 24 hours.");
    setFormData({
      fullName: "",
      email: "",
      mobile: "",
      companyName: "",
      registrationStatus: "",
      message: "",
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const stats = [
    { icon: <Users />, value: "500+", label: "Happy Clients" },
    { icon: <Zap />, value: "24hr", label: "Response Time" },
    { icon: <Award />, value: "95%", label: "Success Rate" },
    { icon: <Calendar />, value: "10+", label: "Years Experience" },
  ];

  const contactMethods = [
    {
      icon: <Phone />,
      title: "Call Us",
      detail: "+91 7624035002",
      description: "Mon - Sat, 9 AM - 7 PM",
      color: "#667eea",
    },
    {
      icon: <Mail />,
      title: "Email Us",
      detail: "lmindiaservice@gmail.com",
      description: "Response within 24 hours",
      color: "#f093fb",
    },
    {
      icon: <MapPin />,
      title: "Visit Us",
      detail: "329 Siddhi Vinayak Arcade, Vasna Rd, Parvinnagar, Gupta Nagar",
      description: "Vasna, Ahmedabad, Gujarat 380007",
      color: "#4facfe",
    },
    {
      icon: <Clock />,
      title: "Working Hours",
      detail: "Mon - Fri: 9:00 AM - 7:00 PM",
      description: "Sat: 10:00 AM - 5:00 PM",
      color: "#43e97b",
    },
  ];

  const benefits = [
    {
      icon: <Headphones />,
      title: "Free Expert Consultation",
      description:
        "Get personalized advice from our experienced team without any cost.",
    },
    {
      icon: <Target />,
      title: "Tailored Solutions",
      description:
        "Every business is unique. We create customized strategies for your specific needs.",
    },
    {
      icon: <Zap />,
      title: "Quick Response",
      description:
        "We respond to all inquiries within 24 hours with detailed information.",
    },
    {
      icon: <CheckCircle />,
      title: "End-to-End Support",
      description:
        "From initial consultation to project completion, we're with you every step.",
    },
  ];

  return (
    <div className="contact-page">
      <Navbar />

      {/* Hero Section */}
      <section className="contact-hero" style={{ paddingTop: "100px" }}>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Let's Start Your{" "}
              <span className="title-highlight">Success Journey</span>
            </h1>
            <p className="hero-subtitle">
              Whether you need funding assistance, business setup, or compliance
              guidance - our expert team is here to help you every step of the
              way.
            </p>

            {/* Stats Grid */}
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="stat-card"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div
                    className="stat-icon"
                    style={{ background: `rgba(${index * 60}, 126, 234, 0.1)` }}
                  >
                    {stat.icon}
                  </div>
                  <h3 className="stat-value">{stat.value}</h3>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="contact-main">
        <div className="container">
          <div className="contact-grid">
            {/* Left Column - Contact Methods */}
            <div className="contact-left">
              <div className="section-card">
                <h2 className="section-title">
                  <MessageSquare className="title-icon" />
                  Multiple Ways to Reach Us
                </h2>
                <p className="section-subtitle">
                  Choose the most convenient way to connect with our team. We're
                  committed to providing quick and personalized support.
                </p>

                <div className="contact-methods">
                  {contactMethods.map((method, index) => (
                    <div
                      key={index}
                      className="contact-method"
                      data-aos="fade-up"
                      data-aos-delay={index * 100}
                    >
                      <div
                        className="method-icon"
                        style={{ background: method.color }}
                      >
                        {method.icon}
                      </div>
                      <div className="method-content">
                        <h4 className="method-title">{method.title}</h4>
                        <p className="method-detail">{method.detail}</p>
                        <p className="method-description">
                          {method.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Urgent Help Section */}
                <div className="urgent-help" data-aos="fade-up">
                  <div className="urgent-header">
                    <Zap className="urgent-icon" />
                    <h3>Need Urgent Help?</h3>
                  </div>
                  <p className="urgent-text">
                    For urgent funding opportunities or time-sensitive
                    compliance requirements, call our emergency helpline.
                  </p>
                  <a href="tel:+917624035002" className="urgent-phone">
                    <Phone size={20} />
                    <span>Call Now: +91 7624035002</span>
                  </a>

                  <div className="office-hours">
                    <h4>Office Hours</h4>
                    <div className="hours-grid">
                      <div className="hour-item">
                        <span className="day">Monday - Saturday</span>
                        <span className="time">10:00 AM - 6:30 PM</span>
                      </div>
                      <div className="hour-item">
                        <span className="day">Saturday</span>
                        <span className="time">10:00 AM - 6:00 PM</span>
                      </div>
                      <div className="hour-item">
                        <span className="day">Sunday</span>
                        <span className="time">Closed</span>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp Section */}
                  <div className="whatsapp-section">
                    <div className="whatsapp-header">
                      <MessageCircle className="whatsapp-icon" />
                      <div>
                        <h4>Prefer WhatsApp? Let's Chat!</h4>
                          <a
                href="https://whatsapp.com/channel/0029Vb7dNva2975Ark5OJ60s"
                target="_blank"
                rel="noreferrer"
                className="whatsapp"
              > 
              </a>
                        <p>Get instant answers and quick consultation</p>
                      </div>
                    </div>
                    <a
                                    href="https://whatsapp.com/channel/0029Vb7dNva2975Ark5OJ60s"

                      target="_blank"
                      rel="noopener noreferrer"
                      className="whatsapp-button"
                    >
                      <MessageCircle size={20} />
                      <span>Chat on WhatsApp</span>
                      <ArrowRight size={16} />
                    </a>
                    {/* <FaWhatsapp className="whatsapp-icon" /> */}
                      {/* <a
                href="https://whatsapp.com/channel/0029Vb7dNva2975Ark5OJ60s"
                target="_blank"
                rel="noreferrer"
                className="whatsapp"
              >
                WhatsApp
              </a> */}
                 
                  </div>
                </div>
              </div>

              {/* Benefits Section */}
              <div className="benefits-section" data-aos="fade-up">
                <h2 className="section-title">
                  <Star className="title-icon" />
                  Why Reach Out to Us?
                </h2>
                <div className="benefits-grid">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="benefit-card">
                      <div className="benefit-icon">{benefit.icon}</div>
                      <h4 className="benefit-title">{benefit.title}</h4>
                      <p className="benefit-description">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="contact-right">
              <div className="form-container" data-aos="fade-left">
                <div className="form-header">
                  <h2 className="form-title">Send Us a Message</h2>
                  <p className="form-subtitle">
                    Ready to Get Started? Fill out the form below and our
                    experts will reach out to you within 24 hours.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="contact-form">
                  {/* Full Name */}
                  <div className="form-group">
                    <label className="form-label">
                      Full Name <span className="required">*</span>
                    </label>
                    <div className="input-with-icon">
                      <Users size={20} className="input-icon" />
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

                  {/* Email */}
                  <div className="form-group">
                    <label className="form-label">
                      Email Address <span className="required">*</span>
                    </label>
                    <div className="input-with-icon">
                      <Mail size={20} className="input-icon" />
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

                  {/* Mobile */}
                  <div className="form-group">
                    <label className="form-label">
                      Mobile Number <span className="required">*</span>
                    </label>
                    <div className="input-with-icon">
                      <Phone size={20} className="input-icon" />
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

                  {/* Company Name */}
                  <div className="form-group">
                    <label className="form-label">Company Name</label>
                    <div className="input-with-icon">
                      <TrendingUp size={20} className="input-icon" />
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

                  {/* Registration Status */}
                  <div className="form-group">
                    <label className="form-label">
                      Company Registration Status
                    </label>
                    <div className="input-with-icon">
                      <CheckCircle size={20} className="input-icon" />
                      <select
                        name="registrationStatus"
                        value={formData.registrationStatus}
                        onChange={handleChange}
                        className="form-input"
                      >
                        <option value="">Select registration status</option>
                        <option value="registered">Registered</option>
                        <option value="unregistered">Unregistered</option>
                        <option value="in-progress">
                          Registration in Progress
                        </option>
                        <option value="planning">Planning to Register</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="form-group">
                    <label className="form-label">Your Message</label>
                    <div className="input-with-icon">
                      <MessageSquare
                        size={20}
                        className="input-icon textarea-icon"
                      />
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your requirements, funding needs, or any questions you have..."
                        className="form-input form-textarea"
                        rows="5"
                      />
                    </div>
                  </div>

                  {/* Security Note */}
                  <div className="security-note">
                    <Shield size={16} />
                    <span>
                      Your information is secure and will be used only for
                      consultation purposes.
                    </span>
                  </div>

                  {/* Submit Button */}
                  <button type="submit" className="submit-button">
                    <Send size={20} />
                    <span>Send Message</span>
                  </button>

                </form>
              </div>
            </div>
          </div>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '30px',
            margin: '20px 0'
          }}>
            <img
              src={require('../assets/Image/Goverment.png')}
              alt="Government partnership and recognition logos"
              style={{ 
                height: '300px',
                objectFit: 'contain'
              }}
            />
            <img
              src={require('../assets/Image/Management.jpg')}
              alt="Professional business management team"
              style={{ 
                height: '300px',
                objectFit: 'contain'
              }}
            />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="contact-cta">
        <div className="container">
          <div className="cta-content" data-aos="zoom-in">
            <h2 className="cta-title">Ready to Transform Your Business?</h2>
            <p className="cta-subtitle">
              Join thousands of successful entrepreneurs who started their
              journey with Enigoal. Take the first step towards your business
              success today.
            </p>
            <button
              className="cta-button"
              onClick={() => navigate("/success-stories")}
            >
              View Success Stories
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;