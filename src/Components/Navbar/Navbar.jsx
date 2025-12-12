import React from 'react'
import './Navbar.css'
import { useState } from 'react'
import logo from '../../assets/images/Group 2.png'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBars, faTimes } from "@fortawesome/free-solid-svg-icons"
import legs from '../../assets/images/slider3-element1-1.png'
const Navbar = () => {
  
    const [open, setOpen] = useState(false)
  return (
    <>
        <div className='navbar'>
            <div className='nav-container'>

              <img src={logo} alt="logo" className='logo' />

              <ul className="nav-links">
                <li><a href="#" className='home'>Home</a></li>
                <li><a href="#">Product</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Contact</a></li>
              </ul>

              <span className="icon" onClick={() => setOpen(!open)}>
                {
                  open ? (
                    <FontAwesomeIcon icon={faTimes} size="2x" />
                  ) : (
                    <FontAwesomeIcon icon={faBars} size="2x" />
                  )
                }
              </span>

              <span className='legs-img'>
                <img src={ legs } alt="leg-img" />
              </span>



            </div>

            {/* Mobile Dropdown Menu */}
            <ul className={`mobile-menu ${open ? "open" : "" }`}>
              <li><a href="#" onClick={() => setOpen(false)}>Home</a></li>
              <li><a href="#" onClick={() => setOpen(false)}>Product</a></li>
              <li><a href="#" onClick={() => setOpen(false)}>Blog</a></li>
              <li><a href="#" onClick={() => setOpen(false)}>Contact</a></li>
            </ul>
        </div>
    </>
  )
}

export default Navbar