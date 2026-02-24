import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar-container">

      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar-content">
          <span>UGC</span>
          <span>Notification & Event</span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="main-nav">
        <div className="nav-wrapper">

          {/* Logo */}
          <div className="logo-section">
            <a href="/" >
            <img 
              src="https://www.necu.ac.in/assets/images/logo.png" 
              alt="NECU Logo" 
              className="logo-img"
            />
            </a>
          </div>

          {/* Menu */}
          <ul className="nav-menu">

            {/* HOME → top */}
            <li>
              <a href="/" className="nav-link active">
                Home
              </a>
            </li>

            {/* ABOUT → scroll to about section */}
            <li>
              <a href="#about" className="nav-link">
                About
              </a>
            </li>

            {/* CONTACT → scroll to contact section */}
            <li>
              <a href="#contact" className="nav-link">
                Contact Us
              </a>
            </li>

          </ul>

        </div>
      </div>

    </nav>
  );
};

export default Navbar;