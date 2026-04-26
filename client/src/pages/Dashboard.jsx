import React, { useContext, useEffect } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const {companyData, setCompanyData, setCompanyToken} = useContext(AppContext)


  // Function to logout for company
const logout = () => {
setCompanyToken(null)
localStorage.removeItem('companyToken' )
setCompanyData(null)
navigate('/')
}
  
useEffect(()=>{
if (companyData && location.pathname === '/dashboard')
navigate('/dashboard/manage-job' )

}, [companyData, location.pathname])


  return (
    <div className="min-h-screen">
      {/* Navbar for recruiter panel */}

      <div className="shadow py-4">
        <div className="px-5 flex justify-between items-center">
          <img
            onClick={(e) => navigate("/")}
            className="h-12 w-auto max-w-[250px] object-contain cursor-pointer max-sm:h-10 max-sm:max-w-[180px]"
            src={assets.logo}
            alt="CareerStack logo"
          />
            {companyData && (
                <div className="flex items-center gap-3">
          
            <p className="max-sm:hidden"> Welcome, {companyData.name}</p>
            <div className="relative group">
              <img
                className="w-8 h-8 rounded-full object-cover cursor-pointer"
                src={companyData.image}
                alt=""
              />
              <div className="absolute hidden group-hover:block top-0 right-0 z-10 pt-10">
                <ul className="list-none m-0 p-2 bg-white rounded-md border text-sm">
                  <li onClick={logout} className="px-2 py-1 cursor-pointer hover:bg-gray-100">
                    Logout
                  </li>
                </ul>
              </div>
            </div>
          </div>
            )}
    
        </div>
      </div>

      <div className="flex items-start">
        {/* Left sidebar with option to add job, manage job and viw applications */}

        <div className="inline-block min-h-screen border-r-2">
          <ul className="flex flex-col items-start pt-5 text-gray-800">
            <NavLink className={({ isActive }) => `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${isActive && 'bg-blue-100 border-r-4 border-blue-500'}`} to={"/dashboard/add-job"}>
              <img className='min-w-4' src={assets.add_icon} alt="" />
              <p className="max-sm:hidden">Add Job</p>
            </NavLink>
            <NavLink className={({isActive}) => `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${isActive && 'bg-blue-100 border-r-4 border-blue-500'}`} to={"/dashboard/manage-job"}>
              <img className='min-w-4' src={assets.add_icon} alt="" />
              <p className="max-sm:hidden" >Manage Jobs</p>
            </NavLink>
            <NavLink className={({isActive}) => `flex items-center p-3 sm:px-6 gap-2 w-full hover:bg-gray-100 ${isActive && 'bg-blue-100 border-r-4 border-blue-500'}`} to={"/dashboard/view-applications"}>
              <img className='min-w-4' src={assets.add_icon} alt="" />
              <p className="max-sm:hidden" >View Applications</p>
            </NavLink>
          </ul>
        </div>

        <div className="flex-1 h-full p-2 sm:p-5 ">
        <Outlet />

        </div>

      </div>
    </div>
  );
};

export default Dashboard;
