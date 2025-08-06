import React, { useState } from 'react'
import StepperComp from '../Components/StepperComp'
import Preview from '../Components/Preview'
import { Email } from '@mui/icons-material'
import { duration } from '@mui/material'

function Form() {

const [resumeData,setResumeData]= useState({

name :" ",
jobTitle :" ",
location :" ",
email:" ",
phoneNumber :" ",
github :" ",
linkedin :" ",
portfolio:" ",
courseName :" ",
college :" ",
university :" ",
year:" ",
jobRole :" ",
company :" ",
companyLocation:" ",
duration :" ",
skills :[],
summary:""


})
const [isFinished,setIsFinished]=useState(false)


const [editId,setEditId]=useState("")


  return (
    <>


    
    <div className='container mt-5'>
{
  isFinished ?
  <div className="row">
    <div className="col-3"></div>
    <div className="col-6">
        <Preview resumeData={resumeData} editId={editId}/>
    </div>
      <div className="col-3"></div></div>

      :
      <div className="row">
    <div className="col-6">
        <StepperComp resumeData={resumeData} setResumeData={setResumeData} setIsFinished={setIsFinished} setEditId={setEditId}/>
    </div>
    <div className="col-6">
        <Preview resumeData={resumeData}/>
    </div>
</div>
}







    </div>
    
    
    </>
  )
}

export default Form