import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { addResumeAPI } from '../service/allAPI';
import Swal from 'sweetalert2'

const steps = ['Basic Information', 'Contact Details', 'Education details', "Work Experience", "Skills & Certifications", "Review & Submit"];

function Steps({ setUserInput, userInput, setIsResumeAdded, setIsResumeId }) {
    const [activeStep, setActiveStep] = React.useState(0);
    const [skipped, setSkipped] = React.useState(new Set());
    const [inputSkill, setInputSkill] = useState("")


    console.log(userInput);

    const SkillsSuggestionArray = ["HTML", "CSS", "JAVASCRIPT", "REACT", "MONGODB", "NODEJS"]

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
    };

    const addSkill = (inputSkill) => {
        // console.log("user Input skill :" + inputSkill);
        if (inputSkill) {
            if (userInput.skill.includes(inputSkill)) {
                alert("Given skill already Existing.... Add Another...")
            } else {
                setUserInput({ ...userInput, skill: [...userInput.skill, inputSkill] })
            }
        }
    }

    const removeSkill = (skill) => {
        console.log(skill);
        setUserInput({ ...userInput, skill: userInput.skill.filter(item => item != skill) })
    }

    const renderStepArrayContent = (stepCount) => {
        switch (stepCount) {
            case 0: return (
                <div>
                    <h1>Personal Details</h1>
                    <div className='d-flex row p-3'>
                        <TextField value={userInput.profesionalData.name} onChange={(e) => setUserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, name: e.target.value } })} id="name" label="Full Name" variant="standard" />
                        <TextField value={userInput.profesionalData.jobTitle} onChange={(e) => setUserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, jobTitle: e.target.value } })} id="job-title" label="Job Title" variant="standard" />
                        <TextField value={userInput.profesionalData.location} onChange={(e) => setUserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, location: e.target.value } })} id="location" label="Location" variant="standard" />
                    </div>
                </div>
            )
            case 1: return (
                <div>
                    <h1>Contact Details</h1>
                    <div className='d-flex row p-3'>
                        <TextField value={userInput.profesionalData.email} onChange={(e) => setUserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, email: e.target.value } })} id="email" label="Email" variant="standard" />
                        <TextField value={userInput.profesionalData.phone} onChange={(e) => setUserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, phone: e.target.value } })} id="phone-number" label="Phone Number" variant="standard" />
                        <TextField value={userInput.profesionalData.github} onChange={(e) => setUserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, github: e.target.value } })} id="github" label="GitHub Profile Link" variant="standard" />
                        <TextField value={userInput.profesionalData.linkedin} onChange={(e) => setUserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, linkedin: e.target.value } })} id="linkedin" label="LinkedIn Profile Link" variant="standard" />
                        <TextField value={userInput.profesionalData.portfolio} onChange={(e) => setUserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, portfolio: e.target.value } })} id="portfolio" label="Portfolio Profile Link" variant="standard" />
                    </div>
                </div>
            )
            case 2: return (
                <div>
                    <h1>Education Details</h1>
                    <div className='d-flex row p-3'>
                        <TextField value={userInput.educationData.course} onChange={(e) => setUserInput({ ...userInput, educationData: { ...userInput.educationData, course: e.target.value } })} id="course-name" label="Course Name" variant="standard" />
                        <TextField value={userInput.educationData.college} onChange={(e) => setUserInput({ ...userInput, educationData: { ...userInput.educationData, college: e.target.value } })} id="college" label="College Name" variant="standard" />
                        <TextField value={userInput.educationData.university} onChange={(e) => setUserInput({ ...userInput, educationData: { ...userInput.educationData, university: e.target.value } })} id="university" label="University" variant="standard" />
                        <TextField value={userInput.educationData.year} onChange={(e) => setUserInput({ ...userInput, educationData: { ...userInput.educationData, year: e.target.value } })} id="passout" label="Year Of Passout" variant="standard" />
                    </div>
                </div>
            )
            case 3: return (
                <div>
                    <h1>Professional Details</h1>
                    <div className='d-flex row p-3'>
                        <TextField value={userInput.experience.jobRole} onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobRole: e.target.value } })} id="job-or-internship" label="Job Or Internship" variant="standard" />
                        <TextField value={userInput.experience.company} onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, company: e.target.value } })} id="company" label="Company Name" variant="standard" />
                        <TextField value={userInput.experience.jobLocation} onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, jobLocation: e.target.value } })} id="company-location" label="Location" variant="standard" />
                        <TextField value={userInput.experience.duration} onChange={(e) => setUserInput({ ...userInput, experience: { ...userInput.experience, duration: e.target.value } })} id="duration" label="Duration" variant="standard" />
                    </div>
                </div>
            )
            case 4: return (
                <div>
                    <h1>Skills</h1>
                    <div className='d-flex align-items-center justify-content-between px-3'>
                        <TextField value={inputSkill} onChange={(e) => setInputSkill(e.target.value)} sx={{ width: "550px" }} id="skill" label="Add Skill" variant="standard" />
                        <Button onClick={() => addSkill(inputSkill)} variant="outlined">Add</Button>
                    </div>
                    <div className='mt-3'>
                        <h4>Suggestions :</h4>
                        <div className='d-flex flex-wrap gap-4 mt-3'>
                            {
                                SkillsSuggestionArray.map((userSkill) => (
                                    <Button onClick={() => addSkill(userSkill)} key={userSkill} variant="outlined">{userSkill}</Button>
                                ))
                            }
                        </div>
                    </div>
                    <div className='mt-3'>
                        <h4>Added Skils :</h4>
                        {
                            userInput.skill.map((item) => (
                                <span key={item} className='btn btn-primary me-3 mb-2'> {item} <button onClick={() => removeSkill(item)} className='text-light btn'>X</button> </span>
                            ))

                        }
                    </div>
                </div>
            )
            case 5: return (
                <div>
                    <h1>Professional Summary</h1>
                    <div className='d-flex row p-3'>
                        <TextField value={userInput.summary} onChange={e => setUserInput({ ...userInput, summary: e.target.value })} multiline rows={5} id="professional-summary" label="Write a short summary of yourself" variant="standard" />

                    </div>
                </div>
            )
        }
    }

    // add resume
    const handleAddResume = async () => {
        const { name, jobTitle, location } = userInput.profesionalData
        if (name && jobTitle && location) {
            const result = await addResumeAPI(userInput)
            console.log(result);
            // console.log(result.data.id);
            setIsResumeId(result.data.id)

            setIsResumeAdded(true)
            Swal.fire({
                title: "Good job!",
                text: "Resume Added Successfully!",
                icon: "success"
            });
        } else {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Error! Resume Added Failed"
            });
        }
    }

    return (
        <>
            <Box sx={{ width: '100%' }}>
                <Stepper activeStep={activeStep}>
                    {steps.map((label, index) => {
                        const stepProps = {};
                        const labelProps = {};
                        if (isStepOptional(index)) {
                            labelProps.optional = (
                                <Typography variant="caption">Optional</Typography>
                            );
                        }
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
                            <div className=''>
                                <Button onClick={handleReset}>Reset</Button>
                                <Button className='ms-5' variant='contained' onClick={handleAddResume} >Add Resume</Button>
                            </div>
                        </Box>
                    </React.Fragment>
                ) : (
                    <React.Fragment>
                        <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
                        {renderStepArrayContent(activeStep)}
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

                                </Button>
                            )}
                            <div onClick={handleNext}>
                                {activeStep === steps.length - 1 ?
                                    <Button variant='contained'>Finish</Button>
                                    :
                                    <Button variant='contained'>Next</Button>}
                            </div>
                        </Box>
                    </React.Fragment>
                )}
            </Box>
        </>
    )
}

export default Steps

