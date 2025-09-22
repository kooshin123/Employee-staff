import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
const AttendanceTable = () => {
  const [attendance, setAttendance] = useState([]);

  // Fetch Attendance
  const fetchAttendance = async () => {
    try {
      const res = await axios.get("http://localhost:9000/attendanceRead");
      setAttendance(res.data);
    } catch (err) {
      console.error("Error fetching attendance:", err);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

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
{/* 
        <NavLink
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


    <div className="p-6">
      <h2 className="text-2xl font-bold text-sky-600 mb-4">Attendance Records</h2>

      <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden shadow-md">
        <thead className="bg-sky-600 text-white">
          <tr>
            <th className="px-10 py-2 text-left">Employee Name</th>
            <th className="px-10 py-2 text-left">Position</th>
            <th className="px-10 py-2 text-left">Status</th>
            <th className="px-10 py-2 text-left">Check In</th>
            <th className="px-10 py-2 text-left">Check Out</th>
            <th className="px-10 py-2 text-left">Date</th>
          </tr>
        </thead>
        <tbody>
          {attendance.map((att) => (
            <tr key={att._id} className="border-b hover:bg-gray-100">
              <td className="px-4 py-2">{att.name}</td>
              <td className="px-4 py-2">{att.position}</td>
              <td
                className={`px-4 py-2 font-semibold ${
                  att.status === "Present"
                    ? "text-green-600"
                    : att.status === "Absent"
                    ? "text-red-600"
                    : "text-yellow-600"
                }`}
              >
                {att.status}
              </td>
              <td className="px-4 py-2">{att.checkIn || "-"}</td>
              <td className="px-4 py-2">{att.checkOut || "-"}</td>
              <td className="px-4 py-2">
                {new Date(att.date).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
};

export default AttendanceTable;
