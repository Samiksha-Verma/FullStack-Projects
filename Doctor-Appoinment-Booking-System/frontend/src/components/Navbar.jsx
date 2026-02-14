import React, { useState } from 'react'
import {assets} from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'



const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState()
  const [token, setToken] = useState(true)

  return (
    <div className='flex items-center justify-between  py-4 mb-5 border-b border-b-gray-400'>
       <img onClick={()=>navigate('/')} className='w-44 cursor-pointer' src={assets.logo} alt="" />
       <ul className='md:flex hidden items-start gap-5 font-medium'>
        <NavLink to='/'>
            <li className='py-1'>Home</li>
            <hr className='border-none outline-none h-0.5 bg-blue-500 w-3/5 m-auto hidden'/>
        </NavLink>
        <NavLink to='/doctors'>
            <li className='py-1'>All Doctors</li>
            <hr className='border-none outline-none h-0.5 bg-blue-300 w-3/5 m-auto hidden'/>
        </NavLink>
        <NavLink to='/about'>
            <li className='py-1'>About</li>
            <hr className='border-none outline-none h-0.5 bg-blue-300 w-3/5 m-auto hidden'/>
        </NavLink>
        <NavLink to='/contact'>
            <li className='py-1'>Contact</li>
            <hr className='border-none outline-none h-0.5 bg-blue-300 w-3/5 m-auto hidden'/>
        </NavLink>
       </ul>
       <div className='flex items-center gap-4 font-semibold '>

        {
            token ? <div className='flex items-center gap-2 cursor-pointer group relative'>
                <img className='w-8 rounded-full' src={assets.profile_pic} alt="" />
                <img className='w-2.5' src={assets.dropdown_icon} alt="" />
                <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block '>
                    <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                        <p onClick={()=>navigate('/my-profile')} className='hove:text-black cursor-pointer'>My Profile</p>
                        <p onClick={()=>navigate('/my-appointments')} className='hove:text-black cursor-pointer'>My Appointment</p>
                        <p onClick={()=>setToken(false)} className='hove:text-black cursor-pointer'>Logout</p>
                    </div>
                </div>
            </div>
            : <button onClick={()=>navigate('/login')} className='bg-blue-500 text-white px-7 py-2  rounded-full  hidden md:block'>Login</button>
        }
        
        <img onClick={()=>setShowMenu(true)} className='w-6 md:hidden' src={assets.menu_icon} alt="" />
        {/* mobile menu */}
        <div
            className={`
            fixed top-0 right-0 h-screen w-full
            bg-white z-50
            transform transition-transform duration-300
            ${showMenu ? 'translate-x-0' : 'translate-x-full'}
            md:hidden
        `}
        >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-6 border-b">
            <img className="w-36" src={assets.logo} alt="logo" />
            <img
            className="w-7 cursor-pointer"
            onClick={() => setShowMenu(false)}
            src={assets.cross_icon}
            alt="close"
            />
        </div>

        {/* Menu Links */}
        <ul className="flex flex-col items-center gap-6 mt-10 text-lg font-medium">
            <NavLink onClick={()=>setShowMenu(false)} to="/">Home</NavLink>
            <NavLink onClick={()=>setShowMenu(false)} to="/doctors">All Doctors</NavLink>
            <NavLink onClick={()=>setShowMenu(false)} to="/about">About</NavLink>
            <NavLink onClick={()=>setShowMenu(false)} to="/contact">Contact</NavLink>
        </ul>
        </div>

       </div>
    </div>
  )
}

export default Navbar
