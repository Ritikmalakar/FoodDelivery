import React from "react";

export default function Hero() {
  return (
    <div className="container py-5">
      {/* Top Heading */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">Technology</h1>

        <p className="text-muted mt-3">
          Sleek, modern and intuitive trading platforms
        </p>

        <a href="#" className="text-decoration-none fw-semibold">
          Check out our investment offerings →
        </a>
      </div>

      <hr />
    </div>
  );
}
