import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";
import SuccessStoriesPage from "./pages/SuccessStoriesPage";
import AboutPage from "./pages/AboutPage";
import BlogPage from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";
import BusinessFunding from "./pages/BusinessFunding";
import BusinessFundingPage from "./pages/BusinessFunding";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/success-stories" element={<SuccessStoriesPage />} />
          {/* Services pages */}
          <Route path="/business-funding" element={<BusinessFundingPage />} />
          <Route
            path="/startup-funding"
            element={
              <div style={{ padding: "100px 20px" }}>
                <h1>Startup Funding Page</h1>
              </div>
            }
          />
          <Route
            path="/loan-services"
            element={
              <div style={{ padding: "100px 20px" }}>
                <h1>Loan Services Page</h1>
              </div>
            }
          />
          <Route
            path="/investment"
            element={
              <div style={{ padding: "100px 20px" }}>
                <h1>Investment Solutions Page</h1>
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
