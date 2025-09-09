import React from 'react'
import notfound from '../assets/notfound.png'
import { NavLink } from 'react-router'

const PageNotFound = () => {
  return (
    <div className='w-[100%] h-[100vh] bg-black flex flex-col justify-center items-center'>
      <div className='flex flex-col justify-center items-center border-2 border-amber-600]'>
        <img src={notfound} alt="" className='w-[26%]' />
        <h1 className='text-white text-4xl'>PAGE NOT FOUND</h1>
        <NavLink to="/"><button className='text-white py-3 px-6 rounded-xl mt-10 bg-gradient-to-r from-rose-600 to-blue-600'>Back To Menu</button></NavLink>
       <div className='w-[42%] text-center mt-10'>  <p className='text-white font-semibold'>Looks like we wandered off a little bit, click on the button above to see our menu</p></div>
      </div>
    </div>
  )
}

export default PageNotFound
