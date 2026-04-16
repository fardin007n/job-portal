import React, {useState} from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { assets, jobsApplied as jobsAppliedData } from '../assets/assets'
import moment from 'moment'

const Applications = () => {
 
  const [isEdit, setIsEdit] = useState(false)
  const [resume, setResume] = useState(null)
  const [jobsApplied] = useState(jobsAppliedData);

  return (
    <>
    <Navbar />
    <div className='container px-4 min-h-[65vh] 2xl:px-20 mx-auto my-10'>
      <h2 className='text-xl font-semibold'>Your Resume</h2>
      <div className='flex gap-2 mb-6 mt-3'>

        {
          isEdit ? <>
                  <label className='flex items-center' htmlFor="resumeUpload">
                    <p className='bg-blue-100 text-blue-600 px-4 py-2 rounded-lg mr-2'>Select Resume</p>
                    <input id = 'resumeUpload' onChange = {e => setResume(e.target.files[0])} accept = 'application/pdf' type="file" hidden/>
                    <img src={assets.profile_upload_icon} alt="" />
                  </label>
                  <button onClick = {e=>setIsEdit(false)}  className='bg-green-100 border border-green-400 rounded-lg px-4 py-2'>
                    Save
                  </button>
                 

                 </>
          : <div className='flex gap-2'>
            <p className='bg-blue-100 text-blue-600 px-4 py-2 rounded-lg'>
              {resume ? resume.name : 'Resume'}
            </p>
            <button onClick = {() => setIsEdit(true)}className='text-gray-500 border border-gray-300 rounded-lg px-4 py-2'>
              Edit
            </button>
          </div>
        }

      </div>
      <h2 className='text-xl font-semibold mb-4'>Job Applied</h2>
      <div className='overflow-x-auto'>
      <table className='min-w-full bg-white border border-gray-200 rounded-lg'>
        <thead>
          <tr className='text-gray-700'>
            <th className='py-3 px-4 border-b border-gray-200 text-left'>Company</th>
            <th className='py-3 px-4 border-b border-gray-200 text-left'>Job Title</th>
            <th className='py-3 px-4 border-b border-gray-200 text-left'>Location</th>
            <th className='py-3 px-4 border-b border-gray-200 text-left max-sm:hidden'>Date</th>
            <th className='py-3 px-4 border-b border-gray-200 text-left'>Status</th>
          </tr>
        </thead>
          <tbody>
            {jobsApplied.map((job,index) => (
              <tr key={index} className='text-gray-700'>
                <td className='px-4 py-3 border-b border-gray-200'>
                  <div className='flex items-center gap-3'>
                    <img className='w-8 h-8 shrink-0' src={job.logo} alt="" />
                    <span>{job.company}</span>
                  </div>
                </td>
                <td className='px-4 py-3 border-b border-gray-200'>{job.title}</td>
                <td className='px-4 py-3 border-b border-gray-200'>{job.location}</td>
                <td className='px-4 py-3 border-b border-gray-200 max-sm:hidden'>{moment(job.date).format('ll')}</td>
                <td className='px-4 py-3 border-b border-gray-200'>
                  <span className={`${job.status === 'Accepted' ? 'bg-green-100': job.status === 'Rejected' ? 'bg-red-100' : 'bg-blue-100'} px-4 py-1.5 rounded `}>
                    {job.status}
                  </span>
                  </td>
                </tr>
              
            ))}
          </tbody>
      </table>
      </div>
    </div>
    <Footer />
    </>
  )
}

export default Applications
