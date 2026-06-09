import React from 'react'
import homeHero from '../../images/homeHero.png'

export default function Hero() {
  return (
    <div className='container mt-5 text-center'>
      
      <img 
        src={homeHero} 
        alt="hero" 
        className='img-fluid'
      />

      <h1 className='mt-4'>Invest in everything</h1>

      <p>
        Online Platform to invest in stock,
        mutual funds and more
      </p>

      <button className='btn btn-primary'>
        Sign Up
      </button>

    </div>
  )
}