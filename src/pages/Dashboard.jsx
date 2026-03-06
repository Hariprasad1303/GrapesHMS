import React from 'react'
import SideBar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import SummaryCard from '../components/Summarycard'
import CalenderSchuduele from '../components/CalenderSchuduele'
import DoctorPanel from '../components/DoctorPanel'
const Dashboard = () => {
  return (
    <div  className='flex h-screen bg-gray-100'>
    {/* sidebar */}
      <SideBar/>
      {/* dashboard details */}
      <div className='flex-1 flex flex-col'>
        <Navbar/>
        <div className='p-6 space-y-6 overflow-y-auto'>
          {/* summmary card details */}
            <SummaryCard/>
            {/*bottom section  */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <DoctorPanel/>
              <CalenderSchuduele/>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
