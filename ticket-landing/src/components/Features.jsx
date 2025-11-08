// components/Features.jsx
import React from "react";
import FastBookingImg from "../assets/ticketfly.svg";
import SecureImg from "../assets/security.svg";
import SupportImg from "../assets/support.svg";

const Features = () => {
  return (
    <section
      style={{
        backgroundColor: "rgba(143, 136, 74, 0.6)", // semi-transparent golden
        color: "#30362F",
        padding: "100px 0",
      }}
    >
      <div className="container">
        <h2
          className="text-center mb-5"
          style={{ fontFamily: "Roboto Slab, serif", fontSize: "2.5rem" }}
        >
          Why Choose Us
        </h2>

        <div className="row text-center g-5">
          {/* Feature 1: Fast Booking */}
          <div className="col-md-4">
            <div
              className="p-4 rounded shadow text-center feature-card"
              style={{
                backgroundColor: "rgba(255, 251, 216, 0.6)",
                border: "2px solid #DA7422",
                transition: "transform 0.3s ease",
              }}
            >
              <img
                src={FastBookingImg}
                alt="Fast Booking"
                className="mb-3"
                style={{ maxHeight: "80px" }}
              />
              <h4 className="mb-3 fw-bold">Fast Booking</h4>
              <p>Reserve tickets in just a few clicks. No waiting, no hassle.</p>
            </div>
          </div>

          {/* Feature 2: Secure Payment */}
          <div className="col-md-4">
            <div
              className="p-4 rounded shadow text-center feature-card"
              style={{
                backgroundColor: "rgba(255, 251, 216, 0.6)",
                border: "2px solid #A59132",
                transition: "transform 0.3s ease",
              }}
            >
              <img
                src={SecureImg}
                alt="Secure Payment"
                className="mb-3 fw-bold"
                style={{ maxHeight: "80px" }}
              />
              <h4 className="mb-3 fw-bold">Secure Payment</h4>
              <p>Safe and secure transactions for peace of mind.</p>
            </div>
          </div>

          {/* Feature 3: 24/7 Support */}
          <div className="col-md-4">
            <div
              className="p-4 rounded shadow text-center feature-card"
              style={{
                backgroundColor: "rgba(255, 251, 216, 0.6)",
                border: "2px solid #625834",
                transition: "transform 0.3s ease",
              }}
            >
              <img
                src={SupportImg}
                alt="24/7 Support"
                className="mb-3 "
                style={{ maxHeight: "80px" }}
              />
              <h4 className="mb-3 fw-bold">24/7 Support</h4>
              <p>We’re here to help anytime. Assistance whenever you need it.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Hover effect for cards */}
      <style>
        {`
          .feature-card:hover {
            transform: translateY(-10px);
          }
        `}
      </style>
    </section>
  );
};

export default Features;
