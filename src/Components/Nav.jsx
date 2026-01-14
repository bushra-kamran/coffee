import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../assets/Images/Logo.png';


function Nav() {
  return (
    <>
    <div className="nav">
         <img src={Logo} alt='Logo'></img> 
      <h3>Bean And Blossom </h3>
      <div>
      <Link to="/">Home</Link>
       <Link to="/about">About</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/contact">Contact</Link> 
      </div>
    </div>
    </>
  )
}

export default Nav
