import React, { useState } from 'react'
import img1 from '../assets/img1.jpg'
import Footers from '../Components/footer'
import Header from '../Components/Header'
import AddLastTask from '../Components/AddLAstTask'


const Home = () => {
  const [showForm, setShowForm] = useState(false)

  return (
    <>
      <Header />
      <div className='flex flex-col mt-32 text-center items-center space-y-9'>
        <h1 className='text-6xl font-bold'>Manage Your <br />Team/Staff Effortlessly</h1>
        <h5 className='text-2xl'>
          Track attendance, shift and performance in one smart platform <br />
          streamline Workflow and empower your staff to succeed
        </h5>
        <button className='bg-blue-500 px-8 rounded-xl text-white py-3 text-2xl'>
          Get Started
        </button>
      </div>

      <div className='flex justify-between px-32 py-20'>
        <div>
          <h1 className='mt-3 text-blue-700 text-xl'>Staff Management Dashboard</h1>
          <h1 className='text-4xl font-bold mt-5'>
            Monitor and manage <br /> your team efficiently
          </h1>
          <p className='mt-6 w-[430px]'>
            Access real-time attendance, task status, and performance insights.
          </p>
          <button className='mt-12 bg-blue-500 px-7 py-2 text-2xl rounded-lg'>
            View All
          </button>
          <button className='bg-red-500 px-4 ml-7 py-2 text-2xl rounded-lg'>
            Get Started
          </button>
        </div>
        <img className='w-[400px] h-[350px] rounded-2xl' src={img1} alt="" />
      </div>

      <div className='flex justify-between px-32 mb-8'>
        <h1 className='text-blue-500 text-3xl font-bold'>Last Work Employees</h1>
        <button
          onClick={() => setShowForm(true)}
          className='bg-blue-500 px-8 py-3 rounded-lg text-white'
        >
          Add last Task
        </button>
      </div>

      {/* ✅ Form wuxuu muuqdaa marka showForm = true */}
      {showForm && <AddLastTask onClose={() => setShowForm(false)} />}

      <Footers />
    </>
  )
}

export default Home
