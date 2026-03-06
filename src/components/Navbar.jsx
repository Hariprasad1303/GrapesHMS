import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-white shadow p-4 flex justify-between items-center'>
      <h3 className="text-3xl font-bold mb-10">Hospital Dashboard</h3>
      <div className='flex items-center gap-4'>
        <input type='text' placeholder='search...' className='border-2 p-2 rounded'/>
        <div className='w-10 h-10 bg-gray-300 rounded-full'></div>
      </div>
    </div>
  )
}

export default Navbar
