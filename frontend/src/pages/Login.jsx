import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // if using React Router

const Login = () => {
     const [email,setEmail]=useState("")
        const [password,setPassword]=useState("")
        const Navigate=useNavigate()

      const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post("http://localhost:9000/login", { email, password })
      alert(res.data.Message) // Success Login
      Navigate("/Home")
    } catch (err) {
      alert(err.response?.data?.Message || "Login failed")
      
    }
  } 

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-slate-900 dark:text-slate-100">
          Login
        </h2>
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">
              Email Address
            </label>
            <input
              type="email"  value={email} onChange={(e)=> setEmail(e.target.value)}
              placeholder="yourname@gmail.com"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">
              Password
            </label>
            <input
              type="password"  value={password} onChange={(e)=> setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-2 px-4 bg-sky-600 hover:bg-sky-700 text-white font-medium rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
          >
            Login
          </button>
        </form>

        {/* Register Link */}
        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-sky-600 hover:underline font-medium"
          >
            Register now
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
