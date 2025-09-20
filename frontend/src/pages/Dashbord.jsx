import axios from "axios";
import React, { useEffect, useState } from "react";

const Dashboard = () => {
      const [data,setData]=useState([])
    
        const HandalReadAllData=()=>{
            axios.get("http://localhost:9000/readAllEmployee").then((res)=>{
                setData(res.data)
            })
        }
        useEffect(()=>{
            HandalReadAllData()
        },[])

  return (


    <div className="min-h-screen flex bg-gray-100 dark:bg-slate-900">
      {/* Sidebar */}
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

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-4">
          Dashboard Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
            <h3 className="text-sm text-slate-500">Employees</h3>
            <p className="text-2xl font-bold text-sky-600">{data.length}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
            <h3 className="text-sm text-slate-500">Departments</h3>
            <p className="text-2xl font-bold text-green-600">12</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
            <h3 className="text-sm text-slate-500">Attendance Today</h3>
            <p className="text-2xl font-bold text-purple-600">92%</p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
            <h3 className="text-sm text-slate-500">Mounth Pay</h3>
            <p className="text-2xl font-bold text-purple-600">2001</p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
            <h3 className="text-sm text-slate-500">Task</h3>
            <p className="text-2xl font-bold text-purple-600">321</p>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
            <h3 className="text-sm text-slate-500">leaves</h3>
            <p className="text-2xl font-bold text-purple-600">92%</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
