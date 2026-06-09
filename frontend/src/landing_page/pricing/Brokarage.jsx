import React from "react";
import intradayTrades from "../../images/intradayTrades.svg";
import largestBroker from "../../images/largestBroker.svg";
import coin from "../../images/coin.png";

export default function Brokarage() {
  return (
    <div className="container py-5">
      <div className="row text-center">
        <div className="col-md-4 mb-4">
          <img
            src={coin}
            alt="Equity"
            className="img-fluid mb-3"
            style={{ width: "220px" }}
          />
          <h4>Free equity delivery</h4>
          <p className="text-muted small">
            All equity delivery investments are absolutely free.
          </p>
        </div>

        <div className="col-md-4 mb-4">
          <img
            src={intradayTrades}
            alt="Intraday"
            className="img-fluid mb-3"
            style={{ width: "220px" }}
          />
          <h4>Intraday and F&O trades</h4>
          <p className="text-muted small">Flat ₹20 or 0.03% per order.</p>
        </div>

        <div className="col-md-4 mb-4">
          <img
            src={largestBroker}
            alt="Broker"
            className="img-fluid mb-3"
            style={{ width: "220px" }}
          />
          <h4>Free direct MF</h4>
          <p className="text-muted small">
            All direct mutual fund investments are free.
          </p>
        </div>
      </div>
    </div>
  );
}
