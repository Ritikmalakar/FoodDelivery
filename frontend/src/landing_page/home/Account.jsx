import React from "react";

export default function Account() {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Left Side */}
        <div className="col-md-6">
          <h1 className="fw-bold mb-3">Open a Zerodha account</h1>

          <p className="text-muted mb-4">
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
            F&O trades.
          </p>

          <button className="btn btn-primary px-4 py-2">Sign up Now</button>
        </div>

        {/* Right Side Image */}
        <div className="col-md-6 text-center">
          <img
            src="https://zerodha.com/static/images/account_open.svg"
            alt="account"
            className="img-fluid"
          />
        </div>
      </div>
    </div>
  );
}
