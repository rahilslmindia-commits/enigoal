import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./BusinessFunding.css";
import {
  Building,
  DollarSign,
  FileText,
  Award,
  Megaphone,
  TrendingUp,
  Shield,
  CheckCircle,
  ArrowRight,
  ChevronRight,
  Target,
  Users,
  Clock,
  Zap,
  Star,
  PieChart,
  Briefcase,
  FileCheck,
  Calculator,
  Banknote,
  LineChart,
  Headphones,
} from "lucide-react";

const BusinessFundingPage = () => {
  const navigate = useNavigate();

  const services = [
    { icon: <Building />, title: "Business Incorporation" },
    { icon: <DollarSign />, title: "Funding Assistance" },
    { icon: <FileText />, title: "Registrations" },
    { icon: <Award />, title: "Certifications" },
    { icon: <Megaphone />, title: "Digital Marketing" },
    { icon: <TrendingUp />, title: "Tax Filing" },
    { icon: <Shield />, title: "Compliances" },
  ];

  const fundingTypes = [
    {
      title: "Angel Investment",
      description:
        "Early-stage funding from individual investors for startups with high growth potential.",
      amount: "₹5L - ₹2Cr",
      timeframe: "1-3 months",
      eligibility: "Innovative idea, strong team, market potential",
    },
    {
      title: "Venture Capital",
      description:
        "Large-scale funding for businesses with proven traction and scalability.",
      amount: "₹2Cr - ₹50Cr",
      timeframe: "3-6 months",
      eligibility: "Strong revenue, growth metrics, scalable model",
    },
    {
      title: "Bank Loans",
      description:
        "Traditional financing with flexible repayment options for established businesses.",
      amount: "₹10L - ₹10Cr",
      timeframe: "2-4 weeks",
      eligibility: "Good credit score, collateral, business vintage",
    },
    {
      title: "Government Schemes",
      description:
        "Subsidized funding through various government initiatives for MSMEs.",
      amount: "₹10L - ₹5Cr",
      timeframe: "1-2 months",
      eligibility: "MSME registration, business plan, compliance",
    },
  ];

  const incorporationServices = [
    "Private Ltd Registration",
    "LLP Registration",
    "Proprietorship Setup",
    "Company Name Approval",
    "Partnership Deed",
    "Startup India Registration",
    "Import Export Code",
    "MSME Registration",
  ];

  const processSteps = [
    {
      step: "01",
      title: "Assessment",
      description:
        "We analyze your business needs, funding requirements, and eligibility criteria.",
      icon: <Calculator />,
    },
    {
      step: "02",
      title: "Documentation",
      description:
        "Our experts prepare all required documents and create a compelling proposal.",
      icon: <FileCheck />,
    },
    {
      step: "03",
      title: "Application",
      description:
        "We submit applications to multiple funding sources for maximum success rate.",
      icon: <Banknote />,
    },
    {
      step: "04",
      title: "Follow-up",
      description:
        "Continuous follow-up and negotiation until funding is secured.",
      icon: <Headphones />,
    },
  ];

  const stats = [
    { value: "500+", label: "Businesses Funded" },
    { value: "₹53Cr+", label: "Total Funding Secured" },
    { value: "95%", label: "Success Rate" },
    { value: "24hr", label: "Average Response Time" },
  ];

  return (
    <div className="business-funding-page">
      <Navbar />

      {/* Hero Section */}
      <section className="funding-hero" style={{ paddingTop: "100px" }}>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Comprehensive{" "}
              <span className="highlight">Business Solutions</span>
            </h1>
            <p className="hero-description">
              From business incorporation to scaling operations, we provide
              end-to-end solutions tailored to your unique requirements and
              growth objectives.
            </p>

            <div className="hero-stats">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="hero-stat"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <h3 className="stat-value">{stat.value}</h3>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-overview">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Our <span className="highlight">Comprehensive Services</span>
            </h2>
            <p className="section-subtitle">
              One-stop solution for all your business needs. From incorporation
              to scaling, we've got you covered at every step.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div
                key={index}
                className="service-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">
                  Complete support and guidance for{" "}
                  {service.title.toLowerCase()} services
                </p>
                <button className="service-button">
                  Learn More <ChevronRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Incorporation Section */}
      <section className="incorporation-section">
        <div className="container">
          <div className="incorporation-header">
            <div className="header-content">
              <Building className="section-icon" />
              <div>
                <h2 className="section-title">Business Incorporation</h2>
                <p className="section-subtitle">
                  Professional solutions tailored to your business needs
                </p>
              </div>
            </div>
          </div>

          <div className="incorporation-grid">
            {incorporationServices.map((service, index) => (
              <div
                key={index}
                className="incorporation-service"
                data-aos="fade-up"
                data-aos-delay={index * 50}
              >
                <CheckCircle size={20} className="check-icon" />
                <span>{service}</span>
              </div>
            ))}
          </div>

          <div className="incorporation-cta">
            <button className="cta-button" onClick={() => navigate("/contact")}>
              Get Started with Business Incorporation
              <ArrowRight size={20} />
            </button>
            <p className="cta-note">
              Complete registration in 7-15 working days
            </p>
          </div>
        </div>
      </section>

      {/* Funding Types Section */}
      <section className="funding-types">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Types of <span className="highlight">Business Funding</span>
            </h2>
            <p className="section-subtitle">
              Choose from various funding options based on your business stage
              and requirements
            </p>
          </div>

          <div className="funding-grid">
            {fundingTypes.map((type, index) => (
              <div
                key={index}
                className="funding-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="funding-header">
                  <div className="funding-icon">
                    {index === 0 ? (
                      <Star />
                    ) : index === 1 ? (
                      <LineChart />
                    ) : index === 2 ? (
                      <Banknote />
                    ) : (
                      <Building />
                    )}
                  </div>
                  <h3 className="funding-title">{type.title}</h3>
                </div>

                <p className="funding-description">{type.description}</p>

                <div className="funding-details">
                  <div className="detail-item">
                    <span className="detail-label">Funding Range</span>
                    <span className="detail-value">{type.amount}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Processing Time</span>
                    <span className="detail-value">{type.timeframe}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Eligibility</span>
                    <span className="detail-value eligibility">
                      {type.eligibility}
                    </span>
                  </div>
                </div>

                <button className="funding-button">
                  Check Eligibility
                  <ChevronRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Our <span className="highlight">Funding Process</span>
            </h2>
            <p className="section-subtitle">
              A streamlined 4-step process to secure funding for your business
            </p>
          </div>

          <div className="process-timeline">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="process-step"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="step-marker">
                  <div className="step-number">{step.step}</div>
                  <div className="step-icon">{step.icon}</div>
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Why Choose{" "}
              <span className="highlight">Our Funding Services?</span>
            </h2>
            <p className="section-subtitle">
              We combine expertise, technology, and personalized service for
              maximum funding success
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-box" data-aos="fade-up">
              <div className="feature-icon">
                <Target />
              </div>
              <h3>Higher Success Rate</h3>
              <p>
                95% success rate in securing funding through our network of 100+
                investors and banks
              </p>
            </div>
            <div
              className="feature-box"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="feature-icon">
                <Clock />
              </div>
              <h3>Faster Processing</h3>
              <p>
                Average funding approval in 15-30 days, compared to 60-90 days
                industry standard
              </p>
            </div>
            <div
              className="feature-box"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="feature-icon">
                <PieChart />
              </div>
              <h3>Multiple Options</h3>
              <p>
                Access to various funding sources including banks, investors,
                and government schemes
              </p>
            </div>
            <div
              className="feature-box"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <div className="feature-icon">
                <Zap />
              </div>
              <h3>Expert Guidance</h3>
              <p>
                Seasoned professionals with 10+ years experience in business
                funding and finance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="funding-cta">
        <div className="container">
          <div className="cta-content" data-aos="zoom-in">
            <div className="cta-text">
              <h2 className="cta-title">Ready to Fuel Your Business Growth?</h2>
              <p className="cta-subtitle">
                Get expert guidance and secure funding for your business. Join
                500+ successful entrepreneurs who transformed their businesses
                with us.
              </p>
            </div>
            <div className="cta-buttons">
              <button
                className="primary-button"
                onClick={() => navigate("/contact")}
              >
                <Briefcase size={20} />
                <span>Get Free Consultation</span>
                <ArrowRight size={18} />
              </button>
              <button
                className="secondary-button"
                onClick={() => navigate("/success-stories")}
              >
                <Users size={20} />
                <span>View Success Stories</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BusinessFundingPage;
