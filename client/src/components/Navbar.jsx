import React from 'react'
import { assets } from '../assets/assets'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center py-5 x-8 sm:mx-20 xl:mx-32 cursor-pointer'>
        <img src={assets.logo} alt="" />
        <h2 className='text-primary'>welcome to website</h2>
    </div>
  )
}

export default Navbar
