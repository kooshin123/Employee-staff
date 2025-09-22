import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <div className='flex justify-between px-32 py-3'>
        <h1 className='text-3xl font-semibold text-blue-500 '>Staffly</h1>
        <div className='flex space-x-10'>
            <ul className='flex space-x-11 text-xl mr-40 mt-1'>
              <NavLink to="/Home" >  <li>Home</li> </NavLink>
                <li>About</li>
              <NavLink to="/contact" > <li>Contact</li> </NavLink> 
             <NavLink to="/Dash" > <li>Dashbord</li> </NavLink>  
            </ul>
       <NavLink to="/" > <button className='px-10 text-xl py-2 bg-blue-500 rounded-lg'>Login </button> </NavLink> 
        </div>
    </div>
  )
}

export default Header