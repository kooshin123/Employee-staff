import React from 'react'
import Header from './Components/Header'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Register from './Components/Register'
import Dashboard from './pages/Dashbord'
import AllEmployess from './Components/AllEmployess'
import AddEmployee from './Components/AddEmployee'
import UpdateEmployee from './Components/UpdateEmployee'
import TableDepartment from './Components/TableDepartment'
import FormDepartment from './Components/FormDepartment'
import TableLastTask from './Components/TableLastTaks'
import Payrolls from './Components/Payrolls '
import AttendanceTable from './Components/AttendanceTable'


const App = () => {
  return (
   <Routes >
    <Route path='/' element={<Login />} />
    <Route path='/Home' element={<Home />} />
    <Route path='/contact' element={<Contact />} />
    <Route path='/register' element={<Register />} />
    <Route path='/Dash' element={<Dashboard />} />
    <Route path='/allemployee' element={<AllEmployess />} />
    <Route path='/Addemployee' element={<AddEmployee />} />
    <Route path='/TableDepartment' element={<TableDepartment />} />
    <Route path='/AddDepartment' element={<FormDepartment />} />
    <Route path='/TableTAsk' element={<TableLastTask />} />
    <Route path='/Tablepayroll' element={<Payrolls />} />
    <Route path='/AttendenceTable' element={<AttendanceTable />} />
    <Route path='/updateEmployee/:id' element={<UpdateEmployee />} />
    
   </Routes>
  )
}

export default App