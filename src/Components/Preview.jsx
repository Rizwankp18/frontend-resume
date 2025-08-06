import React from 'react'
import Divider from '@mui/material/Divider';
import { FaFileDownload } from "react-icons/fa";

import { FaHistory } from "react-icons/fa";
import Edit from './Edit';
import { Link } from 'react-router-dom';

function Preview({resumeData,editId}) {

  console.log(resumeData);

  const { skills, name, jobTitle, location, email, phoneNumber, github, linkedin, portfolio, courseName, college, university, year, jobRole, company, companyLocation, duration, summary } = resumeData



  return (
    <>
      <div className='d-flex justify-content-end gap-3 mt-5'>
        <button className='btn btn-primary'><FaFileDownload /></button>
        <Edit editId={editId} />
        <Link to={"/history"}><button className='btn btn-primary'><FaHistory /></button></Link>
        <button className='btn btn-primary'>Back</button>
      </div>


      <div className='mx-5 my-3 shadow px-5'>
        <div className='text-center '>
          <h2 className='pt-3'>{name || "your name"} </h2>
          <span className='text-primary'>{jobTitle}</span>

        </div>
        <div className='text-center mt-2'>
          <h6>{phoneNumber} |{email} | {location}</h6>
        </div>
        <div className='text-center mt-3' >
          <a className='me-3 ms-3' href="{github}">GitHub</a> |
          <a className='me-3 ms-3' href="{linkedin}">LinkedIn</a>|
          <a className='me-3 ms-3' href="{portfolio}">Portfolio</a>|

        </div>
        <div className='mt-3'>
          <Divider>Summary</Divider>
          <p style={{ textAlign: "justify" }}>{summary}</p>
        </div>

        <div className='mt-3'>
          <Divider>Education</Divider>
          <div className='text-center mt-3'><h6>{courseName || "course name"}</h6>
            <h6>{college} | {university} | {year}</h6>

          </div>
        </div>
        <div className='mt-3'>
          <Divider>Professional Experience</Divider>
          <div className='text-center mt-3'><h6>{jobRole}</h6>
            <h6>{company} | {companyLocation} | {duration}</h6>

          </div>
        </div>
        <div className='mt-3'>
          <Divider>Skill</Divider>
          <div className='mt-3'>

            {
              skills?.map((item) => (<button className='btn btn-primary ms-3 mb-5'>{item}</button>))
            }

          </div>

        </div>
      </div>

    </>






  )
}

export default Preview