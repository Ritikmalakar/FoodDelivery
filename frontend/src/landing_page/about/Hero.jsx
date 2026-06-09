import React from "react";

export default function Hero() {
  return (
    <div className="container py-5">
      {/* Heading */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">
          We pioneered the discount broking model in India.
        </h1>

        <h2 className="fw-normal">
          Now, we are breaking ground with our technology.
        </h2>
      </div>

      <hr />

      {/* Content */}
      <div className="row mt-5">
        {/* Left */}
        <div className="col-md-6">
          <p className="text-muted">
            We kick-started operations on the 15th of August, 2010 with the goal
            of breaking all barriers that traders and investors face in India in
            terms of cost, support, and technology.
          </p>

          <p className="text-muted">
            Today, our disruptive pricing models and in-house technology have
            made us the biggest stock broker in India.
          </p>
        </div>

        {/* Right */}
        <div className="col-md-6">
          <p className="text-muted">
            In addition, we run a number of popular online educational and
            community initiatives to empower retail traders and investors.
          </p>

          <p className="text-muted">
            And yet, we are always up to something new. Catch up on the latest
            updates on our blog.
          </p>
        </div>
      </div>
    </div>
  );
}
