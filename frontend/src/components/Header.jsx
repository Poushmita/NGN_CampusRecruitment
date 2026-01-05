import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import "./header.css";
import collegeLogo from "../assets/cgc logo.png";
import ConfirmAlert from "./ConfirmAlert";
import JobListings from "./JobListings"; // Import JobListings component

function Header() {
  const [theme, setTheme] = useState('light');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [showJobListings, setShowJobListings] = useState(false); // State for job modal

  // On mount, load saved theme or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.className = savedTheme;
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const defaultTheme = prefersDark ? 'dark' : 'light';
      setTheme(defaultTheme);
      document.body.className = defaultTheme;
    }

    // Check login status from token and user data (support admin keys too)
    const checkAuthStatus = () => {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');
      const adminToken = localStorage.getItem('adminToken');
      const adminUser = localStorage.getItem('adminUser');
      setIsLoggedIn(!!((token && user) || (adminToken && adminUser)));
    };

    checkAuthStatus();

    // Listen for storage changes
    const handleStorageChange = () => checkAuthStatus();
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('focus', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('focus', handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    setShowAlert(true); 
  };

  const confirmLogout = () => {
    setIsLoggedIn(false);
    // Clear both regular and admin auth tokens
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    window.location.href = '/';
  };

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.body.className = newTheme;
    localStorage.setItem('theme', newTheme);
  };

  return (
    <>
      <header className="pms-header" data-aos="fade-down">
        {showAlert && <ConfirmAlert
          isOpen={showAlert}
          title="Confirm Logout"
          message="Are you sure you want to log out?"
          confirmText="Yes, Logout"
          cancelText="Cancel"
          onConfirm={() => {
            confirmLogout();
            setShowAlert(false);
          }}
          onCancel={() => setShowAlert(false)}
        />}
        
         {/* LOGO */}
        <div className="logo">
          <span className="logo-icon">🎓</span>

          <Link to="/" className="logo-link">
            <span className="logo-text">NGN Campus Recruit</span>
          </Link>
        </div>

        <nav className="nav-links">
          {/* Changed from Link to button for Job Listings */}
          <button 
            onClick={() => setShowJobListings(true)}
            className="job-listings-btn"
          >
          External Jobs
          </button>
          
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          
          {isLoggedIn && (
            <>
              <Link to="/jobs">Jobs</Link>
              <Link to="/profile">Student Profile</Link>
              <Link to="/interview-experience">Interview Experience</Link>
            </>
          )}
          
          {isLoggedIn && (
            <button
              onClick={handleLogout}
              className="button-secondary"
              style={{ marginLeft: "10px" }}
            >
              Logout
            </button>
          )}

          {/* Theme toggle button */}
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            aria-label="Toggle light/dark theme"
          >
            {theme === 'light' ? (
              <Moon size={20} />
            ) : (
              <Sun size={20} />
            )}
          </button>
          
          {!isLoggedIn && (
            <Link to="/signin" className="button-primary-cta" style={{color:'white'}}>
              Login
            </Link>
          )}
        </nav>
      </header>

      {/* Job Listings Modal */}
      {showJobListings && (
        <JobListings onClose={() => setShowJobListings(false)} />
      )}
    </>
  );
}

export default Header;