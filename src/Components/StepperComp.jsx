import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { Grid } from '@mui/material';
import { IoIosCloseCircle } from "react-icons/io";
import { addResume } from '../server/allApi';
import { toast } from 'react-toastify';

const steps = ['Basic Information', 'Contact Details', 'Education details', 'Work experience', 'Skils & Certifications', 'Review & Submit'];

function StepperComp({ resumeData, setResumeData, setIsFinished , setEditId}) {
  console.log(resumeData);
  const [inputSkill, setInputSkill] = useState("")
  console.log(inputSkill);

  const { skills,name,jobTitle,location,email,phoneNumber,github,linkedin,portfolio,courseName,college,university,year,jobRole,company,companyLocation,duration,summary } = resumeData
  console.log(skills);

  const undo = (deleteSkill)=>{
    console.log(deleteSkill);
    setResumeData({...resumeData,skills:skills.filter((item)=>item !== deleteSkill)})
    

  }

  const handleSubmit = async()=>{

    if(!skills || !name || !jobTitle || !location || !email || !phoneNumber || !github || !linkedin || !portfolio || !courseName || !college || !university || !year || !jobRole || !company || !companyLocation || !duration || !summary){
      toast.info(`fill the form completely`)
    }else{
      try {const result = await  addResume(resumeData)
   console.log(result);
   setEditId(result.data.id)
   if(result.status >=200 && result.status <300){
    toast.success(`resume added successfully`)
    setIsFinished(true)
   }else{
    toast.error(`error in adding resume`)
   }
  
} catch (error) {
  console.log(`server error ${error}`);
  alert( `server error,please try again`)
  
  
}
    }




   
   
  }

  const Suggestions = ["HTML", "CSS", "REACT", "MongoDb", "Angular"]


  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
    setResumeData(
      {
      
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
      
      
      }
    )
  };
  const addSkill = (skill) => {
    console.log(skill);
    if (!skill) {
      toast.info("fill the skill")
    } else {
      if (skills.includes(skill)) {
        toast.warning("skill already added")


      } else {
        setResumeData({ ...resumeData, skills: [...skills, skill] })
      }
      setInputSkill("")
    }


  }
  const renderStepperContent = (steps) => {
    switch (steps) {
      case 0: return (
        <>
          <h3>Personal Information</h3>
          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Full Name"
                multiline
                maxRows={4}
                variant="standard"
                onChange={(e) => setResumeData({ ...resumeData, name: e.target.value })}
                value={resumeData.name}
                fullWidth />

            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Job Title"
                multiline
                value={resumeData.jobTitle}
                onChange={(e) => setResumeData({ ...resumeData, jobTitle: e.target.value })}
                maxRows={4}
                variant="standard"
                fullWidth />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Location"
                onChange={(e) => setResumeData({ ...resumeData, location: e.target.value })}
                multiline
                maxRows={4}
                variant="standard"
                value={resumeData.location}
                fullWidth />
            </Grid>

          </Grid></>


      )
      case 1: return (
        <>
          <h3>Contact Details</h3>
          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Email"
                onChange={(e) => setResumeData({ ...resumeData, email: e.target.value })}
                multiline
                maxRows={4}
                variant="standard"
                value={resumeData.email}
                fullWidth />

            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Phone Number"
                onChange={(e) => setResumeData({ ...resumeData, phoneNumber: e.target.value })}
                multiline
                maxRows={4}
                variant="standard"
                value={resumeData.phoneNumber}
                fullWidth />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="GitHub Profile Link"
                onChange={(e) => setResumeData({ ...resumeData, github: e.target.value })}
                multiline
                maxRows={4}
                value={resumeData.github}
                variant="standard"
                fullWidth />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="LinkedIn Profile Link"
                onChange={(e) => setResumeData({ ...resumeData, linkedin: e.target.value })}
                multiline
                maxRows={4}
                value={resumeData.linkedin}
                variant="standard"
                fullWidth />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label=" Portfolio Link"
                onChange={(e) => setResumeData({ ...resumeData, portfolio: e.target.value })}
                multiline
                maxRows={4}
                value={resumeData.portfolio}
                variant="standard"
                fullWidth />
            </Grid>



          </Grid></>)


      case 2: return (
        <>
          <h3>Education Details</h3>
          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Course Name"
                onChange={(e) => setResumeData({ ...resumeData, courseName: e.target.value })}
                multiline
                value={resumeData.courseName}
                maxRows={4}
                variant="standard"
                fullWidth />

            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="College name"
                onChange={(e) => setResumeData({ ...resumeData, college: e.target.value })}
                multiline
                value={resumeData.college}
                maxRows={4}
                variant="standard"
                fullWidth />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="University"
                onChange={(e) => setResumeData({ ...resumeData, university: e.target.value })}
                multiline
                maxRows={4}
                value={resumeData.university}
                variant="standard"
                fullWidth />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Year of PassOut"
                onChange={(e) => setResumeData({ ...resumeData, year: e.target.value })}
                multiline
                maxRows={4}
                value={resumeData.year}
                variant="standard"
                fullWidth />
            </Grid>

          </Grid></>


      )

      case 3: return (
        <>
          <h3>Professional details</h3>
          <Grid container spacing={2}>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Job or Internship"
                onChange={(e) => setResumeData({ ...resumeData, jobRole: e.target.value })}
                multiline
                value={resumeData.jobRole}
                maxRows={4}
                variant="standard"
                fullWidth />

            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Company name"
                onChange={(e) => setResumeData({ ...resumeData, company: e.target.value })}
                multiline
                value={resumeData.company}
                maxRows={4}
                variant="standard"
                fullWidth />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Location"
                onChange={(e) => setResumeData({ ...resumeData, companyLocation: e.target.value })}
                multiline
                maxRows={4}
                value={resumeData.companyLocation}
                variant="standard"
                fullWidth />
            </Grid>
            <Grid size={12}>
              <TextField
                id="standard-multiline-flexible"
                label="Duration"
                onChange={(e) => setResumeData({ ...resumeData, duration: e.target.value })}
                multiline
                value={resumeData.duration}
                maxRows={4}
                variant="standard"
                fullWidth />
            </Grid>

          </Grid></>


      )
      case 4: return (
        <>
          <h3>Skills & Certifications</h3>


          <TextField
            onChange={(e) => setInputSkill(e.target.value)}
            id="standard-multiline-flexible"
            label="Add Skill"
            multiline
            maxRows={4}
            variant="standard"
            fullWidth
            value={inputSkill}
          />

          <Button onClick={() => addSkill(inputSkill)} className='mt-3' variant="outlined">Add +</Button>

          <div className='mt-3' >
            <h5>Suggestions :</h5>
            <div>
              {
                Suggestions?.map((item) => (<Button onClick={() => addSkill(item)} className='mt-3 me-2' variant="outlined">{item}</Button>

                ))
              }

            </div>
            <div className='mt-3'>
              <h5>Added Skills :</h5>
              {
                skills?.length > 0 ?
                  skills?.map((item) => (
                    <span className='btn btn-primary me-3 mb-3'>{item}<button className='btn btn-primary' onClick={() => undo(item)}><IoIosCloseCircle /></button></span>
                  )) : " "
              }
            </div>


          </div>


        </>
      )
      case 5: return (
        <>
          <h3>Professional Summary</h3>

          <TextField
            id="standard-multiline-flexible"
            label="Write a short summary of yourself"
            onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
            multiline
            value={resumeData.summary}
            maxRows={4}
            variant="standard"
            fullWidth
            rows={5} />

        </>
      )
      default: null;

    }


  }

  return (
    <>
      <Box sx={{ width: '100%' }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            // if (isStepOptional(index)) {
            //   labelProps.optional = (
            //     <Typography variant="caption">Optional</Typography>
            //   );
            // }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleReset}>Reset</Button>
              <button className='btn btn-success' onClick={handleSubmit}>Submit</button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
            {renderStepperContent(activeStep)}
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )}
              <Button onClick={handleNext}>
                {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
              </Button>
            </Box>
          </React.Fragment>
        )}
      </Box>
    </>
  )
}

export default StepperComp