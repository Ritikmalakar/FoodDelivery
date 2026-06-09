import React from "react";

export default function RightSection({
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
        {/* Left Content */}
        <div className="col-md-6 p-4">
          <h1 className="fw-bold mb-3">{productName}</h1>

          <p className="text-muted mb-4">{productDescription}</p>

          {/* Links */}
          <div className="mb-4">
            <a href={tryDemo} className="text-decoration-none me-4">
              Learn More →
            </a>

            <a href={learnMore} className="text-decoration-none">
              Try Demo →
            </a>
          </div>

          {/* Store Buttons */}
          <div>
            {googlePlay && (
              <img
                src={googlePlay}
                alt="Google Play"
                className="me-3"
                style={{ width: "140px" }}
              />
            )}

            {appStore && (
              <img src={appStore} alt="App Store" style={{ width: "140px" }} />
            )}
          </div>
        </div>

        {/* Right Image */}
        <div className="col-md-6 p-3 text-center">
          <img src={imageUrl} alt={productName} className="img-fluid" />
        </div>
      </div>
    </div>
  );
}
