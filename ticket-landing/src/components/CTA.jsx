// components/CTA.jsx
import React from "react";

const CTA = () => {
  return (
    <section
      style={{
        backgroundColor: "#FFFBD8",
        color: "#c8c49eff",
        padding: "80px 0",
      }}
    >
      <div className="container text-center">
        <h2
          className="mb-4 text-dark"
          style={{ fontFamily: "Roboto Slab, serif", fontSize: "2.5rem" }}
        >
          Ready to Book Your Tickets?
        </h2>
        <p className="mb-4 text-dark" style={{ fontSize: "1.2rem" }}>
          Secure your spot in just a few clicks. Fast, simple, and reliable ticket booking.
        </p>
        <button
          className="btn btn-dark btn-lg"
          style={{ backgroundColor: "#30362F", borderColor: "#30362F", color: "#FFFBD8" }}
        >
          Book Now
        </button>
      </div>
    </section>
  );
};

export default CTA;
