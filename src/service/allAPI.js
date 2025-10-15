import commonAPI from "./commonAPI"
import BASEURL from "./serverURL"


// 1. add resume - POST -  steps commponent
export const addResumeAPI = async (reqBody)=>{
    return await commonAPI("POST", `${BASEURL}/all-resumes`, reqBody)
}

// get a resume
export const getAResumeAPI = async (id)=>{
    return await commonAPI("GET", `${BASEURL}/all-resumes/${id}`)
}

// update resume
export const updateAResumeAPI = async (id, resume)=>{
    return await commonAPI("PUT", `${BASEURL}/all-resumes/${id}`, resume)
}


// 2. get all resume
export const getAllResumesAPI = async ()=>{
    return await commonAPI("GET", `${BASEURL}/all-resumes`)
}


// 4. delete resume
export const deleteResumeAPI = async (id)=>{
    return await commonAPI("delete", `${BASEURL}/all-resumes/${id}`)
}