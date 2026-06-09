import React from "react";
import { FaPlusCircle, FaUser, FaChartBar } from "react-icons/fa";

export default function CreateTicket() {
  return (
    <div className="container py-5">
      <h2 className="mb-5">To create a ticket, select a relevant topic</h2>

      <div className="row">
        {/* Column 1 */}
        <div className="col-md-4 mb-4">
          <h4 className="mb-4">
            <FaPlusCircle className="me-2" />
            Account Opening
          </h4>

          <p>
            <a href="#">Online Account Opening</a>
          </p>
          <p>
            <a href="#">Offline Account Opening</a>
          </p>
          <p>
            <a href="#">Company, Partnership and HUF Account Opening</a>
          </p>
          <p>
            <a href="#">NRI Account Opening</a>
          </p>
          <p>
            <a href="#">Charges at Zerodha</a>
          </p>
        </div>

        {/* Column 2 */}
        <div className="col-md-4 mb-4">
          <h4 className="mb-4">
            <FaUser className="me-2" />
            Your Zerodha Account
          </h4>

          <p>
            <a href="#">Login Credentials</a>
          </p>
          <p>
            <a href="#">Account Modification and Segment Addition</a>
          </p>
          <p>
            <a href="#">DP ID and Bank details</a>
          </p>
          <p>
            <a href="#">Your Profile</a>
          </p>
          <p>
            <a href="#">Transfer and conversion of shares</a>
          </p>
        </div>

        {/* Column 3 */}
        <div className="col-md-4 mb-4">
          <h4 className="mb-4">
            <FaChartBar className="me-2" />
            Your Zerodha Account
          </h4>

          <p>
            <a href="#">Margin/leverage, Product</a>
          </p>
          <p>
            <a href="#">Kite Web and Mobile</a>
          </p>
          <p>
            <a href="#">Trading FAQs</a>
          </p>
          <p>
            <a href="#">Corporate Actions</a>
          </p>
          <p>
            <a href="#">Kite API</a>
          </p>
        </div>
      </div>
    </div>
  );
}
