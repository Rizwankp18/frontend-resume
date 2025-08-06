import React from 'react'
import { Link } from 'react-router-dom'
import { FaNoteSticky } from "react-icons/fa6";
import { FaFileDownload } from "react-icons/fa";


function ResumeGenerator() {
  return (
    <div>
      <h4 className='text-center mt-5'>Create a job winning resume in minute</h4>
      <div className='row d-flex justify-content-center align-items-center mt-5'>
        <div className='col-md-4'>
          <div style={{backgroundColor:"white",width:"400px",}} className='shadow-lg d-flex justify-content-center align-items-center flex-column p-5'>
            <FaNoteSticky className='text-primary fs-1' />
            <h3>Add your information</h3>
            <p>Add pre-written examples to each seaction</p>
            <h5>Step 1</h5>
    
    
          </div>
        </div>
        <div className='col-md-4'>
          <div style={{backgroundColor:"white",width:"400px",marginLeft:"100px"}} className='shadow-lg d-flex justify-content-center align-items-center flex-column p-5'>
<FaFileDownload className='text-danger fs-1'/>
            <h3>Download Your Resume</h3>
            <p>Download and start applying</p>
            <h5>Step 2</h5>
    
    
          </div>
        </div>
      </div>

     <div className='d-flex justify-content-center align-items-center mt-5'> <Link to={"/form"}><button className='btn btn-primary px-5 py-3 text-center' type='button'><h3>Start</h3></button></Link></div>
    </div>
  )
}

export default ResumeGenerator