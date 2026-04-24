import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'
import Loading from '../components/Loading'
import { AppContext } from '../context/AppContext'

const ViewApplications = () => {
  const { backendUrl, companyToken } = useContext(AppContext)
  const [applicants, setApplicants] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)

  const openResume = (resumeUrl) => {
    if (!resumeUrl) {
      toast.error('Resume not uploaded')
      return
    }

    const viewerUrl = `https://docs.google.com/gview?embedded=1&url=${encodeURIComponent(resumeUrl)}`
    window.open(viewerUrl, '_blank', 'noopener,noreferrer')
  }

  const fetchCompanyJobApplications = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/company/applicants', {
        headers: { token: companyToken },
      })

      if (data.success) {
        setApplicants(data.applications || [])
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const changeJobApplicationStatus = async (id, status) => {
    try {
      const { data } = await axios.post(
        backendUrl + '/api/company/change-status',
        { id, status },
        { headers: { token: companyToken } }
      )

      if (data.success) {
        toast.success(data.message)
        setOpenMenu(null)
        fetchCompanyJobApplications()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const toggleMenu = (id) => {
    setOpenMenu(openMenu === id ? null : id)
  }

  const ActionMenu = ({ applicantId, buttonClassName, menuClassName }) => (
    <div className="relative">
      <button onClick={() => toggleMenu(applicantId)} className={buttonClassName}>
        ...
      </button>
      {openMenu === applicantId && (
        <div className={menuClassName}>
          <button
            onClick={() => changeJobApplicationStatus(applicantId, 'Accepted')}
            className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-green-100 hover:text-green-700"
          >
            Accept
          </button>
          <button
            onClick={() => changeJobApplicationStatus(applicantId, 'Rejected')}
            className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-red-100 hover:text-red-700"
          >
            Reject
          </button>
        </div>
      )}
    </div>
  )

  useEffect(() => {
    if (companyToken) {
      fetchCompanyJobApplications()
    }
  }, [companyToken])

  if (applicants === false) {
    return <Loading />
  }

  if (applicants.length === 0) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <p className="text-xl sm:text-2xl">No Applications Available</p>
      </div>
    )
  }

  return (
    <div className="w-full p-3 sm:container sm:mx-auto sm:p-4">
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full max-w-4xl bg-white border border-gray-200 text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="py-3 px-4">#</th>
              <th className="py-3 px-4">User name</th>
              <th className="py-3 px-4">Job Title</th>
              <th className="py-3 px-4">Location</th>
              <th className="py-3 px-4">Resume</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {applicants
              .filter((item) => item.jobId && item.userId)
              .map((applicant, index) => (
                <tr key={applicant._id} className="border-b text-gray-700">
                  <td className="py-3 px-4">{index + 1}</td>
                  <td className="py-3 px-4 flex items-center gap-3">
                    <img className="w-9 h-9 rounded-full" src={applicant.userId.image} alt="" />
                    <span>{applicant.userId.name}</span>
                  </td>
                  <td className="py-3 px-4">{applicant.jobId.title}</td>
                  <td className="py-3 px-4">{applicant.jobId.location}</td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => openResume(applicant.userId.resume)}
                      className="inline-flex items-center gap-2 text-blue-600 disabled:text-gray-400"
                      disabled={!applicant.userId.resume}
                    >
                      Resume
                      <img className="w-4" src={assets.resume_download_icon} alt="" />
                    </button>
                  </td>
                  <td className="py-3 px-4">{applicant.status}</td>
                  <td className="py-3 px-4">
                    <ActionMenu
                      applicantId={applicant._id}
                      buttonClassName="px-3 py-1 rounded text-gray-700 hover:bg-gray-200 hover:text-gray-900"
                      menuClassName="absolute right-0 top-8 z-10 w-28 rounded border bg-white shadow"
                    />
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <div className="sm:hidden space-y-4">
        {applicants
          .filter((item) => item.jobId && item.userId)
          .map((applicant, index) => (
            <div
              key={applicant._id}
              className="w-full rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    className="w-12 h-12 rounded-full object-cover"
                    src={applicant.userId.image}
                    alt=""
                  />
                  <div>
                    <p className="font-medium text-gray-900">{applicant.userId.name}</p>
                    <p className="text-sm text-gray-500">#{index + 1}</p>
                  </div>
                </div>

                <ActionMenu
                  applicantId={applicant._id}
                  buttonClassName="px-3 py-1 rounded-full border border-gray-400 bg-gray-100 text-gray-900 font-bold hover:border-gray-600 hover:bg-gray-300 hover:text-black"
                  menuClassName="absolute right-0 top-9 z-10 w-28 rounded border bg-white shadow"
                />
              </div>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Job Title</span>
                  <span className="font-medium text-gray-800 text-right">
                    {applicant.jobId.title}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Location</span>
                  <span className="font-medium text-gray-800">
                    {applicant.jobId.location}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Status</span>
                  <span className="font-medium text-gray-800">{applicant.status}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openResume(applicant.userId.resume)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 disabled:bg-gray-100 disabled:text-gray-400"
                disabled={!applicant.userId.resume}
              >
                Resume
                <img className="w-4" src={assets.resume_download_icon} alt="" />
              </button>
            </div>
          ))}
      </div>
    </div>
  )
}

export default ViewApplications
