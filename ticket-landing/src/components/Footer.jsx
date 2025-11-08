// components/Footer.jsx
import React from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#da7422",
        color: "#30362F",
        padding: "60px 0",
        fontFamily: "Roboto Slab, serif",
      }}
    >
      <div className="container">
        <div className="row">
          {/* About */}
          <div className="col-md-4 mb-4">
            <h5>About Us</h5>
            <p>
              We provide fast, secure, and reliable ticket booking services for all your events and trips.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#" style={{ color: "#30362F", textDecoration: "none" }}>Home</a></li>
              <li><a href="#" style={{ color: "#30362F", textDecoration: "none" }}>Features</a></li>
              <li><a href="#" style={{ color: "#30362F", textDecoration: "none" }}>Book Tickets</a></li>
              <li><a href="#" style={{ color: "#30362F", textDecoration: "none" }}>Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h5>Contact Us</h5>
            <p>Email: support@example.com</p>
            <p>Phone: +61 123 456 789</p>
            <div className="d-flex gap-3">
              <a href="#"><FaFacebook size={20} color="#30362F" /></a>
              <a href="#"><FaTwitter size={20} color="#30362F" /></a>
              <a href="#"><FaInstagram size={20} color="#30362F" /></a>
            </div>
          </div>
        </div>

        <hr style={{ borderColor: "#30362F" }} />

        <p className="text-center mt-3" style={{ fontSize: "0.9rem" }}>
          &copy; {new Date().getFullYear()} TicketBooking. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
