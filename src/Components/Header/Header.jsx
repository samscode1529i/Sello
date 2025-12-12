import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <div className='header'>
      <div className="hero">
        <div className='side'>
          <div className='side-line'>
            <h3>INTRO</h3>
            <span></span>
            <h3 className='number'>01</h3>
          </div>
        </div>

        <div className='hero-main'>
          <h1>SALE OFF! UP TO 70%</h1>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s</p>
          <button className='underline-btn'>
            SHOP NOW 
          </button>

        </div>

      </div>
    </div>
  )
}

export default Header