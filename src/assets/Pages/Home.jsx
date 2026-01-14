import React from 'react'
 import About from './About' 
import Menu from './Menu'
import Gallery from './Gallery'
import Contact from './Contact'




function Home() {
  return (
    <>
    <div className='homeside'>
    {/* right side*/}
    <div className='rightside'>
      <h1>Best Coffee</h1>
     <h4>Make your day great with our<br></br>special coffee!</h4>
     <p>Welcome to our coffee paradise, where<br></br>every beans tells a story and every cup<br></br>sparks joys</p>
     <span>
      <button>Order Now</button>
      <button>Contact Us </button>
     </span>
    </div>
    {/* left side*/}
    <div className='leftside'>
       <img src='https://png.pngtree.com/png-clipart/20240810/original/pngtree-flying-cup-of-coffee-with-splash-and-png-image_15739217.png'></img>
    </div>
    </div>
    <About/> 
    <div className='menuheading'><h1>OUR MENU</h1></div>
    <Menu />
     <h2 className="gallery-title">OUR GALLERY</h2>
    <Gallery/>
     <h1 className="contact-title">CONTACT US</h1>
     <Contact/>
     
     
    </>
    
  )
}

export default Home