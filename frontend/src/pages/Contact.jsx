import React from "react";
import img2 from '../assets/img2.jpg'
import Header from "../Components/Header";
import Footers from "../Components/footer";

const Contact = () => {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-5xl bg-white dark:bg-slate-900 rounded-2xl shadow-md overflow-hidden grid md:grid-cols-2">
          {/* Left: Company Image */}
          <div className="relative hidden md:block">
            <img
              src={img2}
              alt="Company"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right: Contact Form */}
          <div className="p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-slate-100">
              Contact Us
            </h2>
            <form className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +252 61 2345678"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-medium mb-1 text-slate-700 dark:text-slate-300">
                  Address
                </label>
                <textarea
                  rows={3}
                  placeholder="Enter your address"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-sky-500 focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-2 px-4 bg-sky-600 hover:bg-sky-700 text-white font-medium rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footers />
    </>
  );
};

export default Contact;
