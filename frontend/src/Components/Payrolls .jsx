import React, { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";
const Payrolls = () => {
  const [payrolls, setPayrolls] = useState([]);

  // Fetch payroll data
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

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-slate-900">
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
      {/* Main Content (Payroll Table) */}
      <main className="flex-1 p-8">
        <h2 className="text-3xl font-bold text-sky-600 mb-6">
          Payroll Records
        </h2>

        <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-200 dark:border-slate-700">
          <table className="min-w-full text-sm text-left border-collapse">
            <thead className="bg-sky-600 text-white">
              <tr>
                <th className="px-6 py-3">Employee Name</th>
                <th className="px-6 py-3">Position</th>
                <th className="px-6 py-3">Basic Salary</th>
                <th className="px-6 py-3">Allowances</th>
                <th className="px-6 py-3">Deductions</th>
                <th className="px-6 py-3">Net Salary</th>
                <th className="px-6 py-3">Payment Date</th>
              </tr>
            </thead>
            <tbody>
              {payrolls.length > 0 ? (
                payrolls.map((pay, index) => (
                  <tr
                    key={pay._id}
                    className={`${
                      index % 2 === 0
                        ? "bg-white dark:bg-slate-800"
                        : "bg-gray-50 dark:bg-slate-700"
                    } hover:bg-sky-50 dark:hover:bg-slate-600 transition`}
                  >
                    <td className="px-6 py-3">{pay.name}</td>
                    <td className="px-6 py-3">{pay.position}</td>
                    <td className="px-6 py-3">${pay.basicSalary}</td>
                    <td className="px-6 py-3">${pay.allowances}</td>
                    <td className="px-6 py-3">${pay.deductions}</td>
                    <td className="px-6 py-3 font-bold text-green-600">
                      ${pay.netSalary}
                    </td>
                    <td className="px-6 py-3">
                      {new Date(pay.paymentDate).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center py-6 text-gray-500 dark:text-gray-400"
                  >
                    No payroll records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Payrolls;
