import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";




const UpdateEmployee = () => {
    const [name,setName]=useState("")
    const [email,setEmail]=useState("")
    const [Depart,setDepart]=useState("")
    const [position,setPOsition]=useState("")
    const [salary,SetSalary]=useState("")
    const [DOB,setDOB]=useState("")
    const [image,setImage]=useState(null)
    const Params=useParams()

    const HandalReadSingleData=()=>{
      axios.get(`http://localhost:9000/ReadSingleData/${Params.id}`).then((res)=>{
        setName(res.data[0].name)
        setEmail(res.data[0].email)
        setDepart(res.data[0].Depart)
        setPOsition(res.data[0].position)
        SetSalary(res.data[0].salary)
        setDOB(res.data[0].DOB)
        setImage(res.data[0].setImage)
      }).catch((error)=>console.log(error))
    }
    useEffect(()=>{
      HandalReadSingleData()
    },[])

    // update 
    const Naviagte=useNavigate()

    const formData=new FormData

    formData.append("name",name)
    formData.append("email",email)
    formData.append("Depart",Depart)
    formData.append("position",position)
    formData.append("DOB",DOB)
    formData.append("salary",salary)
    formData.append("img",image)

    const HandalUpdate=(e)=>{
      e.preventDefault()
      axios.put(`http://localhost:9000/updateemployee/${Params.id}`,formData,{
        headers:{"Content-Type":"multipart/form-data"}
      }).then(()=>{
        alert("Sucess Update")
        Naviagte("/allemployee")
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

      {/* Form Design */}
      <div className="flex-1 p-8">
        <h2 className="text-2xl font-bold mb-6">UPdate Form</h2>
        <form className="bg-white shadow-md rounded-lg p-6 space-y-4">
          <input value={name} onChange={(e)=> setName(e.target.value)}
            type="text"
            placeholder="Full Name"
            className="w-full border p-2 rounded"
          />
          <input value={email} onChange={(e)=> setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            className="w-full border p-2 rounded"
          />
          <input value={Depart} onChange={(e)=> setDepart(e.target.value)}
            type="text"
            placeholder="Department"
            className="w-full border p-2 rounded"
          />
          <input value={position} onChange={(e)=> setPOsition(e.target.value)}
            type="text"
            placeholder="Position"
            className="w-full border p-2 rounded"
          />
            <input value={salary} onChange={(e)=> SetSalary(e.target.value)}
            type="number"
            placeholder="Salary"
            className="w-full border p-2 rounded"
          />
          <input value={DOB} onChange={(e)=> setDOB(e.target.value)} type="date" className="w-full border p-2 rounded" />
          <input onChange={(e)=> setImage(e.target.files[0])}
            type="file"
            accept="image/*"
            className="w-full border p-2 rounded"
          />
          <button onClick={HandalUpdate}
            type="button"
            className="bg-sky-600 text-white px-4 py-2 rounded hover:bg-sky-700"
          >
            Update Employee
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateEmployee;
