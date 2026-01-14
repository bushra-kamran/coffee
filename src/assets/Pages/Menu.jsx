import React from 'react'
import Menucard from '../../Components/Menucard'
import Firstimg from '../Images/Firstimg.png'
import VLimg from '../Images/VLimg.png'
import MDimg from '../Images/MDimg.png'
import CBimg from '../Images/CBimg.png'
import CMimg from '../Images/CMimg.png'
import Aimg from '../Images/Aimg.png'
import icimg from '../Images/icimg.png' 
import HCimg from '../Images/HCimg.png' 
import CCimg from '../Images/CCimg.png' 
import CSimg from '../Images/CSimg.png' 


function Menu() {
  return (
    <>
    <div className='menu-page'>
      <Menucard img= {Firstimg} head="Classic Cappuccino" para="Rich espresso with creamy foam" price="$3.00"/>
      <Menucard img={VLimg}  head="Vanilla Latte" para="Smooth milk with vanilla flavor" price="$3.50"/>
      <Menucard img={MDimg}  head="Mocha Delight" para="Chocolate + espresso blend" price="$4.00"/> 
      <Menucard img={CBimg}  head="Cold Brew Coffee" para="Slow-brewed, bold, refreshing" price="$3.80"/>
      <Menucard img={CMimg}  head="Caramel Macchiato" para="Sweet caramel with layered espresso" price="$4.50"/>
      <Menucard img={Aimg} head="Americano" para="Strong espresso with hot water" price="$2.50"/>
      <Menucard img={icimg} head="Iced Latte" para="Chilled milk and espresso" price="$3.40"/> 
      <Menucard img={HCimg}  head="Hot Chocolate" para="Creamy cocoa comfort drink" price="$3.20"/>
      <Menucard img={CCimg} head="Cheese Croissant" para="Soft, buttery, cheesy bite" price="$2.00"/>
      <Menucard img={CSimg}  head="chicken sandwich" para="Fresh bread with juicy chicken" price="$4.80"/>
    </div>
    <br></br>
    </>
  )
}

export default Menu