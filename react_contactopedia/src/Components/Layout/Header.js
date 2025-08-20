import React from 'react'
import logo512 from '../../Images/logo512.png';

function Header() {
  return (
    <div className="py-2 pl-2" style={{borderBottom:"1px solid #777"}}>
      <img src = {logo512} alt="" style={{height:"35px", verticalAlign:"top"}}/>
      <span className="h2 pt-4 m-2 ">ContactOPedia</span>
      
    </div>
  )
}

export default Header
