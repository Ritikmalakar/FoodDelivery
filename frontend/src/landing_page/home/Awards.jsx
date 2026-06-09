import React from 'react'
import largestBroker from '../../images/largestBroker.svg'

export default function Awards() {
  return (
    <div className='container mt-5'>
      <div className='row align-items-center'>

        {/* Left Side Image */}
        <div className='col-6'>
          <img
            src={largestBroker}
            alt="broker"
            className='img-fluid'
          />
        </div>

        {/* Right Side Text */}
        <div className='col-6'>
          <h2>Largest Stock Broker in India</h2>

          <p className='text-muted'>
            2+ million Zerodha clients contribute to over 15%
            of all retail order volumes in India daily.
          </p>

          <div className='row'>
            <div className='col-6'>
              <ul>
                <li>Futures and Options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>
            </div>

            <div className='col-6'>
              <ul>
                <li>Stocks & IPOs</li>
                <li>Direct mutual funds</li>
                <li>Bonds and Govt Securities</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}