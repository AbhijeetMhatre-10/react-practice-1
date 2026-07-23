import React from 'react'

const Navbar = ({setToggle}) => {
  return (
    <div className='w-full bg-amber-500 p-4 px-6 rounded-lg flex justify-between items-center'>
      <h1 className='font-semibold text-xl'>HELLO</h1>
      <button onClick={() => setToggle((prev) => !prev)} className='bg-orange-700 px-2 py-1.5 border-0 rounded-lg text-amber-50 cursor-pointer'>Add User</button>
    </div>
  )
}

export default Navbar
