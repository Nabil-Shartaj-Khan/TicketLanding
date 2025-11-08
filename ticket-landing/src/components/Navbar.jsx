// components/Navbar.jsx
import "../index.css";
import React from 'react';

const Navbar = ({ bgColor = '#30362F', textColor = '#FFFBD8' }) => {
  return (
    <nav className="navbar navbar-expand-lg" style={{ backgroundColor: bgColor }}>
      <div className="container d-flex align-items-center">
        {/* Brand */}
        <a className="navbar-brand" href="#" style={{ color: textColor }}>
          TicketBooking
        </a>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links + Buttons */}
        <div className="collapse navbar-collapse d-flex align-items-center" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link" href="#" style={{ color: textColor }}>
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#" style={{ color: textColor }}>
                Features
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#" style={{ color: textColor }}>
                Contact
              </a>
            </li>
          </ul>

          {/* Buttons on top right */}
          <div className="d-flex gap-2 align-items-center">
            <button className="btn btn-outline-light" type="button">
              Login
            </button>
            <button
              className="btn"
              style={{ backgroundColor: '#DA7422', color: '#FFFBD8' }}
              type="button"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
