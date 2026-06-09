import React from "react";
import person from "../../images/nitin.png"; // image add karo

export default function Team() {
  return (
    <div className="container py-5">
      {/* Heading */}
      <h2 className="text-center mb-5 fw-bold">People</h2>

      <div className="row align-items-center">
        {/* Left Image */}
        <div className="col-md-4 text-center">
          <img
            src={person}
            alt="Founder"
            className="img-fluid rounded-circle mb-3"
            style={{ width: "220px", height: "220px" }}
          />

          <h5 className="mb-1">Nithin Kamath</h5>
          <p className="text-muted">Founder, CEO</p>
        </div>

        {/* Right Text */}
        <div className="col-md-8">
          <p className="text-muted">
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader.
          </p>

          <p className="text-muted">
            Today, Zerodha has changed the landscape of the Indian broking
            industry.
          </p>

          <p className="text-muted">
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee.
          </p>

          <p className="text-muted">Playing basketball is his zen.</p>

          <a href="#" className="text-decoration-none me-3">
            Homepage
          </a>

          <a href="#" className="text-decoration-none me-3">
            TradingQnA
          </a>

          <a href="#" className="text-decoration-none">
            Twitter
          </a>
        </div>
      </div>
    </div>
  );
}
