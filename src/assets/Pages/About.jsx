/* import React from "react";

function About() {
  return (
    <div className="about-section">
    
      <div className="about-img">
        <img
          src="https://images.unsplash.com/photo-1500644970114-4ff3c3dfb61f"
          alt="about"
        />
      </div>

      <div className="about-text">
        <h1>ABOUT US</h1>
        <p>
          At Coffee House, we pride ourselves on being the perfect destination for coffee lovers 
          and conversation seekers. We provide an exceptional coffee experience in a cozy and 
          inviting atmosphere.
        </p>

        <div className="icons">
          <i>🌐</i>
          <i>📸</i>
          <i>✖</i>
        </div>
      </div>

    </div>
  );
}

export default About; */

import React from 'react'

function About() {
  return (
    <>
{/* bottom section */}
<div className='about-section'>
  <div className="about-img">
        <img src= "https://png.pngtree.com/png-clipart/20190903/ourmid/pngtree-coffee-mixers-in-coffee-shop-vector-logo-design-png-image_1716975.jpg" alt='img'></img>
      </div>
      <div className="about-text">
        <h1>ABOUT US</h1>
        <p>
          At Coffee House, we pride ourselves on being the perfect destination for coffee lovers 
          and conversation seekers.We provide an exceptional coffee experience in a cozy and 
          inviting atmosphere.
        </p>
         <div className="icons">
          <i>🌐</i>
          <i>📸</i>
          <i>✖</i>
        </div> 
        <div className='btn'>
      <button>Order Now</button>
      <button>Contact Us </button>
     </div>
    </div>
    </div>
    </>
  )
}

export default About