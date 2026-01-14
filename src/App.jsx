import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Home from './assets/Pages/Home'
import About from './assets/Pages/About'
import Menu from './assets/Pages/Menu'
import Gallery from './assets/Pages/Gallery'
import Contact from './assets/Pages/Contact'
import Nav from './Components/Nav'
import Footer from './Components/Footer'


function App() {
  return (
    <>
      <Nav />{/* calling navbar */}
      {/* Router start */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      {/* router end */}
      <Footer/>
    </>
  )
}

export default App;
