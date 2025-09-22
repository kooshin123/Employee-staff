import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const AllEmployess = () => {
  const [data, setData] = useState([])
  const [searchId, setSearchId] = useState("")

  const HandalReadAllData = () => {
    axios.get("http://localhost:9000/readAllEmployee").then((res) => {
      setData(res.data)
    })
  }

  useEffect(() => {
    HandalReadAllData()
  }, [])

  const HandalDelte = (id) => {
    axios.delete(`http://localhost:9000/deleteemployee/${id}`)
    alert("Sucess Delete")
    HandalReadAllData()
  }

  // 🔎 Haddii search la qoro, hal shaqaale keliya ayuu soo celinayaa
  const filteredData = searchId
    ? [data[parseInt(searchId) - 1]].filter(Boolean) // hubi inu jiro
    : data

  return (
    <div className='flex'>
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
        <h2 className="text-xl font-bold mb-2">All Employees</h2>
        <div className='flex justify-between'>
          <input
            className='px-5 py-2 text-xl rounded-lg border-gray-300 border-2'
            type="text"
            placeholder='Search by Employee SNo (1,2,3...)'
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
          />
          <NavLink to="/Addemployee">
            <button className='bg-blue-500 px-5 py-2 text-xl rounded-lg text-white'>Add Employee</button>
          </NavLink>
        </div>

        <table className="w-full border mt-3">
          <thead className='bg-blue-500'>
            <tr className="bg-blue-500">
              <th className="p-4 border">SNo</th>
              <th className="p-4 border">Image</th>
              <th className="p-4 border">Name</th>
              <th className="p-4 border">Email</th>
              <th className="p-4 border">Department</th>
              <th className="p-4 border">Position</th>
              <th className="p-4 border">Salary</th>
              <th className="p-4 border">DOB</th>
              <th className="p-4 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item, index) => (
              <tr key={item._id}>
                <td className="p-2 border text-center">
                  {searchId ? searchId : index + 1}
                </td>
                <td className="p-2 border text-center">
                  <img
                    src={`http://localhost:9000/images/${item.imgage}`}
                    alt={item.name}
                    className="w-10 h-10 rounded-full mx-auto"
                  />
                </td>
                <td className="p-2 border">{item.name}</td>
                <td className="p-2 border">{item.email}</td>
                <td className="p-6 border">{item.Depart}</td>
                <td className="p-4 border">{item.position}</td>
                <td className="p-2 border">{item.salary}</td>
                <td className="p-2 border">{item.DOB}</td>
                <td className="p-2 border text-center space-x-2">
                  <NavLink to={`/updateEmployee/${item._id}`}>
                    <button className="px-2 py-1 bg-yellow-500 text-white rounded">Edit</button>
                  </NavLink>
                  <button
                    onClick={() => HandalDelte(item._id)}
                    className="px-2 py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AllEmployess
