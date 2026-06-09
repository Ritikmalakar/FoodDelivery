import React from "react";

import streak from "../../images/ecosystem.png";
import sensibull from "../../images/education.svg";
import zerodhaFund from "../../images/largestBroker.svg";
import goldenpi from "../../images/goldenpiLogo.png";
import ditto from "../../images/dittologo.png";
import smallcase from "../../images/console.png";

export default function Universe() {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2>The Zerodha Universe</h2>
        <p className="text-muted">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      <div className="row text-center">
        <div className="col-md-4 mb-4">
          <img src={smallcase} className="img-fluid" />
        </div>

        <div className="col-md-4 mb-4">
          <img src={streak} className="img-fluid" />
        </div>

        <div className="col-md-4 mb-4">
          <img src={sensibull} className="img-fluid" />
        </div>

        <div className="col-md-4 mb-4">
          <img src={zerodhaFund} className="img-fluid" />
        </div>

        <div className="col-md-4 mb-4">
          <img src={goldenpi} className="img-fluid" />
        </div>

        <div className="col-md-4 mb-4">
          <img src={ditto} className="img-fluid" />
        </div>
      </div>

      <div className="text-center">
        <button className="btn btn-primary">Sign up now</button>
      </div>
    </div>
  );
}
