import React from 'react'
import { FaInstagramSquare } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";

function Footer() {
  return (
    <div style={{backgroundColor:"#000000ff", width:"100%", height:"300px"}} className='d-flex justify-content-around'>
<div className='d-flex flex-column'>
    <h1 className='text-success  pt-3 '>RB<span className='text-light'>uilder</span></h1>
     <p className='text-light  pt-3  ' style={{width:'500px',textAlign:"justify"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla veniam optio nobis debitis, at cupiditate dolorum illum, adipisci eius, ad fugit mollitia cumque saepe exercitationem error! Deleniti id repellendus molestias Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla veniam optio nobis debitis, at cupiditate dolorum illum, adipisci eius, ad fugit mollitia cumque saepe exercitationem error! Deleniti id repellendus molestias</p></div>
    
    


    <div className='d-flex flex-column'>
      <h1 style={{color:"white"}} className='pt-3'>Links</h1>
      <ul className='text-light fs-2'>
          <li>Home</li>
          <li>History</li>
          <li>Download</li>
      </ul>
  
    </div>
    <div className='d-flex flex-column'>
   <h1 style={{color:"white"}} className='pt-3' >Follow us</h1>
    <div className='d-flex justify-content-around'>
     <FaInstagramSquare  className='text-light fs-1 '/>
     <FaFacebook className='text-light fs-1'/>
     <FaTwitterSquare className='text-light fs-1' />
    </div>
</div>
   

    
    

    </div>
  )
}

export default Footer