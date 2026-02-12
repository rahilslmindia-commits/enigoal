import { useState } from "react";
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
  Phone,
  Mail,
  Star,
  MessageCircle,
  MessageCircle as WhatsApp,
} from "lucide-react";

const HomePage = () => {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedService, setSelectedService] = useState("Business Incorporation");

  // WhatsApp number and message
  const whatsappNumber = "917624035002";
  const whatsappMessage = "Hello, I'm interested in your services. Can you help me?";

  const openWhatsApp = () => {
    const url = `https://whatsapp.com/channel/0029Vb7dNva2975Ark5OJ60s`;
    window.open(url, "_blank");
  };

  const services = [
    {
      id: "Business Incorporation",
      icon: <Building />,
      title: "Business Incorporation",
      description: "Professional solutions tailored to your business needs",
      points: [
        "Private Ltd Registration",
        "LLP Registration",
        "Proprietorship Setup",
        "Company Name Approval",
      ],
      buttonText: "Get Started with Business Incorporation",
    },
    {
      id: "Funding Assistance",
      icon: <DollarSign />,
      title: "Funding Assistance",
      description: "Get funding support for your business growth",
      points: [
        "Startup Funding",
        "MSME Loans Guidance",
        "Business Expansion Funding",
        "Govt. Grant Assistance",
        "VC & Angel Investor Support",
      ],
      buttonText: "Get Started with Funding Assistance",
    },
    {
      id: "Registrations",
      icon: <FileText />,
      title: "Registrations",
      description: "Complete registration solutions for your business",
      points: [
        "Trademark Registration",
        "MSME Registration",
        "Trade License",
        "Domain & Business Name Reg.",
      ],
      buttonText: "Get Started with Registrations",
    },
    {
      id: "Certifications",
      icon: <Award />,
      title: "Certifications",
      description: "Professional solutions tailored to your business needs",
      points: [
        "ISO Certification",
        "GST Certificate",
        "Startup India Certification",
        "Udyam Registration",
        "IEC Certificate",
        "ZED Certificate",
      ],
      buttonText: "Get Started with Certifications",
    },
    {
      id: "Digital Marketing",
      icon: <Megaphone />,
      title: "Digital Marketing",
      description: "Professional solutions tailored to your business needs",
      points: [
        "Website Design",
        "Social Media Marketing",
        "SEO Optimization",
        "Google Ads Management",
      ],
      buttonText: "Get Started with Digital Marketing",
    },
    {
      id: "Tax Filing",
      icon: <TrendingUp />,
      title: "Tax Filing",
      description: "Professional solutions tailored to your business needs",
      points: [
        "ITR Filing",
        "GST Return",
        "TDS Compliance",
        "Tax Consultation",
      ],
      buttonText: "Get Started with Tax Filing",
    },
    {
      id: "Compliances",
      icon: <Shield />,
      title: "Compliances",
      description: "Professional solutions tailored to your business needs",
      points: [
        "ROC Compliance for LLP",
        "Annual Filing",
        "Legal Compliances",
        "Audit Assistance",
      ],
      buttonText: "Get Started with Compliances",
    },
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

  const selectedServiceDetails = services.find(
    (service) => service.id === selectedService
  );

  return (
    <div className="home-page">
      <Navbar />

      {/* Floating WhatsApp Button */}
      <div 
        onClick={openWhatsApp}
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          backgroundColor: "#25D366",
          color: "white",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 4px 20px rgba(37, 211, 102, 0.5)",
          zIndex: 1000,
          transition: "all 0.3s ease",
          border: "3px solid white",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.1)";
          e.currentTarget.style.boxShadow = "0 6px 25px rgba(37, 211, 102, 0.7)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 4px 20px rgba(37, 211, 102, 0.5)";
        }}
      >
        <WhatsApp size={32} />
      </div>

      {/* Hero Section */}
      <section className="home-hero" style={{ paddingTop: "100px" }}>
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                We are here to fuel your{" "}
                <span style={{ color: "#0000FF" }}>funding </span>
                <span style={{ color: "#FF0000" }}>journey</span>
              </h1>
              <p
                className="hero-description"
                style={{
                  color: "white",
                  fontSize: "1.2rem",
                  opacity: 0.9,
                  lineHeight: "1.6",
                  marginBottom: "2.5rem",
                  maxWidth: "600px",
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                Transform your business dreams into reality with our
                comprehensive suite of funding, incorporation, and compliance
                solutions. Your success story starts here.
              </p>
              <button
                className="hero-button"
                onClick={() => navigate("/contact")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  background: "white",
                  color: "#667eea",
                  border: "none",
                  padding: "1rem 2.5rem",
                  fontSize: "1.1rem",
                  fontWeight: "600",
                  borderRadius: "50px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.2)";
                  e.currentTarget.style.background = "#f8f9ff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.background = "white";
                }}
              >
                Start Your Journey
                <ArrowRight 
                  size={20} 
                  style={{ 
                    transition: "transform 0.3s ease" 
                  }}
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section" style={{ padding: "5rem 0" }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: "center", marginBottom: "4rem" }}>
            <h2 className="section-title" style={{ fontSize: "2.5rem", fontWeight: "700", marginBottom: "1rem", color: "#333" }}>
              <span style={{ color: "#0000FF" }}>Our </span>
              <span style={{ color: "#FF0000" }}>Comprehensive Services</span>
            </h2>
            <p className="section-subtitle" style={{ fontSize: "1.1rem", color: "#666", maxWidth: "600px", margin: "0 auto", lineHeight: "1.6" }}>
              One-stop solution for all your business needs. From incorporation
              to scaling, we've got you covered at every step.
            </p>
          </div>

          <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "1.5rem", marginBottom: "4rem" }}>
            {services.map((service, index) => (
              <div
                key={index}
                className={`service-card ${selectedService === service.id ? "active" : ""}`}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                onClick={() => setSelectedService(service.id)}
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "2rem",
                  textAlign: "center",
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.05)",
                  transition: "all 0.3s ease",
                  border: selectedService === service.id ? "2px solid #667eea" : "2px solid transparent",
                  cursor: "pointer",
                  backgroundColor: selectedService === service.id ? "#f0f4ff" : "white",
                }}
                onMouseEnter={(e) => {
                  if (selectedService !== service.id) {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.borderColor = "#667eea";
                    e.currentTarget.style.boxShadow = "0 20px 40px rgba(0, 0, 0, 0.1)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedService !== service.id) {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.borderColor = "transparent";
                    e.currentTarget.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.05)";
                  }
                }}
              >
                <div className="service-icon" style={{ 
                  width: "60px", 
                  height: "60px", 
                  background: selectedService === service.id ? "linear-gradient(135deg, #ff0000 0%, #0000ff 100%)" : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  borderRadius: "12px", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center", 
                  margin: "0 auto 1.5rem", 
                  color: "white" 
                }}>
                  {service.icon}
                </div>
                <h3 className="service-title" style={{ fontSize: "1.2rem", fontWeight: "600", color: selectedService === service.id ? "#667eea" : "#333", marginBottom: "0.5rem" }}>
                  {service.title}
                </h3>
                <p className="service-more" style={{ color: "#667eea", fontSize: "0.9rem", fontWeight: "500", opacity: selectedService === service.id ? "1" : "0", transition: "opacity 0.3s ease" }}>
                  Learn More →
                </p>
              </div>
            ))}
          </div>

          {/* Service Details Section */}
          <div className="service-details-section" data-aos="fade-up" style={{ marginTop: "3rem" }}>
            <div className="incorporation-section" style={{ 
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              borderRadius: "20px",
              padding: "3rem",
              color: "white",
              animation: "fadeIn 0.5s ease"
            }}>
              <div className="incorporation-header" style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                <div style={{ width: "40px", height: "40px", color: "#ffd700" }}>
                  {selectedServiceDetails.icon}
                </div>
                <h3 style={{ fontSize: "1.8rem", fontWeight: "700", margin: "0" }}>
                  <span style={{ color: "#0000FF" }}>
                    {selectedServiceDetails.title.split(" ")[0]}{" "}
                  </span>
                  <span style={{ color: "#FF0000" }}>
                    {selectedServiceDetails.title.split(" ").slice(1).join(" ")}
                  </span>
                </h3>
              </div>
              <p className="incorporation-description" style={{ fontSize: "1.1rem", opacity: "0.9", marginBottom: "2rem" }}>
                {selectedServiceDetails.description}
              </p>

              <div className="incorporation-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
                {selectedServiceDetails.points.map((point, index) => (
                  <div key={index} className="incorporation-service" style={{ 
                    display: "flex", 
                    alignItems: "center", 
                    gap: "0.75rem", 
                    fontSize: "1rem", 
                    padding: "0.75rem 1rem", 
                    background: "rgba(255, 255, 255, 0.1)", 
                    borderRadius: "10px", 
                    transition: "background 0.3s ease" 
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                  }}
                  >
                    <CheckCircle size={16} style={{ color: "#10b981" }} />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <button className="incorporation-button" style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "0.75rem", 
                background: "white", 
                color: "#667eea", 
                border: "none", 
                padding: "1rem 2rem", 
                borderRadius: "12px", 
                fontSize: "1rem", 
                fontWeight: "600", 
                cursor: "pointer", 
                transition: "all 0.3s ease" 
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
              >
                {selectedServiceDetails.buttonText}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* બાકીનો code એજ રહેશે (તમારા original code જેવો) */}

      {/* Trusted Partners */}
      <section className="partners-section" style={{ padding: "5rem 0", background: "#f8f9ff" }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: "center", marginBottom: "4rem" }}>
            <h2 className="section-title" style={{ fontSize: "2.5rem", fontWeight: "700", marginBottom: "1rem", color: "#333" }}>
              <span style={{ color: "#0000FF" }}>Trusted by </span>
              <span style={{ color: "#FF0000" }}>Leading Partners</span>
            </h2>
            <p className="section-subtitle" style={{ fontSize: "1.1rem", color: "#666", maxWidth: "600px", margin: "0 auto", lineHeight: "1.6" }}>
              Working with industry leaders to deliver exceptional results
            </p>
          </div>

          <div className="partners-slider" style={{ overflow: "hidden", position: "relative" }}>
            <div className="partners-track" style={{ 
              display: "flex", 
              gap: "3rem", 
              animation: "scroll 30s linear infinite",
              padding: "1rem 0"
            }}>
              {[...partners, ...partners].map((partner, index) => (
                <div key={index} className="partner-logo" style={{ 
                  minWidth: "200px", 
                  height: "80px", 
                  background: "white", 
                  borderRadius: "12px", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center", 
                  fontWeight: "600", 
                  color: "#667eea", 
                  fontSize: "1.2rem", 
                  boxShadow: "0 5px 15px rgba(0, 0, 0, 0.05)", 
                  border: "1px solid #e0e7ff" 
                }}>
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us" style={{ padding: "5rem 0" }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: "center", marginBottom: "4rem" }}>
            <h2 className="section-title" style={{ fontSize: "2.5rem", fontWeight: "700", marginBottom: "1rem", color: "#333" }}>
              <span style={{ color: "#0000FF" }}>Why Businesses </span>
              <span style={{ color: "#FF0000" }}>Choose Us</span>
            </h2>
            <p className="section-subtitle" style={{ fontSize: "1.1rem", color: "#666", maxWidth: "600px", margin: "0 auto", lineHeight: "1.6" }}>
              Your Success is Our Priority. We combine expertise, technology,
              and personalized service to deliver exceptional results for your
              business growth.
            </p>
          </div>

          <div className="features-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "2rem", marginBottom: "4rem" }}>
            {whyChooseUs.map((feature, index) => (
              <div
                key={index}
                className="feature-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "2rem",
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
                  transition: "transform 0.3s ease",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ position: "absolute", top: "0", left: "0", right: "0", height: "4px", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}></div>
                <div className="feature-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                  <div className="feature-icon" style={{ 
                    width: "50px", 
                    height: "50px", 
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", 
                    borderRadius: "12px", 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center", 
                    color: "white" 
                  }}>
                    {feature.icon}
                  </div>
                  <span className="feature-highlight" style={{ 
                    background: "#10b981", 
                    color: "white", 
                    padding: "0.25rem 0.75rem", 
                    borderRadius: "20px", 
                    fontSize: "0.8rem", 
                    fontWeight: "600" 
                  }}>
                    {feature.highlight}
                  </span>
                </div>
                <h3 className="feature-title" style={{ fontSize: "1.3rem", fontWeight: "600", color: "#333", marginBottom: "0.75rem" }}>
                  {feature.title}
                </h3>
                <p className="feature-description" style={{ color: "#666", lineHeight: "1.5", fontSize: "0.95rem" }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Client Stats */}
          <div className="client-stats" data-aos="zoom-in" style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", 
            gap: "2rem", 
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", 
            borderRadius: "20px", 
            padding: "3rem", 
            color: "white", 
            textAlign: "center" 
          }}>
            {clientStats.map((stat, index) => (
              <div key={index} className="client-stat">
                <h3 className="client-stat-value" style={{ fontSize: "2.5rem", fontWeight: "700", marginBottom: "0.5rem" }}>
                  {stat.value}
                </h3>
                <p className="client-stat-label" style={{ fontSize: "1rem", opacity: "0.9" }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Process */}
      <section className="work-process" style={{ padding: "5rem 0", background: "linear-gradient(135deg, #f5f7ff 0%, #f0f2ff 100%)" }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: "center", marginBottom: "4rem" }}>
            <h2 className="section-title" style={{ fontSize: "2.5rem", fontWeight: "700", marginBottom: "1rem", color: "#333" }}>
              <span style={{ color: "#0000FF" }}>Our Proven </span>
              <span style={{ color: "#FF0000" }}>Work Process</span>
            </h2>
            <p className="section-subtitle" style={{ fontSize: "1.1rem", color: "#666", maxWidth: "600px", margin: "0 auto", lineHeight: "1.6" }}>
              A streamlined 3-step approach that ensures efficient and
              successful completion of your business requirements.
            </p>
          </div>

          <div className="process-timeline" style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
            gap: "3rem", 
            position: "relative" 
          }}>
            <div style={{ 
              content: "''", 
              position: "absolute", 
              top: "50px", 
              left: "0", 
              right: "0", 
              height: "2px", 
              background: "linear-gradient(90deg, #667eea, #764ba2)", 
              zIndex: "1",
              display: window.innerWidth >= 768 ? "block" : "none"
            }}></div>
            
            {workProcess.map((process, index) => (
              <div
                key={index}
                className="process-step"
                data-aos="fade-up"
                data-aos-delay={index * 200}
                style={{
                  background: "white",
                  borderRadius: "20px",
                  padding: "2.5rem",
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
                  textAlign: "center",
                  position: "relative",
                  zIndex: "2",
                }}
              >
                <div className="step-header" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
                  <div className="step-number" style={{ 
                    width: "60px", 
                    height: "60px", 
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", 
                    color: "white", 
                    borderRadius: "50%", 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center", 
                    fontSize: "1.5rem", 
                    fontWeight: "700" 
                  }}>
                    {process.step}
                  </div>
                  <div className="step-icon" style={{ 
                    width: "50px", 
                    height: "50px", 
                    background: "#f0f4ff", 
                    borderRadius: "12px", 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center", 
                    color: "#667eea" 
                  }}>
                    {process.icon}
                  </div>
                </div>
                <h3 className="step-title" style={{ fontSize: "1.4rem", fontWeight: "700", color: "#333", marginBottom: "1rem" }}>
                  {process.title}
                </h3>
                <p className="step-description" style={{ color: "#666", lineHeight: "1.6", marginBottom: "1.5rem" }}>
                  {process.description}
                </p>
                <ul className="step-features" style={{ listStyle: "none", padding: "0", margin: "0", textAlign: "left" }}>
                  {process.features.map((feature, idx) => (
                    <li key={idx} className="feature-item" style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", marginBottom: "0.75rem", color: "#555" }}>
                      <CheckCircle size={16} style={{ color: "#10b981", flexShrink: "0", marginTop: "0.25rem" }} />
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
      <section className="home-cta" style={{ 
        padding: "5rem 0", 
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", 
        color: "white", 
        textAlign: "center", 
        position: "relative", 
        overflow: "hidden" 
      }}>
        <div className="container">
          <div className="cta-content" data-aos="fade-up">
            <Target className="cta-icon" style={{ 
              width: "80px", 
              height: "80px", 
              color: "#ffd700", 
              marginBottom: "1.5rem", 
              animation: "float 3s ease-in-out infinite" 
            }} />
            <h2 className="cta-title" style={{ fontSize: "2.5rem", fontWeight: "700", marginBottom: "1rem", color: "white" }}>
              <span style={{ color: "#0000FF" }}>Ready to Get </span>
              <span style={{ color: "#FF0000" }}>Started?</span>
            </h2>
            <p className="cta-subtitle" style={{ 
              fontSize: "1.1rem", 
              opacity: "0.9", 
              marginBottom: "2rem", 
              lineHeight: "1.6", 
              maxWidth: "600px", 
              marginLeft: "auto", 
              marginRight: "auto" 
            }}>
              Join hundreds of successful businesses who have transformed their
              dreams into reality with our proven process.
            </p>
            <button
              className="cta-button"
              onClick={() => navigate("/contact")}
              style={{
                background: "white",
                color: "#667eea",
                border: "none",
                padding: "1rem 2.5rem",
                fontSize: "1.1rem",
                fontWeight: "600",
                borderRadius: "50px",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.75rem",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.2)";
                e.currentTarget.style.background = "#f8f9ff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
                e.currentTarget.style.background = "white";
              }}
            >
              Start Your Journey Today
              <ArrowRight size={20} style={{ transition: "transform 0.3s ease" }} />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section" style={{ padding: "5rem 0" }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: "center", marginBottom: "4rem" }}>
            <h2 className="section-title" style={{ fontSize: "2.5rem", fontWeight: "700", marginBottom: "1rem", color: "#333" }}>
              <span style={{ color: "#0000FF" }}>Frequently Asked </span>
              <span style={{ color: "#FF0000" }}>Questions</span>
            </h2>
          </div>
          <p className="section-subtitle" style={{ 
            fontSize: "1.1rem", 
            color: "#666", 
            maxWidth: "600px", 
            margin: "0 auto 3rem", 
            lineHeight: "1.6", 
            textAlign: "center" 
          }}>
            Got Questions? We Have Answers. Find answers to common questions
            about our services and processes. Can't find what you're looking
            for? Contact our support team.
          </p>

          <div className="faq-container" style={{ maxWidth: "800px", margin: "3rem auto 0" }}>
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="faq-item"
                data-aos="fade-up"
                data-aos-delay={index * 100}
                style={{
                  background: "white",
                  borderRadius: "12px",
                  marginBottom: "1rem",
                  overflow: "hidden",
                  boxShadow: "0 5px 15px rgba(0, 0, 0, 0.05)",
                  border: "1px solid #e0e7ff",
                }}
              >
                <div
                  className="faq-question"
                  onClick={() => toggleFaq(index)}
                  style={{
                    padding: "1.5rem 2rem",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    transition: "background 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#f8f9ff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "white";
                  }}
                >
                  <h3 className="question-text" style={{ fontSize: "1.1rem", fontWeight: "600", color: "#333", margin: "0", flex: "1" }}>
                    {faq.question}
                  </h3>
                  <div className="faq-toggle" style={{ color: "#667eea", transition: "transform 0.3s ease" }}>
                    {openFaq === index ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </div>
                </div>
                <div
                  className={`faq-answer ${openFaq === index ? "open" : ""}`}
                  style={{
                    maxHeight: openFaq === index ? "500px" : "0",
                    overflow: "hidden",
                    transition: "max-height 0.3s ease-out",
                  }}
                >
                  <p className="answer-text" style={{ padding: "0 2rem 1.5rem", margin: "0", color: "#666", lineHeight: "1.6", fontSize: "1rem" }}>
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Support Section */}
          <div className="support-section" data-aos="fade-up" style={{ 
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", 
            borderRadius: "20px", 
            padding: "3rem", 
            color: "white", 
            marginTop: "4rem", 
            textAlign: "center" 
          }}>
            <div className="support-header" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginBottom: "1rem" }}>
              <Star className="support-icon" style={{ color: "#ffd700" }} />
              <h3 style={{ fontSize: "1.8rem", fontWeight: "700", margin: "0" }}>
                <span style={{ color: "#0000FF" }}>Still have </span>
                <span style={{ color: "#FF0000" }}>questions?</span>
              </h3>
            </div>
            <p className="support-text" style={{ 
              fontSize: "1.1rem", 
              opacity: "0.9", 
              marginBottom: "2rem", 
              maxWidth: "600px", 
              marginLeft: "auto", 
              marginRight: "auto" 
            }}>
              Our support team is here to help you with any questions or
              concerns.
            </p>
            <div className="support-options" style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
              gap: "2rem", 
              maxWidth: "600px", 
              margin: "0 auto" 
            }}>
              <div className="support-option" style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "1rem", 
                padding: "1rem", 
                background: "rgba(255, 255, 255, 0.1)", 
                borderRadius: "12px", 
                transition: "background 0.3s ease" 
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
              }}
              >
                <Phone size={20} style={{ 
                  width: "40px", 
                  height: "40px", 
                  padding: "0.5rem", 
                  background: "rgba(255, 255, 255, 0.2)", 
                  borderRadius: "10px", 
                  flexShrink: "0" 
                }} />
                <div style={{ textAlign: "left" }}>
                  <span className="option-title" style={{ display: "block", fontSize: "0.9rem", opacity: "0.8", marginBottom: "0.25rem" }}>Call:</span>
                  <span className="option-value" style={{ display: "block", fontSize: "1rem", fontWeight: "600" }}>+91 7624035002</span>
                </div>
              </div>
              <div className="support-option" style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "1rem", 
                padding: "1rem", 
                background: "rgba(255, 255, 255, 0.1)", 
                borderRadius: "12px", 
                transition: "background 0.3s ease" 
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
              }}
              >
                <Mail size={20} style={{ 
                  width: "40px", 
                  height: "40px", 
                  padding: "0.5rem", 
                  background: "rgba(255, 255, 255, 0.2)", 
                  borderRadius: "10px", 
                  flexShrink: "0" 
                }} />
                <div style={{ textAlign: "left" }}>
                  <span className="option-title" style={{ display: "block", fontSize: "0.9rem", opacity: "0.8", marginBottom: "0.25rem" }}>Email Support</span>
                  <span className="option-value" style={{ display: "block", fontSize: "1rem", fontWeight: "600" }}>lmindiaservice@gmail.com</span>
                </div>
              </div>
              <div className="support-option" style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "1rem", 
                padding: "1rem", 
                background: "rgba(255, 255, 255, 0.1)", 
                borderRadius: "12px", 
                transition: "background 0.3s ease" 
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
              }}
              >
                <MessageCircle size={20} style={{ 
                  width: "40px", 
                  height: "40px", 
                  padding: "0.5rem", 
                  background: "rgba(255, 255, 255, 0.2)", 
                  borderRadius: "10px", 
                  flexShrink: "0" 
                }} />
                <div style={{ textAlign: "left" }}>
                  <span className="option-title" style={{ display: "block", fontSize: "0.9rem", opacity: "0.8", marginBottom: "0.25rem" }}>Live Chat</span>
                  <span className="option-value" style={{ display: "block", fontSize: "1rem", fontWeight: "600" }}>Available 10AM-6PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section" style={{ padding: "5rem 0", background: "#f8f9ff" }}>
        <div className="container">
          <CustomInputForm />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;