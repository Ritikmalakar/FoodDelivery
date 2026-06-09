import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../images/logo.svg";

export default function Navbar() {
  const [showMenu, setShowMenu] = useState(false);

  const closeMenu = () => {
    setShowMenu(false);
  };

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom">
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand" to="/" onClick={closeMenu}>
          <img src={logo} alt="logo" style={{ width: "120px" }} />
        </Link>

        {/* Heading + Toggle */}
        <div className="d-flex align-items-center ms-auto">
          <span className="fw-bold me-3">Menu</span>

          <button
            className="navbar-toggler"
            type="button"
            onClick={() => setShowMenu(!showMenu)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        {/* Menu */}
        <div className={`collapse navbar-collapse ${showMenu ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/" onClick={closeMenu}>
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/signup" onClick={closeMenu}>
                Signup
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about" onClick={closeMenu}>
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/product" onClick={closeMenu}>
                Products
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/pricing" onClick={closeMenu}>
                Pricing
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/support" onClick={closeMenu}>
                Support
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
