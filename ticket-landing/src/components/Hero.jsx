import React from "react";
import TicketImage from "../assets/ticketbooking.png";
import "../index.css";

const Hero = () => {
  return (
    <section
      style={{
        backgroundColor: "#30362F",
        color: "#FFFBD8",
        minHeight: "80vh",
      }}
      className="d-flex align-items-center"
    >
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h1 className="display-4 fw-bold hero-text">Book Your Tickets Easily</h1>
            <p className="lead my-4">
              Quick, simple, and secure booking. Start planning your trip today!
            </p>
            <button
              className="btn"
              style={{ backgroundColor: "#DA7422", color: "#FFFBD8" }}
            >
              Book Now
            </button>
          </div>

          <div className="col-md-6 text-center">
            <img
              src={TicketImage}
              alt="Ticket Booking"
              className="img-fluid rounded"
              style={{
                maxWidth: "80%",
                maxHeight: "400px",
                objectFit: "contain",
                opacity: 0.9,
                padding: "1rem",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
