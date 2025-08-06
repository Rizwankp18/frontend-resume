import React, { useEffect } from 'react'
import { FaEdit } from "react-icons/fa";
import { useState } from 'react';
import Button from '@mui/material/Button';
import Modal from 'react-bootstrap/Modal';
import TextField from '@mui/material/TextField';
import { Grid } from '@mui/material';
import { getAApi } from '../server/allApi';
import { IoIosCloseCircle } from "react-icons/io";



function Edit({ editId, }) {
  console.log(editId);


  const handleUpResume = async () => {
    try {

      const result = await getAApi(editId)
      console.log(result);
      setEditData(result.data)


    } catch (error) {
      console.log(error);

    }
  }

  const [editData, setEditData] = useState({
    name: " ",
    jobTitle: " ",
    location: " ",
    email: " ",
    phoneNumber: " ",
    github: " ",
    linkedin: " ",
    portfolio: " ",
    courseName: " ",
    college: " ",
    university: " ",
    year: " ",
    jobRole: " ",
    company: " ",
    companyLocation: " ",
    duration: " ",
    skills: [],
    summary: "",
    id: ""
  })


  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => {
    setShow(true);
    handleUpResume()
  }

  console.log(editData);
  const undo = (deleteSkill)=>{
    console.log(deleteSkill);
    setEditData({...editData,skills: editData.skills.filter((item)=>item !== deleteSkill)})
    

  }


  return (
    <div>

      <button className='btn btn-primary' onClick={handleShow}>
        <FaEdit />
      </button>




      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h3>Personal Information</h3>
          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Full Name"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
              />

            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Job Title"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.jobTitle}
                onChange={(e) => setEditData({ ...editData, jobTitle: e.target.value })} />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Location"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.location}
                onChange={(e) => setEditData({ ...editData, location: e.target.value })} />
            </Grid>

          </Grid>
          <h3 className='mt-4'>Contact Details</h3>
          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Email"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.email}
                onChange={(e) => setEditData({ ...editData, email: e.target.value })} />

            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Phone Number"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.phoneNumber}
                onChange={(e) => setEditData({ ...editData, phoneNumber: e.target.value })} />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="GitHub Profile Link"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.github}
                onChange={(e) => setEditData({ ...editData, github: e.target.value })} />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="LinkedIn Profile Link"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.linkedin}
                onChange={(e) => setEditData({ ...editData, linkedin: e.target.value })} />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label=" Portfolio Link"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.portfolio}
                onChange={(e) => setEditData({ ...editData, portfolio: e.target.value })} />
            </Grid>



          </Grid>
          <h3 className='mt-4'>Education Details</h3>
          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Course Name"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.courseName}
                onChange={(e) => setEditData({ ...editData, courseName: e.target.value })} />

            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="College name"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.college}
                onChange={(e) => setEditData({ ...editData, college: e.target.value })} />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="University"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.university}
                onChange={(e) => setEditData({ ...editData, university: e.target.value })} />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Year of PassOut"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.year}
                onChange={(e) => setEditData({ ...editData, year: e.target.value })} />
            </Grid>

          </Grid>
          <h3 className='mt-4'>Professional details</h3>
          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Job or Internship"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.jobRole}
                onChange={(e) => setEditData({ ...editData, jobRole: e.target.value })} />

            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Company name"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.company}
                onChange={(e) => setEditData({ ...editData, company: e.target.value })} />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Location"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.companyLocation}
                onChange={(e) => setEditData({ ...editData, companyLocation: e.target.value })} />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Duration"
                multiline
                maxRows={4}
                variant="standard"
                fullWidth
                value={editData?.duration}
                onChange={(e) => setEditData({ ...editData, duration: e.target.value })} />
            </Grid>

          </Grid>
          <h3 className='mt-4'>Skills & Certifications</h3>


          <TextField
            id="standard-multiline-flexible"
            label="Add Skill"
            multiline
            maxRows={4}
            variant="standard"
            fullWidth

          />

          <Button className='mt-3' variant="outlined">Add +</Button>

          <div className='mt-3' >
            <h5 className='mt-2'>Selected skills :</h5>
            <div>

              {
                editData?.skills.map((items)=>(<span className='btn btn-primary ms-3'>{items}<button className='btn btn-primary text-light' onClick={() => undo(items)}><IoIosCloseCircle /></button></span>))
              }
              
              
            </div>
            <div className='mt-3'>
              <h5>Added Skills :</h5>
            </div>


          </div>
          <h3 className='mt-4'>Professional Summary</h3>

          <TextField
            id="standard-multiline-flexible"
            label="Write a short summary of yourself"
            multiline
            maxRows={4}
            variant="standard"
            fullWidth
            rows={5}
            value={editData?.summary}
            onChange={(e) => setEditData({ ...editData, summary: e.target.value })} />

        </Modal.Body>
        <Modal.Footer>
          <button className='btn btn-danger' onClick={handleClose}>
            Close
          </button>
          <button className='btn btn-primary'>Update</button>
        </Modal.Footer>
      </Modal>

    </div>
  )
}

export default Edit