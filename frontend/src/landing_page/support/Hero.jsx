import React from "react";

export default function Hero() {
  return (
    <div
      className="container-fluid py-5"
      style={{ backgroundColor: "#387ed1", color: "white" }}
    >
      <div className="container">
        {/* Top Row */}
        <div className="d-flex justify-content-between mb-5">
          <h4>Support Portal</h4>

          <a href="#" className="text-white">
            Track Tickets
          </a>
        </div>

        <div className="row">
          {/* Left Side */}
          <div className="col-md-6">
            <h2 className="mb-4">
              Search for an answer or browse help topics to create a ticket
            </h2>

            <input
              type="text"
              className="form-control p-3 mb-4"
              placeholder="Eg: how do i activate F&O, why is my order getting rejected.."
            />

            <div>
              <a href="#" className="text-white me-3">
                Track account opening
              </a>

              <a href="#" className="text-white me-3">
                Track segment activation
              </a>

              <a href="#" className="text-white me-3">
                Intraday margins
              </a>

              <a href="#" className="text-white">
                Kite user manual
              </a>
            </div>
          </div>

          {/* Right Side */}
          <div className="col-md-6 mt-4 mt-md-0">
            <h3>Featured</h3>

            <ol>
              <li className="mb-3">
                <a href="#" className="text-white">
                  Current Takeovers and Delisting – January 2024
                </a>
              </li>

              <li>
                <a href="#" className="text-white">
                  Latest Intraday leverages – MIS & CO
                </a>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
