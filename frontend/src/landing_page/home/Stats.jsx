import React from 'react'
import ecosystem from '../../images/ecosystem.png'

export default function Stats() {
  return (
    <div className='container mt-5'>
      <div className='row align-items-center'>

        {/* Left Side Text */}
        <div className='col-6'>
          <h2>Trust with confidence</h2>

          <h5 className='mt-4'>Customer-first always</h5>
          <p>
            That's why 1.3+ crore customers trust Zerodha
            with ₹3.5+ lakh crores of equity investments.
          </p>

          <h5>No spam or gimmicks</h5>
          <p>
            No gimmicks, spam, or annoying push
            notifications. High quality apps.
          </p>

          <h5>The Zerodha universe</h5>
          <p>
            Not just an app, but a whole ecosystem.
            Our investments in startups build
            products for your needs.
          </p>

          <h5>Do better with money</h5>
          <p>
            With initiatives like Nudge and Kill Switch,
            we help you use money wisely.
          </p>
        </div>

        {/* Right Side Image */}
        <div className='col-6'>
          <img
            src={ecosystem}
            alt="ecosystem"
            className='img-fluid'
          />
        </div>

      </div>
    </div>
  )
}