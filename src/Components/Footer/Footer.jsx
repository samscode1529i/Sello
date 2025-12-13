import React from 'react'
import './Footer.css'
import logo from '../../assets/images/Group 2.png'
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";



const Footer = () => {
  return (
    <div>
        <div className="footer">
            <div className="footer-item">
                <img src={ logo } />
                <a href="#">184 Main Rd E, St Albans 
                VIC 3021, Australia</a>
                <a href="#">contact@company.com</a>
                <a href="#">+001 223 322 22</a>
                <div className="icons">
                    <FaFacebookF />
                    <FaInstagram />
                    <FaTwitter />
                    <FaYoutube />
                </div>
            </div>

            <div className="footer-item">
                <h4>INFORMATION</h4>
                <a href="#">About Us</a>
                <a href="#">Contact Us</a>
                <a href="#">Terms & Conditions</a>
                <a href="#">Returns & Exchanges</a>
                <a href="#">Shipping and dilivery</a>
            </div>
            <div className="footer-item">
                <h4>QUICK LINKS</h4>
                <a href="#">Store Locations</a>
                <a href="#">My Account</a>
                <a href="#">Order Tracking</a>
                <a href="#">Size Guiding</a>
                <a href="#">FAQs</a>

            </div>
            <div className="footer-item">
                <h4>PAYMENT</h4>
                <a href="#">Accounts</a>
                <a href="#">Free Shipping</a>
                <a href="#">Support</a>
                <a href="#">30 Days Product Return</a>
                <a href="#">100% Payment Secure</a>

            </div>
        </div>

        <div className="footer-under">
            <p>Copyright © 2019 Sello all rights reserved. Powered by Samuel Irenikase</p>
        </div>
    </div>
  )
}

export default Footer