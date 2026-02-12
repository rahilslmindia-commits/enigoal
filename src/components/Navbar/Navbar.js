import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import { ChevronDown, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (isMobileServicesOpen) setIsMobileServicesOpen(false);
  };

  const toggleMobileServices = () => {
    setIsMobileServicesOpen(!isMobileServicesOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMobileServicesOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="logo">
          <NavLink
            to="/"
            onClick={closeMobileMenu}
            style={{ display: 'block' }}
          >
            <img
              src={require("../../../src/assets/Image/Media.png")}
              alt="Enigoal Logo"
              style={{
                width: "150px", 
                objectFit: "contain",
              }}
            />
          </NavLink>
        </div>

        {/* Desktop Navigation Links - CSS Only Hover */}
        <div className="nav-links desktop-nav">
          <NavLink
            to="/"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            end
          >
            Home
          </NavLink>

          {/* Desktop Services Dropdown - CSS ONLY */}
          <div className="nav-link dropdown">
            <span className="dropdown-trigger">
              Services <ChevronDown size={16} />
            </span>
            {/* Business Incorporation
Funding Assistance
Registration
Certifications
Digital Marketing
Tax Filing
Compliances */}
            <div className="dropdown-menu">
              <NavLink
                to="/business-funding"
                className={({ isActive }) =>
                  `dropdown-item ${isActive ? "active" : ""}`
                }
                onClick={closeMobileMenu}
              >
                Business Incorporation
              </NavLink>
              <NavLink
                to="/startup-funding"
                className={({ isActive }) =>
                  `dropdown-item ${isActive ? "active" : ""}`
                }
                onClick={closeMobileMenu}
              >
                Funding Assistance
              </NavLink>
              <NavLink
                to="/loan-services"
                className={({ isActive }) =>
                  `dropdown-item ${isActive ? "active" : ""}`
                }
                onClick={closeMobileMenu}
              >
                Registration
              </NavLink>
              <NavLink
                to="/investment"
                className={({ isActive }) =>
                  `dropdown-item ${isActive ? "active" : ""}`
                }
                onClick={closeMobileMenu}
              >
                Certifications
              </NavLink>
              {/* <NavLink
                to="/investment"
                className={({ isActive }) =>
                  `dropdown-item ${isActive ? "active" : ""}`
                }
                onClick={closeMobileMenu}
              >
                Digital Marketing
              </NavLink> */}
            </div>
          </div>

          <NavLink
            to="/success-stories"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Success Stories
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            About Us
          </NavLink>

          <NavLink
            to="/blog"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Blog
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          >
            Contact Us
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-nav-links">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `mobile-nav-link ${isActive ? "active" : ""}`
            }
            onClick={closeMobileMenu}
            end
          >
            Home
          </NavLink>

          {/* Mobile Services Dropdown */}
          <div className="mobile-dropdown">
            <button
              className="mobile-dropdown-trigger"
              onClick={toggleMobileServices}
            >
              <span>Services</span>
              <ChevronDown
                size={16}
                className={`dropdown-arrow ${isMobileServicesOpen ? "rotate" : ""}`}
              />
            </button>

            <div
              className={`mobile-dropdown-menu ${isMobileServicesOpen ? "open" : ""}`}
            >
              <NavLink
                to="/business-funding"
                className={({ isActive }) =>
                  `mobile-dropdown-item ${isActive ? "active" : ""}`
                }
                onClick={closeMobileMenu}
              >
                Business Funding
              </NavLink>
              <NavLink
                to="/startup-funding"
                className={({ isActive }) =>
                  `mobile-dropdown-item ${isActive ? "active" : ""}`
                }
                onClick={closeMobileMenu}
              >
                Startup Funding
              </NavLink>
              <NavLink
                to="/loan-services"
                className={({ isActive }) =>
                  `mobile-dropdown-item ${isActive ? "active" : ""}`
                }
                onClick={closeMobileMenu}
              >
                Loan Services
              </NavLink>
              <NavLink
                to="/investment"
                className={({ isActive }) =>
                  `mobile-dropdown-item ${isActive ? "active" : ""}`
                }
                onClick={closeMobileMenu}
              >
                Investment Solutions
              </NavLink>
            </div>
          </div>

          <NavLink
            to="/success-stories"
            className={({ isActive }) =>
              `mobile-nav-link ${isActive ? "active" : ""}`
            }
            onClick={closeMobileMenu}
          >
            Success Stories
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `mobile-nav-link ${isActive ? "active" : ""}`
            }
            onClick={closeMobileMenu}
          >
            About Us
          </NavLink>

          <NavLink
            to="/blog"
            className={({ isActive }) =>
              `mobile-nav-link ${isActive ? "active" : ""}`
            }
            onClick={closeMobileMenu}
          >
            Blog
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `mobile-nav-link ${isActive ? "active" : ""}`
            }
            onClick={closeMobileMenu}
          >
            Contact Us
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
