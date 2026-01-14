import React from 'react'
function Menucard(Data) {
    console.log(Data);
  return (
        <>
        <div className='menu-main'>
    <div className='menu-section'>
      <img src= {Data.img} alt='menu-img'></img>
      <h3>{Data.head}</h3>
      <p>{Data.para}</p>
      <button>{Data.price}</button>
    </div>
    </div>
    </>
  )
}
export default Menucard