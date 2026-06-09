import React from "react";
import logo from "../../images/logo.svg";

export default function Footer() {
  return (
    <footer className="bg-light border-top mt-5 pt-5 pb-3">
      <div className="container">
        <div className="row">
          {/* Logo + Text */}
          <div className="col-md-4 mb-4">
            <img src={logo} alt="logo" style={{ width: "120px" }} />
            <p className="text-muted mt-3">
              © 2026 Your Company. <br />
              All rights reserved.
            </p>
          </div>

          {/* Company */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">Company</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-decoration-none text-secondary">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-none text-secondary">
                  Products
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-none text-secondary">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold">Support</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-decoration-none text-secondary">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-none text-secondary">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-none text-secondary">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold">Account</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-decoration-none text-secondary">
                  Login
                </a>
              </li>
              <li>
                <a href="#" className="text-decoration-none text-secondary">
                  Signup
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr />

        {/* Bottom */}
        <p className="text-center text-muted small mb-0">
          Made with React & Bootstrap
        </p>
      </div>
    </footer>
  );
}
