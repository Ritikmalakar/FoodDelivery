import React from "react";

export default function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Left Side Image */}
        <div className="col-md-6 p-3">
          <img src={imageUrl} alt={productName} className="img-fluid" />
        </div>

        {/* Right Side Content */}
        <div className="col-md-6 p-4">
          <h1 className="fw-bold mb-3">{productName}</h1>

          <p className="text-muted mb-4">{productDescription}</p>

          {/* Links */}
          <div className="mb-4">
            <a href={tryDemo} className="text-decoration-none me-4">
              Try Demo →
            </a>

            <a href={learnMore} className="text-decoration-none">
              Learn More →
            </a>
          </div>

          {/* Store Buttons */}
          <div>
            <img
              src={googlePlay}
              alt="Google Play"
              className="me-3"
              style={{ width: "140px" }}
            />

            <img src={appStore} alt="App Store" style={{ width: "140px" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
