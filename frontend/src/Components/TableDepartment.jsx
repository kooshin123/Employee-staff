import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const TableDepartment = () => {

    const [data,setData]=useState([])

    const HandalReadData=()=>{
        axios.get("http://localhost:9000/readDepart").then((res)=>{
            setData(res.data)
        })
    
    }
    useEffect(()=>{
        HandalReadData()
    },[])

    const HandalDelete=(id)=>{
    axios.delete(`http://localhost:9000/delete/depart/${id}`)
    alert("Sucess Delete")
    HandalReadData()
    }
  return (

    <div className="flex">
      {/* Sidebar */}
        <aside className="w-64 bg-white dark:bg-slate-800 shadow-lg p-6 flex flex-col">
      <h1 className="text-2xl font-extrabold text-sky-600 mb-10 flex items-center gap-2">
        <i className="fa-solid fa-bars text-sky-600"></i>
        HR System
      </h1>

      <nav className="space-y-4 flex-1"> {/* space-y-4 kala fogeynaya links */}
        <NavLink
          to="/"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700"
        >
          <i className="fa-solid fa-gauge text-sky-600"></i>
          Dashboard
        </NavLink>

        <NavLink
          to="/allemployee"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700"
        >
          <i className="fa-solid fa-users text-sky-600"></i>
          All Employees
        </NavLink>

        <NavLink
          to="/TableDepartment"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700"
        >
          <i className="fa-solid fa-building text-sky-600"></i>
          Departments
        </NavLink>

        <NavLink
          to="/AttendenceTable"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700"
        >
          <i className="fa-solid fa-calendar-check text-sky-600"></i>
          Attendance
        </NavLink>

        <NavLink
          to="/Tablepayroll"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700"
        >
          <i className="fa-solid fa-credit-card text-sky-600"></i>
          Payroll
        </NavLink>

        <NavLink
          to="/TableTask"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700"
        >
          <i className="fa-solid fa-list-check text-sky-600"></i>
          Tasks
        </NavLink>

        {/* <NavLink
          to="/Salary"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700"
        >
          <i className="fa-solid fa-sack-dollar text-sky-600"></i>
          Salary
        </NavLink>

        <NavLink
          to="/Leaves"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700"
        >
          <i className="fa-solid fa-plane text-sky-600"></i>
          Leaves
        </NavLink> */}
      </nav>
    </aside>

      {/* Main Content */}
      <div className="p-6 flex-1">
        <h2 className="text-xl font-bold mb-2">All Departments</h2>

        <div className="flex justify-between mb-4">
          <input
            className="px-5 py-2 text-xl rounded-lg border-gray-300 border-2"
            type="text"
            placeholder="Search by Department SNo (1,2,3...)"
          />
       <NavLink to="/AddDepartment" > <button className="bg-blue-500 px-5 py-2 text-xl rounded-lg text-white">
            Add New Department
          </button>
        </NavLink>  
        </div>
<table className="w-full border border-gray-300 shadow-md rounded-lg overflow-x-auto">
  <thead>
    <tr className="bg-blue-500">
      <th className="p-3 border text-left">SNo</th>
      <th className="p-3 pl-32 border text-left">Department</th>
      <th className="p-3 border text-left">Action</th>
    </tr>
  </thead>
  {
    data.map((item,index)=>{
        return(
             <tbody>
    <tr className="hover:bg-gray-100">
      <td className="p-3 border text-left">{index +1}</td>
      <td className="p-3 pl-32 border text-left">{item.DepartMent}</td>
      <td className="p-3 border text-left space-x-2">
        <button className="px-3 py-1 bg-green-500 text-white rounded">
          Edit
        </button>
        <button onClick={() => HandalDelete(item._id)} className="px-3 py-1 bg-red-500 text-white rounded">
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
  );
};

export default TableDepartment;
