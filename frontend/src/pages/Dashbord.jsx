import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const Dashboard = () => {
  const [data, setData] = useState([]); // Employees
  const [Depart, setDepart] = useState([]); // Departments
  const [Table, setTable] = useState([]); // Tasks
  const [payrolls, setPayrolls] = useState([]);

  // Fetch employees
  const HandalReadAllData = () => {
    axios.get("http://localhost:9000/readAllEmployee").then((res) => {
      setData(res.data);
    });
  };
  useEffect(() => {
    HandalReadAllData();
  }, []);

  // Fetch departments
  const HandalReadData = () => {
    axios.get("http://localhost:9000/readDepart").then((res) => {
      setDepart(res.data);
    });
  };
  useEffect(() => {
    HandalReadData();
  }, []);

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:9000/readTask");
      setTable(res.data); // ✅ saxay
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };
  useEffect(() => {
    fetchTasks();
  }, []);


   const fetchPayrolls = async () => {
    try {
      const res = await axios.get("http://localhost:9000/payrollsRead");
      setPayrolls(res.data);
    } catch (err) {
      console.error("Error fetching payrolls:", err);
    }
  };

  useEffect(() => {
    fetchPayrolls();
  }, []);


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
    <div className="min-h-screen flex bg-gray-100 dark:bg-slate-900">
      {/* Sidebar */}
       <aside className="w-64 bg-white dark:bg-slate-800 shadow-lg p-6 flex flex-col">
      <h1 className="text-2xl font-extrabold text-sky-600 mb-10 flex items-center gap-2">
        <i className="fa-solid fa-bars text-sky-600"></i>
        HR System
      </h1>

      <nav className="space-y-4 flex-1 ">

        <i className="fa-solid fa-gauge text-sky-600"></i>
          Dashboard
         {/* space-y-4 kala fogeynaya links */}
        {/* <NavLink
          to="Dash"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700"
        >
          <i className="fa-solid fa-gauge text-sky-600"></i>
          Dashboard
        </NavLink> */}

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
        </NavLink> */}

        {/* <NavLink
          to="/Leaves"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-sky-100 dark:hover:bg-slate-700"
        >
          <i className="fa-solid fa-plane text-sky-600"></i>
          Leaves
        </NavLink> */}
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
            <p className="text-2xl font-bold text-green-600">{Depart.length}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
            <h3 className="text-sm text-slate-500">Attendance Today</h3>
            <p className="text-2xl font-bold text-purple-600">{attendance.length}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
            <h3 className="text-sm text-slate-500">Mounth Pay</h3>
            <p className="text-2xl font-bold text-purple-600">{payrolls.length}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
            <h3 className="text-sm text-slate-500">Tasks</h3>
            <p className="text-2xl font-bold text-purple-600">{Table.length}</p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md">
            <h3 className="text-sm text-slate-500">Leaves</h3>
            <p className="text-2xl font-bold text-purple-600">6</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
