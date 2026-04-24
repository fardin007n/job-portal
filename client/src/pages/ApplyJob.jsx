import React, { useContext, useState, useEffect } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Loading from '../components/Loading'
import { assets} from '../assets/assets'
import kconvert from 'k-convert';
import moment from 'moment';
import JobCard from '../components/JobCard'
import Footer from '../components/Footer'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useAuth, useUser } from '@clerk/clerk-react'

const ApplyJob = () => {

  const {id} = useParams()
  
  const navigate = useNavigate()
  const { getToken } = useAuth()
  const { user } = useUser()

  const [JobData, setJobData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isAlreadyApplied, setIsAlreadyApplied] = useState(false)
  

  const {jobs, backendUrl, userData, userApplications, fetchUserApplications } = useContext(AppContext)

  const fetchJob = async () => {
    setIsLoading(true)

    try {
      const {data} = await axios.get(backendUrl + `/api/jobs/${id}`)

      if(data.success) {
        setJobData(data.job)
        if (user) {
          fetchUserApplications()
        }
      }else{
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsLoading(false)
    }
  } 

  const applyHandler = async () =>{
try {

if (!userData) {
return toast.error('Login to apply for jobs')
}

if (!userData.resume) {
  navigate('/applications')
return toast.error('Upload resume to apply')
}

if (userApplications.some(application => application.jobId?._id === id || application.jobId === id)) {
return toast.error('You have already applied for this job')
}

const token = await getToken()

const { data } = await axios.post(
  backendUrl + '/api/users/apply',
  { jobId: id },
  { headers: { Authorization: `Bearer ${token}` } }
)

if (data.success) {
  toast.success(data.message)
  fetchUserApplications()
} else {
  toast.error(data.message)
}
} catch (error) {
  toast.error(error.message)
}
}

  const checkAlreadyApplied = () => {
  const hasApplied = userApplications.some(
    (item) => item.jobId?._id === JobData?._id || item.jobId === JobData?._id
  )

  setIsAlreadyApplied(hasApplied)
  }

  useEffect(()=>{
    if(jobs.length > 0 ) {
       fetchJob()
    }
  },[id,jobs])

  useEffect(() => {
    if (JobData) {
      checkAlreadyApplied()
    }

  },[JobData, userApplications, id])

  if (isLoading) {
    return <Loading />
  }

  if (!JobData) {
    return (
      <>
        <Navbar />
        <div className='min-h-screen flex items-center justify-center text-gray-600'>
          Job not found.
        </div>
      </>
    )
  }

  return (
    <>
     <Navbar />
     <div className='min-h-screen flex flex-col py-10 container px-4 2xl:px-20 mx-auto'>
      <div className='bg-white text-black rounded-lg w-full'>
        <div className='flex justify-center md:justify-between flex-wrap px-14 py-20 mb-6 bg-sky-50 border border-sky-400 rounded-xl '>
          <div className='flex flex-col md:flex-row items-center'>
            <img className='h-24 bg-white rounded-lg p-4 mr-4 max-md:mb-4 border' src={JobData.companyId.image} alt="" />
            <div className=' text-center md:text-left text-neutral-700'>
              <h1 className='text-2xl sm:text-4xl font-medium' >{JobData.title}</h1>
               <div className='flex flex-row flex-wrap max-md:justify-center gap-y-2 gap-6 items-center text-gray-600 mt-2'>
                <span className='flex items-center gap-1'>
                  <img src={assets.suitcase_icon}alt="" />
                  {JobData.companyId.name}
                </span>
                <span className='flex items-center gap-1'>
                  <img src={assets.location_icon} alt="" />
                  {JobData.location}
                </span>
                <span className='flex items-center gap-1'>
                  <img src={assets.person_icon} 
                  alt="" />
                  {JobData.level}
                </span>
                <span className='flex items-center gap-1'>
                  <img src={assets.money_icon} alt="" />
                  CTC: {kconvert.convertTo(JobData.salary)}
                </span>
               </div>
            </div>
          </div>
              
              <div className='flex flex-col justify-center text-end text-sm max-md:mx-auto max-md:text-center'>
                <button disabled={isAlreadyApplied} onClick={applyHandler} className='bg-blue-600 p-2.5 px-10 text-white rounded disabled:opacity-60 disabled:cursor-not-allowed'>{isAlreadyApplied ? 'Already Applied' : 'Apply Now'}</button>
                <p className='mt-1 text-gray-600'>Posted {moment(JobData.date).fromNow()} </p>
              </div>

        </div>

        <div className='flex flex-col lg:flex-row justify-between items-start'>
          <div className='w-full lg:w-2/3'>
            <h2 className='font-bold text-2xl mb-4'>Job Description</h2>
            <div className='rich-text' dangerouslySetInnerHTML={{__html:JobData.description}}></div>
            <button disabled={isAlreadyApplied} onClick={applyHandler} className='bg-blue-600 p-2.5 px-10 text-white rounded mt-10 disabled:opacity-60 disabled:cursor-not-allowed'>{isAlreadyApplied ? 'Already Applied' : 'Apply Now'}</button>
          </div>
          {/* right more jobs */}
          <div className='w-full lg:w-1/3 mt-8 lg:mt-0 lg:ml-8 space-y-5'>
          <h2>More jobs from {JobData.companyId.name}</h2>
          {jobs.filter(job => job._id !== JobData._id && job.companyId._id === JobData.companyId._id)
          .filter(job => {
            const appliedJobsIds = new Set(
              userApplications.map(app => app.jobId?._id || app.jobId)
            )
            return !appliedJobsIds.has(job._id)
          }).slice(0,4)
          .map((job,index) => <JobCard key = {index} job={job} />)}
          </div>
        </div>

      </div>
     </div>
      
      <Footer />

    </>
  )
}

export default ApplyJob
