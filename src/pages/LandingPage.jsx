import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
   <>
      <div style={{backgroundImage: "url('https://ceonfoundation.org/wp-content/uploads/2025/02/7e7bdbfathumbnail.jpeg')",width:"100%", height:"50vh",backgroundRepeat:"no-repeat",backgroundSize:"cover",}} className='d-flex justify-content-center align-items-center'>
        <div style={{backgroundColor:" rgba(255, 255, 255, 0.5) ", width:"500px",}} className='p-3 d-flex flex-column justify-content-center align-items-center'>
          <h2 className='text-center'>Designed to get hired</h2>
          <h4 className='text-center'>your skill,your story,your next job --all <br /><span>in one</span></h4>
         <Link to={"/resumegenerator"}> <button type='button' className='btn btn-primary '>MAKE YOUR RESUME</button></Link>
        </div>
  
  
  
      </div>

      <div>
        <h1 className='text-center mt-3'>Tools</h1>

<div className="row mt-5 ms-5">
  
  <div className="col-6 ps-5"><h1>Resume</h1>
  <p>Create unlimited new Resumes and easily edit them afterwards</p>
  <h1>Cover Letter</h1>
  <p>Easily wwrite proffessional cover letter</p>
  <h1>Jobs</h1>
  <p>Automatically recieve new and relevent job postings</p>
  <h1>Applications</h1>
  <p>Effortlessly manage and track your job application in a oraganized manner</p>
  </div>
  <div className="col-6">
    <img src="public/resume.png" alt="" />
  </div>
</div>

      </div>


      <div>
        <h1 className='text-center mt-5'>Testimony</h1>
        <div className="row ms-3">
          <div className="col-6 ms-5 mt-5">
            <h3>Trusted by proffessionals  worldwide</h3>
            <p></p>
          </div>
          <div className="col-6"></div>
        </div>
      </div>
   </>

    
  )
}

export default LandingPage