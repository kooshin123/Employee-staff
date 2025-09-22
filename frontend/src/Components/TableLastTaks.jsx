import axios from "axios";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const TableLastTask = () => {
  const [data, setData] = useState([]);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:9000/readTask");
      setData(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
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
        <h2 className="text-xl font-bold mb-4">All Tasks</h2>

        <div className="flex justify-between mb-4">
          <input
            className="px-5 py-2 text-lg rounded-lg border-gray-300 border-2 focus:ring-2 focus:ring-sky-500 outline-none"
            type="text"
            placeholder="Search by Task Name..."
          />
          <NavLink to="/AddTask">
            <button className="bg-blue-500 px-5 py-2 text-lg rounded-lg text-white hover:bg-blue-600">
              Add New Task
            </button>
          </NavLink>
        </div>

        {/* Table */}
        <div className="overflow-x-auto shadow-lg rounded-lg">
          <table className="w-full border border-gray-200 rounded-lg">
            <thead>
              <tr className="bg-sky-100 text-sky-700">
                <th className="p-3 border text-left">SNo</th>
                <th className="p-3 border text-left">Name</th>
                <th className="p-3 border text-left">Department</th>
                <th className="p-3 border text-left">Time In</th>
                <th className="p-3 border text-left">Time Out</th>
                <th className="p-3 border text-left">Email</th>
                <th className="p-3 border text-left">Phone</th>
                <th className="p-3 border text-left">Task</th>
                <th className="p-3 border text-left">Address</th>
                <th className="p-3 border text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((item, index) => (
                  <tr
                    key={item._id}
                    className="hover:bg-gray-50 transition duration-200"
                  >
                    <td className="p-3 border">{index + 1}</td>
                    <td className="p-3 border">{item.name}</td>
                    <td className="p-3 border">{item.department}</td>
                    <td className="p-3 border">{item.timeIn}</td>
                    <td className="p-3 border">{item.timeOut}</td>
                    <td className="p-3 border">{item.email}</td>
                    <td className="p-3 border">{item.phone}</td>
                    <td className="p-3 border">{item.task}</td>
                    <td className="p-3 border">{item.address}</td>
                    <td className="p-3 border">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          item.status === "completed"
                            ? "bg-green-100 text-green-600"
                            : item.status === "in-progress"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    className="p-4 text-center text-gray-500"
                    colSpan="10"
                  >
                    No tasks found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TableLastTask;
