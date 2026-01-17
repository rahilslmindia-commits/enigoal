import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./AboutPage.css";
import {
  Target,
  Eye,
  Award,
  Users,
  CheckCircle,
  Clock,
  Shield,
  Zap,
  TrendingUp,
  ArrowRight,
  Star,
  Briefcase,
  DollarSign,
  Headphones,
  FileCheck,
  FileText,
  Rocket,
} from "lucide-react";
import CustomInputForm from "../components/CustomInputForm/CustomInputForm";

const AboutPage = () => {
  const navigate = useNavigate();

  const stats = [
    { icon: <Briefcase />, value: "500+", label: "Businesses Served" },
    { icon: <DollarSign />, value: "₹53Cr+", label: "Funding Secured" },
    { icon: <Award />, value: "95%", label: "Success Rate" },
    { icon: <Clock />, value: "10+", label: "Years Experience" },
  ];

  const clientStats = [
    { value: "500+", label: "Happy Clients" },
    { value: "₹53Cr+", label: "Funds Secured" },
    { value: "95%", label: "Success Rate" },
    { value: "24/7", label: "Support" },
  ];

  const coreValues = [
    {
      icon: <Star />,
      title: "Excellence",
      description:
        "We strive for perfection in every service we deliver, ensuring the highest standards of quality and precision in all our processes.",
    },
    {
      icon: <Shield />,
      title: "Integrity",
      description:
        "Transparency and honesty form the foundation of our relationships, ensuring trust and reliability in every interaction.",
    },
    {
      icon: <Zap />,
      title: "Innovation",
      description:
        "We continuously evolve our approaches and embrace new technologies to provide cutting-edge solutions for modern businesses.",
    },
  ];

  const whyChooseUs = [
    {
      icon: <Users />,
      title: "Expert Team",
      description:
        "Seasoned professionals with 10+ years of experience in business funding and compliance.",
      highlight: "Success",
    },
    {
      icon: <FileCheck />,
      title: "End-to-End Solutions",
      description:
        "Complete business lifecycle support from incorporation to scaling and beyond.",
      highlight: "Success",
    },
    {
      icon: <Clock />,
      title: "Time & Cost Efficiency",
      description:
        "Streamlined processes that save you time and money while ensuring quality results.",
      highlight: "Success",
    },
    {
      icon: <TrendingUp />,
      title: "Trusted Partner",
      description:
        "Over 500+ successful business partnerships with 85% success rate in funding.",
      highlight: "Success",
    },
  ];

  const workProcess = [
    {
      step: "1",
      title: "Consultation & Requirement Analysis",
      description:
        "We understand your business goals, assess your funding needs, and create a customized strategy for success.",
      icon: <Headphones />,
      features: [
        "Free initial consultation",
        "Business goal assessment",
        "Funding requirement analysis",
        "Personalized roadmap creation",
      ],
    },
    {
      step: "2",
      title: "Documentation & Application",
      description:
        "Our experts handle all paperwork, compliance requirements, and application processes with precision.",
      icon: <FileText />,
      features: [
        "Document preparation",
        "Compliance verification",
        "Application submission",
        "Regular status updates",
      ],
    },
    {
      step: "3",
      title: "Completion & Support",
      description:
        "We ensure successful completion and provide ongoing support to maintain your business operations.",
      icon: <CheckCircle />,
      features: [
        "Process completion",
        "Quality assurance",
        "Ongoing support",
        "Future guidance",
      ],
    },
  ];

  return (
    <div className="about-page">
      <Navbar />

      {/* Hero Section */}
      <section className="about-hero" style={{ paddingTop: "100px" }}>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Empowering Businesses to{" "}
              <span className="highlight">Achieve Excellence</span>
            </h1>
            <p className="hero-description">
              Founded with a vision to simplify business growth, we've helped
              over 500+ businesses secure ₹53+ crores in funding and navigate
              the complex world of compliance and regulations.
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

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="container">
          <div className="mv-grid">
            <div className="mv-card mission" data-aos="fade-right">
              <div className="mv-header">
                <Target className="mv-icon" />
                <h2 className="mv-title">Our Mission</h2>
              </div>
              <p className="mv-description">
                To democratize business success by providing accessible,
                expert-driven solutions for funding, compliance, and growth. We
                believe every entrepreneur deserves the tools and guidance to
                transform their vision into a thriving business.
              </p>
            </div>

            <div className="mv-card vision" data-aos="fade-left">
              <div className="mv-header">
                <Eye className="mv-icon" />
                <h2 className="mv-title">Our Vision</h2>
              </div>
              <p className="mv-description">
                To become India's most trusted partner in business growth,
                creating an ecosystem where entrepreneurs can seamlessly access
                funding, maintain compliance, and scale their operations with
                confidence and clarity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="core-values">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Our <span className="highlight">Core Values</span>
            </h2>
            <p className="section-subtitle">
              These principles guide everything we do and shape our commitment
              to your success.
            </p>
          </div>

          <div className="values-grid">
            {coreValues.map((value, index) => (
              <div
                key={index}
                className="value-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="value-icon">{value.icon}</div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Why Businesses <span className="highlight">Choose Us</span>
            </h2>
            <p className="section-subtitle">
              Your Success is Our Priority. We combine expertise, technology,
              and personalized service to deliver exceptional results for your
              business growth.
            </p>
          </div>

          <div className="features-grid">
            {whyChooseUs.map((feature, index) => (
              <div
                key={index}
                className="feature-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="feature-header">
                  <div className="feature-icon">{feature.icon}</div>
                  <span className="feature-highlight">{feature.highlight}</span>
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Client Stats */}
          <div className="client-stats" data-aos="zoom-in">
            {clientStats.map((stat, index) => (
              <div key={index} className="client-stat">
                <h3 className="client-stat-value">{stat.value}</h3>
                <p className="client-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Process */}
      <section className="work-process">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Our Proven <span className="highlight">Work Process</span>
            </h2>
            <p className="section-subtitle">
              A streamlined 3-step approach that ensures efficient and
              successful completion of your business requirements.
            </p>
          </div>

          <div className="process-timeline">
            {workProcess.map((process, index) => (
              <div
                key={index}
                className="process-step"
                data-aos="fade-up"
                data-aos-delay={index * 200}
              >
                <div className="step-header">
                  <div className="step-number">{process.step}</div>
                  <div className="step-icon">{process.icon}</div>
                </div>
                <h3 className="step-title">{process.title}</h3>
                <p className="step-description">{process.description}</p>
                <ul className="step-features">
                  {process.features.map((feature, idx) => (
                    <li key={idx} className="feature-item">
                      <CheckCircle size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content" data-aos="fade-up">
            <Rocket className="cta-rocket" />
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-subtitle">
              Join hundreds of successful businesses who have transformed their
              dreams into reality with our proven process.
            </p>
            <button className="cta-button" onClick={() => navigate("/contact")}>
              Start Your Journey Today
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>
      <CustomInputForm />
      <Footer />
    </div>
  );
};

export default AboutPage;
