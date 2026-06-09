import React from 'react'
import education from '../../images/education.svg'

export default function Education() {
  return (
    <div className='container mt-5'>
      <div className='row align-items-center'>

        {/* Left Image */}
        <div className='col-4'>
          <img
            src={education}
            alt="education"
            className='img-fluid'
          />
        </div>

        {/* Right Text */}
        <div className='col-8'>
          <h3>Free and open market education</h3>

          <p className='text-muted'>
            Varsity, the largest online stock market
            education book in the world covering
            everything from the basics to advanced trading.
          </p>

          <a href="">Varsity →</a>

          <p className='text-muted mt-4'>
            TradingQ&A, the most active trading and
            investment community in India.
          </p>

          <a href="">TradingQ&A →</a>
        </div>

      </div>
    </div>
  )
}