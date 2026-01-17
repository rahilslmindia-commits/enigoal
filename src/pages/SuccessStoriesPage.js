import React, { useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import "./SuccessStoriesPage.css";
import {
  Star,
  TrendingUp,
  Users,
  Award,
  Quote,
  ArrowRight,
  CheckCircle,
  Target,
  DollarSign,
  Heart,
} from "lucide-react";
import Footer from "../components/Footer/Footer";

const SuccessStoriesPage = () => {
  const [activeStory, setActiveStory] = useState(0);

  const stories = [
    {
      id: 1,
      title: "NextGen Tech Labs",
      category: "Technology",
      employees: "45 Employees",
      founder: "Founded by Arjun Mehta",
      funding: "₹1.5 Cr",
      growth: "300%",
      teamSize: "45",
      description:
        "From a small startup idea to a thriving tech company, Enigoal helped us secure Series A funding and navigate complex compliance requirements. Their expertise was instrumental in our growth.",
      achievements: [
        "Series A Funding Secured",
        "Team scaled from 5 to 45",
        "Revenue grew 200% YoY",
        "Expanded to 2 offices",
      ],
      color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      icon: "💻",
    },
    {
      id: 2,
      title: "MediCure Health",
      category: "HealthCare",
      employees: "30 Employees",
      founder: "Founded by Priya Krishnan",
      funding: "₹1.8 Cr",
      growth: "200%",
      teamSize: "30",
      description:
        "MediCure Solutions started by supplying affordable diagnostic machines to small hospitals. With Enigoal support, they scaled operations, reached 200% growth, and expanded their product line.",
      achievements: [
        "Government Grant Approved",
        "Organic Certification",
        "Supply chain to 50+ stores",
        "Export license obtained",
      ],
      color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      icon: "🏥",
    },
    {
      id: 3,
      title: "ShieldPro Tarpaulins",
      category: "Manufacturing",
      employees: "60 Employees",
      founder: "Founded by Mahesh Rathi",
      funding: "₹70 Lakhs",
      growth: "300%",
      teamSize: "60",
      description:
        "ShieldPro Tarpaulins started with a small unit producing waterproof covers. With the right funding and compliance support, they scaled into industrial-grade tarpaulin manufacturing.",
      achievements: [
        "Supplied products to 50+ businesses",
        "Expanded into logistics and construction",
        "Team scaled from 12 to 85 employees",
        "ISO 9001 certification",
      ],
      color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      icon: "🏭",
    },
  ];

  const testimonials = [
    {
      name: "Sneha Rao",
      role: "Co-Founder, AgroNova Tech",
      quote:
        "Their support helped us expand rapidly into rural markets. The entire process was smooth and efficient.",
      avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      name: "Rohan Mehta",
      role: "Managing Director, BuildSmart Infra",
      quote:
        "We were able to secure the right funding at the right time, which fueled our large-scale projects across cities.",
      avatar: "https://randomuser.me/api/portraits/men/75.jpg",
    },
    {
      name: "Priya Sharma",
      role: "Founder, EcoNest Living",
      quote:
        "With their guidance, we scaled our eco-friendly product line and gained recognition in the green business community.",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
  ];

  const stats = [
    { icon: <Star />, value: "95%", label: "Success Rate" },
    { icon: <DollarSign />, value: "₹53+ Cr", label: "Total Funding" },
    { icon: <Users />, value: "500+", label: "Happy Clients" },
    { icon: <TrendingUp />, value: "250%", label: "Avg. Growth" },
  ];

  return (
    <div className="success-stories-page">
      <Navbar />

      {/* Hero Section */}
      <section className="success-hero" style={{ paddingTop: "100px" }}>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="title-highlight">Real Stories</span> of Business
              Success
            </h1>
            <p className="hero-subtitle">
              Discover how we've helped entrepreneurs transform their dreams
              into thriving businesses. These stories showcase the power of
              expert guidance and strategic funding.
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
                  <div className="stat-icon">{stat.icon}</div>
                  <h3 className="stat-value">{stat.value}</h3>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="featured-stories">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <span className="title-decoration">Featured</span> Success Stories
            </h2>
            <p className="section-subtitle">
              Each story represents months of dedicated partnership and
              strategic guidance that led to exceptional business outcomes.
            </p>
          </div>

          {/* Story Cards */}
          <div className="stories-grid">
            {stories.map((story, index) => (
              <div
                key={story.id}
                className={`story-card ${activeStory === index ? "active" : ""}`}
                onMouseEnter={() => setActiveStory(index)}
                data-aos="fade-up"
                data-aos-delay={index * 200}
              >
                <div className="story-header">
                  <div
                    className="story-icon"
                    style={{ background: story.color }}
                  >
                    {story.icon}
                  </div>
                  <div className="story-title-section">
                    <h3 className="story-title">{story.title}</h3>
                    <div className="story-meta">
                      <span className="story-category">{story.category}</span>
                      <span className="story-dot">•</span>
                      <span className="story-employees">{story.employees}</span>
                    </div>
                  </div>
                </div>

                <div className="story-details">
                  <p className="story-founder">{story.founder}</p>

                  <div className="story-stats">
                    <div className="stat-item">
                      <span className="stat-label">Funding Secured</span>
                      <span className="stat-value">{story.funding}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Growth Rate</span>
                      <span className="stat-value">{story.growth}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Team Size</span>
                      <span className="stat-value">{story.teamSize}</span>
                    </div>
                  </div>

                  <p className="story-description">{story.description}</p>

                  <div className="story-achievements">
                    <h4 className="achievements-title">
                      <CheckCircle size={18} /> Key Achievements:
                    </h4>
                    <ul className="achievements-list">
                      {story.achievements.map((achievement, idx) => (
                        <li key={idx} className="achievement-item">
                          <span className="achievement-marker">✓</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              <Quote size={32} className="quote-icon" />
              What Our Clients Say
            </h2>
            <p className="section-subtitle">
              Hear directly from the entrepreneurs who've experienced our
              transformative support.
            </p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="testimonial-card"
                data-aos="zoom-in"
                data-aos-delay={index * 200}
              >
                <div className="testimonial-content">
                  <div className="quote-mark">"</div>
                  <p className="testimonial-quote">{testimonial.quote}</p>
                </div>
                <div className="testimonial-author">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="author-avatar"
                  />
                  <div className="author-info">
                    <h4 className="author-name">{testimonial.name}</h4>
                    <p className="author-role">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content" data-aos="fade-up">
            <h2 className="cta-title">Ready to Write Your Success Story?</h2>
            <p className="cta-subtitle">
              Join the growing community of successful entrepreneurs who've
              transformed their businesses with our expert guidance and funding
              support.
            </p>

            <div className="cta-stats">
              <div className="cta-stat">
                <Target size={24} />
                <span>500+ Businesses Transformed</span>
              </div>
              <div className="cta-stat">
                <Award size={24} />
                <span>95% Success Rate</span>
              </div>
              <div className="cta-stat">
                <Heart size={24} />
                <span>98% Client Satisfaction</span>
              </div>
            </div>

            <button
              className="cta-button"
              onClick={() => (window.location.href = "/contact")}
            >
              Start Your Journey
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="stories-footer">
        <div className="container">
          <p>
            © 2026 Enigoal. All rights reserved. Success stories are based on
            actual client experiences.
          </p>
        </div>
      </footer> */}

      <Footer />
    </div>
  );
};

export default SuccessStoriesPage;
