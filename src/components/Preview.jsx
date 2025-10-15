import React from 'react'
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Paper from '@mui/material/Paper';
import { Button, Link } from '@mui/material';
import Divider from '@mui/material/Divider';
import Edit from './Edit';
import  jsPDF  from "jspdf";
import html2canvas from "html2canvas"



function Preview({ userInput, isResumeAdded, resumeId, setUserInput }) {
  console.log(userInput);

  const downloadPDF = async ()=>{
    const input = document.getElementById("result") // to get the id
    const canvas = await html2canvas(input, {scale : 2}) // convert the selected html to canvas (screenshot)
    const imgData = canvas.toDataURL("image/png") // convert canvas into image url

    // pdf
    const pdf = new jsPDF("P", "mm", "a4")
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height*pdfWidth)/ canvas.width
    pdf.addImage(imgData, "png", 0, 0, pdfWidth, pdfHeight)
    pdf.save("resume.pdf")
  }

  return (
    <>
      <Box component="section" >
        <Stack direction={"row"} sx={{ gap: "10px", display: "flex", justifyContent: "end" }}>


          {isResumeAdded &&
            <div className='d-flex'>
              {/* Edit */}
              <Edit resumeId={resumeId} setUserInput={setUserInput} />
              {/* <button className='btn btn-primary align-items-center d-flex justify-content-center btn-lg'><FaRegEdit /></button> */}

              {/* download */}
              <p><button type='button' onClick={downloadPDF} className='btn ms-2 btn-primary align-items-center d-flex justify-content-center btn-lg'><FaFileDownload /></button></p>
            </div>}


          {/* History */}
          <p><Link href={"/history"}><button type='button' className='btn btn-primary align-items-center d-flex justify-content-center btn-lg'><FaHistory /></button></Link></p>
          <Link href={"/"}> <p className='btn text-primary'>BACK</p></Link>
        </Stack>

        <div className='mt-3 p-3' id='result'>
          <Paper elevation={3} sx={{ p: 2, textAlign: "center", padding: "50px" }} >
            <h2>{userInput.profesionalData.name}</h2>
            <h4 className='text-primary'>{userInput.profesionalData.jobTitle}</h4>
            <p><span>{userInput.profesionalData.location}</span> | <span>{userInput.profesionalData.email}</span> | <span>{userInput.profesionalData.phone}</span></p>
            <div className='d-flex gap-3 justify-content-center mb-3'>
              <Link href={userInput.profesionalData.github}>GITHUB</Link> |
              <Link href={userInput.profesionalData.linkedin}>LINKEDIN</Link> |
              <Link href={userInput.profesionalData.portfolio}>PORTFOLIO</Link>
            </div>
            <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Summary</Divider>
            <p style={{ textAlign: "justify" }}>{userInput.summary}</p>
            <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Education</Divider>
            <h5>{userInput.educationData.course}</h5>
            <p>{userInput.educationData.college} | {userInput.educationData.university} | {userInput.educationData.year}</p>
            <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Professional Experience</Divider>
            <h5>{userInput.experience.jobRole}</h5>
            <p>{userInput.experience.company} | {userInput.experience.jobLocation} | {userInput.experience.duration}</p>
            <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Skills</Divider>
            <Stack spacing={2} direction={"row"} sx={{ flexWrap: "wrap", gap: "10px" }}>
              {userInput.skill.map((item) => (
                <Button variant='contained' >{item}</Button>
              ))}
            </Stack>
          </Paper>
        </div>
      </Box>
    </>
  )
}

export default Preview