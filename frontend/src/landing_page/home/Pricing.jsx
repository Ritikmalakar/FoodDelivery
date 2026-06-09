import React from 'react'

export default function Pricing() {
  return (
    <div className='container mt-5'>

      <div className='row align-items-center'>

        {/* Left */}
        <div className='col-4'>
          <h2>Unbeatable pricing</h2>

          <p className='text-muted'>
            We pioneered the concept of discount
            broking and price transparency in India.
          </p>

          <a href="">See pricing →</a>
        </div>

        {/* Right */}
        <div className='col-8'>
          <div className='row text-center'>

            <div className='col border p-4'>
              <h2>₹0</h2>
              <p>Free equity delivery and direct mutual funds</p>
            </div>

            <div className='col border p-4'>
              <h2>₹20</h2>
              <p>Intraday and F&O</p>
            </div>

          </div>
        </div>

      </div>

      
    </div>
  )
}