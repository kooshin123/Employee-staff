import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const FormDepartment = () => {
  const navigate = useNavigate()
  const [DepartMent, setDepart] = useState("")
  const [Desc, setDes] = useState("")

  const HandalPost = (e) => {
    e.preventDefault() // prevent form reload

    axios.post("http://localhost:9000/create/Depart", {
      DepartMent: DepartMent,
      Desc: Desc
    })
      .then(() => {
        alert("✅ Success: Department added")
        navigate('/TableDepartment')
      })
      .catch((err) => {
        console.error(err)
        alert("❌ Failed to add department")
      })
  }

  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-6 flex flex-col">
        <h1 className="text-2xl font-extrabold text-sky-600 mb-10 flex items-center gap-2">
          <i className="fa-solid fa-bars text-sky-600"></i>
          HR System
        </h1>
        <nav className="space-y-3 flex-1">
          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 cursor-pointer">
            <i className="fa-solid fa-gauge text-sky-600"></i> Dashboard
          </a>
          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 cursor-pointer">
            <i className="fa-solid fa-users text-sky-600"></i> All Employee
          </a>
          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 cursor-pointer">
            <i className="fa-solid fa-building text-sky-600"></i> All Departments
          </a>
          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 cursor-pointer">
            <i className="fa-solid fa-calendar-check text-sky-600"></i> Attendance
          </a>
          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 cursor-pointer">
            <i className="fa-solid fa-credit-card text-sky-600"></i> Payroll
          </a>
          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 cursor-pointer">
            <i className="fa-solid fa-list-check text-sky-600"></i> Tasks
          </a>
          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 cursor-pointer">
            <i className="fa-solid fa-plane text-sky-600"></i> Leaves
          </a>
          <a className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 cursor-pointer">
            <i className="fa-solid fa-calendar-days text-sky-600"></i> Holidays
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <h2 className="text-2xl font-bold mb-6">➕ Add New Department</h2>

        <form onSubmit={HandalPost} className="space-y-5 max-w-lg">
          <div>
            <label className="block font-medium mb-2">Department Name</label>
            <input
              value={DepartMent}
              onChange={(e) => setDepart(e.target.value)}
              type="text"
              placeholder="Enter department name"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Description</label>
            <textarea
              value={Desc}
              onChange={(e) => setDes(e.target.value)}
              placeholder="Enter description"
              rows="4"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 outline-none"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-sky-600 text-white px-6 py-2 rounded-lg hover:bg-sky-700"
          >
            Save Department
          </button>
        </form>
      </div>
    </div>
  )
}

export default FormDepartment
