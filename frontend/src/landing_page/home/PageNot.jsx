import React from "react";
import { Link } from "react-router-dom";

export default function PageNot() {
  return (
    <div
      className="container d-flex flex-column justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <h1 className="display-1 fw-bold text-primary">404</h1>

      <h3 className="mb-3">Page Not Found</h3>

      <p className="text-muted text-center">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link to="/" className="btn btn-primary mt-3">
        Go Back Home
      </Link>
    </div>
  );
}
