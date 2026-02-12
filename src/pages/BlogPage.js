import React, { useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./BlogPage.css";
import { 
  Clock,
  User,
  Calendar,
  TrendingUp,
  BookOpen,
  FileText,
  Shield,
  Megaphone,
  Building,
  Award,
  Mail,
  ArrowRight,
  ChevronRight, 
  Newspaper,
  Users,
  Star,
} from "lucide-react";

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState("All"); 

  const stats = [
    { icon: <FileText />, value: "50+", label: "Expert Articles" },
    { icon: <Users />, value: "10K+", label: "Monthly Readers" },
    { icon: <Clock />, value: "Weekly", label: "New Content" },
    { icon: <Star />, value: "Free", label: "Always" },
  ];

  const blogPosts = [
    {
      id: 1,
      category: "Funding",
      title: "Complete Guide to Startup Funding in India 2025",
      description:
        "Everything you need to know about securing funding for your startup, from angel investors to venture capital.",
      author: "Rajesh Kumar",
      date: "2025-01-15",
      readTime: "8 min read",
      featured: true,
      tag: "Must Read This Week",
    },
    {
      id: 2,
      category: "Incorporation",
      title: "Private Limited Company vs LLP: Which is Right for You?",
      description:
        "A comprehensive comparison of business structures to help you make the right choice for your venture.",
      author: "Priya Sharma",
      date: "2025-01-12",
      readTime: "6 min read",
      featured: false,
    },
    {
      id: 3,
      category: "Compliance",
      title: "New GST Compliance Rules: What Businesses Need to Know",
      description:
        "Stay updated with the latest GST compliance requirements and avoid penalties with our expert guidance.",
      author: "Amit Singh",
      date: "2025-01-10",
      readTime: "5 min read",
      featured: false,
    },
    {
      id: 4,
      category: "Marketing",
      title: "Digital Marketing for Small Businesses: A Beginner's Guide",
      description:
        "Learn how to build your online presence and attract customers with effective digital marketing strategies.",
      author: "Neha Patel",
      date: "2025-01-08",
      readTime: "10 min read",
      featured: false,
    },
    {
      id: 5,
      category: "Government Schemes",
      title: "Government Schemes for MSME: Complete List 2025",
      description:
        "Discover various government schemes and incentives available for micro, small, and medium enterprises.",
      author: "Rajesh Kumar",
      date: "2025-01-05",
      readTime: "7 min read",
      featured: false,
    },
    {
      id: 6,
      category: "Certification",
      title: "ISO Certification: Benefits and Process Explained",
      description:
        "Understand the importance of ISO certification for your business and learn about the certification process.",
      author: "Priya Sharma",
      date: "2025-01-03",
      readTime: "6 min read",
      featured: false,
    },
    {
      id: 7,
      category: "Funding",
      title: "India Venture Capital Report 2025",
      description:
        "Whispers of Spring: Funding winter thaws as India's investment landscape shows signs of revival.",
      author: "Prerna Arya",
      date: "2025-01-15",
      readTime: "4 min read",
      featured: false,
    },
  ];

  // Filter posts based on active category
  const filteredPosts = activeCategory === "All" 
    ? blogPosts 
    : blogPosts.filter((post) => post.category === activeCategory);

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Funding":
        return <TrendingUp size={16} />;
      case "Incorporation":
        return <Building size={16} />;
      case "Compliance":
        return <Shield size={16} />;
      case "Marketing":
        return <Megaphone size={16} />;
      case "Government Schemes":
        return <FileText size={16} />;
      case "Certification":
        return <Award size={16} />;
      default:
        return <FileText size={16} />;
    }
  };

  // Get all unique categories from blogPosts
  const categories = ["All", ...new Set(blogPosts.map(post => post.category))];

  return (
    <div className="blog-page">
      <Navbar />

      {/* Hero Section */}
      <section className="blog-hero" style={{ paddingTop: "100px" }}>
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Latest Business{" "}
                <span className="highlight">Insights & News</span>
              </h1>
              <p className="hero-description">
                Stay ahead with expert insights, industry trends, and practical
                tips for business growth, funding, and compliance.
              </p>
            </div>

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

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="categories-container">
            {categories.map((category) => (
              <button
                key={category}
                className={`category-btn ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {getCategoryIcon(category)}
                <span>{category}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="featured-article">
        <div className="container">
          <div className="section-header">
            <div className="header-left">
              <h2 className="section-title">
                <Newspaper className="title-icon" />
                Featured Article
              </h2>
              <span className="featured-tag">Must Read This Week</span>
            </div>
          </div>

          <div className="featured-card" data-aos="fade-up">
            <div className="featured-content">
              <div className="category-badge">
                {getCategoryIcon("Funding")}
                <span>Funding</span>
              </div>
              <h3 className="featured-title">
                Complete Guide to Startup Funding in India 2025
              </h3>
              <p className="featured-description">
                Everything you need to know about securing funding for your
                startup, from angel investors to venture capital.
              </p>

              <div className="article-meta">
                <div className="meta-item">
                  <User size={14} />
                  <span>Rajesh Kumar</span>
                </div>
                <div className="meta-item">
                  <Calendar size={14} />
                  <span>2025-01-15</span>
                </div>
                <div className="meta-item">
                  <Clock size={14} />
                  <span>8 min read</span>
                </div>
              </div>

              <button className="read-button">
                <BookOpen size={16} />
                <span>Read Full Article</span>
                <ArrowRight size={14} />
              </button>
            </div>
            <div className="featured-image">
              <div className="image-placeholder">
                <TrendingUp size={40} />
                <span>Funding Guide 2025</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Articles */}
      <section className="all-articles">
        <div className="container">
          <h2 className="articles-title">Latest Articles</h2>

          <div className="articles-grid">
            {filteredPosts
              .filter((post) => !post.featured)
              .map((post, index) => (
                <article
                  key={post.id}
                  className="article-card"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="article-header">
                    <div className="article-category">
                      {getCategoryIcon(post.category)}
                      <span>{post.category}</span>
                    </div>
                    <div className="article-date">{post.date}</div>
                  </div>

                  <div className="article-content">
                    <h3 className="article-title">{post.title}</h3>
                    <p className="article-description">{post.description}</p>

                    <div className="article-footer">
                      <div className="article-meta-small">
                        <div className="meta-item-small">
                          <User size={12} />
                          <span>{post.author}</span>
                        </div>
                        <div className="meta-item-small">
                          <Clock size={12} />
                          <span>{post.readTime}</span>
                        </div>
                      </div>

                      <button className="read-more-btn">
                        <span>Read More</span>
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-card" data-aos="fade-up">
            <div className="newsletter-content">
              <h2 className="newsletter-title">
                Stay Updated with Latest Insights
              </h2>
              <p className="newsletter-description">
                Get weekly business tips, funding opportunities, and compliance
                updates delivered straight to your inbox.
              </p>

              <div className="newsletter-form">
                <div className="input-group">
                  <Mail className="email-icon" />
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="email-input"
                  />
                  <button className="subscribe-btn">
                    <span>Subscribe Free</span>
                    <ArrowRight size={16} />
                  </button>
                </div>

                <p className="newsletter-note">
                  📧 No spam, unsubscribe anytime. Join 5,000+ entrepreneurs
                  already subscribed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;