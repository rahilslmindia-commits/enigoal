import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import CustomInputForm from "../components/CustomInputForm/CustomInputForm";
import "./HomePage.css";
import {
  CheckCircle,
  Users,
  Award,
  Clock,
  Headphones,
  FileText,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Building,
  DollarSign,
  Shield,
  Megaphone,
  TrendingUp,
  FileCheck,
  Target,
  Zap,
  Phone,
  Mail,
  Star,
  Calendar,
  CreditCard,
  MessageCircle,
} from "lucide-react";

const HomePage = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  const services = [
    { icon: <Building />, title: "Business Incorporation" },
    { icon: <DollarSign />, title: "Funding Assistance" },
    { icon: <FileText />, title: "Registrations" },
    { icon: <Award />, title: "Certifications" },
    { icon: <Megaphone />, title: "Digital Marketing" },
    { icon: <TrendingUp />, title: "Tax Filing" },
    { icon: <Shield />, title: "Compliances" },
  ];

  const partners = [
    "Razorpay",
    "Shopify",
    "AWS",
    "HDFC",
    "IndiaMART",
    "Airtel",
    "Tata",
    "IDFC",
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

  const clientStats = [
    { value: "500+", label: "Happy Clients" },
    { value: "₹53Cr+", label: "Funds Secured" },
    { value: "95%", label: "Success Rate" },
    { value: "24/7", label: "Support" },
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

  const faqs = [
    {
      question: "How do I know which service is right for my business?",
      answer:
        "Our expert consultants will assess your business needs during a free consultation. We analyze your current stage, goals, and requirements to recommend the most suitable services. You can also use our Eligibility Calculator for a quick assessment.",
    },
    {
      question: "How long does it take to complete a service?",
      answer:
        "The timeline varies depending on the service and your specific requirements. Typically, business incorporation takes 7-15 working days, funding assistance takes 15-30 days, and compliance services are completed within 5-10 working days. We provide a clear timeline during the consultation phase.",
    },
    {
      question: "Can I get multiple services together?",
      answer:
        "Yes! We offer bundled packages for multiple services at discounted rates. Many of our clients opt for end-to-end solutions including incorporation, funding assistance, compliance, and digital marketing services together for seamless business setup and growth.",
    },
    {
      question: "How do I make payment?",
      answer:
        "We offer multiple payment options including online payment (Credit/Debit Cards, Net Banking, UPI), bank transfers, and EMI options. We follow a transparent pricing structure with no hidden charges. Payment is typically made in two installments - 50% upfront and 50% upon completion.",
    },
    {
      question: "Do you provide after-service support?",
      answer:
        "Absolutely! We provide 6 months of free after-service support for all our services. This includes compliance updates, query resolution, and guidance on scaling your business. For extended support, we offer annual maintenance packages at competitive rates.",
    },
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="home-page">
      <Navbar />

      {/* Hero Section */}
      <section className="home-hero" style={{ paddingTop: "100px" }}>
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                We are here to fuel your{" "}
                <span className="highlight">funding journey</span>
              </h1>
              <p className="hero-description">
                Transform your business dreams into reality with our
                comprehensive suite of funding, incorporation, and compliance
                solutions. Your success story starts here.
              </p>
              <button
                className="hero-button"
                onClick={() => navigate("/contact")}
              >
                Start Your Journey
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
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
                <p className="service-more">Learn More →</p>
              </div>
            ))}
          </div>

          {/* Business Incorporation Details */}
          <div className="incorporation-section" data-aos="fade-up">
            <div className="incorporation-header">
              <Building className="section-icon" />
              <h3>Business Incorporation</h3>
            </div>
            <p className="incorporation-description">
              Professional solutions tailored to your business needs
            </p>

            <div className="incorporation-grid">
              {[
                "Private Ltd Registration",
                "LLP Registration",
                "Proprietorship Setup",
                "Company Name Approval",
              ].map((service, index) => (
                <div key={index} className="incorporation-service">
                  <CheckCircle size={16} className="check-icon" />
                  <span>{service}</span>
                </div>
              ))}
            </div>

            <button className="incorporation-button">
              Get Started with Business Incorporation
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Trusted Partners */}
      <section className="partners-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Trusted by <span className="highlight">Leading Partners</span>
            </h2>
            <p className="section-subtitle">
              Working with industry leaders to deliver exceptional results
            </p>
          </div>

          <div className="partners-slider">
            <div className="partners-track">
              {[...partners, ...partners].map((partner, index) => (
                <div key={index} className="partner-logo">
                  {partner}
                </div>
              ))}
            </div>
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
      <section className="home-cta">
        <div className="container">
          <div className="cta-content" data-aos="fade-up">
            <Target className="cta-icon" />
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

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Frequently Asked <span className="highlight">Questions</span>
            </h2>
          </div>
          <p className="section-subtitle">
            Got Questions? We Have Answers. Find answers to common questions
            about our services and processes. Can't find what you're looking
            for? Contact our support team.
          </p>

          <div className="faq-container">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="faq-item"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="faq-question" onClick={() => toggleFaq(index)}>
                  <h3 className="question-text">{faq.question}</h3>
                  <div className="faq-toggle">
                    {openFaq === index ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </div>
                </div>
                <div
                  className={`faq-answer ${openFaq === index ? "open" : ""}`}
                >
                  <p className="answer-text">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Support Section */}
          <div className="support-section" data-aos="fade-up">
            <div className="support-header">
              <Star className="support-icon" />
              <h3>Still have questions?</h3>
            </div>
            <p className="support-text">
              Our support team is here to help you with any questions or
              concerns.
            </p>
            <div className="support-options">
              <div className="support-option">
                <Phone size={20} className="option-icon" />
                <div>
                  <span className="option-title">Call:</span>
                  <span className="option-value">+91 9511428816</span>
                </div>
              </div>
              <div className="support-option">
                <Mail size={20} className="option-icon" />
                <div>
                  <span className="option-title">Email Support</span>
                  <span className="option-value">contact@enigoal.co.in</span>
                </div>
              </div>
              <div className="support-option">
                <MessageCircle size={20} className="option-icon" />
                <div>
                  <span className="option-title">Live Chat</span>
                  <span className="option-value">Available 10AM-6PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="container">
          <CustomInputForm />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
