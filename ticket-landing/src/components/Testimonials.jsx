// components/Testimonials.jsx
import React from "react";
import AbstractBg from "../assets/abstract.jpg";
import Customer1 from "../assets/person1.svg";
import Customer2 from "../assets/person2.svg";

const Testimonials = () => {
  return (
    <section
      style={{
        position: "relative",
        color: "#FFFBD8",
        padding: "80px 0",
        backgroundImage: `url(${AbstractBg})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(98, 88, 52, 0.7)", // olive overlay
          zIndex: 1,
        }}
      ></div>

      {/* Content */}
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <h2
          className="text-center mb-5 fw-bold"
          style={{ fontFamily: "Roboto Slab, serif" }}
        >
          What Our Customers Say
        </h2>

        <div className="row g-4 justify-content-center">
          {/* Testimonial 1 */}
          <div className="col-md-4">
            <div
              className="p-4 rounded shadow text-center"
              style={{ backgroundColor: "#3f3e351a" }}
            >
              <img
                src={Customer1}
                alt="Jane Doe"
                style={{ width: "60px", borderRadius: "50%", marginBottom: "15px" }}
              />
              <p>"Booking tickets was fast and easy! Loved the process."</p>
              <h5 className="mt-3">– Jane Doe</h5>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="col-md-4">
            <div
              className="p-4 rounded shadow text-center"
              style={{ backgroundColor: "#3f3e351a" }}
            >
              <img
                src={Customer2}
                alt="John Smith"
                style={{ width: "60px", borderRadius: "50%", marginBottom: "15px" }}
              />
              <p>"I felt secure paying online. Excellent customer service!"</p>
              <h5 className="mt-3">– John Smith</h5>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
