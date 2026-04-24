import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const JobCard = ({job}) => {

  return (
    <div className='border p-6 shadow rounded '>
      <div className='flex justify-between items-center'>
        <img className='h-8' src={job.companyId.image} alt="" />
      </div>
      <h4 className='font-medium text-xl mt-2'>{job.title}</h4>
      <div className='flex items-center gap-3 mt-2 text-xs'>
        <span className='bg-blue-50 border border-blue-200 px-4 py-1.5 rounded'>{job.location}</span>
        <span className='bg-red-50 border border-red-200 px-4 py-1.5 rounded'>{job.level}</span>
      </div>
      <p className='text-gray-500 text-sm mt-4' dangerouslySetInnerHTML={{__html:job.description.slice(0,150)}}></p>
      <div className='mt-4 flex gap-4 text-sm'>
        <Link onClick={() => window.scrollTo(0, 0)} to={`/apply-job/${job._id}`} className='bg-blue-600 text-white px-4 py-2 rounded'>Apply now</Link>
        <Link onClick={() => window.scrollTo(0, 0)} to={`/apply-job/${job._id}`} className='text-gray-500 border border-gray-500 rounded px-4 py-2'>Learn now</Link>
      </div>
    </div>
  )
}

export default JobCard
