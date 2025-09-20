import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const AllEmployess = () => {
    const [data,setData]=useState([])

    const HandalReadAllData=()=>{
        axios.get("http://localhost:9000/readAllEmployee").then((res)=>{
            setData(res.data)
        })
    }
    useEffect(()=>{
        HandalReadAllData()
    },[])

    const HandalDelte=(id)=>{
      axios.delete(`http://localhost:9000/deleteemployee/${id}`)
      alert("Sucess Delte")
      HandalReadAllData()
      
    }
  return (
    <div className='flex'>
         <aside className="w-64 bg-white dark:bg-slate-800 shadow-lg p-6 flex flex-col">
        {/* Logo */}
        <h1 className="text-2xl font-extrabold text-sky-600 mb-10 flex items-center gap-2">
          <i className="fa-solid fa-bars text-sky-600"></i>
          HR System
        </h1>

        {/* Sidebar Menu */}
        <nav className="space-y-3 flex-1">
          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700 cursor-pointer">
            <i className="fa-solid fa-gauge text-sky-600"></i>
            Dashboard
          </a>

          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700 cursor-pointer">
            <i className="fa-solid fa-users text-sky-600"></i>
            All Employee
          </a>

          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700 cursor-pointer">
            <i className="fa-solid fa-building text-sky-600"></i>
            All Departments
          </a>

          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700 cursor-pointer">
            <i className="fa-solid fa-calendar-check text-sky-600"></i>
            Attendance
          </a>

          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700 cursor-pointer">
            <i className="fa-solid fa-credit-card text-sky-600"></i>
            Payroll
          </a>

          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700 cursor-pointer">
            <i className="fa-solid fa-list-check text-sky-600"></i>
            Tasks
          </a>

          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700 cursor-pointer">
            <i className="fa-solid fa-plane text-sky-600"></i>
            Leaves
          </a>

          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700 cursor-pointer">
            <i className="fa-solid fa-calendar-days text-sky-600"></i>
            Holidays
          </a>
        </nav>
      </aside>
     <div className="p-6">
      <h2 className="text-xl font-bold mb-2">All Employees</h2>
      <div className='flex justify-between '>
        <input className='px-5 py-2 text-xl rounded-lg border-gray-300 border-2' type="text" placeholder='Search BY Employee ID' />

    <NavLink to="/Addemployee" > <button className='bg-blue-500 px-5 py-2 text-xl rounded-lg '>Add Employee</button></NavLink> 
      </div>
      <table className="w-full border mt-3">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">SNo</th>
            <th className="p-2 border">Image</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Department</th>
            <th className="p-2 border">Position</th>
            <th className="p-2 border">DOB</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>
        {
            data.map((item,index)=>{
                return(
                    <tbody>
          <tr>
            <td className="p-2 border text-center">{index +1}</td>
            <td className="p-2 border text-center">
              <img
                src={`http://localhost:9000/images/${item.imgage}`}
                alt="Mahad Ali"
                className="w-10 h-10 rounded-full mx-auto"
              />
            </td>
            <td className="p-2 border">{item.name}</td>
            <td className="p-2 border">{item.email}</td>
            <td className="p-2 border">{item.Depart}</td>
            <td className="p-2 border">{item.position}</td>
            <td className="p-2 border">{item.DOB}</td>
            <td className="p-2 border text-center space-x-2">
              <button className="px-2 py-1 bg-green-500 text-white rounded">
                View
              </button>
             <NavLink to="/updateEmployee" > <button className="px-2 py-1 bg-yellow-500 text-white rounded">
                Edit
              </button>
              </NavLink>
              <button onClick={()=> HandalDelte(item._id)} className="px-2 py-1 bg-red-500 text-white rounded">
                Delete
              </button>
            </td>
          </tr>

        </tbody>
                )

            })
        }
        
      </table>
    </div>
    </div>
  )
}

export default AllEmployess